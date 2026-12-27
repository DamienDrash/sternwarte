"""Read-only access to the GitHub REST API: with a token, without one, or through the `gh` CLI."""

import json
import subprocess

from . import net

API = "https://api.github.com"
JSON = "application/vnd.github+json"
MAX_PAGES = 100
MAX_BYTES = 32 * 1024 * 1024  # a page of releases with many files is large
MAX_SECONDS = 120


class GitHubError(net.FetchError):
    pass


class GitHub:
    """Every request is a GET; there is no code path that writes to GitHub."""

    def __init__(self, token: str = "", via_gh: bool = False):
        self._token = token
        self._via_gh = via_gh

    @property
    def authenticated(self) -> bool:
        return bool(self._token) or self._via_gh

    def get(self, path: str, accept: str = JSON):
        return self._gh(path, accept) if self._via_gh else self._http(path, accept)

    def pages(self, path: str, accept: str = JSON, limit: int = MAX_PAGES, size: int = 100) -> list:
        out: list = []
        sep = "&" if "?" in path else "?"
        for page in range(1, limit + 1):
            batch = self.get(f"{path}{sep}per_page={size}&page={page}", accept)
            if not isinstance(batch, list):
                raise GitHubError(0, path, f"expected a list, got {type(batch).__name__}")
            out.extend(batch)
            if len(batch) < size:
                break
        return out

    def _http(self, path: str, accept: str):
        headers = {"Accept": accept, "X-GitHub-Api-Version": "2022-11-28"}
        try:
            # Never to another host: the token and the names of private repositories are for GitHub alone.
            status, body = net.request(
                API + path, headers, self._token, stay=True, limit=MAX_BYTES, seconds=MAX_SECONDS
            )
        except net.FetchError as e:
            raise GitHubError(0, path, e.message) from None
        try:
            answer = json.loads(body)
        except ValueError as e:
            answer = None
            if 200 <= status < 300:
                raise GitHubError(0, path, type(e).__name__) from None
        if not 200 <= status < 300:
            raise GitHubError(status, path, str(answer.get("message", "")) if isinstance(answer, dict) else "")
        return answer

    def _gh(self, path: str, accept: str):
        run = subprocess.run(
            ["gh", "api", path.lstrip("/"), "-H", f"Accept: {accept}"], capture_output=True, text=True, timeout=60
        )
        if run.returncode:
            status = run.stderr.rpartition("(HTTP ")[2][:3]
            raise GitHubError(int(status) if status.isdigit() else 0, path, "gh api failed")
        return json.loads(run.stdout)
