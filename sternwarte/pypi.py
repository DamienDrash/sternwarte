"""Downloads of the Python package of a repository, as PyPIStats counts them. A separate figure, never a part of the
downloads from GitHub: known mirrors are left out, but many requests still come from scanners, bots and CI."""

import json
from datetime import datetime, timedelta
from urllib.parse import quote, urlsplit

from .config import Config
from .github import GitHubError
from .outside import Outside
from .shape import count, record, records, text
from .store import Store

EVERY_HOURS = 20


class PyPI:
    def __init__(self, config: Config, store: Store, now: datetime, outside: Outside):
        self.config, self.store, self.now, self.outside = config, store, now, outside

    def due(self, repo: dict) -> bool:
        """At most once a day."""
        found = self.store.rows("select last_ok from sync where repo=? and part='pypi'", repo["name"])
        last = found[0]["last_ok"] if found else None
        return last is None or self.now - datetime.fromisoformat(last) > timedelta(hours=EVERY_HOURS)

    def collect(self, repo: dict) -> None:
        """PyPIStats keeps 180 days, so each run fills gaps. Older days stay stored here."""
        name = repo["name"]
        if not self._published(repo):
            return
        self.outside.pause(1)
        answer = self._json(f"https://pypistats.org/api/packages/{quote(name.lower())}/system", repo)
        if answer is None:
            return
        days: dict[str, dict] = {}
        for row in records(answer["data"]):
            date = text(row["date"])
            day = days.setdefault(date, {"repo": name, "day": date, "downloads": 0, "with_system": 0})
            day["downloads"] += count(row["downloads"])
            if row["category"] != "null":
                day["with_system"] += row["downloads"]
        self.store.upsert("pypi", ("repo", "day"), days.values())

    def _published(self, repo: dict) -> bool:
        """Whether the package of the same name belongs to this repository: its page on PyPI has to link here."""
        name = repo["name"]
        answer = self._json(f"https://pypi.org/pypi/{quote(name)}/json", repo)
        if answer is None:
            return False
        info = record(answer["info"])
        links = [info.get("home_page"), *(info.get("project_urls") or {}).values()]
        wanted = [self.config.owner.lower(), name.lower()]
        for link in links:
            url = urlsplit((link or "").lower())
            path = [p.removesuffix(".git") for p in url.path.strip("/").split("/")[:2]]
            if url.hostname in ("github.com", "www.github.com") and path == wanted:
                return True
        return False

    def _json(self, url: str, repo: dict) -> dict | None:
        """The answer, or None if there is no such package, or one too new for statistics."""
        try:
            return record(json.loads(self.outside.get(url, about=repo)))
        except GitHubError as e:
            if e.status == 404:
                return None
            raise
