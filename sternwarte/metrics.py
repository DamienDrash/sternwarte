"""Figures derived from the store: the payload of the dashboard, the early warnings and the briefing."""

from datetime import UTC, date, datetime, timedelta
from statistics import median

from .store import Store
from .texts import alert_text

SEVERITIES = ("critical", "warning", "notice", "chance")


def _day(value: date) -> str:
    return value.isoformat()


def _hours_since(stamp: str, now: datetime) -> float:
    return (now - datetime.fromisoformat(stamp.replace("Z", "+00:00"))).total_seconds() / 3600


def clean(text: str, limit: int = 140) -> str:
    """Text written by strangers (issue titles, referrers): one line, no control characters, bounded."""
    flat = " ".join("".join(c if c.isprintable() else " " for c in str(text)).split())
    return flat if len(flat) <= limit else flat[: limit - 1] + "…"


def who(star: dict) -> str | None:
    """GitHub no longer tells a read-only token who gave a star; such stars carry a made-up key."""
    return None if star["login"].startswith("?") else star["login"]


def precision(star: dict) -> str:
    """How well the moment of a star is known. `exact`: GitHub named it. `seen`: a collection found the star on the
    day it was given, so it was given at some time before `starred_at`. `day`: only the day (Pacific time) is known;
    the collector then stores noon of that day."""
    if not star["login"].startswith("?"):
        return "exact"
    return "day" if star["starred_at"][11:19] == "20:00:00" else "seen"


def _known_sum(values: list[int | None]) -> int | None:
    """A sum is unknown while one of its parts is: without it the rest would pass for the whole."""
    return None if any(v is None for v in values) else sum(values)


def _compare(values: list[int | None], width: float, least: int) -> dict | None:
    """Seven days before (values 0 to 6) against the days from the event on (7 to 13), scaled to the days known.

    `clear` means more than chance usually gives: `width` standard deviations of a count, and at least `least`.
    """
    before = [v for v in values[:7] if v is not None]
    after = [v for v in values[7:14] if v is not None]
    if len(before) < 4 or len(after) < 2:
        return None
    expected = sum(before) / len(before) * len(after)
    extra = sum(after) - expected
    noise = (max(expected, 1) * (1 + len(after) / len(before))) ** 0.5
    return {
        "before_per_day": round(sum(before) / len(before), 1),
        "after_per_day": round(sum(after) / len(after), 1),
        "days": len(after),
        "extra": round(extra),
        "clear": extra >= max(least, width * noise),
    }


class Metrics:
    def __init__(self, store: Store, now: datetime | None = None):
        self.store = store
        self.now = now or datetime.now(UTC)
        self.today = self.now.date()
        self.repos = store.rows("select * from repos where active=1 order by slot")
        self.names = {r["name"] for r in self.repos}
        self.traffic = [t for t in store.rows("select * from traffic order by day") if t["repo"] in self.names]
        self.stars = [s for s in store.rows("select * from stars order by starred_at") if s["repo"] in self.names]
        self.publications = [
            p
            for p in store.rows("select * from publications order by published_at desc, reach desc")
            if p["repo"] in self.names
        ]
        self.pypi = [p for p in store.rows("select * from pypi order by day") if p["repo"] in self.names]
        self._impact: list[dict] | None = None
        self._days: dict[str, tuple[dict, dict]] = {}
        self._lists: dict[tuple[str, str | None], list[dict]] = {}
        # Windows end at the newest complete day GitHub has reported for any repository.
        yesterday = _day(self.today - timedelta(days=1))
        known = [t["day"] for t in self.traffic if t["day"] <= yesterday]
        self.end = date.fromisoformat(max(known)) if known else self.today - timedelta(days=1)

    # ---- windows -------------------------------------------------------------------------------------

    def window(self, days: int, back: int = 0) -> tuple[str, str]:
        end = self.end - timedelta(days=back)
        return _day(end - timedelta(days=days - 1)), _day(end)

    def traffic_sum(self, kind: str, field: str, days: int, back: int = 0, repo: str | None = None) -> int | None:
        """None when no day of the window is known, so that missing data never reads as zero."""
        lo, hi = self.window(days, back)
        values = [
            t[field]
            for t in self.traffic
            if t["kind"] == kind and lo <= t["day"] <= hi and (repo is None or t["repo"] == repo)
        ]
        return sum(values) if values else None

    def covered(self, days: int, back: int, repo: str | None = None) -> bool:
        """Whether every day of a window is known: only then is a comparison fair."""
        lo, hi = self.window(days, back)
        names = [r for r in self.repos if repo is None or r["name"] == repo]
        have: dict[str, set[str]] = {}
        for t in self.traffic:
            if t["kind"] == "views" and lo <= t["day"] <= hi:
                have.setdefault(t["repo"], set()).add(t["day"])
        start = date.fromisoformat(lo)
        wanted = [_day(start + timedelta(days=i)) for i in range(days)]
        return any(
            all(day in have.get(r["name"], ()) for day in wanted if day >= r["created_at"][:10])
            and r["created_at"][:10] <= lo
            for r in names
        )

    def new_stars(self, days: int, back: int = 0, repo: str | None = None) -> list[dict]:
        hi = self.now - timedelta(days=back)
        lo = hi - timedelta(days=days)
        return [
            s
            for s in self.stars
            if s["removed_at"] is None
            and (repo is None or s["repo"] == repo)
            and lo < datetime.fromisoformat(s["starred_at"].replace("Z", "+00:00")) <= hi
        ]

    def snapshot_delta(self, field: str, days: int, repo: str | None = None) -> int | None:
        """Change of a counter over `days`; None until the snapshots of every repository reach back that far."""
        then = _day(self.today - timedelta(days=days))
        total, found = 0, False
        for r in self.repos:
            if repo is not None and r["name"] != repo:
                continue
            sql = f"select {field} as v from snapshots where repo=? and {field} is not null and day%s order by day "
            old = self.store.rows(sql % "<=?" + "desc limit 1", r["name"], then)
            new = self.store.rows(sql % "<=?" + "desc limit 1", r["name"], _day(self.today))
            if old and new:
                total, found = total + new[0]["v"] - old[0]["v"], True
            elif new and r["created_at"][:10] > then:
                total, found = total + new[0]["v"], True
            else:
                return None  # a sum without this repository would pass for the change of all
        return total if found else None

    def pypi_downloads(self, repo: str | None = None) -> dict | None:
        """Sums up to the newest day PyPIStats has reported; None without a package. It leaves out days without any."""
        rows = [p for p in self.pypi if repo is None or p["repo"] == repo]
        if not rows:
            return None
        end = date.fromisoformat(rows[-1]["day"])

        def total(field: str, days: int, back: int = 0) -> int:
            lo, hi = _day(end - timedelta(days=back + days - 1)), _day(end - timedelta(days=back))
            return sum(p[field] for p in rows if lo <= p["day"] <= hi)

        first: dict[str, str] = {}
        for p in rows:
            first.setdefault(p["repo"], p["day"])
        comparable = min(first.values()) <= _day(end - timedelta(days=13))
        return {
            "until": _day(end),
            "last7": total("downloads", 7),
            "previous7": total("downloads", 7, 7) if comparable else None,
            "last30": total("downloads", 30),
            "last30_with_system": total("with_system", 30),
        }

    # ---- per repository and totals -------------------------------------------------------------------

    def summary(self, repo: str | None = None) -> dict:
        rows = [r for r in self.repos if repo is None or r["name"] == repo]
        names = {r["name"] for r in rows}
        releases = [r for r in self.store.rows("select * from releases") if r["repo"] in names]
        visitors14 = self.traffic_sum("views", "uniques", 14, repo=repo)
        lo, hi = self.window(14)
        stars14 = sum(
            1 for s in self.stars if s["repo"] in names and s["removed_at"] is None and lo <= s["starred_at"][:10] <= hi
        )
        comparable = self.covered(7, 7, repo)
        asked = {s["repo"] for s in self.store.rows("select repo from sync where part='releases' and last_ok not null")}
        downloads = [
            sum(x["downloads"] or 0 for x in releases if x["repo"] == r["name"]) if r["name"] in asked else None
            for r in rows
        ]

        def pair(kind: str, field: str) -> dict:
            previous = self.traffic_sum(kind, field, 7, 7, repo) if comparable else None
            return {"last7": self.traffic_sum(kind, field, 7, 0, repo), "previous7": previous}

        return {
            "stars": sum(r["stars"] or 0 for r in rows),
            "stars_24h": len(self.new_stars(1, repo=repo)),
            "stars_7d": len(self.new_stars(7, repo=repo)),
            "stars_previous7": len(self.new_stars(7, 7, repo)),
            "views": pair("views", "count"),
            "visitors": pair("views", "uniques"),
            "clones": pair("clones", "count"),
            "cloners": pair("clones", "uniques"),
            "forks": sum(r["forks"] or 0 for r in rows),
            "forks_7d": self.snapshot_delta("forks", 7, repo),
            # None until GitHub has answered once: about the repository itself, its releases, its issues.
            "watchers": _known_sum([r["watchers"] for r in rows]),
            "downloads": _known_sum(downloads),
            "downloads_7d": self.snapshot_delta("downloads", 7, repo),
            "pypi": self.pypi_downloads(repo),
            "open_issues": _known_sum([r["open_issues"] for r in rows]),
            "open_prs": _known_sum([r["open_prs"] for r in rows]),
            "conversion14": round(100 * stars14 / visitors14, 1) if visitors14 else None,
            "last_release": max((r["published_at"] for r in releases if r["published_at"]), default=None),
        }

    def source_lists(self, kind: str, until: str | None = None) -> list[dict]:
        """The newest 14-day list of each repository with the day it was fetched, or the newest one fetched on or
        before the day `until`."""
        if (kind, until) not in self._lists:
            rows = self.store.rows(
                "select s.* from sources s join (select repo, kind, max(day) as day from sources where day<=? "
                "group by repo, kind) m on s.repo=m.repo and s.kind=m.kind and s.day=m.day where s.kind=? "
                "order by s.count desc",
                until or "9999",
                kind,
            )
            self._lists[kind, until] = [
                {"repo": r["repo"], "name": clean(r["name"], 80), "count": r["count"], "uniques": r["uniques"],
                 "day": r["day"]}
                for r in rows
                if r["repo"] in self.names
            ]  # fmt: skip
        return self._lists[kind, until]

    def sources(self, kind: str) -> list[dict]:
        """The newest 14-day list of each repository."""
        return [{k: v for k, v in r.items() if k != "day"} for r in self.source_lists(kind)]

    # ---- publications --------------------------------------------------------------------------------

    def events(self) -> dict[str, list[tuple[str, str]]]:
        """What else happened to a repository: releases and publications, each with the moment it became known."""
        events: dict[str, list[tuple[str, str]]] = {}
        for r in self.store.rows("select repo, tag, published_at from releases where published_at is not null"):
            events.setdefault(r["repo"], []).append((r["published_at"], r["tag"]))
        for p in self.publications:
            if p["published_at"]:
                events.setdefault(p["repo"], []).append((p["published_at"], p["url"]))
        return events

    def impact(self) -> list[dict]:
        """Each publication with the week before and after it. A coincidence in time, not a proof of a cause."""
        if self._impact is None:
            events = self.events()
            self._impact = [self._measure(p, events.get(p["repo"], [])) for p in self.publications]
        return self._impact

    def per_day(self, repo: str) -> tuple[dict[str, int], dict[str, int]]:
        """Visitors and stars given of a repository, by day."""
        if repo not in self._days:
            views = {t["day"]: t["uniques"] for t in self.traffic if t["repo"] == repo and t["kind"] == "views"}
            given: dict[str, int] = {}
            for s in self.stars:
                if s["repo"] == repo and s["removed_at"] is None:
                    given[s["starred_at"][:10]] = given.get(s["starred_at"][:10], 0) + 1
            self._days[repo] = (views, given)
        return self._days[repo]

    def _measure(self, p: dict, events: list[tuple[str, str]], on: date | None = None) -> dict:
        """The effect of a publication as it is known now, or as it was known on the day `on`: with the days complete
        before it and the other events published until then. This is the only place that judges an effect."""
        repo = next(r for r in self.repos if r["name"] == p["repo"])
        end = self.end if on is None else min(self.end, on - timedelta(days=1))
        lists = self.source_lists("referrer", None if on is None else _day(on))
        sent = [s["uniques"] for s in lists if p["site"] and s["repo"] == p["repo"]
                and s["name"].lower().removeprefix("www.") == p["site"]]  # fmt: skip
        out = {k: p[k] for k in ("repo", "url", "source", "author", "published_at", "dated", "reach", "comments")}
        out |= {"title": clean(p["title"], 100), "visitors_sent_14d": max(sent, default=None), "verdict": "undated",
                "visitors": None, "stars": None, "curve": None, "also": 0}  # fmt: skip
        if not p["published_at"]:
            return out
        day = date.fromisoformat(p["published_at"][:10])
        known = [at for at, what in events if what != p["url"] and (on is None or at[:10] <= _day(on))]
        out["also"] = sum(-3 <= (date.fromisoformat(at[:10]) - day).days <= 6 for at in known)
        views, given = self.per_day(p["repo"])
        born = date.fromisoformat(repo["created_at"][:10])

        def series(known) -> list[int | None]:
            days = [day + timedelta(days=i) for i in range(-7, 8)]
            return [known(d) if born <= d <= end else None for d in days]

        visitors, stars = series(lambda d: views.get(_day(d))), series(lambda d: given.get(_day(d), 0))
        out["visitors"], out["stars"] = _compare(visitors, 3.0, 10), _compare(stars, 2.0, 3)
        enough = any(v is not None for v in visitors)
        out["curve"] = {"of": "visitors" if enough else "stars", "values": visitors if enough else stars}
        if on is not None:
            out["series"] = {"visitors": visitors, "stars": stars}
        measured = [m for m in (out["visitors"], out["stars"]) if m]
        if (end - day).days < 2:
            out["verdict"] = "early"
        elif not measured:
            out["verdict"] = "no_baseline"
        elif any(m["clear"] for m in measured):
            out["verdict"] = "shared" if out["also"] else "clear"
        else:
            out["verdict"] = "none"
        return out

    def impact_history(self, p: dict, events: list[tuple[str, str]]) -> list[dict]:
        """How the verdict on a publication grew: one entry for each day on which what was known changed, from the
        day Sternwarte found it. The last entry is the verdict of today."""
        judged = ("verdict", "visitors", "stars", "also", "visitors_sent_14d", "curve", "series")
        found = (p.get("found_at") or p["published_at"] or "")[:10]
        first = max(found, (p["published_at"] or "")[:10]) or _day(self.today)
        start = min(date.fromisoformat(first), self.today)
        # After nine days the week after is complete; later only another event or a new list of referrers changes it.
        days = [start + timedelta(days=i) for i in range(10) if start + timedelta(days=i) < self.today]
        later = {at[:10] for at, what in events if what != p["url"]} | {
            s["day"] for s in self.store.rows("select distinct day from sources where repo=?", p["repo"])
        }
        days += [date.fromisoformat(d) for d in sorted(later) if days and _day(days[-1]) < d < _day(self.today)]
        states: list[dict] = []
        for on in [*days, self.today]:
            measured = self._measure(p, events, on)
            state = {k: measured.get(k) for k in judged}
            if not states or any(states[-1][k] != state[k] for k in judged):
                states.append({"from": _day(on), **state})
        return states

    # ---- early warnings ------------------------------------------------------------------------------

    def alerts(self) -> list[dict]:
        found: list[dict] = []

        def add(severity: str, rule: str, repo: str | None = None, url: str | None = None, **values) -> None:
            text = alert_text(rule, repo=repo or "", **values)
            found.append({"severity": severity, "rule": rule, "repo": repo, "url": url, **text})

        self._collector_alerts(add)
        for repo in self.repos:
            self._traffic_alerts(repo, add)
            self._community_alerts(repo, add)
            self._maintenance_alerts(repo, add)
            self._publication_alerts(repo["name"], add)
        return sorted(found, key=lambda a: SEVERITIES.index(a["severity"]))

    def _collector_alerts(self, add) -> None:
        listing = self.store.rows("select last_ok from sync where repo='*' and part='repos'")
        if not listing or not listing[0]["last_ok"] or _hours_since(listing[0]["last_ok"], self.now) > 24:
            add("critical", "collector_down")
        views = self.store.rows("select max(last_ok) as ok from sync where part='views'")
        last_ok = views[0]["ok"] if views else None
        if last_ok is None:
            add("critical", "traffic_never")
        elif _hours_since(last_ok, self.now) > 36:
            loss = date.fromisoformat(last_ok[:10]) + timedelta(days=13)
            add("critical", "traffic_stale", since=last_ok[:10], loss=_day(loss))

    def _traffic_alerts(self, repo: dict, add) -> None:
        name, url = repo["name"], repo["url"] + "/graphs/traffic"
        s = self.summary(name)
        now7, prev7 = s["visitors"]["last7"], s["visitors"]["previous7"]
        if now7 is not None and prev7 and prev7 >= 20 and now7 < 0.6 * prev7:
            add("warning", "visitors_drop", name, url, now=now7, before=prev7, percent=round(100 - 100 * now7 / prev7))
        views = {t["day"]: t["count"] for t in self.traffic if t["repo"] == name and t["kind"] == "views"}
        last = views.get(_day(self.end))
        before = [views[d] for i in range(1, 8) if (d := _day(self.end - timedelta(days=i))) in views]
        if last and last >= 30 and len(before) >= 5 and last >= 3 * max(median(before), 1):
            top = next((r["name"] for r in self.sources("referrer") if r["repo"] == name), "?")
            add("chance", "views_spike", name, url, views=last, median=round(median(before)), source=top)
        visitors14 = self.traffic_sum("views", "uniques", 14, repo=name) or 0
        if visitors14 >= 100 and s["conversion14"] is not None and s["conversion14"] < 1:
            add("notice", "low_conversion", name, repo["url"], visitors=visitors14, rate=s["conversion14"])

    def _community_alerts(self, repo: dict, add) -> None:
        name = repo["name"]
        for i in self.store.rows(
            "select * from issues where repo=? and closed_at is null and external=1 order by created_at", name
        ):
            hours = _hours_since(i["created_at"], self.now)
            if not i["answered"] and hours > 48:
                kind = "pr_unanswered" if i["is_pr"] else "issue_unanswered"
                add("warning", kind, name, i["url"], number=i["number"], title=clean(i["title"]), days=int(hours // 24))
            elif i["is_pr"] and hours > 14 * 24:
                add("notice", "pr_open_long", name, i["url"], number=i["number"], days=int(hours // 24))
        lost = [
            s
            for s in self.stars
            if s["repo"] == name and s["removed_at"] and _hours_since(s["removed_at"], self.now) < 168
        ]
        if len(lost) >= 2:
            add("notice", "stars_lost", name, repo["url"], count=len(lost))
        mine = [s["starred_at"] for s in self.stars if s["repo"] == name and s["removed_at"] is None]
        if len(mine) >= 5 and _hours_since(mine[-1], self.now) > 14 * 24:
            add("notice", "stars_stalled", name, repo["url"], days=int(_hours_since(mine[-1], self.now) // 24))
        elif s7 := len(self.new_stars(7, repo=name)):
            before = len(self.new_stars(7, 7, name))
            if s7 >= 5 and s7 >= 2 * max(before, 1):
                add("chance", "stars_rising", name, repo["url"] + "/stargazers", now=s7, before=before)

    def _maintenance_alerts(self, repo: dict, add) -> None:
        name = repo["name"]
        if repo["ci_failing"]:
            add("warning", "ci_failing", name, repo["url"] + "/actions", workflows=clean(repo["ci_failing"]))
        released = self.store.rows("select max(published_at) as at from releases where repo=?", name)[0]["at"]
        if released and repo["pushed_at"] and repo["pushed_at"] > released:
            days = int(_hours_since(released, self.now) // 24)
            if days > 45:
                add("notice", "release_old", name, repo["url"] + "/releases", days=days)

    def _publication_alerts(self, name: str, add) -> None:
        mine = [p for p in self.impact() if p["repo"] == name and p["published_at"]]
        fresh = [p for p in mine if 0 <= _hours_since(p["published_at"], self.now) < 72]
        if fresh:
            add("chance", "publication_new", name, fresh[0]["url"], count=len(fresh), title=fresh[0]["title"])
        # A date alone recommends nothing: stars rose too, or the site itself sent a fair share of the visitors.
        worked = [
            p
            for p in mine
            if p["verdict"] == "clear"
            and _hours_since(p["published_at"], self.now) < 21 * 24
            and ((p["stars"] or {}).get("clear") or 4 * (p["visitors_sent_14d"] or 0) >= p["visitors"]["extra"])
        ]
        if worked:

            def extra(p: dict, field: str) -> int:
                return max(0, (p[field] or {}).get("extra", 0))

            best = max(worked, key=lambda p: (extra(p, "stars"), extra(p, "visitors")))
            values = {"stars": extra(best, "stars"), "visitors": extra(best, "visitors")}
            add("chance", "publication_worked", name, best["url"], title=best["title"], **values)

    # ---- payloads ------------------------------------------------------------------------------------

    def dashboard(self) -> dict:
        releases = self.store.rows("select repo, tag, published_at, downloads from releases order by published_at")
        synced = self.store.rows("select max(last_ok) as at from sync")
        return {
            "generated_at": self.now.strftime("%Y-%m-%dT%H:%M:%SZ"),
            "synced_at": synced[0]["at"] if synced else None,
            "window_end": _day(self.end),
            "demo": False,
            "total": self.summary(),
            "repos": [
                {k: r[k] for k in ("name", "slot", "created_at", "description", "url", "homepage", "language")}
                | {"ci_failing": r["ci_failing"], "summary": self.summary(r["name"])}
                for r in self.repos
            ],
            "stars": [
                {"repo": s["repo"], "login": who(s), "at": s["starred_at"]}
                for s in self.stars
                if s["removed_at"] is None
            ],
            "traffic": self.traffic,
            "downloads": [
                s
                for s in self.store.rows(
                    "select repo, day, downloads from snapshots where downloads is not null order by day"
                )
                if s["repo"] in self.names
            ],
            "pypi": self.pypi,
            "releases": [r for r in releases if r["repo"] in self.names],
            "referrers": self.sources("referrer"),
            "paths": self.sources("path"),
            "publications": self.impact(),
            "alerts": self.alerts(),
        }

    def briefing(self) -> dict:
        """The day in figures, small enough for a language model to read in one go."""
        fresh = self.new_stars(1)
        movers = sorted(
            ({"repo": r["name"], **self.summary(r["name"])} for r in self.repos),
            key=lambda m: (m["stars_7d"], m["visitors"]["last7"] or 0),
            reverse=True,
        )
        lo, hi = self.window(7)
        week_ago = (self.now - timedelta(days=7)).strftime("%Y-%m-%dT%H:%M:%SZ")
        return {
            "date": _day(self.today),
            "traffic_window": {"from": lo, "to": hi, "note": "GitHub reports traffic with a delay of about one day"},
            "totals": self.summary(),
            "new_stars_24h": [{"repo": s["repo"], "login": who(s), "at": s["starred_at"]} for s in fresh][:50],
            "repositories": movers,
            "releases_7d": self.store.rows(
                "select repo, tag, published_at, downloads from releases where published_at>=? "
                "order by published_at desc",
                week_ago,
            ),
            "publications_14d": [
                {k: v for k, v in p.items() if k != "curve"}
                for p in self.impact()
                if p["published_at"] and _hours_since(p["published_at"], self.now) < 14 * 24
            ][:10],
            "top_referrers_14d": self.sources("referrer")[:8],
            "alerts": self.alerts(),
        }
