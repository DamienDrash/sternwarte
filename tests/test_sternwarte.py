import base64
import hashlib
import http.client
import json
import threading
from datetime import UTC, datetime, timedelta
from urllib.parse import parse_qs, quote, urlencode, urlsplit

import pytest

from sternwarte import demo, mcp, oauth
from sternwarte.collect import Collector, counts_as_download, github_day, iso
from sternwarte.config import Config
from sternwarte.github import GitHubError
from sternwarte.metrics import Metrics, clean
from sternwarte.store import Store
from sternwarte.texts import ALERTS
from sternwarte.web import DashboardHandler, McpHandler, make_server

NOW = datetime(2026, 12, 22, 12, 0, tzinfo=UTC)
ISSUER = "https://example.org/sternwarte"


def ago(days: float) -> str:
    return iso(NOW - timedelta(days=days))


class FakeGitHub:
    authenticated = True

    def __init__(self, **answers):
        self.answers = answers

    def _repo(self, name="alpha", **more):
        base = dict(
            name=name, owner={"login": "me"}, fork=False, private=False, created_at=ago(10), description="d",
            html_url=f"https://github.com/me/{name}", homepage=None, language="Rust", pushed_at=ago(0),
            stargazers_count=2, forks_count=1, default_branch="main",
        )  # fmt: skip
        return base | more

    def pages(self, path, accept="", limit=100, size=100):
        if path.startswith(("/users/", "/user/repos")):
            return self.answers.get(
                "repos",
                [self._repo(), self._repo("forked", fork=True), self._repo("old", created_at=ago(900)),
                 self._repo("secret", private=True), self._repo("skipped")],
            )  # fmt: skip
        key = path.split("?")[0].rsplit("/", 1)[1]
        value = self.answers.get(key, [])
        if isinstance(value, Exception):
            raise value
        return value

    def get(self, path, accept=""):
        key = path.split("?")[0].rsplit("/", 1)[1]
        value = self.answers.get(key)
        if isinstance(value, Exception):
            raise value
        if value is not None:
            return value
        return {"views": {"views": []}, "clones": {"clones": []}, "runs": {"workflow_runs": []}}.get(
            key, [] if "traffic" in path else {"subscribers_count": 3}
        )


def config(**more) -> Config:
    return Config(owner="me", since="2026-10-30", exclude=frozenset({"skipped"}), **more)


def collect(store, now=NOW, **answers):
    return Collector(config(), store, FakeGitHub(**answers), now).run()


def history(*days):
    """GitHub's star history with one star for each number of days ago."""
    weeks = {}
    for back in days:
        day = github_day(NOW - timedelta(days=back))
        sunday = day - timedelta(days=(day.weekday() + 1) % 7)
        weeks.setdefault(sunday, [0] * 7)[(day - sunday).days] += 1
    return [
        {"week": int(datetime(s.year, s.month, s.day, tzinfo=UTC).timestamp()), "total": sum(d), "days": d}
        for s, d in sorted(weeks.items(), reverse=True)
    ] or [{"week": 1797724800, "total": 0, "days": [0] * 7}]


def test_only_own_public_unforked_recent_repositories():
    store = Store(":memory:")
    assert collect(store) == []
    assert [r["name"] for r in store.rows("select name from repos")] == ["alpha"]


def test_removed_star_is_kept_with_a_date_and_not_counted():
    store = Store(":memory:")
    collect(store, history=history(2, 1))
    collect(store, history=history(2))
    assert len(store.rows("select login from stars where removed_at is not null")) == 1
    assert len(Metrics(store, NOW).new_stars(7)) == 1
    collect(store, history=history(2, 1))
    assert len(Metrics(store, NOW).new_stars(7)) == 2
    assert len(store.rows("select login from stars")) == 3


def test_star_history_keeps_known_names_and_adds_nameless_stars():
    store = Store(":memory:")
    named = {"repo": "alpha", "login": "octocat", "starred_at": ago(3), "removed_at": None}
    store.upsert("stars", ("repo", "login"), [named])
    for _ in range(2):
        assert collect(store, history=history(3, 3, 0)) == []
    assert len(store.rows("select login from stars")) == 3
    shown = Metrics(store, NOW).dashboard()["stars"]
    assert [s["login"] for s in shown] == ["octocat", None, None]
    assert all(s["at"] <= iso(NOW) for s in shown)
    collect(store, history=history(3))
    assert store.rows("select login from stars where removed_at is null") == [{"login": "octocat"}]


def test_an_empty_star_history_takes_nothing_back():
    store = Store(":memory:")
    collect(store, history=history(2))
    collect(store, history=[])
    assert store.rows("select login from stars where removed_at is not null") == []


@pytest.mark.parametrize(
    ("moment", "day"),
    [
        ("2026-12-22T07:59:00+00:00", "2026-12-21"),
        ("2026-12-22T08:00:00+00:00", "2026-12-22"),
        ("2026-07-01T07:00:00+00:00", "2026-07-01"),
        ("2026-03-08T09:59:00+00:00", "2026-03-08"),
        ("2026-11-01T06:59:00+00:00", "2026-10-31"),
    ],
)
def test_github_counts_star_days_in_pacific_time(moment, day):
    assert str(github_day(datetime.fromisoformat(moment))) == day


def test_missing_days_become_zero_only_when_old_enough():
    store = Store(":memory:")
    collect(store, views={"views": [{"timestamp": ago(4), "count": 5, "uniques": 2}]})
    days = {r["day"]: r["count"] for r in store.rows("select day, count from traffic where kind='views'")}
    assert days[ago(4)[:10]] == 5
    assert days[ago(3)[:10]] == 0
    assert ago(2)[:10] not in days
    assert min(days) == ago(10)[:10]  # nothing before the repository existed


def test_a_later_answer_never_turns_traffic_into_zero():
    store = Store(":memory:")
    collect(store, views={"views": [{"timestamp": ago(4), "count": 5, "uniques": 2}]})
    collect(store)
    assert store.rows("select count from traffic where kind='views' and day=?", ago(4)[:10]) == [{"count": 5}]


def test_one_failing_part_does_not_stop_the_others():
    store = Store(":memory:")
    failures = collect(store, views=GitHubError(403, "/x", "no"), history=history(1))
    assert len(failures) == 1 and "views" in failures[0]
    assert store.rows("select count(*) as n from stars")[0]["n"] == 1
    assert "traffic_never" in {a["rule"] for a in Metrics(store, NOW).alerts()}


def test_checksums_are_no_downloads():
    assert counts_as_download("app-1.0.dmg")
    assert not any(map(counts_as_download, ["SHA256SUMS", "app.dmg.sha256", "latest.json", "x.intoto.jsonl"]))


def test_unknown_traffic_is_none_and_not_zero():
    store = Store(":memory:")
    collect(store)
    store.run("delete from traffic")
    s = Metrics(store, NOW).summary()
    assert s["visitors"] == {"last7": None, "previous7": None}
    assert s["conversion14"] is None


def issue(number=1, days=3, comments=0, association="NONE", kind="User"):
    return {"number": number, "title": "Crash\n\u202eon start", "user": {"login": "x", "type": kind}, "state": "open",
            "author_association": association, "comments": comments, "created_at": ago(days), "closed_at": None,
            "html_url": "https://github.com/me/alpha/issues/1"}  # fmt: skip


@pytest.mark.parametrize(
    ("given", "warned"),
    [
        ({"issues": [issue()]}, True),
        ({"issues": [issue(days=1)]}, False),
        ({"issues": [issue(association="OWNER")]}, False),
        ({"issues": [issue(kind="Bot")]}, False),
        ({"issues": [issue(comments=1)], "comments": [{"author_association": "OWNER"}]}, False),
        ({"issues": [issue(comments=1)], "comments": [{"author_association": "NONE"}]}, True),
    ],
)
def test_unanswered_issue(given, warned):
    store = Store(":memory:")
    collect(store, **given)
    assert ("issue_unanswered" in {a["rule"] for a in Metrics(store, NOW).alerts()}) is warned


def test_strangers_text_is_flattened():
    assert clean("a\n\u202eb\x00c") == "a b c"
    assert len(clean("x" * 500)) == 140


def test_red_ci_uses_the_newest_run_of_each_workflow():
    runs = [{"workflow_id": 1, "name": "CI", "conclusion": "success"}, {"workflow_id": 1, "name": "CI", "conclusion": "failure"},
            {"workflow_id": 2, "name": "Fuzz", "conclusion": "failure"}]  # fmt: skip
    store = Store(":memory:")
    collect(store, runs={"workflow_runs": runs})
    assert store.rows("select ci_failing from repos")[0]["ci_failing"] == "Fuzz"


def test_stale_traffic_names_the_day_from_which_data_is_lost():
    store = Store(":memory:")
    collect(store)
    alert = next(a for a in Metrics(store, NOW + timedelta(days=3)).alerts() if a["rule"] == "traffic_stale")
    assert "2027-01-04" in alert["en"]["action"]


def test_every_alert_has_both_languages():
    assert all(set(texts) == {"de", "en"} for texts in ALERTS.values())


@pytest.fixture
def db(tmp_path):
    path = tmp_path / "sternwarte.db"
    with Store(path) as store:
        demo.fill(store, datetime.now(UTC))
    return path


def call(db, name, **arguments):
    message = {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": name, "arguments": arguments}}
    return mcp.handle(message, lambda: Store(db))["result"]


def test_demo_shows_what_the_rules_find(db):
    with Store(db) as store:
        rules = {a["rule"] for a in Metrics(store).alerts()}
    assert {"visitors_drop", "issue_unanswered", "ci_failing"} <= rules


def test_every_tool_answers_and_is_read_only(db):
    for tool in mcp.tool_list():
        assert tool["annotations"]["readOnlyHint"] is True
        arguments = {"repo": "ORBIT-DB"} if "repo" in tool["inputSchema"]["required"] else {}
        result = call(db, tool["name"], **arguments)
        assert result["isError"] is False, tool["name"]
        assert json.loads(result["content"][0]["text"]) == result["structuredContent"]
    assert len(json.dumps(call(db, "daily_briefing")["structuredContent"])) < 25_000


@pytest.mark.parametrize(
    ("name", "arguments"),
    [("get_traffic", {"days": 0}), ("get_traffic", {"days": True}), ("get_traffic", {"metric": "x"}),
     ("get_repository", {}), ("get_repository", {"repo": "nope"}), ("get_alerts", {"x": 1}), ("get_alerts", {"language": 3})],
)  # fmt: skip
def test_bad_arguments_are_refused(db, name, arguments):
    assert call(db, name, **arguments)["isError"] is True


def test_protocol_basics(db):
    def ask(method, **params):
        return mcp.handle({"jsonrpc": "2.0", "id": 7, "method": method, "params": params}, lambda: Store(db))

    assert ask("initialize", protocolVersion="2025-06-18")["result"]["protocolVersion"] == "2025-06-18"
    assert ask("initialize", protocolVersion="1999-01-01")["result"]["protocolVersion"] == mcp.PROTOCOLS[0]
    assert ask("nope")["error"]["code"] == -32601
    assert mcp.handle({"jsonrpc": "2.0", "method": "notifications/initialized"}, None) is None
    assert mcp.handle([], None)["error"]["code"] == -32600


# ---- OAuth over real HTTP --------------------------------------------------------------------------------

VERIFIER = "v" * 64
CHALLENGE = base64.urlsafe_b64encode(hashlib.sha256(VERIFIER.encode()).digest()).decode().rstrip("=")
REDIRECT = "https://chatgpt.com/connector/oauth/abc"


class Client:
    def __init__(self, port):
        self.port = port

    def __call__(self, method, path, body=None, **headers):
        connection = http.client.HTTPConnection("127.0.0.1", self.port, timeout=10)
        headers = {k.replace("_", "-"): v for k, v in headers.items()}
        connection.request(method, path, body, headers)
        answer = connection.getresponse()
        text = answer.read().decode()
        connection.close()
        kind = answer.headers.get("Content-Type", "")
        return answer.status, dict(answer.headers), json.loads(text) if text and "json" in kind else text

    def form(self, path, **fields):
        return self("POST", path, urlencode(fields), Content_Type="application/x-www-form-urlencoded")


def running(server):
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return Client(server.server_address[1])


@pytest.fixture
def web(db, monkeypatch):
    monkeypatch.setattr(oauth, "ITERATIONS", 1000)
    monkeypatch.setattr("time.sleep", lambda _s: None)
    auth = oauth.OAuth(":memory:", ISSUER, oauth.hash_passphrase("open sesame"))
    server = make_server(("127.0.0.1", 0), McpHandler, config=Config(data_dir=db.parent), oauth=auth)
    yield running(server)
    server.shutdown()


def register(web, **more):
    body = {"redirect_uris": [REDIRECT], "client_name": "<b>ChatGPT", "token_endpoint_auth_method": "none"} | more
    return web("POST", "/sternwarte/oauth/register", json.dumps(body))


def authorize(web, client_id, passphrase="open sesame", **more):
    query = {"client_id": client_id, "redirect_uri": REDIRECT, "response_type": "code", "state": "s1",
             "code_challenge": CHALLENGE, "code_challenge_method": "S256", "resource": ISSUER + "/mcp"} | more  # fmt: skip
    status, _, page = web("GET", "/sternwarte/oauth/authorize?" + urlencode(query, quote_via=quote))
    if status != 200:
        return status, None
    assert "<b>ChatGPT" not in page.replace("<b>&lt;b&gt;ChatGPT", "")
    blob = page.split('name="form" value="')[1].split('"')[0]
    status, headers, _ = web.form("/sternwarte/oauth/authorize", form=blob, passphrase=passphrase)
    return status, headers.get("Location")


def tokens(web):
    client = register(web)[2]["client_id"]
    _, target = authorize(web, client)
    query = parse_qs(urlsplit(target).query)
    assert query["state"] == ["s1"]
    fields = dict(grant_type="authorization_code", code=query["code"][0], client_id=client, redirect_uri=REDIRECT)
    return client, fields


def test_full_flow_from_discovery_to_briefing(web):
    status, headers, _ = web("POST", "/sternwarte/mcp", "{}")
    assert status == 401
    where = urlsplit(headers["WWW-Authenticate"].split('resource_metadata="')[1].split('"')[0]).path
    resource = web("GET", where)[2]
    assert resource["resource"] == ISSUER + "/mcp"
    meta = web("GET", "/.well-known/oauth-authorization-server/sternwarte")[2]
    assert meta["issuer"] == resource["authorization_servers"][0]
    _, fields = tokens(web)
    status, _, got = web.form("/sternwarte/oauth/token", **fields, code_verifier=VERIFIER)
    assert status == 200
    message = {"jsonrpc": "2.0", "id": 1, "method": "tools/call", "params": {"name": "daily_briefing"}}
    status, _, answer = web(
        "POST", "/sternwarte/mcp", json.dumps(message), Authorization="Bearer " + got["access_token"]
    )
    assert status == 200 and answer["result"]["structuredContent"]["totals"]["stars"] > 0
    assert web("POST", "/sternwarte/mcp", "{}", Authorization="Bearer " + got["refresh_token"])[0] == 401


def test_code_works_once_and_needs_the_verifier(web):
    _, fields = tokens(web)
    assert web.form("/sternwarte/oauth/token", **fields, code_verifier="wrong")[0] == 400
    assert web.form("/sternwarte/oauth/token", **fields, code_verifier=VERIFIER)[0] == 400


def test_reused_refresh_token_revokes_the_client(web):
    client, fields = tokens(web)
    first = web.form("/sternwarte/oauth/token", **fields, code_verifier=VERIFIER)[2]
    renew = dict(grant_type="refresh_token", client_id=client)
    second = web.form("/sternwarte/oauth/token", **renew, refresh_token=first["refresh_token"])
    assert second[0] == 200
    assert web.form("/sternwarte/oauth/token", **renew, refresh_token=first["refresh_token"])[0] == 400
    assert web("POST", "/sternwarte/mcp", "{}", Authorization="Bearer " + second[2]["access_token"])[0] == 401


def test_wrong_passphrase_gives_no_code_and_locks_after_five(web):
    client = register(web)[2]["client_id"]
    for _ in range(5):
        assert authorize(web, client, "wrong") == (200, None)
    assert authorize(web, client)[0] == 429


def test_secret_client_must_show_its_secret(web):
    data = register(web, token_endpoint_auth_method="client_secret_basic")[2]
    fields = dict(grant_type="refresh_token", refresh_token="x")
    assert web.form("/sternwarte/oauth/token", client_id=data["client_id"], client_secret="no", **fields)[0] == 401
    good = web.form(
        "/sternwarte/oauth/token", client_id=data["client_id"], client_secret=data["client_secret"], **fields
    )
    assert good[2]["error"] == "invalid_grant"


@pytest.mark.parametrize(
    "uri",
    ["http://chatgpt.com/x", "https://evil.com/chatgpt.com", "https://chatgpt.com.evil.com/", "https://evilchatgpt.com/",
     "https://chatgpt.com@evil.com/", "https://chatgpt.com:8443/", "https://chatgpt.com/#x", "javascript:alert(1)", 5],
)  # fmt: skip
def test_foreign_redirects_are_refused(web, uri):
    assert register(web, redirect_uris=[uri])[0] == 400


@pytest.mark.parametrize(
    "change",
    [{"code_challenge_method": "plain"}, {"redirect_uri": "https://chatgpt.com/other"}, {"resource": "https://x.org"}],
)
def test_bad_authorization_requests_show_no_form(web, change):
    assert authorize(web, register(web)[2]["client_id"], **change)[0] == 400


def test_public_port_serves_no_dashboard_and_limits_bodies(web):
    assert web("GET", "/api/dashboard.json")[0] == 404
    assert web("GET", "/sternwarte/")[0] == 404
    assert web("POST", "/sternwarte/oauth/register", "x" * 300_000)[0] == 413


def test_dashboard_serves_only_its_files_and_checks_logins(db):
    conf = Config(data_dir=db.parent, allowed_logins=frozenset({"me@example.org"}))
    server = make_server(("127.0.0.1", 0), DashboardHandler, config=conf)
    web = running(server)
    me = {"Tailscale-User-Login": "Me@example.org"}
    assert web("GET", "/")[0] == 403
    assert web("GET", "/", **me)[0] == 200
    assert web("GET", "/api/dashboard.json", **me)[2]["total"]["stars"] > 0
    for path in ("/../config.py", "/..%2fconfig.py", "/static/app.js", "/nope.js"):
        assert web("GET", path, **me)[0] == 404
    server.shutdown()
