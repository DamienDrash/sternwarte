"""Simulated data for the public demo, screenshots and tests. No figure here belongs to a real project."""

import json
import math
import random
import shutil
from datetime import UTC, datetime, timedelta
from pathlib import Path

from .collect import iso
from .metrics import Metrics
from .store import Store

PROJECTS = [
    # name, age in days, stars, visitors per day, language, description
    ("orbit-db", 120, 420, 60, "Rust", "Embedded time-series database"),
    ("nebula-ui", 104, 260, 45, "TypeScript", "Component library without a build step"),
    ("pulsar-cli", 90, 150, 30, "Go", "HTTP load tests from the terminal"),
    ("comet-notes", 71, 85, 22, "Swift", "Notes that stay on the device"),
    ("quasar-mcp", 52, 120, 40, "Python", "MCP server for maps and routes"),
    ("lunar-lint", 33, 34, 12, "Python", "Linter for prose"),
    ("astro-pack", 14, 12, 9, "Rust", "Small archive tool"),
]
REFERRERS = ["github.com", "Google", "news.ycombinator.com", "reddit.com", "awesome-rust.com", "chatgpt.com", "Bing"]


def fill(store: Store, now: datetime, seed: int = 7) -> None:
    rng = random.Random(seed)
    today = now.date()
    for slot, (name, age, stars, visitors, language, description) in enumerate(PROJECTS):
        born = now - timedelta(days=age)
        url = f"https://example.org/demo/{name}"
        rush = rng.randint(age // 4, max(age // 4 + 1, age - 10))
        times = sorted(
            born + timedelta(days=min(age - 0.05, max(0.05, rng.gauss(rush, 1.5) if rng.random() < 0.35 else rng.uniform(0, age))))
            for _ in range(stars)
        )  # fmt: skip
        store.upsert(
            "stars",
            ("repo", "login"),
            [{"repo": name, "login": f"demo-{slot}-{i}", "starred_at": iso(t)} for i, t in enumerate(times)],
        )
        traffic, downloads, snapshots = [], 0, []
        for back in range(age, 0, -1):
            day = (today - timedelta(days=back)).isoformat()
            burst = 6 * math.exp(-(((age - back - rush) / 1.6) ** 2))
            fade = 0.45 if name == "comet-notes" and back <= 7 else 1
            people = max(0, round(visitors * fade * (0.7 + burst + rng.random() * 0.6)))
            for kind, factor in (("views", 2.3), ("clones", 0.5)):
                unique = round(people * (1 if kind == "views" else 0.3))
                count = round(people * factor * rng.uniform(0.9, 1.3))
                traffic.append({"repo": name, "kind": kind, "day": day, "count": max(count, unique), "uniques": unique})
            downloads += round(people * 0.2)
            snapshots.append(
                {"repo": name, "day": day, "stars": sum(iso(t)[:10] <= day for t in times), "forks": stars // 12,
                 "watchers": stars // 20, "open_issues": 4, "open_prs": 1, "downloads": downloads}
            )  # fmt: skip
        store.upsert("traffic", ("repo", "kind", "day"), traffic)
        store.upsert("snapshots", ("repo", "day"), snapshots)
        issues = [
            {"repo": name, "number": 40 + i, "is_pr": int(i == 4), "title": f"Demo issue {40 + i}", "author": "demo",
             "external": 1, "created_at": iso(now - timedelta(days=1 + i)), "closed_at": None,
             "answered": int(not (name == "quasar-mcp" and i == 3)), "url": url}
            for i in range(5)
        ]  # fmt: skip
        store.upsert("issues", ("repo", "number"), issues)
        store.upsert(
            "releases",
            ("repo", "tag"),
            [
                {"repo": name, "tag": f"v0.{i + 1}.0", "published_at": iso(born + timedelta(days=age * (i + 0.6) / 4)),
                 "downloads": downloads // 4, "prerelease": 0}
                for i in range(4)
            ],
        )  # fmt: skip
        shares = [
            (r, round(visitors * 14 * w))
            for r, w in zip(REFERRERS, (0.3, 0.2, 0.17, 0.1, 0.07, 0.05, 0.03), strict=True)
        ]
        store.upsert(
            "sources",
            ("repo", "kind", "day", "name"),
            [{"repo": name, "kind": "referrer", "day": today.isoformat(), "name": r, "count": n, "uniques": n // 2} for r, n in shares]
            + [{"repo": name, "kind": "path", "day": today.isoformat(), "name": f"/{name}{p}", "count": n, "uniques": n // 2}
               for p, n in (("", visitors * 9), ("/releases", visitors * 3), ("/issues", visitors))],
        )  # fmt: skip
        store.upsert(
            "repos",
            ("name",),
            [{"name": name, "slot": slot, "created_at": iso(born), "description": description, "url": url,
              "homepage": "", "language": language, "pushed_at": iso(now), "stars": stars, "forks": stars // 12,
              "watchers": stars // 20, "open_issues": 4, "open_prs": 1,
              "ci_failing": "CI" if name == "lunar-lint" else ""}],
        )  # fmt: skip
    ok = {"last_ok": iso(now), "last_try": iso(now), "error": None}
    store.upsert(
        "sync", ("repo", "part"), [{"repo": "*", "part": "repos", **ok}, {"repo": "orbit-db", "part": "views", **ok}]
    )


def build(target: Path) -> None:
    now = datetime.now(UTC)
    with Store(":memory:") as store:
        fill(store, now)
        data = Metrics(store, now).dashboard() | {"demo": True}
    shutil.copytree(Path(__file__).parent / "static", target, dirs_exist_ok=True)
    (target / "api").mkdir(exist_ok=True)
    (target / "api" / "dashboard.json").write_text(json.dumps(data))
