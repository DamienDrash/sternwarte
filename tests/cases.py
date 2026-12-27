"""Invented databases at the edges of what the page has to show: nothing at all, one repository, forty, no star,
ten thousand, names as long as GitHub allows, long gaps, no traffic, failing sources, midnight.

    uv run python tests/cases.py <folder>     writes <folder>/<case>/ as a static page like `sternwarte demo`

Serve a case with `python3 -m http.server -d <folder>/<case>` and point the checks in frontend/check at it.
The tests build the same cases and look at what the page is told.
"""

import json
import random
import shutil
import sys
from datetime import UTC, datetime, timedelta
from pathlib import Path

from sternwarte.collect import iso
from sternwarte.instrument import payload
from sternwarte.metrics import Metrics
from sternwarte.store import Store

NOW = datetime(2026, 12, 22, 15, 40, tzinfo=UTC)
DAY = timedelta(days=1)
PARTS = ("stars", "views", "clones", "sources", "releases", "issues", "details", "lists", "hackernews", "sites")


def add_repo(store, name, now, age=400, stars=0, visitors=0, recorded=30, seed=1, **more):
    """A repository with `stars` spread over its age and `visitors` a day for the last `recorded` days."""
    rng = random.Random(f"{name}/{seed}")
    born = now - age * DAY
    row = {"name": name, "slot": store.slot_for(name), "created_at": iso(born), "url": f"https://example.org/{name}",
           "description": f"Invented repository {name[:40]}", "language": "Python", "pushed_at": iso(now),
           "stars": stars, "forks": stars // 10, "watchers": stars // 20, "open_issues": stars % 7, "open_prs": stars % 3}  # fmt: skip
    store.upsert("repos", ("name",), [row | more])
    moments = sorted(born + timedelta(days=rng.random() ** 0.7 * (age - 0.1)) for _ in range(stars))
    store.upsert(
        "stars",
        ("repo", "login"),
        [{"repo": name, "login": f"u{i}", "starred_at": iso(t)} for i, t in enumerate(moments)],
    )
    days = [(now - back * DAY).date().isoformat() for back in range(min(recorded, age), 0, -1)]
    if visitors:
        traffic = []
        for day in days:
            people = round(visitors * rng.uniform(0.6, 1.4))
            traffic.append({"repo": name, "kind": "views", "day": day, "count": 2 * people, "uniques": people})
            traffic.append({"repo": name, "kind": "clones", "day": day, "count": people, "uniques": people // 3})
        store.upsert("traffic", ("repo", "kind", "day"), traffic)
        lists = [("referrer", "github.com", 5), ("referrer", "Google", 3), ("path", f"/me/{name}", 9)]
        store.upsert(
            "sources",
            ("repo", "kind", "day", "name"),
            [{"repo": name, "kind": kind, "day": now.date().isoformat(), "name": site, "count": visitors * share,
              "uniques": visitors * share // 2} for kind, site, share in lists],
        )  # fmt: skip
    store.upsert(
        "snapshots",
        ("repo", "day"),
        [{"repo": name, "day": day, "stars": stars, "forks": row["forks"], "watchers": row["watchers"],
          "open_issues": row["open_issues"], "open_prs": row["open_prs"], "downloads": 10 * i} for i, day in enumerate(days)],
    )  # fmt: skip
    ok = {"last_ok": iso(now), "last_try": iso(now), "error": None}
    store.upsert("sync", ("repo", "part"), [{"repo": "*", "part": "repos", **ok}])
    store.upsert("sync", ("repo", "part"), [{"repo": name, "part": part, **ok} for part in PARTS])


def empty(store, now):
    """Just installed: GitHub has not answered once."""


def fresh(store, now):
    """A first collection without a token: repositories and the days of their stars, no traffic, nothing else."""
    for name, count in (("alpha", 9), ("beta", 2), ("gamma", 0)):
        add_repo(store, name, now, age=60, stars=count)
    store.run("delete from snapshots")
    store.run("delete from sync where part in ('views', 'clones', 'sources', 'details', 'lists', 'sites')")
    store.run("update repos set watchers=null")
    for star in store.rows("select repo, login, starred_at from stars"):
        store.run("delete from stars where repo=? and login=?", star["repo"], star["login"])
        noon = star["starred_at"][:11] + "20:00:00Z"
        store.upsert(
            "stars", ("repo", "login"), [{"repo": star["repo"], "login": "?" + star["login"], "starred_at": noon}]
        )


def one(store, now):
    add_repo(store, "only-one", now, age=200, stars=12, visitors=8)


def no_stars(store, now):
    add_repo(store, "quiet", now, age=90, stars=0, visitors=4)
    add_repo(store, "quieter", now, age=30, stars=0)


def forty(store, now):
    for i in range(40):
        add_repo(
            store, f"repo-{i:02d}-{'x' * (i % 9)}", now, age=900 - 20 * i, stars=(i * 37) % 300, visitors=i % 12, seed=i
        )


def many(store, now):
    """Ten thousand stars and more visitors than grains."""
    add_repo(store, "giant", now, age=1500, stars=9500, visitors=3000, recorded=400)
    add_repo(store, "small", now, age=700, stars=500, visitors=40, recorded=400)


def long_names(store, now):
    """Names as long as GitHub allows (100 characters), and titles that do not break."""
    add_repo(
        store,
        ("a-repository-with-a-name-that-goes-on-and-on-" * 3)[:100],
        now,
        stars=30,
        visitors=20,
    )
    add_repo(store, "W" * 100, now, age=300, stars=14, visitors=6)
    add_repo(store, "short", now, age=200, stars=5, visitors=3)
    rows = [
        ("W" * 100, "https://example.org/" + "long-" * 30, "Supercalifragilistic" * 5, 9),
        (
            "short",
            "https://example.org/rtl",
            "مرحبا بالعالم هذا عنوان طويل جدا لاختبار الاتجاه من اليمين الى اليسار",
            6,
        ),
        ("short", "javascript:alert(1)", "<img src=x onerror=alert(1)><script>alert(2)</script>", 4),
        ("short", "https://example.org/html", "<b>bold</b> &amp; \"quoted\" 'single' <!-- comment -->", 3),
    ]
    store.upsert(
        "publications",
        ("repo", "url"),
        [{"repo": r, "url": url, "source": "website", "title": title, "published_at": iso(now - back * DAY),
          "dated": "exact", "reach": None, "comments": None, "site": "example.org", "origin": "auto",
          "found_at": iso(now - back * DAY + timedelta(hours=3))} for r, url, title, back in rows],
    )  # fmt: skip


def gaps(store, now):
    """Three weeks in which nothing was fetched, and single days missing before and after."""
    add_repo(store, "holes", now, age=300, stars=60, visitors=30, recorded=90)
    add_repo(store, "whole", now, age=300, stars=20, visitors=10, recorded=90)
    for back in (*range(20, 41), 5, 9, 60):
        day = (now - back * DAY).date().isoformat()
        store.run("delete from traffic where day=?", day)
        store.run("delete from snapshots where day=?", day)
    store.run("delete from traffic where repo='whole' and day>=?", (now - 12 * DAY).date().isoformat())


def failing(store, now):
    """Every source has been failing for days; what was stored stays."""
    add_repo(store, "stuck", now, age=300, stars=40, visitors=15, recorded=40)
    add_repo(store, "stuck-too", now, age=100, stars=8, visitors=5, recorded=40, private=1)
    week = now - 6 * DAY
    store.run("delete from traffic where day>?", week.date().isoformat())
    store.run("delete from snapshots where day>?", week.date().isoformat())
    store.run("update sync set last_ok=?, last_try=?, error='GitHubError: 401 Bad credentials'", iso(week), iso(now))


def private(store, now):
    add_repo(store, "open", now, age=300, stars=30, visitors=12)
    add_repo(store, "hidden", now, age=200, stars=11, visitors=7, private=1)
    add_repo(store, "hidden-and-empty", now, age=20, private=1)


def midnight(store, now):
    """Opened at midnight sharp: a star in the last second of the day, one in the first of the next."""
    add_repo(store, "edge", now, age=100, stars=10, visitors=9)
    rows = [("late", now - timedelta(seconds=1)), ("early", now), ("pacific", now - timedelta(hours=8))]
    store.upsert(
        "stars", ("repo", "login"), [{"repo": "edge", "login": who, "starred_at": iso(at)} for who, at in rows]
    )
    store.run("update repos set stars=13")


CASES = {
    "empty": (empty, NOW), "fresh": (fresh, NOW), "one": (one, NOW), "no-stars": (no_stars, NOW), "forty": (forty, NOW),
    "many": (many, NOW), "long-names": (long_names, NOW), "gaps": (gaps, NOW), "failing": (failing, NOW),
    "private": (private, NOW), "midnight": (midnight, datetime(2026, 12, 22, tzinfo=UTC)),
}  # fmt: skip


def shown(name: str) -> dict:
    """What the page is told in a case."""
    fill, now = CASES[name]
    with Store(":memory:") as store:
        fill(store, now)
        return payload(Metrics(store, now))


def write(folder: Path) -> None:
    static = Path(__file__).parent.parent / "sternwarte" / "static"
    for name in CASES:
        target = folder / name
        shutil.copytree(static, target, dirs_exist_ok=True)
        (target / "api").mkdir(exist_ok=True)
        (target / "api" / "instrument.json").write_text(json.dumps(shown(name) | {"demo": True}))


if __name__ == "__main__":
    write(Path(sys.argv[1]))
    print("written:", ", ".join(CASES))
