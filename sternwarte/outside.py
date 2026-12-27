"""The one way to services other than GitHub. A source gets an `Outside` and no other means of asking."""

import time


class PrivateRepository(Exception):
    pass


def is_public(repo: dict) -> bool:
    """Only a clear no counts; without the statement a repository is treated as private."""
    return repo.get("private") is False


class Outside:
    def __init__(self, get, pause=time.sleep):
        self._get, self.pause = get, pause

    def get(self, url: str, bearer: str = "", *, about: dict | None) -> bytes:
        """`about` is the repository the request is made for, None only if the address was configured by hand.
        The name of a private repository never leaves for another service, so its requests are refused."""
        if about is not None and not is_public(about):
            raise PrivateRepository("private repositories are not looked up outside GitHub")
        return self._get(url, bearer)
