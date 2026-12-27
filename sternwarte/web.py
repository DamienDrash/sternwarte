"""Two HTTP servers: the dashboard (private network, no login) and the MCP endpoint (public, OAuth)."""

import base64
import binascii
import html
import ipaddress
import json
import logging
import re
import time
from functools import cached_property
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qsl, unquote, urlsplit

from .config import Config
from .instrument import payload
from .mcp import handle
from .metrics import Metrics
from .oauth import OAuth, OAuthError
from .store import Store

log = logging.getLogger("sternwarte")
STATIC = Path(__file__).parent / "static"
TYPES = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".png": "image/png",
}
MAX_BODY = 256 * 1024
HOST = re.compile(r"(\[[0-9a-f:.]{2,45}\]|[a-z0-9._-]{1,253})(:[0-9]{1,5})?")
PAGE_CSP = (
    "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; "
    "connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
)
FORM_CSP = (
    "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'self' "
    "https://chatgpt.com https://*.chatgpt.com https://*.openai.com https://claude.ai https://claude.com"
)
FORM = """<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Sternwarte · Freigabe</title><style>
body{{font:16px/1.5 system-ui,sans-serif;background:#070a14;color:#e8ecf8;display:grid;place-items:center;
min-height:100vh;margin:0}}main{{background:#10162a;border:1px solid #26304f;border-radius:16px;padding:2rem;
max-width:26rem;margin:1rem}}h1{{font-size:1.25rem;margin:0 0 .5rem}}p{{color:#a9b3d0}}b{{color:#e8ecf8}}
input,button{{font:inherit;width:100%;box-sizing:border-box;padding:.7rem;border-radius:10px;border:1px solid #3a4670}}
input{{background:#070a14;color:inherit}}button{{margin-top:1rem;background:#338ced;color:#fff;border:0;
font-weight:600;cursor:pointer}}.e{{color:#ff9d9d}}</style>
<main><h1>Zugriff auf die Sternwarte freigeben?</h1>
<p><b>{client}</b> ({host}) möchte deine Repo-Kennzahlen lesen. Ändern kann der Zugang nichts.</p>{error}
<form method="post" action="{action}"><input type="hidden" name="form" value="{blob}">
<label>Freigabe-Passphrase<input type="password" name="passphrase" autocomplete="current-password" required
autofocus></label><button>Freigeben</button></form></main></html>"""


class Handler(BaseHTTPRequestHandler):
    server_version = "sternwarte"
    sys_version = ""
    timeout = 30

    def log_message(self, *_args) -> None:
        """No access log: query strings of the OAuth flow carry codes."""

    @cached_property
    def url(self):
        return urlsplit(self.path)

    def reply(self, status: int, body: object = b"", kind: str = "application/json", **headers: str) -> None:
        if not isinstance(body, bytes):
            body = body.encode() if isinstance(body, str) else json.dumps(body, ensure_ascii=False).encode()
        self.send_response(status)
        defaults = {
            "Content-Type": kind, "Content-Length": str(len(body)), "Cache-Control": "no-store",
            "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer",
        }  # fmt: skip
        for key, value in (defaults | {k.replace("_", "-"): v for k, v in headers.items()}).items():
            self.send_header(key, value)
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def body(self) -> bytes:
        length = self.headers.get("Content-Length", "")
        if not length.isdigit() or int(length) > MAX_BODY:
            self.close_connection = True
            raise OAuthError("invalid_request", "body missing or too large", 413)
        return self.rfile.read(int(length))


def host_name(header: str) -> str | None:
    """The name in a Host header, without port; None if it is none."""
    found = HOST.fullmatch(header.strip().lower())
    return found[1].strip("[]").rstrip(".") if found else None


def is_ip(name: str) -> bool:
    try:
        ipaddress.ip_address(name)
    except ValueError:
        return False
    return True


class DashboardHandler(Handler):
    config: Config
    refused_hosts: set[str]  # one for each server, so that the log names a host only once

    def known_host(self) -> bool:
        """The dashboard has no login of its own, so it answers only under localhost, IP addresses and the names its
        owner has entered."""
        given = self.headers.get_all("Host") or []
        name = host_name(given[0]) if len(given) == 1 else None
        if name and (name == "localhost" or name in self.config.allowed_hosts or is_ip(name)):
            return True
        shown = name or "(no valid name)"
        if shown not in self.refused_hosts and len(self.refused_hosts) < 50:
            self.refused_hosts.add(shown)
            log.warning("dashboard refused the host name %s: not in STERNWARTE_ALLOWED_HOSTS", shown)
        self.reply(
            403,
            f"Sternwarte does not answer under this host name: {shown}\n\n"
            "If this is your Sternwarte, add the name to the setting STERNWARTE_ALLOWED_HOSTS and start it again\n"
            "(with Docker: docker compose up -d):\n\n"
            f"STERNWARTE_ALLOWED_HOSTS={name or 'sternwarte.example.org'}\n\n"
            "Several names are separated by commas. See docs/DEPLOYMENT.md, section 3.\n",
            "text/plain; charset=utf-8",
        )
        return False

    def do_GET(self) -> None:
        path = self.url.path
        if path == "/healthz":
            return self.reply(200, {"ok": True})
        if not self.known_host():
            return None
        allowed = self.config.allowed_logins
        # `tailscale serve` sets this header itself and strips one sent by a client.
        if allowed and self.headers.get("Tailscale-User-Login", "").lower() not in allowed:
            return self.reply(403, "Not allowed\n", "text/plain")
        if path == "/api/dashboard.json":
            with Store(self.config.db_path) as store:
                return self.reply(200, Metrics(store).dashboard())
        if path == "/api/instrument.json":
            with Store(self.config.db_path) as store:
                return self.reply(200, payload(Metrics(store)))
        name = "index.html" if path == "/" else path.lstrip("/")
        file = STATIC / name
        if "/" in name or file.suffix not in TYPES or not file.is_file():
            return self.reply(404, "Not found\n", "text/plain")
        return self.reply(
            200, file.read_bytes(), TYPES[file.suffix], Cache_Control="no-cache", Content_Security_Policy=PAGE_CSP
        )

    do_HEAD = do_GET


class McpHandler(Handler):
    config: Config
    oauth: OAuth

    @cached_property
    def base(self) -> str:
        return urlsplit(self.oauth.issuer).path

    def ip(self) -> str:
        return self.headers.get("X-Real-IP") or self.client_address[0]

    def do_GET(self) -> None:
        path, base = self.url.path.rstrip("/"), self.base
        well_known = "/.well-known/oauth-"
        if path == "/healthz":
            return self.reply(200, {"ok": True})
        if path in (f"{well_known}protected-resource{base}/mcp", f"{well_known}protected-resource{base}"):
            return self.reply(200, self.oauth.resource_metadata())
        if path in (
            f"{well_known}authorization-server{base}",
            f"/.well-known/openid-configuration{base}",
            f"{base}/.well-known/oauth-authorization-server",
            f"{base}/.well-known/openid-configuration",
        ):
            return self.reply(200, self.oauth.server_metadata())
        if path == f"{base}/oauth/authorize":
            return self.guarded(lambda: self.form(*self.oauth.start(dict(parse_qsl(self.url.query)))))
        if path == f"{base}/mcp":
            return self.reply(405, {"error": "use POST"}, Allow="POST")
        return self.reply(404, {"error": "not found"})

    def do_POST(self) -> None:
        path, base = self.url.path.rstrip("/"), self.base
        routes = {
            f"{base}/mcp": self.mcp,
            f"{base}/oauth/register": self.register,
            f"{base}/oauth/authorize": self.approve,
            f"{base}/oauth/token": self.token,
        }
        if path not in routes:
            self.close_connection = True
            return self.reply(404, {"error": "not found"})
        return self.guarded(routes[path])

    def guarded(self, work) -> None:
        try:
            work()
        except OAuthError as e:
            log.info("oauth: %s (%s) from %s", e.code, e.detail, self.ip())
            extra = {"WWW_Authenticate": "Basic"} if e.status == 401 else {}
            self.reply(e.status, {"error": e.code, "error_description": e.detail}, **extra)

    def form(self, client: str, host: str, blob: str, error: str = "") -> None:
        page = FORM.format(
            client=html.escape(client), host=html.escape(host), blob=html.escape(blob),
            action=html.escape(self.base + "/oauth/authorize"),
            error=f'<p class="e">{html.escape(error)}</p>' if error else "",
        )  # fmt: skip
        self.reply(200, page, TYPES[".html"], Content_Security_Policy=FORM_CSP)

    def fields(self) -> dict:
        try:
            return dict(parse_qsl(self.body().decode()))
        except UnicodeDecodeError:
            raise OAuthError("invalid_request", "body is not UTF-8") from None

    def register(self) -> None:
        try:
            data = json.loads(self.body())
        except ValueError:
            raise OAuthError("invalid_client_metadata", "body is not JSON") from None
        self.reply(201, self.oauth.register(data))

    def approve(self) -> None:
        fields = self.fields()
        blob = fields.get("form", "")
        target = self.oauth.approve(blob, fields.get("passphrase", ""), self.ip())
        if target is not None:
            log.info("oauth: client approved from %s", self.ip())
            return self.reply(302, Location=target)
        log.warning("oauth: wrong passphrase from %s", self.ip())
        time.sleep(1)
        state = self.oauth.read_form(blob)
        name = self.oauth._client(state["client"])["name"]
        return self.form(name, urlsplit(state["redirect"]).hostname or "", blob, "Die Passphrase stimmt nicht.")

    def token(self) -> None:
        basic, header = None, self.headers.get("Authorization", "")
        if header.lower().startswith("basic "):
            try:
                ident, _, secret = base64.b64decode(header[6:], validate=True).decode().partition(":")
            except (binascii.Error, UnicodeDecodeError):
                raise OAuthError("invalid_client", status=401) from None
            basic = (unquote(ident), unquote(secret))
        self.reply(200, self.oauth.token(self.fields(), basic))

    def mcp(self) -> None:
        body = self.body()
        if not self.oauth.valid(self.headers.get("Authorization", "")):
            host = self.oauth.issuer.removesuffix(self.base)
            where = f"{host}/.well-known/oauth-protected-resource{self.base}/mcp"
            return self.reply(
                401, {"error": "unauthorized"}, WWW_Authenticate=f'Bearer resource_metadata="{where}", scope="read"'
            )
        try:
            message = json.loads(body)
        except ValueError:
            return self.reply(400, {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "Parse error"}})
        answer = handle(message, lambda: Store(self.config.db_path))
        return self.reply(202) if answer is None else self.reply(200, answer)


def make_server(address: tuple[str, int], handler: type[Handler], **attributes) -> ThreadingHTTPServer:
    bound = type(handler.__name__, (handler,), {"refused_hosts": set()} | attributes)
    server = ThreadingHTTPServer(address, bound)
    server.daemon_threads = True
    return server
