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


class Metrics:
    def __init__(self, store: Store, now: datetime | None = None):
        self.store = store
        self.now = now or datetime.now(UTC)
        self.today = self.now.date()
        self.repos = store.rows("select * from repos where active=1 order by slot")
        self.names = {r["name"] for r in self.repos}
        self.traffic = [t for t in store.rows("select * from traffic order by day") if t["repo"] in self.names]
        self.stars = [s for s in store.rows("select * from stars order by starred_at") if s["repo"] in self.names]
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
        """Change of a counter over `days`; None until snapshots reach back that far."""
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
        return total if found else None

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
            "watchers": sum(r["watchers"] or 0 for r in rows),
            "downloads": sum(r["downloads"] or 0 for r in releases),
            "downloads_7d": self.snapshot_delta("downloads", 7, repo),
            "open_issues": sum(r["open_issues"] or 0 for r in rows),
            "open_prs": sum(r["open_prs"] or 0 for r in rows),
            "conversion14": round(100 * stars14 / visitors14, 1) if visitors14 else None,
            "last_release": max((r["published_at"] for r in releases if r["published_at"]), default=None),
        }

    def sources(self, kind: str) -> list[dict]:
        """The newest 14-day list of each repository."""
        rows = self.store.rows(
            "select s.* from sources s join (select repo, kind, max(day) as day from sources group by repo, kind) m "
            "on s.repo=m.repo and s.kind=m.kind and s.day=m.day where s.kind=? order by s.count desc",
            kind,
        )
        return [
            {"repo": r["repo"], "name": clean(r["name"], 80), "count": r["count"], "uniques": r["uniques"]}
            for r in rows
            if r["repo"] in self.names
        ]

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
                for s in self.store.rows("select repo, day, downloads from snapshots order by day")
                if s["repo"] in self.names
            ],
            "releases": [r for r in releases if r["repo"] in self.names],
            "referrers": self.sources("referrer"),
            "paths": self.sources("path"),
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
            "top_referrers_14d": self.sources("referrer")[:8],
            "alerts": self.alerts(),
        }
