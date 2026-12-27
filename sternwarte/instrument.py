"""The payload of the page: every figure the instrument shows, and for judgements the day from which each held.

The page only counts and draws. Whatever needs a rule is decided here or in `metrics.py`: the verdict on a
publication, what counts as a jump, which publication is a candidate for it and how far the evidence carries.
"""

from bisect import bisect_left, bisect_right
from datetime import date, datetime, timedelta
from statistics import median

from .collect import github_day
from .metrics import Metrics, _day, clean, precision, who

# A day stands out when it brought at least this many stars and at least as many as a usual week.
JUMP_LEAST = 5
# The close-up shows the newest jump for this many days; older ones stay as marks in the galaxy.
EVENT_DAYS = 14
# A site supports a candidate when it sent at least this many visitors in 14 days, and at least a quarter of all.
SUPPORT_LEAST = 10
SUPPORT_SHARE = 4
# Hours after which a group of sources no longer counts as fresh. Traffic follows the rule of the warnings;
# publications and PyPI are asked once a day.
GROUPS = (
    ("stars", ("stars",), 36),
    ("traffic", ("views", "clones", "sources"), 36),
    ("releases", ("releases",), 36),
    ("issues", ("issues", "details"), 36),
    ("publications", ("lists", "hackernews", "x", "sites"), 60),
    ("pypi", ("pypi",), 60),
)


def _moment(stamp: str) -> datetime:
    return datetime.fromisoformat(stamp.replace("Z", "+00:00"))


def jumps(m: Metrics) -> list[dict]:
    """Days on which a repository got far more stars than usual, neighbouring days joined into one jump.

    The rule: a day (UTC) stands out when it brought at least `JUMP_LEAST` stars and at least as many as a usual
    week, which is the median of the eight weeks before it (only weeks in which the repository existed), and at
    least 1. It needs days only, so it also holds for stars whose time of day is unknown.
    """
    found = []
    for repo in m.repos:
        present = [s for s in m.stars if s["repo"] == repo["name"] and s["removed_at"] is None]
        days = sorted(date.fromisoformat(s["starred_at"][:10]).toordinal() for s in present)

        def given(lo: int, hi: int, days=days) -> int:
            """Stars on the days lo to hi, both included."""
            return bisect_right(days, hi) - bisect_left(days, lo)

        born = date.fromisoformat(repo["created_at"][:10]).toordinal()

        def usual(day: int, given=given, born=born) -> float:
            """Weeks before the repository existed say nothing about what is usual for it."""
            weeks = [given(day - 7 * k - 7, day - 7 * k - 1) for k in range(8) if day - 7 * k - 7 >= born]
            return max(1.0, median(weeks)) if weeks else 1.0

        standing = [d for d in sorted(set(days)) if given(d, d) >= max(JUMP_LEAST, usual(d))]
        runs: list[list[int]] = []
        for d in standing:
            if runs and d - runs[-1][-1] <= 2:
                runs[-1].append(d)
            else:
                runs.append([d])
        for run in runs:
            of_run = [s for s in present if run[0] <= date.fromisoformat(s["starred_at"][:10]).toordinal() <= run[-1]]
            candidates, undated = _candidates(m, repo["name"], date.fromordinal(run[0]).isoformat(), of_run)
            peak = max(run, key=lambda d: given(d, d))
            first, last = date.fromordinal(run[0]).isoformat(), date.fromordinal(run[-1]).isoformat()
            found.append(
                {
                    "repo": repo["name"],
                    "from": first,
                    "to": last,
                    "stars": given(run[0], run[-1]),
                    "before": given(0, run[0] - 1),
                    "peak_day": date.fromordinal(peak).isoformat(),
                    "peak": given(peak, peak),
                    "usual_per_week": round(usual(run[0]), 1),
                    "candidates": candidates,
                    "undated_channel": undated,
                }
            )
    return sorted(found, key=lambda j: (j["to"], j["peak"]))


def event(m: Metrics, found: list[dict]) -> dict | None:
    """The newest jump, if it is recent and the time of day of its stars is known: only then can the close-up put
    stars and publications on the hours of one day. Nearness in time, never a proof."""
    recent = [j for j in found if (m.today - date.fromisoformat(j["to"])).days < EVENT_DAYS]
    for jump in reversed(recent):
        day = jump["peak_day"]
        stars = [
            s for s in m.stars if s["repo"] == jump["repo"] and s["removed_at"] is None and s["starred_at"][:10] == day
        ]
        exact = [s for s in stars if precision(s) == "exact"]
        timed = sorted(s["starred_at"] for s in exact)
        if len(timed) < JUMP_LEAST:
            continue
        earlier = sum(
            1 for s in m.stars if s["repo"] == jump["repo"] and s["removed_at"] is None and s["starred_at"] < timed[0]
        )
        return {
            "repo": jump["repo"],
            "day": day,
            "start": timed[0],
            "end": timed[-1],
            "stars": len(timed),
            "without_time": len(stars) - len(timed),
            "before": earlier,
            "usual_per_week": jump["usual_per_week"],
            "candidates": _candidates(m, jump["repo"], day, exact)[0],
        }
    return None


def _after(star: dict, moment: str) -> bool | None:
    """Whether a star was recorded after a moment. None if only its day is known and it is the same one."""
    if precision(star) != "day":
        return star["starred_at"] >= moment
    given, day = star["starred_at"][:10], github_day(_moment(moment)).isoformat()
    return None if given == day else given > day


def _sent(m: Metrics, repo: str, site: str | None) -> dict | None:
    """The newest 14-day figure of the site of a publication among the referrers of a repository."""
    names = (s for s in m.source_lists("referrer") if s["repo"] == repo)
    return next((s for s in names if site and s["name"].lower().removeprefix("www.") == site), None)


def _undated_channel(m: Metrics, repo: str, start: str, end: str) -> dict | None:
    """The channel that sent most visitors though nobody knows when something was published there, such as X without
    a token: the referrers show it, the post does not."""
    found = []
    for p in m.publications:
        known = p["published_at"] or p.get("found_at")
        sent = _sent(m, repo, p["site"]) if p["repo"] == repo and p["dated"] != "exact" else None
        if sent and sent["day"] >= start[:10] and sent["uniques"] >= SUPPORT_LEAST and (not known or known <= end):
            found.append({"source": p["source"], "site": clean(p["site"], 80), "visitors_sent_14d": sent["uniques"]})
    return max(found, key=lambda c: c["visitors_sent_14d"], default=None)


def _candidates(m: Metrics, repo: str, day: str, stars: list[dict]) -> tuple[list[dict], dict | None]:
    """Up to two publications from the day before the jump until its last star, the better supported one first.

    Stages, each from the moment it was known: `possible` (published in time), `probable` (the first candidate, if
    more than half of the stars came after it), `supported` (its site also sent a fair share of the visitors).
    No candidate is `probable` while a channel without a known moment sent more visitors than it did; that channel is
    the second value.
    Nothing here is ever `confirmed`: only the owner could say that.
    """
    start = _day(date.fromisoformat(day) - timedelta(days=1))
    end = max(s["starred_at"] for s in stars)
    raw = {(p["repo"], p["url"]): p for p in m.publications}
    near = [
        p
        for p in m.impact()
        if p["repo"] == repo and p["dated"] == "exact" and p["published_at"] and start <= p["published_at"] <= end
    ]
    sides = {p["url"]: [_after(s, p["published_at"]) for s in stars] for p in near}

    def most(p: dict) -> bool:
        return 2 * sides[p["url"]].count(True) > len(stars)

    # What came when most stars were already there explains the jump least, however far it reached.
    near.sort(key=lambda p: (not most(p), -(p["visitors_sent_14d"] or 0), -(p["reach"] or 0), p["published_at"]))
    views, _given = m.per_day(repo)
    undated = _undated_channel(m, repo, start, end)
    if undated and near and undated["visitors_sent_14d"] <= (near[0]["visitors_sent_14d"] or 0):
        undated = None
    out = []
    for rank, p in enumerate(near[:2]):
        known = raw[repo, p["url"]].get("found_at") or p["published_at"]
        stages = [{"from": known, "stage": "probable" if rank == 0 and most(p) and not undated else "possible"}]
        site = raw[repo, p["url"]]["site"]
        newest = _sent(m, repo, site)
        sent = total = None
        if newest and newest["day"] >= p["published_at"][:10]:
            fetched = date.fromisoformat(newest["day"])
            window = [_day(fetched - timedelta(days=i)) for i in range(14)]
            total = sum(views[d] for d in window if d in views)
            sent = newest["uniques"]
            if sent >= SUPPORT_LEAST and SUPPORT_SHARE * sent >= total:
                ok = m.store.rows("select last_ok from sync where repo=? and part='sources'", repo)
                at = ok[0]["last_ok"] if ok and (ok[0]["last_ok"] or "")[:10] == newest["day"] else None
                stages.append({"from": max(at or newest["day"] + "T23:59:59Z", known), "stage": "supported"})
        out.append(
            {
                "url": p["url"], "title": p["title"], "source": p["source"], "author": p["author"],
                "site": clean(site, 80),
                "published_at": p["published_at"], "found_at": raw[repo, p["url"]].get("found_at"),
                "stars_before": sides[p["url"]].count(False), "stars_after": sides[p["url"]].count(True),
                "reach": p["reach"],
                "visitors_sent_14d": sent, "visitors_14d": total, "stages": stages,
            }
        )  # fmt: skip
    return out, undated


def sources(m: Metrics) -> list[dict]:
    """The state of each group of sources as the last collection left it. Only the kind of an error is passed on:
    its text can carry addresses."""
    rows = [r for r in m.store.rows("select * from sync") if r["repo"] in m.names or r["repo"] == "*"]
    out = []
    for name, parts, limit in GROUPS:
        mine = [r for r in rows if r["part"] in parts or (name == "publications" and r["part"].startswith("feed "))]
        ok = sorted(r["last_ok"] for r in mine if r["last_ok"])
        failing = [r for r in mine if r["error"]]
        if not ok:
            state = "never"
        elif failing:
            state = "failing"
        elif (m.now - _moment(ok[-1])).total_seconds() > limit * 3600:
            state = "stale"
        else:
            state = "fresh"
        out.append(
            {
                "name": name,
                "state": state,
                "asked": len(mine),
                "last_ok": ok[-1] if ok else None,
                "oldest_ok": ok[0] if ok else None,
                "failing_since": min((r["last_ok"] or r["last_try"] for r in failing), default=None),
                "failing": sorted({r["repo"] for r in failing if r["repo"] != "*"})[:8],
                "errors": sorted({clean(r["error"].split(":")[0], 40) for r in failing}),
            }
        )
    return out


def payload(m: Metrics) -> dict:
    events = m.events()
    found = jumps(m)
    listing = m.store.rows("select last_ok, last_try, error from sync where repo='*' and part='repos'")
    synced = m.store.rows("select max(last_ok) as at from sync")
    releases = m.store.rows("select repo, tag, published_at, downloads, prerelease from releases order by published_at")
    snapshots = m.store.rows("select repo, day, downloads, open_issues, open_prs, forks from snapshots order by day")
    return {
        "generated_at": m.now.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "synced_at": synced[0]["at"] if synced else None,
        "listed_at": listing[0]["last_ok"] if listing else None,
        "window_end": _day(m.end),
        "demo": False,
        "total": m.summary(),
        "repos": [
            {k: r[k] for k in ("name", "slot", "created_at", "url", "homepage", "language", "pushed_at")}
            | {
                "description": clean(r["description"] or "", 200),
                "private": bool(r["private"]),
                "ci_failing": clean(r["ci_failing"] or "", 120),
                "summary": m.summary(r["name"]),
            }
            for r in m.repos
        ],
        "stars": [
            {"repo": s["repo"], "at": s["starred_at"], "precision": precision(s), "login": who(s)}
            for s in m.stars
            if s["removed_at"] is None
        ],
        "traffic": m.traffic,
        "snapshots": [s for s in snapshots if s["repo"] in m.names],
        "pypi": m.pypi,
        "releases": [r | {"tag": clean(r["tag"], 40)} for r in releases if r["repo"] in m.names],
        "referrers": m.source_lists("referrer"),
        "paths": m.source_lists("path"),
        "publications": [
            measured
            | {"found_at": p.get("found_at"), "site": clean(p["site"] or "", 80), "origin": p["origin"]}
            | {"history": m.impact_history(p, events.get(p["repo"], []))}
            for p, measured in zip(m.publications, m.impact(), strict=True)
        ],
        "jumps": found,
        "event": event(m, found),
        "sources": sources(m),
        "alerts": m.alerts(),
    }
