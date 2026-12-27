"""Every source fails on its own, an answer of another form is an error, and stored figures survive both."""

import http.client
import json
import sqlite3
from datetime import timedelta

import pytest
from test_sternwarte import ATOM, NOW, FakeGitHub, ago, collect, config, history, pypi_web

from sternwarte import cli
from sternwarte.collect import Collector
from sternwarte.github import GitHub, GitHubError
from sternwarte.metrics import Metrics
from sternwarte.net import FetchError
from sternwarte.publications import feed_names
from sternwarte.store import Store

FEED = "https://blog.example/feed"
HN = "https://hn.algolia.com"


def errors(store):
    return {(r["repo"], r["part"]): r["error"] for r in store.rows("select * from sync where error is not null")}


@pytest.mark.parametrize(
    "error",
    [ConnectionResetError("gone"), http.client.IncompleteRead(b""), KeyError("x"), RecursionError(), TypeError("t")],
)
@pytest.mark.parametrize("part", ["releases", "issues", "history", "views", "clones", "referrers", "runs"])
def test_any_error_of_a_part_is_stored_with_its_type_and_the_others_go_on(part, error):
    store = Store(":memory:")
    web = {FEED: ATOM.encode()} | pypi_web(d1=(5, 2))
    failures = collect(store, web=web, settings={"feeds": (FEED,)}, **{part: error})
    assert len(failures) == 1
    (stored,) = errors(store).values()
    assert stored.startswith(type(error).__name__ + ":")
    assert store.rows("select title from publications") == [{"title": "On alpha"}]
    assert store.rows("select downloads from pypi") == [{"downloads": 7}]


@pytest.mark.parametrize(
    "body", [b"<html>down</html>", b"[]", b"null", b"{}", b'{"hits": null}', b'{"hits": [7]}', b"\xff"]
)
def test_an_unreadable_searched_service_costs_only_itself(body):
    store = Store(":memory:")
    web = {HN: body, "https://api.x.com": body, FEED: ATOM.encode()} | pypi_web(d1=(5, 2))
    collect(store, web=web, settings={"feeds": (FEED,), "x_token": "test"})
    assert set(errors(store)) == {("alpha", "hackernews"), ("alpha", "x")}
    assert store.rows("select title from publications") == [{"title": "On alpha"}]
    assert store.rows("select downloads from pypi") == [{"downloads": 7}]


def test_x_without_a_hit_is_no_failure():
    store = Store(":memory:")
    web = {"https://api.x.com": b'{"meta": {"result_count": 0}}'}
    assert collect(store, web=web, settings={"x_token": "test"}) == []


@pytest.mark.parametrize("body", [b"[]", b"{}", b"no json", b'{"info": null}'])
def test_an_unexpected_answer_of_pypi_is_not_taken_for_a_missing_package(body):
    store = Store(":memory:")
    collect(store, web={"https://pypi.org": body})
    assert list(errors(store)) == [("alpha", "pypi")]


def test_a_page_instead_of_a_feed_is_a_failure():
    store = Store(":memory:")
    collect(store, web={FEED: b"<html><body>gone</body></html>"}, settings={"feeds": (FEED,)})
    assert "neither RSS nor Atom" in errors(store)[("*", "feed blog.example")]


KEYED = "https://www.blog.example/PATHKEY/feed?key=QUERYKEY"


@pytest.mark.parametrize(
    "answer",
    [b"<html/>", b"no xml", b"<!DOCTYPE x>", FetchError(403, KEYED), FetchError(0, KEYED, "too many redirects")],
)
def test_a_key_in_the_address_of_a_feed_is_neither_logged_nor_stored(answer):
    store = Store(":memory:")
    failures = collect(store, web={KEYED: answer}, settings={"feeds": (KEYED,)})
    (line,) = failures
    assert line.startswith("*/feed blog.example: ")
    assert "KEY" not in line + "\n".join(store.db.iterdump())


@pytest.mark.parametrize("status", [404, 0])
def test_the_reason_a_feed_failed_is_still_named(status):
    store = Store(":memory:")
    (line,) = collect(store, web={KEYED: FetchError(status, KEYED, "why")}, settings={"feeds": (KEYED,)})
    assert f"HTTP {status} for feed blog.example: why" in line


def test_feeds_of_one_host_are_told_apart():
    addresses = ("https://a.example/1", "https://b.example/", "https://a.example/2", "http://[broken", "a.example/3")
    assert [name for name, _address in feed_names(addresses)] == [
        "feed a.example", "feed b.example", "feed a.example (2)", "feed without a host", "feed without a host (2)",
    ]  # fmt: skip


def test_addresses_stored_by_earlier_versions_leave_the_file(tmp_path):
    path = tmp_path / "s.db"
    with Store(path) as store:
        old = {"repo": "*", "part": f"feed {KEYED}", "last_try": ago(1), "error": f"HTTP 0 for {KEYED}: x"}
        store.upsert("sync", ("repo", "part"), [old, old | {"repo": "alpha", "part": "views", "error": None}])
        store.db.execute("pragma wal_checkpoint(truncate)")
        assert b"QUERYKEY" in path.read_bytes()
        collect(store, web={KEYED: ATOM.encode()}, settings={"feeds": (KEYED,)})
        parts = [r["part"] for r in store.rows("select part from sync")]
        assert "views" in parts and [p for p in parts if p.startswith("feed")] == ["feed blog.example"]
    assert b"KEY" not in b"".join(f.read_bytes() for f in tmp_path.iterdir() if f.is_file())


GOOD = {
    "views": {"views": [{"timestamp": ago(4), "count": 5, "uniques": 2}]},
    "referrers": [{"referrer": "news.example.org", "count": 4, "uniques": 3}],
    "releases": [{"tag_name": "v1", "published_at": ago(1), "draft": False, "prerelease": False,
                  "assets": [{"name": "a.zip", "download_count": 6}]}],
    "history": history(2, 1),
}  # fmt: skip
BAD = [
    ("views", {"message": "try later"}),
    ("views", {"views": [{"timestamp": ago(4), "count": None, "uniques": None}]}),
    ("views", {"views": [{"timestamp": ago(4), "count": "5", "uniques": "2"}]}),
    ("views", {"views": [{"timestamp": ago(4), "count": 0, "uniques": 0}]}),
    ("referrers", [{"referrer": {"no": "text"}, "count": 4, "uniques": 3}]),
    ("referrers", {"message": "try later"}),
    ("releases", [{"tag_name": "v1", "published_at": ago(1), "draft": False, "prerelease": False,
                   "assets": [{"name": "a.zip", "download_count": None}]}]),
    ("history", [{"week": 1797724800, "days": []}]),
    ("history", [{"week": 1797724800, "days": [None] * 7}]),
]  # fmt: skip


@pytest.mark.parametrize(("part", "bad"), BAD)
def test_stored_figures_survive_an_unexpected_answer(part, bad):
    def figures():
        tables = {"traffic": "count, uniques", "sources": "name, count", "releases": "downloads", "stars": "removed_at"}
        return {t: store.rows(f"select {c} from {t} order by 1, 2") if "," in c else store.rows(f"select {c} from {t}")
                for t, c in tables.items()}  # fmt: skip

    store = Store(":memory:")
    assert collect(store, **GOOD) == []
    before = figures()
    assert before["sources"] and before["releases"] and len(before["stars"]) == 2
    collect(store, **(GOOD | {part: bad}))
    assert figures() == before


def test_points_on_hacker_news_survive_an_answer_without_them():
    hit = {"objectID": "7", "title": "Show", "created_at": ago(3), "points": 9, "url": "https://github.com/me/alpha"}
    store = Store(":memory:")
    collect(store, web={HN: json.dumps({"hits": [hit]}).encode()})
    collect(store, NOW + timedelta(days=1), web={HN: json.dumps({"hits": [hit | {"points": None}]}).encode()})
    assert store.rows("select reach from publications") == [{"reach": 9}]


def test_downloads_without_any_answer_about_releases_are_unknown():
    store = Store(":memory:")
    collect(store, releases=GitHubError(502, "/x"))
    assert store.rows("select downloads from snapshots") == [{"downloads": None}]
    assert Metrics(store, NOW).dashboard()["downloads"] == []
    collect(store)
    assert store.rows("select downloads from snapshots") == [{"downloads": 0}]


def test_an_unreadable_list_of_repositories_hides_none_of_them():
    store = Store(":memory:")
    collect(store)
    broken = FakeGitHub()._repo("beta", stargazers_count=None)
    assert len(collect(store, repos=[FakeGitHub()._repo(), broken])) == 1
    assert store.rows("select name from repos where active=1") == [{"name": "alpha"}]
    collect(store, repos=[FakeGitHub()._repo("beta")])
    assert store.rows("select name from repos where active=1") == [{"name": "beta"}]


def test_pages_must_be_lists(monkeypatch):
    github = GitHub("test")
    monkeypatch.setattr(github, "get", lambda *_a: {"message": "try later"})
    with pytest.raises(GitHubError, match="expected a list"):
        github.pages("/repos/me/alpha/issues")


def test_a_failure_that_cannot_be_logged_does_not_stop_the_run(monkeypatch):
    store = Store(":memory:")
    real = store.upsert

    def upsert(table, key, rows):
        if table == "sync":
            raise sqlite3.OperationalError("disk full")
        real(table, key, rows)

    monkeypatch.setattr(store, "upsert", upsert)
    failures = Collector(config(), store, FakeGitHub(), NOW, lambda *_a: b'{"hits": []}', lambda _s: None).run()
    assert any("not logged" in f for f in failures)
    assert store.rows("select kind from traffic")


@pytest.mark.parametrize("breaks", [False, True])
def test_the_backup_is_written_even_after_a_failed_run(tmp_path, monkeypatch, breaks):
    def run(self):
        self.store.upsert("pypi", ("repo", "day"), [{"repo": "alpha", "day": "2026-12-01", "downloads": 4}])
        if breaks:
            raise RuntimeError("broken")
        return ["alpha/views: broken"]

    monkeypatch.setattr(Collector, "run", run)
    settings = config(data_dir=tmp_path)
    if breaks:
        with pytest.raises(RuntimeError):
            cli.collect(settings)
    else:
        assert cli.collect(settings) == 1
    (copy,) = (tmp_path / "backup").glob("sternwarte-*.db")
    with sqlite3.connect(copy) as db:
        assert db.execute("select downloads from pypi").fetchall() == [(4,)]


def test_a_failed_backup_is_reported_and_deletes_no_older_one(tmp_path, monkeypatch):
    folder = tmp_path / "backup"
    folder.mkdir()
    for day in range(1, 10):
        (folder / f"sternwarte-2026-11-0{day}.db").touch()

    def backup(*_a):
        raise OSError("disk full")

    monkeypatch.setattr(Collector, "run", lambda _self: [])
    monkeypatch.setattr(cli, "backup", backup)
    assert cli.collect(config(data_dir=tmp_path)) == 1
    assert len(list(folder.iterdir())) == 9
