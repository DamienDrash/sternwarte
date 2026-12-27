"""Read-only access to the GitHub REST API: with a token, without one, or through the `gh` CLI."""

import json
import subprocess
import urllib.error
import urllib.request

API = "https://api.github.com"
JSON = "application/vnd.github+json"
MAX_PAGES = 100


class GitHubError(Exception):
    def __init__(self, status: int, path: str, message: str = ""):
        super().__init__(f"HTTP {status} for {path}: {message}"[:300])
        self.status = status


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
        headers = {"Accept": accept, "User-Agent": "sternwarte", "X-GitHub-Api-Version": "2022-11-28"}
        if self._token:
            headers["Authorization"] = f"Bearer {self._token}"
        request = urllib.request.Request(API + path, headers=headers)  # noqa: S310 (constant https origin)
        try:
            with urllib.request.urlopen(request, timeout=30) as response:  # noqa: S310
                return json.load(response)
        except urllib.error.HTTPError as e:
            try:
                message = json.load(e).get("message", "")
            except (ValueError, AttributeError):
                message = ""
            raise GitHubError(e.code, path, message) from None
        except (urllib.error.URLError, TimeoutError, ValueError) as e:
            raise GitHubError(0, path, type(e).__name__) from None

    def _gh(self, path: str, accept: str):
        run = subprocess.run(
            ["gh", "api", path.lstrip("/"), "-H", f"Accept: {accept}"], capture_output=True, text=True, timeout=60
        )
        if run.returncode:
            status = run.stderr.rpartition("(HTTP ")[2][:3]
            raise GitHubError(int(status) if status.isdigit() else 0, path, "gh api failed")
        return json.loads(run.stdout)
