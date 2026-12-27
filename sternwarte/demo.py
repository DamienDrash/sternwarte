"""Simulated data for the public demo, screenshots and tests. No figure here belongs to a real project.

The story it tells: seven repositories grown over three years, two old jumps whose cause nobody recorded, traffic
recorded for the last sixty days with one day lost, a source that has been failing for some days, and yesterday a
small repository that got as many stars in a day as in the months before, with two publications that may explain it.
"""

import html
import json
import math
import random
import re
import shutil
from datetime import UTC, datetime, timedelta
from pathlib import Path

from .collect import iso
from .instrument import payload
from .metrics import Metrics
from .store import Store

SITE, CODE = "https://damiendrash.github.io/sternwarte/", "https://github.com/DamienDrash/sternwarte"
# Public by design: Google Search Console and Bing Webmaster Tools read them from the page to see who runs it.
GOOGLE_FILE, BING_CODE = "googlee80925231b2b20eb.html", "E25F98B75408FB595A8781E6AA0617C4"
TITLE = "Sternwarte demo: GitHub traffic history and stars as a galaxy"
ABOUT = (
    "Self-hosted dashboard for GitHub repositories: keeps traffic longer than GitHub's 14 days, shows every star in a "
    "galaxy and finds the posts behind a jump. Demo with invented data."
)
# For search engines and browsers that do not run the page. It says what the page itself shows.
WITHOUT_SCRIPT = f"""<div class="ohne">
<p>This is a demo of Sternwarte. All repositories and figures in it are invented. The page needs JavaScript.</p>
<p>Sternwarte is a self-hosted, open-source observatory for GitHub repositories.</p>
<ul>
<li>Traffic history: views, visitors, clones and referring sites, kept beyond the 14 days GitHub shows</li>
<li>A galaxy in which every star given on GitHub is one star, and a time wheel back to any day</li>
<li>Mentions on GitHub lists, Hacker News, feeds and X beside the stars and visitors that followed</li>
<li>Early warnings that say what to do, and an MCP server for ChatGPT and Claude</li>
</ul>
<p><a href="{CODE}">Code and installation guide on GitHub</a></p>
<p lang="de">Demo der Sternwarte mit erfundenen Daten. <a href="{CODE}/blob/main/README.de.md">Anleitung auf Deutsch</a></p>
</div>"""

RECORDED = 60  # days of traffic, as if the service had been installed then
LOST = 17  # days ago: a day without any figure
PROJECTS = [
    # name, age in days, stars, growth, visitors per day, language, description,
    # old rushes (days ago, width in days, stars), PyPI downloads per day, releases (tag, days ago)
    ("orbit-db", 1146, 420, 1.55, 150, "Rust", "Embedded time-series database", [(647, 1.6, 38)], 0,
     [("v0.8.0", 102), ("v0.9.0", 36), ("v0.9.1", 15)]),
    ("comet-notes", 1075, 85, 0.42, 22, "Swift", "Notes that stay on the device", [], 0, [("v1.2.0", 145)]),
    ("nebula-ui", 987, 260, 1.15, 90, "TypeScript", "Component library without a build step", [], 0,
     [("v2.3.0", 52), ("v2.4.0", 24)]),
    ("pulsar-cli", 845, 150, 0.95, 42, "Go", "HTTP load tests from the terminal", [(563, 2.4, 82)], 0,
     [("v0.14.0", 66), ("v0.15.0", 10)]),
    ("quasar-mcp", 584, 120, 2.3, 78, "Python", "MCP server for maps and routes", [], 74,
     [("v0.5.0", 44), ("v0.6.0", 21)]),
    ("lunar-lint", 349, 43, 1.0, 9, "Python", "Linter for prose", [], 21, [("v0.3.0", 31)]),
    ("astro-pack", 175, 12, 1.0, 5, "Rust", "Small archive tool", [], 0, []),
]  # fmt: skip
REFERRERS = ["github.com", "Google", "news.ycombinator.com", "reddit.com", "awesome-rust.com", "chatgpt.com", "Bing"]
# Yesterday's jump of lunar-lint: 17 stars at these times of day, a post at 09:12 and a newsletter at 06:00.
LIFTED = "nebula-ui"  # its visitors rise for six days after a list took it up, and nothing else happened then
JUMP = "lunar-lint"
JUMP_TIMES = [(6, 40), (7, 5), (7, 41), (8, 12), (8, 36), (9, 31), (9, 44), (9, 58), (10, 7), (10, 26), (10, 49),
              (11, 20), (11, 52), (12, 35), (13, 18), (14, 22), (15, 31)]  # fmt: skip
JUMP_VISITORS = (212, 148)  # that day, and how many of them the post sent
PUBLICATIONS = [
    # repository, source, title, address, days before the jump, hour, dated, reach, comments, found after hours, site
    (JUMP, "hackernews", "Show HN: lunar-lint, a linter that runs before the commit", "hn/48211375", 0, 9.2, "exact", 3, 3, 1.9, "news.ycombinator.com"),
    (JUMP, "website", "Lint on Friday, issue 51", "lint-on-friday/issue-51", 0, 6, "exact", None, None, 5.1, "lint-on-friday.example"),
    (JUMP, "website", "Lint on Friday, issue 49", "lint-on-friday/issue-49", 14, 6, "exact", None, None, 9, "lint-on-friday.example"),
    (JUMP, "github", "example/lint-collection", "lists/lint-collection", 4, 10, "exact", 640, None, 5, ""),
    ("orbit-db", "github", "example/awesome-star-tools", "lists/awesome-star-tools", 8, 8.3, "exact", 124300, None, 5, ""),
    ("nebula-ui", "github", "example/awesome-star-tools", "lists/awesome-star-tools", 10, 19.1, "exact", 124300, None, 4, ""),
    ("pulsar-cli", "github", "example/awesome-star-tools", "lists/awesome-star-tools", 10, 19.1, "exact", 124300, None, 4, ""),
    ("quasar-mcp", "github", "example/awesome-star-tools", "lists/awesome-star-tools", 10, 19.1, "exact", 124300, None, 4, ""),
    ("pulsar-cli", "github", "example/awesome-terminal-garden", "lists/awesome-terminal-garden", 25, 3.2, "seen", 8420, None, 0, ""),
    ("astro-pack", "github", "example/awesome-terminal-garden", "lists/awesome-terminal-garden", 25, 3.2, "seen", 8420, None, 0, ""),
    ("quasar-mcp", "github", "example/mcp-finds", "lists/mcp-finds", 48, 14.7, "exact", 2310, None, 6, ""),
    ("orbit-db", "github", "example/small-databases", "lists/small-databases", 53, 21.5, "exact", 23, None, 7, ""),
    ("nebula-ui", "github", "example/ui-kit-list", "lists/ui-kit-list", 34, 16.8, "exact", 31900, None, 3, ""),
    ("quasar-mcp", "hackernews", "An MCP server for star charts in 200 lines", "hn/47990214", 26, 17.5, "exact", 41, 2, 2, "news.ycombinator.com"),
    ("pulsar-cli", "website", "Lint on Friday, issue 48", "lint-on-friday/issue-48", 21, 6, "exact", None, None, 9, "lint-on-friday.example"),
    ("nebula-ui", "website", "Workbench weekly: interfaces without ballast", "workbench-weekly/interfaces", 47, 7.5, "exact", None, None, 11, "workbench-weekly.example"),
    ("orbit-db", "website", "Night tools: a collection for small servers", "night-tools/collection", None, 0, "unknown", None, None, 0, "night-tools.example"),
    ("pulsar-cli", "website", "Night tools: a collection for small servers", "night-tools/collection", None, 0, "unknown", None, None, 0, "night-tools.example"),
    ("orbit-db", "reddit", "What do you use for metrics on small devices?", "forum/k3x9", 37, 11.3, "exact", 41, 46, 3, "reddit.com"),
    ("comet-notes", "reddit", "Notes without an account: what is any good?", "forum/m7q2", 13, 15, "exact", 12, 4, 3, "reddit.com"),
    ("quasar-mcp", "reddit", "Star charts in the assistant, a short report", "forum/p1d5", 1, 19.5, "exact", 9, 5, 2, "reddit.com"),
    ("pulsar-cli", "youtube", "Terminal hour 31: load tests without a cluster", "video/terminal-hour-31", 33, 18, "exact", None, 12, 8, ""),
    ("nebula-ui", "youtube", "Terminal hour 34: interfaces in the terminal and beside it", "video/terminal-hour-34", 12, 18, "exact", None, 9, 8, ""),
    ("quasar-mcp", "x", "This little server knows every star chart", "short/1871", 4, 13.75, "exact", 8100, 1, 4, "t.co"),
    ("comet-notes", "linkedin", "Five tools that stayed with us", "net/9f31", None, 0, "unknown", None, None, 0, ""),
]  # fmt: skip


def fill(store: Store, now: datetime, seed: int = 7) -> None:
    rng = random.Random(seed)
    today = now.date()
    midnight = datetime(today.year, today.month, today.day, tzinfo=UTC)
    jump_day = midnight - timedelta(days=1)
    for slot, (name, age, stars, growth, visitors, language, description, rushes, _level, tags) in enumerate(PROJECTS):
        born = now - timedelta(days=age)
        url = f"https://example.org/demo/{name}"
        times = []
        if name == JUMP:
            quiet = age - 11
            times = [born + timedelta(days=(j + (rng.random() * 0.8 if j else 0)) / 26 * quiet) for j in range(26)]
            times += [jump_day + timedelta(hours=h, minutes=m) for h, m in JUMP_TIMES]
        else:
            rest = stars
            for back, width, count in rushes:
                times += [now - timedelta(days=back - abs(rng.gauss(0, 1)) * width) for _ in range(count)]
                rest -= count
            last = age - 0.2
            times += [
                born + timedelta(days=((j + (rng.random() if j else 0)) / rest) ** (1 / growth) * last)
                for j in range(rest)
            ]
        times.sort()
        # The youngest repository shows what a read-only token yields: the day of a star without its time.
        nameless = name == "astro-pack"
        store.upsert(
            "stars",
            ("repo", "login"),
            [
                {"repo": name, "login": f"?{t.date()}#{i}" if nameless else f"demo-{slot}-{i}",
                 "starred_at": iso(t.replace(hour=20, minute=0, second=0)) if nameless else iso(t)}
                for i, t in enumerate(times)
            ],
        )  # fmt: skip
        traffic, snapshots, downloads, issues, pulls = [], [], stars * 14 if tags else 0, 2 + slot % 3 * 2, slot % 3
        for back in range(min(RECORDED, age), 0, -1):
            moment = midnight - timedelta(days=back)
            day = moment.date().isoformat()
            rest = 0.68 if moment.weekday() >= 5 else 1
            fade = 0.45 if name == "comet-notes" and back <= 7 else 1
            people = max(0, round(visitors * rest * fade * (0.72 + rng.random() * 0.56)))
            boost = 1 + sum(2.4 * math.exp(-(ago - back) / 2.2) for _tag, ago in tags if ago >= back)
            if name == LIFTED and 30 <= back <= 35:
                people = round(people * 2.6)
            if name == JUMP and back == 1:
                people, boost = JUMP_VISITORS[0], 6
                issues += 2
            if back != LOST:
                for kind, factor in (("views", 2.3), ("clones", 0.5)):
                    unique = round(people * (1 if kind == "views" else 0.3))
                    count = round(people * factor * rng.uniform(0.9, 1.3))
                    traffic.append(
                        {"repo": name, "kind": kind, "day": day, "count": max(count, unique), "uniques": unique}
                    )
            downloads += round(visitors * 0.14 * boost * rng.uniform(0.6, 1.4)) if tags else 0
            issues = max(0, issues + (rng.random() > 0.92) - (rng.random() < 0.1))
            pulls = max(0, pulls + (rng.random() > 0.93) - (rng.random() < 0.07))
            snapshots.append(
                {"repo": name, "day": day, "stars": sum(iso(t)[:10] <= day for t in times), "forks": stars // 12,
                 "watchers": stars // 20, "open_issues": issues, "open_prs": pulls, "downloads": downloads if tags else 0}
            )  # fmt: skip
        store.upsert("traffic", ("repo", "kind", "day"), traffic)
        store.upsert("snapshots", ("repo", "day"), snapshots)
        store.upsert(
            "issues",
            ("repo", "number"),
            [
                {"repo": name, "number": 40 + i, "is_pr": int(i == 4), "title": f"Demo issue {40 + i}", "author": "demo",
                 "external": 1, "created_at": iso(now - timedelta(days=1 + i)), "closed_at": None,
                 "answered": int(not (name == "quasar-mcp" and i == 3)), "url": url}
                for i in range(5)
            ],
        )  # fmt: skip
        store.upsert(
            "releases",
            ("repo", "tag"),
            [
                {"repo": name, "tag": tag, "published_at": iso(midnight - timedelta(days=ago, hours=-10)),
                 "downloads": downloads // len(tags) + (downloads % len(tags) if i == 0 else 0), "prerelease": 0}
                for i, (tag, ago) in enumerate(tags)
            ],
        )  # fmt: skip
        shares = [
            (r, round(visitors * 14 * w))
            for r, w in zip(REFERRERS, (0.3, 0.2, 0.17, 0.1, 0.07, 0.05, 0.03), strict=True)
        ]
        if name == JUMP:
            shares = [(r, 2 * JUMP_VISITORS[1] if r == "news.ycombinator.com" else n) for r, n in shares]
        pages = (("", 9), ("/releases", 3 if tags else 0), ("/tree/main/src", 2), ("/issues", 1.5), ("/pulls", 0.8))
        store.upsert(
            "sources",
            ("repo", "kind", "day", "name"),
            [{"repo": name, "kind": "referrer", "day": today.isoformat(), "name": r, "count": n, "uniques": n // 2} for r, n in shares]
            + [{"repo": name, "kind": "path", "day": today.isoformat(), "name": f"/demo/{name}{p}", "count": round(visitors * n), "uniques": round(visitors * n / 2)}
               for p, n in pages if n],
        )  # fmt: skip
        store.upsert(
            "repos",
            ("name",),
            [{"name": name, "slot": slot, "created_at": iso(born), "description": description, "url": url,
              "homepage": "", "language": language, "pushed_at": iso(now), "stars": len(times), "forks": stars // 12,
              "watchers": stars // 20, "open_issues": issues, "open_prs": pulls,
              "ci_failing": "CI" if name == "lunar-lint" else ""}],
        )  # fmt: skip
    _pypi(store, today, rng)
    _publications(store, jump_day)
    _sync(store, now)


def _pypi(store: Store, today, rng: random.Random) -> None:
    """PyPIStats answered until four days ago; since then every request has timed out."""
    for name, _age, _stars, _growth, _visitors, _language, _description, _rushes, level, _tags in PROJECTS:
        rows = []
        for back in range(RECORDED, 3, -1):
            known = round(level * rng.uniform(0.3, 0.6))
            other = round(level * rng.uniform(0.4, 1.1) * (5 if back in (12, 20) and name == "quasar-mcp" else 1))
            day = (today - timedelta(days=back)).isoformat()
            rows.append({"repo": name, "day": day, "downloads": known + other, "with_system": known})
        if level:
            store.upsert("pypi", ("repo", "day"), rows)


def _publications(store: Store, jump_day: datetime) -> None:
    """Around yesterday's jump, in the weeks before, and some without a date."""
    first_look = jump_day - timedelta(days=RECORDED - 1, hours=-3)
    rows = []
    for repo, source, title, address, back, hour, dated, reach, comments, delay, site in PUBLICATIONS:
        at = None if back is None else jump_day - timedelta(days=back) + timedelta(hours=hour)
        found = first_look if at is None else max(first_look, at + timedelta(hours=delay))
        rows.append(
            {"repo": repo, "url": f"https://example.org/demo/{address}", "source": source, "title": title,
             "published_at": iso(at) if at else None, "dated": dated, "reach": reach, "comments": comments,
             "site": site, "origin": "auto", "found_at": iso(found)}
        )  # fmt: skip
    store.upsert("publications", ("repo", "url"), rows)


def _sync(store: Store, now: datetime) -> None:
    ok = {"last_ok": iso(now), "last_try": iso(now), "error": None}
    rows = [{"repo": "*", "part": "repos", **ok}]
    for name, *_rest, level, _tags in PROJECTS:
        parts = ("stars", "views", "clones", "sources", "releases", "issues", "details", "lists", "hackernews", "sites")
        rows += [{"repo": name, "part": part, **ok} for part in parts]
        if level:
            rows.append({"repo": name, "part": "pypi", "last_ok": iso(now - timedelta(days=3, hours=11)),
                         "last_try": iso(now), "error": "TimeoutError: timed out"})  # fmt: skip
    store.upsert("sync", ("repo", "part"), rows)


def _describe(page: str, picture: bool) -> str:
    """The page of the demo says to search engines and in link previews what it is and where the project lives."""
    title, about = html.escape(TITLE), html.escape(ABOUT)
    facts = {
        "@context": "https://schema.org", "@type": "SoftwareApplication", "name": "Sternwarte", "url": SITE,
        "description": ABOUT, "applicationCategory": "DeveloperApplication", "operatingSystem": "Linux, macOS, Docker",
        "license": "https://www.apache.org/licenses/LICENSE-2.0", "sameAs": CODE,
        "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"},
    }  # fmt: skip
    head = [
        f'<link rel="canonical" href="{SITE}">',
        f'<meta name="msvalidate.01" content="{BING_CODE}">',
        '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Sternwarte">',
        f'<meta property="og:url" content="{SITE}">',
        f'<meta property="og:title" content="{title}">',
        f'<meta property="og:description" content="{about}">',
        f'<meta name="twitter:card" content="{"summary_large_image" if picture else "summary"}">',
    ]
    if picture:
        head += [
            f'<meta property="og:image" content="{SITE}social-preview.png">',
            '<meta property="og:image:width" content="1280">',
            '<meta property="og:image:height" content="640">',
        ]
    head.append(f'<script type="application/ld+json">{json.dumps(facts)}</script>')
    for pattern, new in (
        (r'<meta name="description"[^>]*>', f'<meta name="description" content="{about}">'),
        (r"<title>.*?</title>", f"<title>{title}</title>\n" + "\n".join(head)),
        (r'<h1 class="sr">.*?</h1>', f'<h1 class="sr">{title}</h1>'),
        (r'<a id="code" hidden></a>', f'<a id="code" href="{CODE}">Code on GitHub</a>'),
        (r"<noscript>.*?</noscript>", f"<noscript>{WITHOUT_SCRIPT}</noscript>"),
    ):
        page, found = re.subn(pattern, lambda _match, new=new: new, page, flags=re.DOTALL)
        if found != 1:
            raise ValueError(f"index.html has no single place for {pattern}")
    return page


def build(target: Path) -> None:
    now = datetime.now(UTC)
    with Store(":memory:") as store:
        fill(store, now)
        data = payload(Metrics(store, now)) | {"demo": True}
    package = Path(__file__).parent
    shutil.copytree(package / "static", target, dirs_exist_ok=True)
    picture = package.parent / "assets" / "social-preview.png"  # only in a checkout, not in an installed package
    if picture.is_file():
        shutil.copy(picture, target)
    index = target / "index.html"
    index.write_text(_describe(index.read_text(encoding="utf-8"), picture.is_file()), encoding="utf-8")
    (target / GOOGLE_FILE).write_text(f"google-site-verification: {GOOGLE_FILE}")
    (target / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
        f"<url><loc>{SITE}</loc><lastmod>{now:%Y-%m-%d}</lastmod></url></urlset>\n"
    )
    (target / "api").mkdir(exist_ok=True)
    (target / "api" / "instrument.json").write_text(json.dumps(data, separators=(",", ":")))
