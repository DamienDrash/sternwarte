"""One collection run: read GitHub, write SQLite. Each part fails on its own and is logged in `sync`."""

import sqlite3
import time
from collections import Counter
from datetime import UTC, date, datetime, timedelta

from .config import Config
from .github import GitHub
from .net import fetch
from .outside import Outside, is_public
from .publications import Publications, feed_names
from .pypi import PyPI
from .shape import UnexpectedAnswer, count, record, records, text
from .store import Store

INSIDERS = {"OWNER", "MEMBER", "COLLABORATOR"}
# Files of a release that no person installs: checksums, signatures, attestations, updater manifests.
NOT_A_DOWNLOAD = (
    ".sha256", ".sha512", ".sig", ".asc", ".minisig", ".pem", ".jsonl", ".json", ".txt", ".yml", ".yaml", ".blockmap",
    ".zsync",
)  # fmt: skip


def iso(moment: datetime) -> str:
    return moment.strftime("%Y-%m-%dT%H:%M:%SZ")


def github_day(moment: datetime) -> date:
    """The day GitHub's star history puts a moment into: Pacific time. Written out, because small images lack tzdata."""
    march = datetime(moment.year, 3, 8 + (6 - date(moment.year, 3, 8).weekday()) % 7, 10, tzinfo=UTC)
    november = datetime(moment.year, 11, 1 + (6 - date(moment.year, 11, 1).weekday()) % 7, 9, tzinfo=UTC)
    return (moment - timedelta(hours=7 if march <= moment < november else 8)).date()


def counts_as_download(asset_name: str) -> bool:
    name = asset_name.lower()
    return not (name.endswith(NOT_A_DOWNLOAD) or name.startswith("sha256sums"))


class Collector:
    def __init__(
        self, config: Config, store: Store, github: GitHub, now: datetime | None = None, get=fetch, pause=time.sleep
    ):
        self.config, self.store, self.github = config, store, github
        self.now = now or datetime.now(UTC)
        self.today = self.now.date()
        outside = Outside(get, pause)
        self.publications = Publications(config, store, github, self.now, outside)
        self.pypi = PyPI(config, store, self.now, outside)

    def run(self) -> list[str]:
        """Returns the failures of this run as readable lines. Without the list of repositories nothing else is asked:
        only a fresh one says which of them are private now."""
        failures: list[str] = []
        repos: list[dict] = []
        feeds = feed_names(self.config.feeds)
        try:
            self._forget_feeds([name for name, _address in feeds])
        except sqlite3.Error as e:  # the next run tries again
            failures.append(f"*/feeds: old state not dropped, {type(e).__name__}: {e}")
        if not self._part("*", "repos", lambda: repos.extend(self._list_repos()), failures):
            return failures
        for repo in repos:
            self._collect_repo(repo, failures)
        # Last, because these are other people's services: whatever fails here costs no traffic figure.
        for repo in repos:
            for part, work in self.publications.parts(repo):
                self._part(repo["name"], part, work, failures)
            if is_public(repo) and self.pypi.due(repo):
                self._part(repo["name"], "pypi", lambda r=repo: self.pypi.collect(r), failures)
        for name, address in feeds:
            self._part("*", name, lambda n=name, a=address: self.publications.feed(n, a, repos), failures)
        return failures

    def _forget_feeds(self, names: list[str]) -> None:
        """Drops the state of feeds no longer configured. Earlier versions kept the whole address there, with any key
        in it, so the bytes are overwritten too."""
        marks = ", ".join("?" * len(names))
        self.store.run("pragma secure_delete=on")
        self.store.run(f"delete from sync where repo='*' and part like 'feed %' and part not in ({marks})", *names)

    def _part(self, repo: str, part: str, work, failures: list[str]) -> bool:
        stamp, error = iso(self.now), None
        try:
            work()
        except Exception as e:  # whatever goes wrong here must not cost the parts that follow
            error = " ".join(f"{type(e).__name__}: {e}".split())[:300]
            failures.append(f"{repo}/{part}: {error}")
        row = {"repo": repo, "part": part, "last_try": stamp, "error": error}
        if error is None:
            row["last_ok"] = stamp
        try:
            self.store.upsert("sync", ("repo", "part"), [row])
        except sqlite3.Error as e:
            failures.append(f"{repo}/{part}: not logged, {type(e).__name__}: {e}")
        return error is None

    def _list_repos(self) -> list[dict]:
        c = self.config
        if c.include_private and self.github.authenticated:
            found = self.github.pages("/user/repos?affiliation=owner")
        else:
            found = self.github.pages(f"/users/{c.owner}/repos?type=owner")
        keep = [
            r
            for r in records(found)
            if r["owner"]["login"].lower() == c.owner.lower()
            and not r["fork"]
            and r["created_at"][:10] >= c.since
            and r["name"].lower() not in c.exclude
            and (c.include_private or not r["private"])
        ]
        keep.sort(key=lambda r: r["created_at"])
        rows = [
            {
                "name": text(r["name"]),
                "created_at": text(r["created_at"]),
                "description": r["description"] or "",
                "url": r["html_url"],
                "homepage": r["homepage"] or "",
                "language": r["language"] or "",
                "pushed_at": r["pushed_at"],
                "private": int(r["private"]),
                "active": 1,
                "stars": count(r["stargazers_count"]),
                "forks": count(r["forks_count"]),
            }
            for r in keep
        ]
        for row in rows:  # one by one, because each new repository takes the next free slot
            self.store.upsert("repos", ("name",), [row | {"slot": self.store.slot_for(row["name"])}])
        names = [row["name"] for row in rows]
        self.store.run(f"update repos set active=0 where name not in ({', '.join('?' * len(names))})", *names)
        return keep

    def _collect_repo(self, repo: dict, failures: list[str]) -> None:
        name = repo["name"]
        base = f"/repos/{self.config.owner}/{name}"
        self._part(name, "releases", lambda: self._releases(name, base), failures)
        self._part(name, "issues", lambda: self._issues(name, base), failures)
        self._part(name, "stars", lambda: self._stars(name, base), failures)
        if self.github.authenticated:
            # Without a token GitHub allows 60 requests an hour, so only the parts above run then.
            self._part(name, "details", lambda: self._details(name, base, repo["default_branch"]), failures)
            for kind in ("views", "clones"):
                self._part(name, kind, lambda kind=kind: self._traffic(name, base, kind, repo["created_at"]), failures)
            self._part(name, "sources", lambda: self._sources(name, base), failures)
        self._part(name, "snapshot", lambda: self._snapshot(name), failures)

    def _stars(self, name: str, base: str) -> None:
        """One row per star from GitHub's count per day. Names would need `Contents: write`, so new stars have none."""
        wanted: Counter[date] = Counter()
        weeks = records(self.github.pages(f"{base}/stargazers/history", size=30))
        if not weeks:
            return  # even a new repository has one week; an empty answer must not take back every star
        for week in weeks:
            sunday = datetime.fromtimestamp(week["week"], UTC).date()
            if len(week["days"]) != 7:
                raise UnexpectedAnswer("a week of the star history without 7 days")
            for i, stars in enumerate(week["days"]):
                wanted[sunday + timedelta(days=i)] += count(stars)
        known: dict[date, list[dict]] = {}
        for star in self.store.rows("select login, starred_at, removed_at from stars where repo=?", name):
            known.setdefault(github_day(datetime.fromisoformat(star["starred_at"])), []).append(star)
        for day in wanted.keys() | known.keys():
            rows = known.get(day, [])
            # Nameless stars first: which one was taken back is unknown, and a name is worth keeping.
            present = sorted((r for r in rows if not r["removed_at"]), key=lambda r: r["login"][0] != "?")
            for star in present[: max(0, len(present) - wanted[day])]:
                self.store.run(
                    "update stars set removed_at=? where repo=? and login=?", iso(self.now), name, star["login"]
                )
            # Today's star was given just now, as far as anyone can tell; an older one is put at noon Pacific time.
            noon = datetime(day.year, day.month, day.day, 20, tzinfo=UTC)
            at = self.now if day == github_day(self.now) else min(noon, self.now)
            self.store.upsert(
                "stars",
                ("repo", "login"),
                [
                    {"repo": name, "login": f"?{day}#{len(rows) + n}", "starred_at": iso(at), "removed_at": None}
                    for n in range(wanted[day] - len(present))
                ],
            )

    def _releases(self, name: str, base: str) -> None:
        rows = [
            {
                "repo": name,
                "tag": r["tag_name"],
                "published_at": r["published_at"],
                "downloads": sum(count(a["download_count"]) for a in r["assets"] if counts_as_download(a["name"])),
                "prerelease": int(r["prerelease"]),
            }
            for r in records(self.github.pages(f"{base}/releases"))
            if not r["draft"]
        ]
        self.store.upsert("releases", ("repo", "tag"), rows)

    def _issues(self, name: str, base: str) -> None:
        rows = []
        for i in records(self.github.pages(f"{base}/issues?state=all&sort=updated", limit=5)):
            external = i["author_association"] not in INSIDERS and i["user"]["type"] != "Bot"
            answered = not external or i["state"] == "closed"
            if not answered and i["comments"] and self.github.authenticated:
                comments = self.github.pages(f"{base}/issues/{i['number']}/comments", limit=2)
                answered = any(c["author_association"] in INSIDERS for c in comments)
            elif not answered and i["comments"]:
                answered = True  # unknown without a token; a comment exists, so no alarm is raised
            rows.append(
                {
                    "repo": name,
                    "number": i["number"],
                    "is_pr": int("pull_request" in i),
                    "title": i["title"],
                    "author": i["user"]["login"],
                    "external": int(external),
                    "created_at": i["created_at"],
                    "closed_at": i["closed_at"],
                    "answered": int(answered),
                    "url": i["html_url"],
                }
            )
        self.store.upsert("issues", ("repo", "number"), rows)
        for is_pr, column in ((0, "open_issues"), (1, "open_prs")):
            self.store.run(
                f"update repos set {column}="
                "(select count(*) from issues where repo=? and is_pr=? and closed_at is null) where name=?",
                name, is_pr, name,
            )  # fmt: skip

    def _details(self, name: str, base: str, branch: str) -> None:
        watchers = count(record(self.github.get(base))["subscribers_count"])
        answer = record(self.github.get(f"{base}/actions/runs?branch={branch}&status=completed&per_page=50"))
        latest: dict[int, dict] = {}
        for run in records(answer["workflow_runs"]):  # newest first
            if run["conclusion"] in ("success", "failure", "timed_out", "startup_failure"):
                latest.setdefault(run["workflow_id"], run)
        failing = sorted(r["name"] for r in latest.values() if r["conclusion"] != "success")
        self.store.run("update repos set watchers=?, ci_failing=? where name=?", watchers, ", ".join(failing), name)

    def _traffic(self, name: str, base: str, kind: str, created_at: str) -> None:
        rows = {
            text(d["timestamp"])[:10]: {
                "repo": name, "kind": kind, "day": d["timestamp"][:10],
                "count": count(d["count"]), "uniques": count(d["uniques"]),
            }
            for d in records(record(self.github.get(f"{base}/traffic/{kind}"))[kind])
        }  # fmt: skip
        # GitHub leaves out days without traffic and reports with a delay. A day that is missing from a
        # successful answer counts as a confirmed zero from the third day on; younger ones stay unknown.
        for age in range(3, 14):
            day = (self.today - timedelta(days=age)).isoformat()
            if day >= created_at[:10] and day not in rows:
                rows[day] = {"repo": name, "kind": kind, "day": day, "count": 0, "uniques": 0}
        counted = self.store.rows("select day from traffic where repo=? and kind=? and count>0", name, kind)
        for day in {r["day"] for r in counted}:
            if day in rows and rows[day]["count"] == 0:
                del rows[day]
        self.store.upsert("traffic", ("repo", "kind", "day"), rows.values())

    def _sources(self, name: str, base: str) -> None:
        day = self.today.isoformat()
        for kind, path, key in (("referrer", "referrers", "referrer"), ("path", "paths", "path")):
            rows = [
                {
                    "repo": name, "kind": kind, "day": day, "name": text(s[key]),
                    "count": count(s["count"]), "uniques": count(s["uniques"]),
                }
                for s in records(self.github.get(f"{base}/traffic/popular/{path}"))
            ]  # fmt: skip
            self.store.run("delete from sources where repo=? and kind=? and day=?", name, kind, day)
            self.store.upsert("sources", ("repo", "kind", "day", "name"), rows)

    def _snapshot(self, name: str) -> None:
        r = self.store.rows("select * from repos where name=?", name)[0]
        # Without a single answer about releases the downloads are unknown, not zero.
        known = "select 1 from sync where repo=? and part='releases' and last_ok is not null"
        total = "select coalesce(sum(downloads), 0) as n from releases where repo=?"
        downloads = self.store.rows(total, name)[0]["n"] if self.store.rows(known, name) else None
        row = {k: r[k] for k in ("stars", "forks", "watchers", "open_issues", "open_prs")}
        self.store.upsert(
            "snapshots",
            ("repo", "day"),
            [{"repo": name, "day": self.today.isoformat(), **row, "downloads": downloads}],
        )
