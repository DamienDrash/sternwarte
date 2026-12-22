"""One collection run: read GitHub, write SQLite. Each part fails on its own and is logged in `sync`."""

import time
from collections import Counter
from datetime import UTC, date, datetime, timedelta

from .config import Config
from .github import GitHub, GitHubError
from .publications import Publications, fetch
from .pypi import PyPI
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
        self.publications = Publications(config, store, github, self.now, get, pause)
        self.pypi = PyPI(config, store, self.now, get, pause)

    def run(self) -> list[str]:
        """Returns the failures of this run as readable lines."""
        failures: list[str] = []
        repos: list[dict] = []
        if not self._part("*", "repos", lambda: repos.extend(self._list_repos()), failures):
            return failures
        for repo in repos:
            self._collect_repo(repo, failures)
        # Last, because these are other people's services: whatever fails here costs no traffic figure.
        for repo in repos:
            for part, work in self.publications.parts(repo):
                self._part(repo["name"], part, work, failures)
            if self.pypi.due(repo):
                self._part(repo["name"], "pypi", lambda r=repo: self.pypi.collect(r), failures)
        for address in self.config.feeds:
            self._part("*", f"feed {address}", lambda a=address: self.publications.feed(a, repos), failures)
        return failures

    def _part(self, repo: str, part: str, work, failures: list[str]) -> bool:
        stamp, error = iso(self.now), None
        try:
            work()
        except GitHubError as e:
            error = str(e)
            failures.append(f"{repo}/{part}: {error}")
        row = {"repo": repo, "part": part, "last_try": stamp, "error": error}
        if error is None:
            row["last_ok"] = stamp
        self.store.upsert("sync", ("repo", "part"), [row])
        return error is None

    def _list_repos(self) -> list[dict]:
        c = self.config
        if c.include_private and self.github.authenticated:
            found = self.github.pages("/user/repos?affiliation=owner")
        else:
            found = self.github.pages(f"/users/{c.owner}/repos?type=owner")
        keep = [
            r
            for r in found
            if r["owner"]["login"].lower() == c.owner.lower()
            and not r["fork"]
            and r["created_at"][:10] >= c.since
            and r["name"].lower() not in c.exclude
            and (c.include_private or not r["private"])
        ]
        keep.sort(key=lambda r: r["created_at"])
        self.store.run("update repos set active=0")
        for r in keep:
            self.store.upsert(
                "repos",
                ("name",),
                [
                    {
                        "name": r["name"],
                        "slot": self.store.slot_for(r["name"]),
                        "created_at": r["created_at"],
                        "description": r["description"] or "",
                        "url": r["html_url"],
                        "homepage": r["homepage"] or "",
                        "language": r["language"] or "",
                        "pushed_at": r["pushed_at"],
                        "private": int(r["private"]),
                        "active": 1,
                        "stars": r["stargazers_count"],
                        "forks": r["forks_count"],
                    }
                ],
            )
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
        self._snapshot(name)

    def _stars(self, name: str, base: str) -> None:
        """One row per star from GitHub's count per day. Names would need `Contents: write`, so new stars have none."""
        wanted: Counter[date] = Counter()
        weeks = self.github.pages(f"{base}/stargazers/history", size=30)
        if not weeks:
            return  # even a new repository has one week; an empty answer must not take back every star
        for week in weeks:
            sunday = datetime.fromtimestamp(week["week"], UTC).date()
            for i, count in enumerate(week["days"]):
                wanted[sunday + timedelta(days=i)] += count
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
                "downloads": sum(a["download_count"] for a in r["assets"] if counts_as_download(a["name"])),
                "prerelease": int(r["prerelease"]),
            }
            for r in self.github.pages(f"{base}/releases")
            if not r["draft"]
        ]
        self.store.upsert("releases", ("repo", "tag"), rows)

    def _issues(self, name: str, base: str) -> None:
        rows = []
        for i in self.github.pages(f"{base}/issues?state=all&sort=updated", limit=5):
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
        watchers = self.github.get(base)["subscribers_count"]
        runs = self.github.get(f"{base}/actions/runs?branch={branch}&status=completed&per_page=50")["workflow_runs"]
        latest: dict[int, dict] = {}
        for run in runs:  # newest first
            if run["conclusion"] in ("success", "failure", "timed_out", "startup_failure"):
                latest.setdefault(run["workflow_id"], run)
        failing = sorted(r["name"] for r in latest.values() if r["conclusion"] != "success")
        self.store.run("update repos set watchers=?, ci_failing=? where name=?", watchers, ", ".join(failing), name)

    def _traffic(self, name: str, base: str, kind: str, created_at: str) -> None:
        rows = {
            d["timestamp"][:10]: {
                "repo": name, "kind": kind, "day": d["timestamp"][:10], "count": d["count"], "uniques": d["uniques"],
            }
            for d in self.github.get(f"{base}/traffic/{kind}")[kind]
        }  # fmt: skip
        # GitHub leaves out days without traffic and reports with a delay. A day that is missing from a
        # successful answer counts as a confirmed zero from the third day on; younger ones stay unknown.
        for age in range(3, 14):
            day = (self.today - timedelta(days=age)).isoformat()
            if day >= created_at[:10] and day not in rows:
                rows[day] = {"repo": name, "kind": kind, "day": day, "count": 0, "uniques": 0}
                known = "select 1 from traffic where repo=? and kind=? and day=? and count>0"
                if self.store.rows(known, name, kind, day):
                    del rows[day]
        self.store.upsert("traffic", ("repo", "kind", "day"), rows.values())

    def _sources(self, name: str, base: str) -> None:
        day = self.today.isoformat()
        for kind, path, key in (("referrer", "referrers", "referrer"), ("path", "paths", "path")):
            rows = [
                {"repo": name, "kind": kind, "day": day, "name": s[key], "count": s["count"], "uniques": s["uniques"]}
                for s in self.github.get(f"{base}/traffic/popular/{path}")
            ]
            self.store.run("delete from sources where repo=? and kind=? and day=?", name, kind, day)
            self.store.upsert("sources", ("repo", "kind", "day", "name"), rows)

    def _snapshot(self, name: str) -> None:
        r = self.store.rows("select * from repos where name=?", name)[0]
        downloads = self.store.rows("select coalesce(sum(downloads),0) as n from releases where repo=?", name)[0]["n"]
        row = {k: r[k] for k in ("stars", "forks", "watchers", "open_issues", "open_prs")}
        self.store.upsert(
            "snapshots",
            ("repo", "day"),
            [{"repo": name, "day": self.today.isoformat(), **row, "downloads": downloads}],
        )
