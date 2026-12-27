"""What the page is told: unknown stays unknown, every judgement has the day from which it held, and a jump is
found by one rule."""

import json
from datetime import timedelta

import cases
import pytest
from test_sternwarte import NOW, ago, collect

from sternwarte.collect import iso
from sternwarte.instrument import event, jumps, payload, sources
from sternwarte.metrics import Metrics, precision
from sternwarte.store import Store

DAY = timedelta(days=1)
OK = {"last_ok": iso(NOW), "last_try": iso(NOW), "error": None}


def repo(store, name="alpha", days=400, **more):
    row = {"name": name, "slot": store.slot_for(name), "created_at": ago(days), "url": f"https://example.org/{name}"}
    store.upsert("repos", ("name",), [row | more])


def stars(store, name, moments, nameless=False):
    """`moments` are days ago; with a second value the hour of that day."""
    rows = []
    for i, back in enumerate(moments):
        at = (
            NOW - back * DAY
            if not isinstance(back, tuple)
            else (NOW - back[0] * DAY).replace(hour=back[1], minute=i % 60)
        )
        rows.append({"repo": name, "login": f"?{i}" if nameless else f"u{i}", "starred_at": iso(at)})
    store.upsert("stars", ("repo", "login"), rows)


def visitors(store, name, per_day, last=1):
    """`per_day` ends `last` days ago, one figure a day; None leaves a day out."""
    rows = [
        {"repo": name, "kind": "views", "day": ago(last + len(per_day) - 1 - i)[:10], "count": 2 * n, "uniques": n}
        for i, n in enumerate(per_day)
        if n is not None
    ]
    store.upsert("traffic", ("repo", "kind", "day"), rows)


def publication(store, name="alpha", days=5.0, url="https://blog.example/post", **more):
    at = None if days is None else ago(days)
    row = {"repo": name, "url": url, "source": "website", "title": "A post", "published_at": at, "dated": "exact",
           "reach": None, "comments": None, "site": "blog.example", "origin": "auto", "found_at": at}  # fmt: skip
    store.upsert("publications", ("repo", "url"), [row | more])


# ---- unknown is never zero -------------------------------------------------------------------------------


def test_the_page_gets_unknown_figures_as_null():
    store = Store(":memory:")
    repo(store, private=1)
    data = payload(Metrics(store, NOW))
    assert data["total"]["downloads"] is None and data["repos"][0]["summary"]["watchers"] is None
    assert data["repos"][0]["private"] is True
    assert data["event"] is None and data["jumps"] == [] and data["publications"] == []
    assert [s["state"] for s in data["sources"]] == ["never"] * 6


def test_a_fresh_installation_without_any_repository_has_a_payload():
    data = payload(Metrics(Store(":memory:"), NOW))
    assert data["repos"] == [] and data["stars"] == [] and data["total"]["stars"] == 0
    assert data["total"]["visitors"] == {"last7": None, "previous7": None}
    assert {a["rule"] for a in data["alerts"]} == {"collector_down", "traffic_never"}


# ---- how well the moment of a star is known ----------------------------------------------------------------


def test_only_a_named_star_has_an_exact_time():
    assert precision({"login": "octocat", "starred_at": "2026-12-20T09:12:44Z"}) == "exact"
    assert precision({"login": "?2026-12-20#0", "starred_at": "2026-12-20T20:00:00Z"}) == "day"
    assert precision({"login": "?2026-12-20#1", "starred_at": "2026-12-20T14:03:10Z"}) == "seen"


def test_the_collector_stores_what_precision_reads():
    """An older star of the history is put at noon Pacific time, one of today at the moment of the collection."""
    from test_sternwarte import history

    store = Store(":memory:")
    assert collect(store, history=history(3, 0)) == []
    found = {precision(s) for s in store.rows("select * from stars")}
    assert found == {"day", "seen"}
    assert {s["precision"] for s in payload(Metrics(store, NOW))["stars"]} == {"day", "seen"}


# ---- the verdict on a publication, day by day ------------------------------------------------------------


def test_the_verdict_grows_with_the_days_known_and_ends_as_the_verdict_of_today():
    store = Store(":memory:")
    repo(store)
    visitors(store, "alpha", [10] * 14 + [60] * 6)  # the rise begins six days ago
    publication(store, days=6.5)
    m = Metrics(store, NOW)
    (p,) = m.publications
    history = m.impact_history(p, [])
    assert [h["verdict"] for h in history][0] == "early"
    assert history[-1]["verdict"] == "clear" == m.impact()[0]["verdict"]
    assert history[-1]["visitors"] == m.impact()[0]["visitors"]
    assert [h["from"] for h in history] == sorted(h["from"] for h in history)
    # On its second day only the day before is complete: nothing after the publication is known yet.
    assert history[0]["series"]["visitors"][8:] == [None] * 7
    assert all(len(h["series"]["stars"]) == 15 for h in history)


def test_a_later_release_turns_a_clear_verdict_into_a_shared_one_from_its_day_on():
    store = Store(":memory:")
    repo(store)
    visitors(store, "alpha", [10] * 14 + [60] * 12)
    publication(store, days=12.5)
    store.upsert(
        "releases", ("repo", "tag"), [{"repo": "alpha", "tag": "v1", "published_at": ago(7.5), "downloads": 0}]
    )
    m = Metrics(store, NOW)
    history = m.impact_history(m.publications[0], m.events()["alpha"])
    verdicts = [(h["from"], h["verdict"]) for h in history]
    assert ("clear" in [v for _day, v in verdicts]) and verdicts[-1][1] == "shared"
    turned = next(day for day, v in verdicts if v == "shared")
    assert turned == ago(7.5)[:10]


def test_an_undated_publication_has_one_state_and_no_series():
    store = Store(":memory:")
    repo(store)
    publication(store, days=None, dated="unknown", found_at=ago(3))
    (p,) = payload(Metrics(store, NOW))["publications"]
    assert p["verdict"] == "undated" and p["found_at"] == ago(3)
    assert [h["verdict"] for h in p["history"]] == ["undated"] and p["history"][0]["series"] is None


def test_strangers_texts_reach_the_page_as_one_bounded_line():
    store = Store(":memory:")
    repo(store, description="x" * 500)
    publication(store, title="<img src=x onerror=alert(1)>\n\u202e" + "y" * 300, site="evil.example\n" + "z" * 200)
    data = payload(Metrics(store, NOW))
    (p,) = data["publications"]
    assert "\n" not in p["title"] and "\u202e" not in p["title"] and len(p["title"]) <= 100
    assert "\n" not in p["site"] and len(p["site"]) <= 80
    assert len(data["repos"][0]["description"]) <= 200


# ---- jumps -----------------------------------------------------------------------------------------------


def jump_store(today=8, usual=()):
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [*usual, *[(2, 9)] * today])
    return store


def test_a_day_stands_out_with_five_stars_and_as_many_as_a_usual_week():
    assert jumps(Metrics(jump_store(4), NOW)) == []
    (found,) = jumps(Metrics(jump_store(5), NOW))
    assert (found["repo"], found["stars"], found["peak"], found["peak_day"]) == ("alpha", 5, 5, ago(2)[:10])
    assert found["usual_per_week"] == 1.0 and found["before"] == 0
    # Eight stars a week have been usual for two months: six on one day are nothing special then.
    busy = [d + 0.1 * k for d in range(5, 61) for k in range(1 if d % 7 else 2)]
    assert jumps(Metrics(jump_store(6, busy), NOW)) == []
    assert len(jumps(Metrics(jump_store(9, busy), NOW))) == 1


def test_neighbouring_days_are_one_jump():
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [(4, 9)] * 6 + [(3, 9)] * 7 + [(40, 9)] * 5)
    old, new = jumps(Metrics(store, NOW))
    assert (old["stars"], old["from"], old["to"]) == (5, ago(40)[:10], ago(40)[:10])
    assert (new["stars"], new["from"], new["to"], new["peak_day"], new["before"]) == (
        13,
        ago(4)[:10],
        ago(3)[:10],
        ago(3)[:10],
        5,
    )


def test_the_close_up_needs_a_recent_jump_with_known_times():
    m = Metrics(jump_store(6), NOW)
    found = event(m, jumps(m))
    assert (found["repo"], found["stars"], found["without_time"], found["before"]) == ("alpha", 6, 0, 0)
    assert found["candidates"] == []
    # The same stars from a read-only token: only their day is known, so no hour can be shown.
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [2] * 6, nameless=True)
    store.run("update stars set starred_at = substr(starred_at, 1, 11) || '20:00:00Z'")
    m = Metrics(store, NOW)
    assert len(jumps(m)) == 1 and event(m, jumps(m)) is None
    # An old jump stays a mark in the galaxy.
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [(20, 9)] * 6)
    m = Metrics(store, NOW)
    assert len(jumps(m)) == 1 and event(m, jumps(m)) is None


def test_a_jump_names_its_likeliest_post_even_with_a_read_only_token():
    """Stars without a name were seen by a collection; that is enough to say what was recorded before and after."""
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [(3, 8)] * 5 + [(2, 15)] * 9 + [(1, 12)] * 6, nameless=True)
    at = iso((NOW - 2 * DAY).replace(hour=11, minute=36))
    late = iso((NOW - DAY).replace(hour=11))
    more = {"source": "x", "site": "t.co", "dated": "exact"}
    publication(store, url="https://x.com/a/status/1", published_at=at, reach=500, author="a", **more)
    publication(store, url="https://x.com/b/status/2", published_at=late, reach=90000, author="b", **more)
    m = Metrics(store, NOW)
    (jump,) = jumps(m)
    assert event(m, [jump]) is None
    first, second = jump["candidates"]
    assert (first["author"], first["stars_before"], first["stars_after"]) == ("a", 5, 15)
    assert first["stages"][-1]["stage"] == "probable"
    # It reached more people, but most stars were already there.
    assert second["author"] == "b" and second["stages"][-1]["stage"] == "possible"


@pytest.mark.parametrize(
    ("through_x", "through_list", "stage"), [(101, 0, "possible"), (101, 120, "probable"), (9, 0, "probable")]
)
def test_no_publication_is_probable_while_an_unknown_post_sent_more(through_x, through_list, stage):
    """X without a token: the visitors are known, the post and its time are not."""
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [(2, 15)] * 9 + [(1, 12)] * 6, nameless=True)
    visitors(store, "alpha", [900] * 14)
    publication(store, days=3, source="github", site="list.example", title="a/list")
    publication(store, days=1, url="https://t.co/", source="x", site="t.co", title="X", dated="seen")
    store.upsert("sources", ("repo", "kind", "day", "name"), [
        {"repo": "alpha", "kind": "referrer", "day": NOW.date().isoformat(), "name": n, "count": u, "uniques": u}
        for n, u in (("t.co", through_x), ("list.example", through_list)) if u
    ])  # fmt: skip
    (jump,) = jumps(Metrics(store, NOW))
    assert jump["candidates"][0]["title"] == "a/list" and jump["candidates"][0]["stages"][0]["stage"] == stage
    channel = {"source": "x", "site": "t.co", "visitors_sent_14d": 101} if stage == "possible" else None
    assert jump["undated_channel"] == channel


def test_a_star_with_only_a_day_is_neither_before_nor_after_a_post_of_that_day():
    store = Store(":memory:")
    repo(store)
    stars(store, "alpha", [2] * 6, nameless=True)
    store.run("update stars set starred_at = substr(starred_at, 1, 11) || '20:00:00Z'")
    publication(store, published_at=iso((NOW - 2 * DAY).replace(hour=15)))
    ((candidate,),) = [j["candidates"] for j in jumps(Metrics(store, NOW))]
    assert (candidate["stars_before"], candidate["stars_after"]) == (0, 0)
    assert candidate["stages"][0]["stage"] == "possible"


def test_candidates_are_staged_by_what_is_known_and_never_confirmed():
    store = jump_store(8)
    day = NOW - 2 * DAY
    post = iso(day.replace(hour=9, minute=3))  # after three of the eight stars
    publication(
        store, url="https://news.example/1", published_at=post, found_at=iso(day.replace(hour=11)), site="news.example"
    )
    publication(
        store, url="https://late.example/2", published_at=iso(day.replace(hour=9, minute=6)), found_at=None, site=""
    )
    publication(store, url="https://old.example/3", days=9)
    m = Metrics(store, NOW)
    first, second = event(m, jumps(m))["candidates"]
    assert (first["stars_before"], first["stars_after"]) == (3, 5)
    assert first["stages"] == [{"from": iso(day.replace(hour=11)), "stage": "probable"}]
    assert second["stages"][0]["stage"] == "possible" and second["found_at"] is None
    # The site of the first one also sent a fair share of the visitors: from the day that list was fetched.
    visitors(store, "alpha", [5, 40], last=1)
    row = {"repo": "alpha", "kind": "referrer", "day": ago(0)[:10], "name": "news.example", "count": 30, "uniques": 20}
    store.upsert("sources", ("repo", "kind", "day", "name"), [row])
    store.upsert("sync", ("repo", "part"), [{"repo": "alpha", "part": "sources", **OK}])
    m = Metrics(store, NOW)
    first = event(m, jumps(m))["candidates"][0]
    assert first["url"] == "https://news.example/1" and (first["visitors_sent_14d"], first["visitors_14d"]) == (20, 45)
    assert first["stages"][-1] == {"from": iso(NOW), "stage": "supported"}
    assert {s["stage"] for c in event(m, jumps(m))["candidates"] for s in c["stages"]} <= {
        "possible",
        "probable",
        "supported",
    }


# ---- sources ---------------------------------------------------------------------------------------------


def test_the_state_of_the_sources_names_the_kind_of_error_only():
    store = Store(":memory:")
    repo(store)
    rows = [
        {"repo": "alpha", "part": "stars", **OK},
        {"repo": "alpha", "part": "views", "last_ok": ago(3), "last_try": ago(3), "error": None},
        {"repo": "alpha", "part": "pypi", "last_ok": ago(4), "last_try": ago(0),
         "error": "FetchError: https://pypistats.org/api/packages/alpha/system answered 503"},
    ]  # fmt: skip
    store.upsert("sync", ("repo", "part"), rows)
    found = {s["name"]: s for s in sources(Metrics(store, NOW))}
    assert {name: s["state"] for name, s in found.items()} == {
        "stars": "fresh", "traffic": "stale", "releases": "never", "issues": "never", "publications": "never",
        "pypi": "failing",
    }  # fmt: skip
    assert found["pypi"]["errors"] == ["FetchError"] and found["pypi"]["failing"] == ["alpha"]
    assert found["pypi"]["failing_since"] == ago(4) and "pypistats" not in json.dumps(found)


# ---- the edges -------------------------------------------------------------------------------------------


@pytest.mark.parametrize("name", list(cases.CASES))
def test_every_edge_case_has_a_payload_the_page_can_read(name):
    data = cases.shown(name)
    text = json.dumps(data)
    assert json.loads(text)["generated_at"].endswith("Z")
    assert all(s["precision"] in ("exact", "seen", "day") for s in data["stars"])
    assert all(p["history"] and p["history"][-1]["verdict"] == p["verdict"] for p in data["publications"])
    assert len(data["sources"]) == 6 and "NaN" not in text and "Infinity" not in text


def test_edge_cases_say_what_is_unknown():
    assert cases.shown("empty")["repos"] == []
    fresh = cases.shown("fresh")
    assert fresh["traffic"] == [] and fresh["total"]["visitors"]["last7"] is None and fresh["total"]["watchers"] is None
    assert {s["precision"] for s in fresh["stars"]} == {"day"} and fresh["event"] is None
    assert {s["name"]: s["state"] for s in fresh["sources"]}["traffic"] == "never"
    assert cases.shown("no-stars")["total"]["stars"] == 0 and cases.shown("no-stars")["stars"] == []
    assert len(cases.shown("forty")["repos"]) == 40
    assert cases.shown("many")["total"]["stars"] == 10_000
    assert max(len(r["name"]) for r in cases.shown("long-names")["repos"]) == 100
    days = {t["day"] for t in cases.shown("gaps")["traffic"] if t["repo"] == "holes"}
    assert len(days) == 90 - 24
    failing = cases.shown("failing")
    assert {s["state"] for s in failing["sources"]} == {"failing", "never"} and failing["sources"][0]["errors"] == [
        "GitHubError"
    ]
    assert "Bad credentials" not in json.dumps(failing["sources"])
    assert [r["private"] for r in cases.shown("private")["repos"]] == [False, True, True]


def test_at_midnight_a_star_belongs_to_the_day_it_was_given():
    data = cases.shown("midnight")
    assert data["generated_at"] == "2026-12-22T00:00:00Z" and data["window_end"] == "2026-12-21"
    given = {s["at"] for s in data["stars"]}
    assert {"2026-12-21T23:59:59Z", "2026-12-22T00:00:00Z", "2026-12-21T16:00:00Z"} <= given
    assert data["total"]["stars_24h"] >= 3


def test_hostile_titles_and_addresses_arrive_as_data():
    """The page escapes them and links only http and https; here they must simply not be lost or changed into markup."""
    titles = {p["url"]: p["title"] for p in cases.shown("long-names")["publications"]}
    assert titles["javascript:alert(1)"].startswith("<img src=x onerror=alert(1)>")
    assert "\n" not in "".join(titles.values())
