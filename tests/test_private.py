"""The name of a private repository goes to api.github.com and to nobody else."""

from urllib.parse import unquote, urlsplit

import pytest
from test_sternwarte import NOW, FakeGitHub, ago, config

from sternwarte.collect import Collector
from sternwarte.outside import Outside, PrivateRepository
from sternwarte.store import Store

SERVICES = {"hn.algolia.com", "api.x.com", "pypi.org", "blog.example"}


class Recording(FakeGitHub):
    def __init__(self, **answers):
        super().__init__(**answers)
        self.asked = []

    def get(self, path, accept=""):
        self.asked.append(unquote(path))
        return super().get(path, accept)


def run_everything(secret):
    """One run with every source switched on; returns all addresses asked outside GitHub, and the paths on GitHub."""
    asked = []

    def get(url, _bearer=""):
        asked.append(unquote(url))
        return b"{}"

    settings = config(include_private=True, x_token="test", feeds=("https://blog.example/feed",))
    referrers = [{"referrer": "forum.example.org", "count": 2, "uniques": 1}]
    public = FakeGitHub()._repo(homepage="https://alpha.example")
    github = Recording(repos=[public, secret], referrers=referrers)
    store = Store(":memory:")
    Collector(settings, store, github, NOW, get, lambda _s: None).run()
    return asked, github.asked, store


def test_no_request_outside_github_names_a_private_repository():
    secret = FakeGitHub()._repo("hidden-plan", private=True, homepage="https://quiet.example", description="Moonshot")
    asked, on_github, store = run_everything(secret)
    assert {urlsplit(u).hostname for u in asked} == SERVICES  # every source ran, so none is missing from this test
    for address in asked:
        assert not any(word in address.lower() for word in ("hidden", "quiet.example", "moonshot")), address
    assert any(p.startswith("/repos/me/hidden-plan/traffic") for p in on_github)
    assert not any("hidden-plan" in p for p in on_github if p.startswith("/search/"))
    # what needs no request still works for it
    assert store.rows("select title from publications where repo='hidden-plan'") == [{"title": "forum.example.org"}]


@pytest.mark.parametrize("repo", [{"name": "a", "private": True}, {"name": "a"}, {"name": "a", "private": None}])
def test_a_source_cannot_ask_about_a_private_repository(repo):
    asked = []
    outside = Outside(lambda *a: asked.append(a))
    with pytest.raises(PrivateRepository):
        outside.get("https://new-source.example/?q=a", about=repo)
    with pytest.raises(TypeError):
        outside.get("https://new-source.example/?q=a")  # a source has to say what the request is about
    assert asked == []


def test_a_repository_that_became_private_is_asked_about_no_more():
    repo = FakeGitHub()._repo("hidden-plan", created_at=ago(9))
    assert any("hidden-plan" in u for u in run_everything(repo)[0])
    assert not any("hidden-plan" in u for u in run_everything(repo | {"private": True})[0])
