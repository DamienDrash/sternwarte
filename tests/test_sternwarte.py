import base64
import hashlib
import http.client
import json
import threading
from datetime import UTC, datetime, timedelta
from urllib.parse import parse_qs, quote, urlencode, urlsplit

import pytest

from sternwarte import cli, demo, mcp, oauth
from sternwarte.collect import Collector, counts_as_download, github_day, iso
from sternwarte.config import Config
from sternwarte.github import GitHubError
from sternwarte.metrics import Metrics, clean
from sternwarte.publications import Publications, date_from_url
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
        if path.startswith("/search/"):
            return {"items": self.answers.get("pulls" if "/issues" in path else "code", [])}
        if path in self.answers.get("lists", {}):
            return self.answers["lists"][path]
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


def collect(store, now=NOW, web=None, settings=None, **answers):
    """`web` maps the start of an address to the answer of a service other than GitHub, or to an error."""

    def get(url, _bearer=""):
        found = next((body for start, body in (web or {}).items() if url.startswith(start)), None)
        if found is None and "pypi" in url:
            raise GitHubError(404, url)
        if isinstance(found, Exception):
            raise found
        return b'{"hits": []}' if found is None else found

    github = FakeGitHub(**answers)
    return Collector(config(**(settings or {})), store, github, now, get, lambda _seconds: None).run()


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
    assert not counts_as_download("app-1.0-x86_64.AppImage.zsync")


def test_downloads_leave_out_the_files_beside_the_packages():
    """Nine fetched files, three of them packages."""
    names = {"a.cdx.json": 1, "a.intoto.jsonl": 3, "a-py3-none-any.whl": 1, "a.tar.gz": 2, "SHA256SUMS": 2}
    release = {
        "tag_name": "v1", "published_at": ago(1), "draft": False, "prerelease": False,
        "assets": [{"name": n, "download_count": c} for n, c in names.items()],
    }  # fmt: skip
    store = Store(":memory:")
    collect(store, releases=[release])
    assert Metrics(store, NOW).summary("alpha")["downloads"] == 3
    assert "checksums" in mcp.INSTRUCTIONS


def test_the_change_of_all_is_unknown_while_one_repository_is_unknown():
    store = Store(":memory:")
    collect(store)
    store.run("delete from snapshots")
    store.run("update repos set created_at=? where name='alpha'", ago(3))
    store.upsert("repos", ("name",), [{"name": "old", "slot": 2, "created_at": ago(900)}])
    names = ["alpha", "old"]
    for name in names:
        store.upsert("snapshots", ("repo", "day"), [{"repo": name, "day": ago(0)[:10], "downloads": 5}])
    m = Metrics(store, NOW)
    assert m.snapshot_delta("downloads", 7, "alpha") == 5
    assert m.snapshot_delta("downloads", 7, "old") is None
    assert m.snapshot_delta("downloads", 7) is None
    for name in names:
        store.upsert("snapshots", ("repo", "day"), [{"repo": name, "day": ago(8)[:10], "downloads": 1}])
    assert m.snapshot_delta("downloads", 7) == 4 * len(names)


def test_unknown_traffic_is_none_and_not_zero():
    store = Store(":memory:")
    collect(store)
    store.run("delete from traffic")
    s = Metrics(store, NOW).summary()
    assert s["visitors"] == {"last7": None, "previous7": None}
    assert s["conversion14"] is None


def listed(store, name="alpha", **more):
    """A repository as the list of repositories alone leaves it: GitHub has not been asked about anything else yet."""
    row = {"name": name, "slot": store.slot_for(name), "created_at": ago(400), "url": f"https://example.org/{name}"}
    store.upsert("repos", ("name",), [row | more])


def test_figures_github_never_answered_about_are_unknown_in_the_summary():
    store = Store(":memory:")
    listed(store)
    s = Metrics(store, NOW).summary()
    assert (s["downloads"], s["open_issues"], s["open_prs"], s["watchers"]) == (None, None, None, None)
    assert Metrics(store, NOW).summary("alpha")["downloads"] is None
    ok = {"last_ok": iso(NOW), "last_try": iso(NOW), "error": None}
    store.upsert("sync", ("repo", "part"), [{"repo": "alpha", "part": "releases", **ok}])
    store.run("update repos set open_issues=0, open_prs=2, watchers=0")
    s = Metrics(store, NOW).summary()
    assert (s["downloads"], s["open_issues"], s["open_prs"], s["watchers"]) == (0, 0, 2, 0)


def test_a_sum_is_unknown_while_one_repository_is_unknown():
    store = Store(":memory:")
    listed(store, "alpha", open_issues=3, watchers=1)
    listed(store, "beta")
    m = Metrics(store, NOW)
    assert m.summary("alpha")["open_issues"] == 3
    assert m.summary()["open_issues"] is None and m.summary()["watchers"] is None


def test_assistants_get_null_and_not_zero_for_unknown_figures(tmp_path):
    path = tmp_path / "sternwarte.db"
    with Store(path) as store:
        listed(store)
    answer = json.dumps(call(path, "list_repositories")["structuredContent"])
    assert answer.count('"downloads": null') == 1 and '"open_issues": 0' not in answer
    assert "null means unknown" in mcp.INSTRUCTIONS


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


# ---- publications ----------------------------------------------------------------------------------------


def test_the_first_sighting_of_a_publication_is_kept():
    store = Store(":memory:")
    listed(store)
    earlier = NOW - timedelta(days=2)
    Publications(config(), store, None, earlier, None).add("alpha", "https://blog.example/post", title="A post")
    Publications(config(), store, None, NOW, None).add("alpha", "https://blog.example/post", title="A post")
    assert store.rows("select found_at from publications") == [{"found_at": iso(earlier)}]


def listing(name, stars=500, **more):
    return {f"/repos/{name}": {"full_name": name, "html_url": f"https://github.com/{name}", "private": False, "fork": False,
                               "stargazers_count": stars, "homepage": "", "owner": {"login": name.split("/")[0]}} | more}  # fmt: skip


def pull(name, merged, closed=None):
    return {"repository_url": f"https://api.github.com/repos/{name}", "closed_at": closed or merged,
            "pull_request": {"merged_at": merged}}  # fmt: skip


def published(store):
    return {p["title"]: p for p in store.rows("select * from publications")}


def test_lists_are_dated_by_the_merged_pull_request_and_small_ones_are_left_out():
    store = Store(":memory:")
    lists = listing("a/awesome") | listing("b/dump", stars=2) | listing("c/refused") | listing("d/old")
    code = [{"repository": {"full_name": n}} for n in ("a/awesome", "b/dump", "d/old")]
    pulls = [pull("a/awesome", ago(5)), pull("c/refused", None, ago(4))]
    assert collect(store, lists=lists, code=code, pulls=pulls) == []
    found = published(store)
    assert set(found) == {"a/awesome", "d/old"}
    assert (found["a/awesome"]["published_at"], found["a/awesome"]["dated"]) == (ago(5), "exact")
    assert (found["d/old"]["published_at"], found["d/old"]["dated"]) == (None, "unknown")


def test_an_entry_without_a_pull_request_is_dated_by_the_commit_that_brought_it():
    def version(text):
        return {"content": base64.b64encode(text.encode()).decode()}

    commits = [{"sha": str(n), "commit": {"committer": {"date": ago(n)}}} for n in range(1, 10)]  # newest first
    lists = listing("a/awesome")
    for n in range(1, 10):
        text = "https://github.com/ME/alpha" if n <= 6 else "nothing yet"
        lists[f"/repos/a/awesome/contents/my%20list.md?ref={n}"] = version(text)
    store = Store(":memory:")
    code = [{"repository": {"full_name": "a/awesome"}, "path": "my list.md"}]
    collect(store, lists=lists, code=code, commits=commits)
    assert (published(store)["a/awesome"]["published_at"], published(store)["a/awesome"]["dated"]) == (ago(6), "exact")


def test_an_entry_that_appears_later_is_dated_by_the_day_it_was_first_seen():
    store = Store(":memory:")
    collect(store)
    late = {"lists": listing("a/awesome"), "code": [{"repository": {"full_name": "a/awesome"}}]}
    collect(store, NOW + timedelta(hours=6), **late)
    assert published(store) == {}  # each source is asked at most once a day
    collect(store, NOW + timedelta(days=1), **late)
    collect(store, NOW + timedelta(days=2), **late)
    assert published(store)["a/awesome"]["published_at"] == iso(NOW + timedelta(days=1))


def test_hacker_news_counts_only_real_mentions():
    hit = {"objectID": "7", "title": "Show HN", "created_at": ago(3), "points": 9, "num_comments": 2}
    hits = [
        hit | {"url": "https://github.com/me/alpha"},
        hit | {"objectID": "8", "title": "Alphabet", "url": "https://x.org"},
    ]
    store = Store(":memory:")
    collect(store, web={"https://hn.algolia.com": json.dumps({"hits": hits}).encode()})
    assert [p["url"] for p in store.rows("select url from publications")] == ["https://news.ycombinator.com/item?id=7"]


RSS = """<rss><channel><item><title>On alpha</title><link>https://blog.example/a</link>
<pubDate>Sat, 19 Dec 2026 10:00:00 +0100</pubDate><description>see github.com/me/alpha</description></item>
<item><title>Else</title><link>https://blog.example/b</link><pubDate>Sat, 19 Dec 2026 10:00:00 +0100</pubDate></item></channel></rss>"""
ATOM = """<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>On alpha</title><published>2026-12-19T09:00:00Z</published>
<link rel="alternate" href="https://blog.example/a"/><content>https://github.com/me/alpha</content></entry></feed>"""


@pytest.mark.parametrize("feed", [RSS, ATOM])
def test_feeds(feed):
    store = Store(":memory:")
    address = "https://blog.example/feed"
    assert collect(store, web={address: feed.encode()}, settings={"feeds": (address,)}) == []
    assert published(store)["On alpha"]["published_at"] == "2026-12-19T09:00:00Z"
    assert len(published(store)) == 1


def test_a_feed_with_entities_is_refused_and_costs_nothing_else():
    store = Store(":memory:")
    address = "https://blog.example/feed"
    bomb = b'<!DOCTYPE x [<!ENTITY a "aaaa">]><rss/>'
    failures = collect(store, web={address: bomb}, settings={"feeds": (address,)}, stars=[])
    assert len(failures) == 1
    assert store.rows("select name from repos where active=1")


def test_referrers_become_publications_but_search_engines_and_own_pages_do_not():
    names = ["github.com", "Google", "google.com", "me.github.io", "chatgpt.com", "forum.example.org", "t.co"]
    store = Store(":memory:")
    collect(store, referrers=[{"referrer": n, "count": 4, "uniques": 3} for n in names])
    assert {p["source"] for p in store.rows("select source from publications")} == {"website", "x"}
    assert "forum.example.org" in published(store)
    collect(store, NOW + timedelta(days=1), referrers=[{"referrer": "news.example.org", "count": 4, "uniques": 3}])
    assert published(store)["news.example.org"]["published_at"] == "2026-12-23T00:00:00Z"


def x_answer(*posts, users=(("7", "someone"),)):
    data = [
        {"id": str(number), "text": text, "created_at": ago(1), "author_id": "7",
         "public_metrics": {"impression_count": reach, "reply_count": 2}}
        for number, text, reach in posts
    ]  # fmt: skip
    found = {"data": data, "includes": {"users": [{"id": i, "username": n} for i, n in users]}}
    return {"https://api.x.com/": json.dumps(found).encode()}


def test_posts_on_x_need_a_token_and_carry_their_date():
    store = Store(":memory:")
    collect(store, web=x_answer((1870000000000000000, "look", 70)))
    assert published(store) == {}
    collect(store, web=x_answer((1870000000000000000, "look", 70)), settings={"x_token": "test"})
    post = published(store)["look"]
    assert (post["reach"], post["comments"], post["author"]) == (70, 2, "someone")
    assert post["url"] == "https://x.com/someone/status/1870000000000000000"
    assert Metrics(store, NOW).impact()[0]["author"] == "someone"
    assert date_from_url("https://x.com/a/status/1870000000000000000")[:10] == "2024-12-20"
    assert date_from_url("https://example.org/status/1870000000000000000") is None


def test_the_reach_of_a_post_is_measured_again_and_a_new_name_makes_no_second_one():
    store, settings = Store(":memory:"), {"x_token": "test"}
    collect(store, web=x_answer((1870000000000000000, "look", 70)), settings=settings)
    renamed = x_answer((1870000000000000000, "look", 9000), users=(("7", "renamed"),))
    collect(store, NOW + timedelta(days=1), web=renamed, settings=settings)
    (post,) = store.rows("select * from publications where source='x'")
    assert (post["reach"], post["author"]) == (9000, "renamed")
    assert post["found_at"] == iso(NOW)


def test_a_post_without_a_usable_name_is_kept_and_no_name_reaches_an_address():
    store = Store(":memory:")
    web = x_answer((1870000000000000000, "look", 70), users=(("7", "../evil?x="),))
    collect(store, web=web, settings={"x_token": "test"})
    (post,) = store.rows("select * from publications where source='x'")
    assert (post["url"], post["author"]) == ("https://x.com/i/status/1870000000000000000", None)


def test_found_posts_take_the_place_of_the_bare_referrer():
    store = Store(":memory:")
    row = {"referrers": [{"referrer": "t.co", "count": 9, "uniques": 8}]}
    collect(store, web={}, **row)
    assert [p["title"] for p in store.rows("select title from publications where source='x'")] == ["X"]
    collect(
        store,
        NOW + timedelta(days=1),
        web=x_answer((1870000000000000000, "look", 70)),
        settings={"x_token": "t"},
        **row,
    )
    assert [p["title"] for p in store.rows("select title from publications where source='x'")] == ["look"]


def measured(before, after, *, release=None):
    """A publication ten days ago with this many visitors a day before and after it."""
    store = Store(":memory:")
    collect(store, repos=[FakeGitHub()._repo(created_at=ago(40))])
    days = [(NOW - timedelta(days=n)).strftime("%Y-%m-%d") for n in range(17, 0, -1)]
    store.upsert("traffic", ("repo", "kind", "day"), [
        {"repo": "alpha", "kind": "views", "day": d, "count": 99, "uniques": before if i < 7 else after} for i, d in enumerate(days)
    ])  # fmt: skip
    store.upsert("publications", ("repo", "url"), [
        {"repo": "alpha", "url": "https://e.org/", "source": "website", "title": "T", "published_at": ago(10), "dated": "exact",
         "reach": None, "comments": None, "site": "", "origin": "auto"}])  # fmt: skip
    if release:
        store.upsert("releases", ("repo", "tag"), [{"repo": "alpha", "tag": "v1", "published_at": ago(release), "downloads": 0, "prerelease": 0}])  # fmt: skip
    return Metrics(store, NOW)


@pytest.mark.parametrize(
    ("before", "after", "release", "verdict"),
    [(5, 20, None, "clear"), (5, 20, 9, "shared"), (5, 20, 5, "shared"), (5, 20, 20, "clear"), (20, 22, None, "none"), (20, 5, None, "none"), (0, 1, None, "none")],
)  # fmt: skip
def test_influence_compares_the_weeks_before_and_after(before, after, release, verdict):
    metrics = measured(before, after, release=release)
    found = metrics.impact()[0]
    assert found["verdict"] == verdict
    assert found["visitors"]["extra"] == 7 * (after - before)


@pytest.mark.parametrize(("sent", "recommended"), [(None, False), (1, False), (60, True)])
def test_a_channel_is_recommended_only_if_it_sent_the_visitors(sent, recommended):
    metrics = measured(5, 20)
    metrics.publications[0]["site"] = "e.org"
    if sent:
        row = {
            "repo": "alpha",
            "kind": "referrer",
            "day": "2026-12-22",
            "name": "e.org",
            "count": sent,
            "uniques": sent,
        }
        metrics.store.upsert("sources", ("repo", "kind", "day", "name"), [row])
    assert ("publication_worked" in {a["rule"] for a in metrics.alerts()}) is recommended


def test_unknown_days_give_no_verdict():
    metrics = measured(5, 20)
    metrics.traffic = [t for t in metrics.traffic if t["day"] > ago(10)[:10]]
    found = metrics.impact()[0]
    assert found["visitors"] is None
    assert found["verdict"] == "none"  # stars are known: there were none before and none after


def test_publication_command(tmp_path, monkeypatch):
    monkeypatch.setenv("STERNWARTE_OWNER", "me")
    monkeypatch.setenv("STERNWARTE_DATA", str(tmp_path))
    with Store(tmp_path / "sternwarte.db") as store:
        collect(store)

    def run(*args):
        monkeypatch.setattr("sys.argv", ["sternwarte", "publication", *args])
        cli.main()
        with Store(tmp_path / "sternwarte.db") as store:
            return store.rows("select title, published_at, origin from publications")

    with pytest.raises(SystemExit):
        run("alpha", "https://blog.example/a")
    with pytest.raises(SystemExit):
        run("alpha", "javascript:alert(1)", "--date", "2026-12-01")
    row = {"title": "Post", "published_at": "2026-12-01T12:00:00Z", "origin": "manual"}
    assert run("Alpha", "https://blog.example/a", "--date", "2026-12-01", "--title", "Post") == [row]
    assert run("alpha", "https://blog.example/a", "--remove") == []


def pypi_web(link="https://github.com/me/alpha", **days):
    """Answers of PyPI and PyPIStats; `days` maps d<days ago> to (without, with) an operating system."""
    data = [
        {"category": c, "date": ago(int(k[1:]))[:10], "downloads": n}
        for k, pair in days.items()
        for c, n in zip(("null", "Darwin"), pair, strict=True)
    ]
    return {
        "https://pypi.org/pypi/alpha/json": json.dumps({"info": {"project_urls": {"Source": link}}}).encode(),
        "https://pypistats.org/api/packages/alpha/system": json.dumps({"data": data}).encode(),
    }


def test_pypi_downloads_are_summed_apart_from_release_downloads():
    store = Store(":memory:")
    assert collect(store, web=pypi_web(d1=(5, 2), d7=(1, 1), d8=(4, 0), d14=(3, 1), d31=(100, 100))) == []
    s = Metrics(store, NOW).summary("alpha")
    assert s["pypi"] == {
        "until": ago(1)[:10], "last7": 9, "previous7": 8, "last30": 17, "last30_with_system": 4,
    }  # fmt: skip
    assert s["downloads"] == 0
    assert Metrics(store, NOW).summary()["pypi"] == s["pypi"]


def test_pypi_history_survives_and_short_history_is_not_compared():
    store = Store(":memory:")
    collect(store, web=pypi_web(d3=(5, 2)))
    assert Metrics(store, NOW).summary()["pypi"]["previous7"] is None
    collect(store, web=pypi_web(d3=(50, 2)))  # asked again only after 20 hours
    assert Metrics(store, NOW).summary()["pypi"]["last7"] == 7
    collect(store, now=NOW + timedelta(days=1), web=pypi_web(d1=(1, 0)))
    assert len(store.rows("select day from pypi")) == 2


@pytest.mark.parametrize(
    "link", ["https://github.com/other/alpha", "https://github.com/me/alphabet", "https://evil.example/me/alpha", None]
)
def test_a_foreign_package_of_the_same_name_does_not_count(link):
    store = Store(":memory:")
    assert collect(store, web=pypi_web(link, d1=(5, 2))) == []
    assert Metrics(store, NOW).summary()["pypi"] is None


def test_private_names_are_never_sent_to_pypi():
    asked = []

    def get(url, _bearer=""):
        asked.append(url)
        return b'{"hits": []}'

    settings = config(include_private=True)
    Collector(settings, Store(":memory:"), FakeGitHub(), NOW, get, lambda _seconds: None).run()
    assert any("pypi.org/pypi/alpha/" in url for url in asked)
    assert not any("pypi" in url and "secret" in url for url in asked)


def test_pypi_missing_package_is_no_failure_but_an_outage_is():
    def answers(status):
        def get(url, _bearer=""):
            if "pypi" in url:
                raise GitHubError(status, url)
            return b'{"hits": []}'

        return Collector(config(), Store(":memory:"), FakeGitHub(), NOW, get, lambda _seconds: None).run()

    assert answers(404) == []
    assert [f.split(":")[0] for f in answers(429)] == ["alpha/pypi"]
