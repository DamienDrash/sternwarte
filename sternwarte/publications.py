"""Where others write about a repository: lists on GitHub, Hacker News, feeds, X, and sites that send visitors."""

import base64
import json
import re
import xml.etree.ElementTree as ET
from datetime import UTC, datetime, timedelta
from email.utils import parsedate_to_datetime
from urllib.parse import quote, urlsplit

from .config import Config
from .github import GitHub, GitHubError
from .net import FetchError
from .outside import Outside, is_public
from .shape import UnexpectedAnswer, record, records
from .store import Store

EVERY_HOURS = 20
MIN_LIST_STARS = 20  # below that, a GitHub hit is mostly a personal data dump
X_DAYS = 7  # how far back the search of X reaches, and for how long the reach of a post is measured again
X_NAME = re.compile(r"^[A-Za-z0-9_]{1,15}$")
HOST = re.compile(r"^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$")
# Referrers that are a search, an assistant or the project itself, not somebody's publication.
NOT_A_PUBLICATION = re.compile(
    r"(^|\.)(github\.com|google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.brave\.com|yahoo\.com|ecosia\.org|"
    r"baidu\.com|yandex\.[a-z]+|startpage\.com|kagi\.com|qwant\.com|chatgpt\.com|openai\.com|claude\.ai|perplexity\.ai|"
    r"gemini\.google\.com|copilot\.microsoft\.com|pypi\.org|npmjs\.com|crates\.io)$"
)
NETWORKS = {
    "t.co": ("x", "X", "https://x.com/search?f=live&q="),
    "x.com": ("x", "X", "https://x.com/search?f=live&q="),
    "twitter.com": ("x", "X", "https://x.com/search?f=live&q="),
    "reddit.com": ("reddit", "Reddit", "https://www.reddit.com/search/?sort=new&q="),
    "old.reddit.com": ("reddit", "Reddit", "https://www.reddit.com/search/?sort=new&q="),
    "com.reddit.frontpage": ("reddit", "Reddit", "https://www.reddit.com/search/?sort=new&q="),
    "linkedin.com": ("linkedin", "LinkedIn", "https://www.linkedin.com/search/results/content/?keywords="),
    "youtube.com": ("youtube", "YouTube", "https://www.youtube.com/results?search_query="),
}


def host_of(url: str) -> str:
    return (urlsplit(url).hostname or "").lower().removeprefix("www.")


def source_of(url: str) -> str:
    host = host_of(url)
    if host in NETWORKS:
        return NETWORKS[host][0]
    return {"news.ycombinator.com": "hackernews", "github.com": "github", "youtu.be": "youtube"}.get(host, "website")


def date_from_url(url: str) -> str | None:
    """A post on X carries its time in its number."""
    found = re.search(r"/status(?:es)?/(\d{15,20})", url) if source_of(url) == "x" else None
    if not found:
        return None
    seconds = ((int(found[1]) >> 22) + 1288834974657) / 1000
    return datetime.fromtimestamp(seconds, UTC).strftime("%Y-%m-%dT%H:%M:%SZ")


def feed_names(addresses: tuple[str, ...]) -> list[tuple[str, str]]:
    """Each address with the name it has in logs, errors and the database: its host, numbered if several share it.
    Path and query stay out, because either may hold a secret key."""
    named: list[tuple[str, str]] = []
    seen: dict[str, int] = {}
    for address in addresses:
        try:
            host = host_of(address) or "without a host"
        except ValueError:
            host = "without a host"
        seen[host] = seen.get(host, 0) + 1
        named.append((f"feed {host}" + (f" ({seen[host]})" if seen[host] > 1 else ""), address))
    return named


def feed_entries(body: bytes) -> list[dict]:
    """The entries of an RSS or Atom feed: link, title, time and the text to search in."""
    if b"<!DOCTYPE" in body[:2000].upper() or b"<!ENTITY" in body.upper():
        raise ValueError("feed with a document type")
    root = ET.fromstring(body)  # noqa: S314 (entities are refused above)
    if root.tag.rpartition("}")[2].lower() not in ("rss", "feed", "rdf"):
        raise UnexpectedAnswer("neither RSS nor Atom")
    out = []
    for item in root.iter():
        if item.tag.rpartition("}")[2] not in ("item", "entry"):
            continue
        fields: dict[str, str] = {}
        for child in item:
            tag = child.tag.rpartition("}")[2]
            value = (child.text or "").strip()
            if tag == "link" and not value and child.get("rel", "alternate") == "alternate":
                value = child.get("href", "")
            if value:
                fields.setdefault(tag, value)
        stamp = fields.get("pubDate") or fields.get("published") or fields.get("updated") or fields.get("date")
        try:
            at = parsedate_to_datetime(stamp) if "pubDate" in fields else datetime.fromisoformat(stamp or "")
        except (TypeError, ValueError):
            continue
        at = at if at.tzinfo else at.replace(tzinfo=UTC)
        out.append(
            {
                "url": fields.get("link", ""),
                "title": fields.get("title", ""),
                "at": at.astimezone(UTC).strftime("%Y-%m-%dT%H:%M:%SZ"),
                "text": "".join(item.itertext()) + " ".join(e.get("href", "") for e in item.iter()),
            }
        )
    return out


class Publications:
    def __init__(self, config: Config, store: Store, github: GitHub, now: datetime, outside: Outside):
        self.config, self.store, self.github, self.now, self.outside = config, store, github, now, outside
        self.stamp = now.strftime("%Y-%m-%dT%H:%M:%SZ")

    def add(self, repo: str, url: str, **values) -> None:
        """Stores a publication. A known date is never replaced by a later sighting, nor a manual entry by a machine.
        `found_at` is the first sighting and stays."""
        if urlsplit(url).scheme not in ("http", "https") or not host_of(url):
            return
        old = self.store.rows("select * from publications where repo=? and url=?", repo, url)
        row = {"repo": repo, "url": url, "source": source_of(url), "title": "", "published_at": None,
               "dated": "unknown", "reach": None, "comments": None, "site": "", "origin": "auto", "author": None,
               "found_at": old[0]["found_at"] if old else self.stamp} | values  # fmt: skip
        if old and (old[0]["origin"] == "manual" or (old[0]["dated"] == "exact" and row["dated"] != "exact")):
            row |= {k: old[0][k] for k in ("title", "published_at", "dated", "origin")}
        elif old and row["dated"] != "exact":
            row |= {k: old[0][k] for k in ("published_at", "dated")}
        if old:
            row |= {k: old[0][k] for k in ("reach", "comments", "author") if row[k] is None}
        self.store.upsert("publications", ("repo", "url"), [row])

    def parts(self, repo: dict) -> list[tuple[str, object]]:
        """What to look up for a repository now; each source at most once a day. For a private one only what is already
        stored: nobody else is asked about it, nor is its name searched for in public repositories on GitHub."""
        name = repo["name"]
        work = []
        if is_public(repo):
            if self.github.authenticated:
                work.append(("lists", lambda: self.lists(name, repo["created_at"])))
            work.append(("hackernews", lambda: self.hacker_news(repo)))
            if self.config.x_token:
                work.append(("x", lambda: self.x(repo)))
        if self.github.authenticated:
            work.append(("sites", lambda: self.sites(repo)))
        return [(part, job) for part, job in work if self._due(name, part)]

    def _last(self, repo: str, part: str) -> datetime | None:
        found = self.store.rows("select last_ok from sync where repo=? and part=?", repo, part)
        return datetime.fromisoformat(found[0]["last_ok"]) if found and found[0]["last_ok"] else None

    def _due(self, repo: str, part: str) -> bool:
        last = self._last(repo, part)
        return last is None or self.now - last > timedelta(hours=EVERY_HOURS)

    def _names(self, repo: dict) -> list[str]:
        home = re.sub(r"^https?://(www\.)?", "", repo.get("homepage") or "").rstrip("/")
        own = f"{self.config.owner}/{repo['name']}"
        return [own] + ([home] if "." in home and not home.lower().startswith("github.com") else [])

    def lists(self, name: str, born: str) -> None:
        """Repositories of others whose files link here, dated by the pull request or commit that brought the entry."""
        owner = self.config.owner
        term = quote(f'"{owner}/{name}" -user:{owner}')
        merged: dict[str, tuple[str, bool]] = {}
        pulls = records(record(self.github.get(f"/search/issues?q={term}+is:pr+is:closed&per_page=100"))["items"])
        for pull in sorted(pulls, key=lambda p: p["closed_at"] or ""):
            where = pull["repository_url"].partition("/repos/")[2]
            done = (pull.get("pull_request") or {}).get("merged_at")
            if done or not merged.get(where, ("", False))[1]:
                merged[where] = (done or pull["closed_at"], bool(done))
        self.outside.pause(7)  # GitHub allows ten code searches a minute
        code = records(record(self.github.get(f"/search/code?q={term}&per_page=100"))["items"])
        listed: dict[str, str] = {}
        for c in code:
            listed.setdefault(c["repository"]["full_name"], c.get("path", ""))
        dates = self.store.rows("select title, published_at from publications where repo=? and dated='exact'", name)
        known = {d["title"]: d["published_at"] for d in dates}
        first_look = self._last(name, "lists") is None
        for where in sorted(set(listed) | {w for w, (_at, done) in merged.items() if done}):
            try:
                meta = self.github.get(f"/repos/{where}")
            except GitHubError as e:
                if e.status in (403, 404, 451):
                    continue
                raise
            if meta["private"] or meta["fork"] or meta["stargazers_count"] < MIN_LIST_STARS:
                continue
            closed, done = merged.get(where, (None, False))
            at, dated = closed if done else known.get(where), "exact"
            if at is None:
                at = self._entry_date(where, listed[where], f"{owner}/{name}", born) or closed
            if at is None:  # found without a pull request: the day of the first sighting, unless it was there before us
                at, dated = (None, "unknown") if first_look else (self.stamp, "seen")
            site = host_of(meta.get("homepage") or "")
            if not site or site == "github.com":
                site = f"{meta['owner']['login'].lower()}.github.io"
            self.add(name, meta["html_url"], title=meta["full_name"], published_at=at, dated=dated,
                     reach=meta["stargazers_count"], site=site)  # fmt: skip

    def _entry_date(self, where: str, path: str, term: str, born: str) -> str | None:
        """The first commit whose version of the file names the repository, found by halving the file's history."""
        limit = 5
        try:
            address = f"/repos/{where}/commits?path={quote(path)}&since={born}"
            commits = self.github.pages(address, limit=limit)[::-1]  # oldest first

            def names_it(commit: dict) -> bool:
                file = self.github.get(f"/repos/{where}/contents/{quote(path)}?ref={commit['sha']}")
                return term.lower() in base64.b64decode(file["content"]).decode(errors="replace").lower()

            if not commits or not names_it(commits[-1]):
                return None
            low, high = 0, len(commits) - 1
            while low < high:
                middle = (low + high) // 2
                low, high = (low, middle) if names_it(commits[middle]) else (middle + 1, high)
        except (GitHubError, KeyError, TypeError, ValueError):
            return None  # too large, renamed or gone: the date stays unknown, the entry still counts
        cut_off = low == 0 and len(commits) == limit * 100
        return None if cut_off else commits[low]["commit"]["committer"]["date"]

    def hacker_news(self, repo: dict) -> None:
        for term in self._names(repo):
            address = "https://hn.algolia.com/api/v1/search_by_date?hitsPerPage=100&query=" + quote(f'"{term}"')
            for hit in records(record(json.loads(self.outside.get(address, about=repo)))["hits"]):
                text = " ".join(str(hit.get(k) or "") for k in ("url", "story_text", "comment_text", "title"))
                if term.lower() not in text.replace("&#x2F;", "/").lower():
                    continue
                self.add(
                    repo["name"], f"https://news.ycombinator.com/item?id={int(hit['objectID'])}",
                    title=hit.get("title") or hit.get("story_title") or "Hacker News",
                    published_at=hit["created_at"][:19] + "Z", dated="exact",
                    reach=hit.get("points"), comments=hit.get("num_comments"), site="news.ycombinator.com",
                )  # fmt: skip

    def x(self, repo: dict) -> None:
        """The official search of the last seven days. Every run asks for all of them, so that the reach of a post is
        measured again for as long as X returns it. X charges per post, at most once a day for the same one."""
        name = repo["name"]
        start = self.now - timedelta(days=X_DAYS) + timedelta(minutes=1)
        query = quote(f'url:"github.com/{self.config.owner}/{name}" -is:retweet')
        answer = record(
            json.loads(
                self.outside.get(
                    f"https://api.x.com/2/tweets/search/recent?query={query}&max_results=100"
                    f"&tweet.fields=created_at,public_metrics,author_id&expansions=author_id&user.fields=username"
                    f"&start_time={start:%Y-%m-%dT%H:%M:%SZ}",
                    self.config.x_token,
                    about=repo,
                )
            )
        )
        if "data" not in answer and "meta" not in answer:  # without a hit X sends `meta` alone
            raise UnexpectedAnswer("neither posts nor a count of them")
        users = records(record(answer.get("includes") or {}).get("users") or [])
        names = {u.get("id"): u["username"] for u in users if X_NAME.match(str(u.get("username") or ""))}
        rows = self.store.rows("select url from publications where repo=? and source='x'", name)
        known = {found[1]: r["url"] for r in rows if (found := re.search(r"/status/(\d+)", r["url"]))}
        posts = records(answer.get("data", []))
        for post in posts:
            counts, number, author = post.get("public_metrics", {}), int(post["id"]), names.get(post.get("author_id"))
            # An account may change its name; the number of the post stays, and with it the row.
            url = known.get(str(number), f"https://x.com/{author or 'i'}/status/{number}")
            self.add(name, url, title=post["text"], dated="exact", author=author,
                     published_at=post["created_at"][:19] + "Z", reach=counts.get("impression_count"),
                     comments=counts.get("reply_count"), site="t.co")  # fmt: skip
        if posts:  # the posts themselves take the place of "somebody on X sent visitors"
            self.store.run(
                "delete from publications where repo=? and source='x' and origin='auto' and dated<>'exact'", name
            )

    def feed(self, name: str, address: str, repos: list[dict]) -> None:
        """Errors carry the name from `feed_names`, never the address."""
        try:
            entries = feed_entries(self.outside.get(address, about=None))
        except FetchError as e:
            raise FetchError(e.status, name, e.message) from None
        except (ValueError, ET.ParseError) as e:
            raise FetchError(0, name, f"unreadable feed: {e}") from None
        for entry in entries:
            text = entry["text"].lower()
            for repo in repos:
                if any(term.lower() in text for term in self._names(repo)):
                    self.add(repo["name"], entry["url"], title=entry["title"], published_at=entry["at"], dated="exact",
                             site=host_of(entry["url"]))  # fmt: skip

    def sites(self, repo: dict) -> None:
        """Sites that send visitors and belong to no known publication, from the day they first did."""
        name = repo["name"]
        own = {f"{self.config.owner.lower()}.github.io", host_of(repo.get("homepage") or "")}
        known = {
            p["site"] for p in self.store.rows("select site, url from publications where repo=? and site<>''", name)
        }
        first = self.store.rows("select min(day) as day from sources where repo=? and kind='referrer'", name)[0]["day"]
        for row in self.store.rows(
            "select name, min(day) as day from sources where repo=? and kind='referrer' group by name", name
        ):
            host = row["name"].lower().removeprefix("www.")
            if (
                self.config.owner.lower() in host.split(".")
                or host in own
                or host in known
                or NOT_A_PUBLICATION.search(host)
                or not HOST.match(host)
            ):
                continue
            source, title, search = NETWORKS.get(host, ("website", host, ""))
            address = search + quote(f"github.com/{self.config.owner}/{name}") if search else f"https://{host}/"
            seen = row["day"] != first
            self.add(name, address, source=source, title=title, site=host, dated="seen" if seen else "unknown",
                     published_at=row["day"] + "T00:00:00Z" if seen else None)  # fmt: skip
