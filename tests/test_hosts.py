"""The dashboard answers only under host names its owner knows; the MCP port does not look at them."""

import http.client
import logging

import pytest
from test_sternwarte import ISSUER, running

from sternwarte import oauth
from sternwarte.config import Config
from sternwarte.store import Store
from sternwarte.web import DashboardHandler, McpHandler, make_server


@pytest.fixture
def dashboard(tmp_path):
    servers = []

    def start(hosts="", **more):
        Store(tmp_path / "sternwarte.db").db.close()
        settings = Config.from_env({"STERNWARTE_DATA": str(tmp_path), "STERNWARTE_ALLOWED_HOSTS": hosts} | more)
        servers.append(make_server(("127.0.0.1", 0), DashboardHandler, config=settings))
        return running(servers[-1])

    yield start
    for server in servers:
        server.shutdown()


@pytest.mark.parametrize(
    "host",
    ["localhost", "LOCALHOST:8080", "localhost.:8080", "127.0.0.1:8151", "[::1]:8080", "192.168.1.5", "100.64.1.2:80"],
)
def test_local_names_and_addresses_work_without_a_setting(dashboard, host):
    assert dashboard()("GET", "/api/dashboard.json", Host=host)[0] == 200


@pytest.mark.parametrize(
    "host",
    ["evil.example", "evil.example:8080", "localhost.evil.example", "127.0.0.1.evil.example", "server.tail.ts.net", "", "a b",
     "localhost, evil.example", "localhost:x", "[localhost]", "user@localhost", "<b>"],
)  # fmt: skip
@pytest.mark.parametrize("path", ["/", "/app.js", "/api/dashboard.json", "http://localhost/"])
def test_other_names_get_an_explanation_and_no_data(dashboard, host, path):
    status, headers, text = dashboard()("GET", path, Host=host)
    assert status == 403
    assert headers["Content-Type"].startswith("text/plain")
    assert "STERNWARTE_ALLOWED_HOSTS" in text and "docs/DEPLOYMENT.md" in text
    assert "<" not in text


def test_the_explanation_names_the_entry_to_make(dashboard, caplog):
    web = dashboard()
    with caplog.at_level(logging.WARNING):
        for _ in range(3):
            text = web("GET", "/", Host="Server.Tail.ts.net:8000")[2]
    assert "\nSTERNWARTE_ALLOWED_HOSTS=server.tail.ts.net\n" in text
    assert [r.getMessage() for r in caplog.records if "server.tail.ts.net" in r.getMessage()] == [
        "dashboard refused the host name server.tail.ts.net: not in STERNWARTE_ALLOWED_HOSTS"
    ]
    entry = text.split("STERNWARTE_ALLOWED_HOSTS=")[1].split()[0]
    assert dashboard(entry)("GET", "/", Host="server.tail.ts.net:8000")[0] == 200


@pytest.mark.parametrize(
    "setting", ["a.example, server.tail.ts.net", "https://Server.tail.ts.net:8000/", "server.tail.ts.net."]
)
def test_names_from_the_setting(dashboard, setting):
    web = dashboard(setting)
    assert web("GET", "/", Host="server.tail.ts.net:8000")[0] == 200
    assert web("GET", "/", Host="localhost")[0] == 200
    assert web("GET", "/", Host="other.tail.ts.net")[0] == 403
    assert web("GET", "/", Host="x.server.tail.ts.net")[0] == 403


def test_missing_and_double_host_headers_are_refused(dashboard):
    web = dashboard()
    for hosts in ([], ["localhost", "evil.example"]):
        connection = http.client.HTTPConnection("127.0.0.1", web.port, timeout=10)
        connection.putrequest("GET", "/api/dashboard.json", skip_host=True)
        for host in hosts:
            connection.putheader("Host", host)
        connection.endheaders()
        assert connection.getresponse().status == 403
        connection.close()


def test_a_known_host_does_not_replace_the_login(dashboard):
    web = dashboard("server.tail.ts.net", STERNWARTE_ALLOWED_LOGINS="me@example.org")
    assert web("GET", "/", Host="server.tail.ts.net")[0] == 403
    assert web("GET", "/", Host="server.tail.ts.net", Tailscale_User_Login="me@example.org")[0] == 200
    assert web("GET", "/", Host="evil.example", Tailscale_User_Login="me@example.org")[0] == 403


def test_the_health_check_answers_under_every_name(dashboard):
    assert dashboard()("GET", "/healthz", Host="sternwarte:8080")[2] == {"ok": True}


@pytest.mark.parametrize("host", ["example.org", "anything.example", "sternwarte:8081"])
def test_the_mcp_port_does_not_look_at_the_host(tmp_path, host):
    auth = oauth.OAuth(":memory:", ISSUER, "unused")
    server = make_server(("127.0.0.1", 0), McpHandler, config=Config(data_dir=tmp_path), oauth=auth)
    web = running(server)
    assert web("GET", "/healthz", Host=host)[0] == 200
    assert web("POST", "/sternwarte/mcp", "{}", Host=host)[0] == 401
    assert (
        web("GET", "/.well-known/oauth-protected-resource/sternwarte/mcp", Host=host)[2]["resource"] == ISSUER + "/mcp"
    )
    server.shutdown()
