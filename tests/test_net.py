"""Fetching from the internet, against a server on this computer. No test here leaves it."""

import json
import re
import socket
import ssl
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import pytest
from test_sternwarte import NOW, FakeGitHub, config

import sternwarte
from sternwarte import net
from sternwarte.collect import Collector
from sternwarte.github import GitHub, GitHubError
from sternwarte.net import FetchError, fetch, is_public_address
from sternwarte.store import Store

PUBLIC, OTHER = "93.184.215.14", "2606:4700::1111"  # never contacted: every connection ends at the server below


class Internet:
    """Hosts with invented addresses. `pages` maps host and path to (status, headers, body) or a function."""

    def __init__(self):
        self.hosts = {"a.example": [PUBLIC], "b.example": [OTHER], "api.github.com": [PUBLIC]}
        self.pages, self.seen, self.dialled, self.verified, self.looked_up = {}, [], [], [], []
        internet = self

        class Page(BaseHTTPRequestHandler):
            def do_GET(self):
                host = self.headers["Host"]
                internet.seen.append((host, self.path, self.headers.get("Authorization")))
                page = internet.pages.get(host + self.path.split("?")[0], (404, {}, b"{}"))
                if callable(page):
                    return page(self)
                status, headers, body = page
                self.send_response(status)
                for key, value in ({"Content-Length": str(len(body))} | headers).items():
                    self.send_header(key, value)
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, *_args):
                pass

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), Page)
        self.server.daemon_threads = True

    def lookup(self, host, port):
        self.looked_up.append(host)
        return self.hosts[host] if host in self.hosts else REAL_LOOKUP(host, port)

    def connect(self, address, port, seconds):
        self.dialled.append((address, port))
        return socket.create_connection(self.server.server_address, timeout=seconds)

    def tls(self):
        return self

    def wrap_socket(self, sock, server_hostname):
        self.verified.append(server_hostname)
        return sock


REAL_LOOKUP, REAL_TLS = net.lookup, net.tls


@pytest.fixture
def internet(monkeypatch):
    fake = Internet()
    for name in ("lookup", "connect", "tls"):
        monkeypatch.setattr(net, name, getattr(fake, name))
    threading.Thread(target=fake.server.serve_forever, daemon=True).start()
    yield fake
    fake.server.shutdown()
    fake.server.server_close()


def moved(to, status=302):
    return status, {"Location": to}, b""


@pytest.mark.parametrize(
    "address",
    ["127.0.0.1", "10.0.0.1", "172.16.0.1", "192.168.1.1", "169.254.169.254", "100.64.0.1", "0.0.0.0", "224.0.0.1", "239.1.1.1",
     "255.255.255.255", "198.18.0.1", "::1", "::", "fe80::1", "fe80::1%en0", "fc00::1", "fd7a:115c:a1e0::1", "fec0::1", "ff02::1",
     "ff0e::1", "::ffff:127.0.0.1", "::ffff:10.0.0.1", "::127.0.0.1", "64:ff9b::7f00:1", "64:ff9b::a9fe:a9fe", "64:ff9b:1::1",
     "2002:7f00:1::1", "2001:db8::1", "2001::1"],
)  # fmt: skip
def test_private_and_local_addresses(address):
    assert not is_public_address(address)


@pytest.mark.parametrize("address", [PUBLIC, OTHER, "::ffff:8.8.8.8", "64:ff9b::808:808"])
def test_public_addresses(address):
    assert is_public_address(address)


def test_the_checked_address_is_the_one_connected_to(internet):
    internet.pages["a.example/x"] = (200, {}, b"hello")
    internet.hosts["a.example"] = ["10.0.0.1", PUBLIC]
    assert fetch("https://a.example/x?q=%22a%22") == b"hello"
    assert internet.dialled == [(PUBLIC, 443)]
    assert internet.looked_up == ["a.example"]  # a second lookup could answer differently
    assert internet.verified == ["a.example"]
    assert internet.seen == [("a.example", "/x?q=%22a%22", None)]


def test_certificates_are_checked():
    assert REAL_TLS().verify_mode == ssl.CERT_REQUIRED
    assert REAL_TLS().check_hostname is True


def test_the_next_address_is_tried(internet, monkeypatch):
    internet.pages["a.example/"] = (200, {}, b"hello")
    internet.hosts["a.example"] = [OTHER, PUBLIC]

    def connect(address, port, seconds):
        if address == OTHER:
            raise OSError("unreachable")
        return internet.connect(address, port, seconds)

    monkeypatch.setattr(net, "connect", connect)
    assert fetch("http://a.example") == b"hello"


@pytest.mark.parametrize(
    "url",
    ["http://127.0.0.1/", "http://[::1]/", "http://2130706433/", "https://localhost/", "http://[::ffff:10.0.0.1]/",
     "file:///etc/hosts", "ftp://a.example/", "https:///x", "https://user:pw@a.example/", "https://a.example:x/", "data:,x"],
)  # fmt: skip
@pytest.mark.parametrize("redirected", [False, True])
def test_refused_addresses(internet, url, redirected):
    if redirected:
        internet.pages["a.example/start"] = moved(url)
        url = "http://a.example/start"
    with pytest.raises(FetchError) as e:
        fetch(url)
    assert e.value.status == 0
    assert len(internet.dialled) == redirected


def test_a_name_that_leads_to_a_private_address_is_refused_after_a_redirect_too(internet):
    internet.hosts["inside.example"] = ["192.168.1.1", "fd00::1"]
    internet.pages["a.example/"] = moved("https://inside.example/")
    with pytest.raises(FetchError, match="private and local"):
        fetch("https://a.example/")
    assert internet.dialled == [(PUBLIC, 443)]


@pytest.mark.parametrize("status", [301, 302, 303, 307, 308])
def test_redirects_are_followed_with_a_new_check(internet, status):
    internet.pages["a.example/"] = moved("/next", status)
    internet.pages["a.example/next"] = moved("//b.example/end")
    internet.pages["b.example/end"] = (200, {}, b"done")
    assert fetch("https://a.example/") == b"done"
    assert internet.looked_up == ["a.example", "a.example", "b.example"]


def test_redirects_are_limited_and_never_leave_https(internet):
    internet.pages["a.example/"] = moved("/")
    with pytest.raises(FetchError, match="too many redirects"):
        fetch("https://a.example/")
    assert len(internet.seen) == net.MAX_REDIRECTS + 1
    internet.pages["a.example/"] = moved("http://b.example/")
    with pytest.raises(FetchError, match="away from https"):
        fetch("https://a.example/")
    internet.pages["a.example/"] = (302, {}, b"")
    with pytest.raises(FetchError, match="nowhere"):
        fetch("https://a.example/")


def test_a_token_stays_with_the_first_host(internet):
    internet.pages["a.example/"] = moved("/same")
    internet.pages["a.example/same"] = moved("https://b.example/")
    internet.pages["b.example/"] = moved("https://a.example/back")
    internet.pages["a.example/back"] = (200, {}, b"done")
    assert fetch("https://a.example/", "test") == b"done"
    assert [auth for _host, _path, auth in internet.seen] == ["Bearer test", "Bearer test", None, None]


def test_another_port_is_another_host_for_the_token(internet):
    internet.pages["a.example/"] = moved("https://a.example:8443/")
    internet.pages["a.example:8443/"] = (200, {}, b"done")
    assert fetch("https://a.example/", "test") == b"done"
    assert internet.seen[-1] == ("a.example:8443", "/", None)


def test_a_token_needs_https_and_never_shows_up_in_an_error(internet):
    with pytest.raises(FetchError, match="https only"):
        fetch("http://a.example/", "test")
    with pytest.raises(FetchError) as e:
        fetch("https://a.example/", "se\ncret")
    assert "cret" not in str(e.value)
    assert internet.seen == []


def test_large_and_cut_off_answers_are_refused(internet):
    internet.pages["a.example/"] = (200, {}, b"x" * net.MAX_BYTES)
    assert len(fetch("https://a.example/")) == net.MAX_BYTES
    internet.pages["a.example/"] = (200, {}, b"x" * (net.MAX_BYTES + 1))
    with pytest.raises(FetchError, match="too large"):
        fetch("https://a.example/")
    internet.pages["a.example/"] = (200, {"Content-Length": "900", "Connection": "close"}, b"x" * 10)
    with pytest.raises(FetchError, match="cut off"):
        fetch("https://a.example/")


@pytest.mark.parametrize("part", ["head", "body"])
def test_an_answer_that_trickles_ends_at_the_time_limit(internet, part):
    def trickle(page):
        if part == "body":
            page.wfile.write(b"HTTP/1.1 200 OK\r\nContent-Length: 1000\r\n\r\n")
        try:
            for _ in range(100):
                page.wfile.write(b"x")
                time.sleep(0.05)
        except OSError:
            pass

    internet.pages["a.example/"] = trickle
    start = time.monotonic()
    with pytest.raises(FetchError, match="TimeoutError"):
        net.request("https://a.example/", seconds=0.4)
    assert time.monotonic() - start < 3


def test_github_keeps_token_and_names_to_itself(internet):
    internet.pages["api.github.com/repos/me/old"] = moved("https://api.github.com/repositories/1", 301)
    internet.pages["api.github.com/repositories/1"] = (200, {}, b'{"id": 1}')
    assert GitHub("test").get("/repos/me/old") == {"id": 1}
    internet.pages["api.github.com/repos/me/old"] = moved("https://b.example/repos/me/old")
    with pytest.raises(GitHubError, match="another host"):
        GitHub("test").get("/repos/me/old")
    assert {host for host, _path, _auth in internet.seen} == {"api.github.com"}


@pytest.mark.parametrize(
    ("page", "status", "message"),
    [((403, {}, b'{"message": "rate limit"}'), 403, "rate limit"), ((429, {}, b"slow down"), 429, "HTTP 429"), ((500, {}, b"[]"), 500, "HTTP 500"),
     ((200, {}, b"<html>"), 0, "JSONDecodeError"), ((200, {"Content-Length": "99", "Connection": "close"}, b"{}"), 0, "cut off")],
)  # fmt: skip
def test_failures_of_github(internet, page, status, message):
    internet.pages["api.github.com/x"] = page
    with pytest.raises(GitHubError, match=message) as e:
        GitHub().get("/x")
    assert e.value.status == status


def test_a_whole_run_over_http_keeps_private_names_at_github(internet):
    repos = [FakeGitHub()._repo("alpha"), FakeGitHub()._repo("hidden-plan", private=True)]
    internet.pages["api.github.com/user/repos"] = (200, {}, json.dumps(repos).encode())
    for host in ("hn.algolia.com", "api.x.com", "pypi.org", "blog.example"):
        internet.hosts[host] = [PUBLIC]
    internet.pages["blog.example/feed"] = moved("https://a.example/feed")
    internet.pages["a.example/feed"] = (200, {}, b"<rss/>")
    internet.pages["hn.algolia.com/api/v1/search_by_date"] = (200, {}, b'{"hits": []}')
    settings = config(include_private=True, x_token="for-x", feeds=("https://blog.example/feed",))
    failures = Collector(settings, Store(":memory:"), GitHub("for-github"), NOW, pause=lambda _s: None).run()
    assert not any(f.startswith(("alpha/hackernews", "alpha/pypi", "*/")) for f in failures)
    outside = [(host, path, auth) for host, path, auth in internet.seen if host != "api.github.com"]
    assert {host for host, _path, _auth in outside} == {
        "hn.algolia.com",
        "api.x.com",
        "pypi.org",
        "blog.example",
        "a.example",
    }
    assert not any("hidden" in path for _host, path, _auth in outside)
    assert {(host, auth) for host, _path, auth in internet.seen if auth} == {
        ("api.github.com", "Bearer for-github"), ("api.x.com", "Bearer for-x"),
    }  # fmt: skip


def test_no_other_module_opens_connections():
    """A new source cannot go around the checks without failing here."""
    own_way_out = re.compile(r"\burllib\.request\b|\burlopen\b|\bhttp\.client\b|\bimport (socket|ssl|ftplib|smtplib)\b")
    folder = Path(sternwarte.__file__).parent
    assert [f.name for f in sorted(folder.glob("**/*.py")) if own_way_out.search(f.read_text())] == ["net.py"]
