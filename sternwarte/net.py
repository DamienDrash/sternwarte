"""The one place that fetches from the internet. Only public addresses are connected to, redirects are checked like the
first address, and size and time are limited. Proxy settings of the environment are not used: a proxy would choose the
address itself."""

import http.client
import io
import ipaddress
import socket
import ssl
import string
import time
from functools import lru_cache
from urllib.parse import quote, urljoin, urlsplit

MAX_BYTES = 4 * 1024 * 1024
MAX_SECONDS = 60
MAX_REDIRECTS = 3
CONNECT_SECONDS = 10
PORTS = {"http": 80, "https": 443}
NAT64 = ipaddress.ip_network("64:ff9b::/96")
GLOBAL_V6 = ipaddress.ip_network("2000::/3")
SIX_TO_FOUR = ipaddress.ip_network("2002::/16")


class FetchError(Exception):
    """`status` is that of the answer, or 0 if there was none that could be used."""

    def __init__(self, status: int, where: str, message: str = ""):
        super().__init__(f"HTTP {status} for {where}: {message}"[:300])
        self.status, self.message = status, message


class Refused(ValueError):
    """Its message is written here and may be passed on."""


def is_public_address(address: str) -> bool:
    """Whether an IP address belongs to the public internet, also if an IPv6 address only wraps an IPv4 one."""
    ip = ipaddress.ip_address(address.partition("%")[0])
    if ip.version == 6:
        if ip.ipv4_mapped or ip in NAT64:
            ip = ipaddress.IPv4Address(int(ip) & 0xFFFFFFFF)
        elif ip not in GLOBAL_V6 or ip in SIX_TO_FOUR:
            return False
    return ip.is_global and not ip.is_multicast


def lookup(host: str, port: int) -> list[str]:
    found = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    return list(dict.fromkeys(str(entry[4][0]) for entry in found))


def connect(address: str, port: int, seconds: float) -> socket.socket:
    return socket.create_connection((address, port), timeout=seconds)


@lru_cache(maxsize=1)
def tls() -> ssl.SSLContext:
    context = ssl.create_default_context()
    context.set_alpn_protocols(["http/1.1"])
    return context


class _Deadline:
    def __init__(self, seconds: float):
        self.end = time.monotonic() + seconds

    def left(self) -> float:
        rest = self.end - time.monotonic()
        if rest <= 0:
            raise TimeoutError
        return rest


class _Incoming(io.RawIOBase):
    """What `HTTPResponse` reads from. The time left is applied to every read, so a trickling answer ends as well."""

    def __init__(self, sock: socket.socket, deadline: _Deadline):
        self.sock, self.deadline = sock, deadline

    def makefile(self, _mode: str) -> io.BufferedReader:
        return io.BufferedReader(self)

    def readable(self) -> bool:
        return True

    def readinto(self, buffer) -> int:
        self.sock.settimeout(self.deadline.left())
        return self.sock.recv_into(buffer)


def _origin(url: str) -> tuple[str, str, int]:
    parts = urlsplit(url)
    if parts.scheme not in PORTS:
        raise Refused("only http and https addresses are read")
    if not parts.hostname or parts.username is not None or parts.password is not None:
        raise Refused("an address needs a host and must not contain a login")
    host = parts.hostname if parts.hostname.isascii() else parts.hostname.encode("idna").decode()
    return parts.scheme, host, parts.port or PORTS[parts.scheme]


def _open(origin: tuple[str, str, int], deadline: _Deadline) -> socket.socket:
    """Looks the host up once and connects to exactly the address that was checked."""
    scheme, host, port = origin
    addresses = [a for a in lookup(host, port) if is_public_address(a)]
    if not addresses:
        raise Refused("private and local addresses are not read")
    problem: OSError = OSError()
    for address in addresses:
        try:
            sock = connect(address, port, min(CONNECT_SECONDS, deadline.left()))
        except OSError as e:
            problem = e
            continue
        if scheme == "http":
            return sock
        try:
            sock.settimeout(deadline.left())
            return tls().wrap_socket(sock, server_hostname=host)
        except BaseException:
            sock.close()
            raise
    raise problem


def _ask(url: str, headers: dict[str, str], limit: int, deadline: _Deadline) -> tuple[int, str | None, bytes]:
    origin = _origin(url)
    scheme, host, port = origin
    parts = urlsplit(url)
    target = quote(parts.path or "/", safe=string.punctuation) + (
        "?" + quote(parts.query, safe=string.punctuation) if parts.query else ""
    )
    name = f"[{host}]" if ":" in host else host
    with _open(origin, deadline) as sock:
        connection = http.client.HTTPConnection(host, port)
        connection.sock = sock
        sock.settimeout(deadline.left())
        hosted = {"Host": name if port == PORTS[scheme] else f"{name}:{port}", "Connection": "close"}
        connection.request("GET", target, headers=headers | hosted)
        with http.client.HTTPResponse(_Incoming(sock, deadline), method="GET") as response:
            response.begin()
            if response.status in (301, 302, 303, 307, 308):
                return response.status, response.getheader("Location") or "", b""
            body = response.read(limit + 1)
            if len(body) > limit:
                raise Refused("answer too large")
            if response.length:
                raise Refused("answer cut off")
            return response.status, None, body


def request(
    url: str,
    headers: dict[str, str] | None = None,
    bearer: str = "",
    *,
    stay: bool = False,
    limit: int = MAX_BYTES,
    seconds: float = MAX_SECONDS,
) -> tuple[int, bytes]:
    """Status and body of a GET request, after redirects. The token goes over https and to the first host only;
    `stay` refuses redirects to any other host."""
    where, deadline = url.split("?")[0], _Deadline(seconds)
    try:
        first = _origin(url)
        for _ in range(MAX_REDIRECTS + 1):
            if _origin(url) != first:
                if stay:
                    raise Refused("redirected to another host")
                bearer = ""  # and it stays away, even if a later redirect leads back
            if bearer and first[0] != "https":
                raise Refused("a token is sent over https only")
            sent = {"User-Agent": "sternwarte"} | (headers or {})
            status, location, body = _ask(
                url, sent | ({"Authorization": f"Bearer {bearer}"} if bearer else {}), limit, deadline
            )
            if location is None:
                return status, body
            if not location:
                raise Refused("redirected to nowhere")
            target = urljoin(url, location)
            if urlsplit(url).scheme == "https" and urlsplit(target).scheme != "https":
                raise Refused("redirected away from https")
            url = target
        raise Refused("too many redirects")
    except (OSError, http.client.HTTPException, ValueError) as e:
        # A message of the library may quote a header, and with it the token, so only its type is passed on.
        raise FetchError(0, where, str(e) if isinstance(e, Refused) else type(e).__name__) from None


def fetch(url: str, bearer: str = "") -> bytes:
    status, body = request(url, bearer=bearer)
    if not 200 <= status < 300:
        raise FetchError(status, url.split("?")[0])
    return body
