"""The page as it is served, and the demo that shows every form it has."""

import json
import re
from datetime import UTC, datetime

import pytest
from test_sternwarte import running

from sternwarte import demo, oauth
from sternwarte.config import Config
from sternwarte.instrument import payload
from sternwarte.metrics import Metrics
from sternwarte.store import Store
from sternwarte.web import PAGE_CSP, STATIC, DashboardHandler, McpHandler, make_server


@pytest.fixture(scope="module")
def shown():
    now = datetime.now(UTC)
    with Store(":memory:") as store:
        demo.fill(store, now)
        return payload(Metrics(store, now))


def test_the_demo_shows_every_form_the_page_has(shown):
    found = shown["event"]
    assert found["repo"] == "lunar-lint" and (found["before"], found["stars"]) == (26, 17)
    first, second = found["candidates"]
    assert [s["stage"] for s in first["stages"]] == ["probable", "supported"] and second["stages"][0][
        "stage"
    ] == "possible"
    assert (first["stars_before"], first["stars_after"]) == (5, 12)
    assert {j["repo"] for j in shown["jumps"]} >= {"orbit-db", "pulsar-cli", "lunar-lint"}
    assert {p["verdict"] for p in shown["publications"]} >= {"clear", "shared", "none", "early", "undated"}
    assert {s["precision"] for s in shown["stars"]} == {"exact", "day"}
    assert {s["name"]: s["state"] for s in shown["sources"]}["pypi"] == "failing"
    recorded = {t["day"] for t in shown["traffic"]}
    assert len(recorded) == demo.RECORDED - 1  # one day was never fetched
    assert all(p["url"].startswith("https://example.org/") for p in shown["publications"])
    assert shown["total"]["stars"] == len(shown["stars"]) == 1090


def test_the_demo_is_written_with_the_page_and_marked(tmp_path):
    demo.build(tmp_path)
    data = json.loads((tmp_path / "api" / "instrument.json").read_text())
    assert data["demo"] is True and data["stars"]
    page = (tmp_path / "index.html").read_text()
    assert 'src="instrument.js"' in page and "<script>" not in page
    loaded = re.findall(
        r'<(?:script|img|link rel="(?:icon|stylesheet|apple-touch-icon)")[^>]*(?:src|href)="([^"]+)"', page
    )
    assert "instrument.css" in loaded and not [address for address in loaded if "//" in address]
    assert (tmp_path / "instrument.js").stat().st_size > 100_000 and (tmp_path / "instrument.css").is_file()


def test_the_demo_says_what_it_is_and_where_the_project_lives(tmp_path):
    demo.build(tmp_path)
    page = (tmp_path / "index.html").read_text()
    assert f'<link rel="canonical" href="{demo.SITE}">' in page and f'<a id="code" href="{demo.CODE}">' in page
    assert page.count("<h1") == page.count("<title>") == page.count('name="description"') == 1
    assert len(demo.TITLE) <= 65 and len(demo.ABOUT) <= 200 and "noindex" not in page
    facts = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', page)[1])
    assert facts["name"] == "Sternwarte" and facts["sameAs"] == demo.CODE
    assert "invented" in page.split("<noscript>")[1].split("</noscript>")[0]
    assert (tmp_path / "social-preview.png").is_file() and "og:image" in page
    assert demo.BING_CODE in page and demo.GOOGLE_FILE in (tmp_path / demo.GOOGLE_FILE).read_text()
    assert f"<loc>{demo.SITE}</loc>" in (tmp_path / "sitemap.xml").read_text()


def test_the_page_loads_nothing_from_elsewhere_and_runs_no_inline_script():
    assert "script-src 'self'" in PAGE_CSP and "'unsafe-inline'" not in PAGE_CSP.split("script-src")[1].split(";")[0]
    assert "default-src 'none'" in PAGE_CSP and "connect-src 'self'" in PAGE_CSP
    for name in ("index.html", "instrument.css"):
        text = (STATIC / name).read_text()
        assert "//" not in text.replace("http://www.w3.org/2000/svg", ""), name
    page = (STATIC / "index.html").read_text()
    assert "<script>" not in page and "javascript:" not in page and not re.search(r"\son[a-z]+\s*=", page)
    assert re.findall(r"<script[^>]*>", page) == ['<script type="module" src="instrument.js">']
    bundle = (STATIC / "instrument.js").read_text()
    assert set(re.findall(r"https?://[\w./-]+", bundle)) <= {
        "http://www.w3.org/1999/xhtml",
        "http://www.w3.org/2000/svg",
    }


def test_the_dashboard_serves_the_payload_and_the_public_port_does_not(tmp_path, monkeypatch):
    path = tmp_path / "sternwarte.db"
    with Store(path) as store:
        demo.fill(store, datetime.now(UTC))
    server = make_server(("127.0.0.1", 0), DashboardHandler, config=Config(data_dir=tmp_path))
    web = running(server)
    status, headers, data = web("GET", "/api/instrument.json")
    assert status == 200 and data["demo"] is False and data["total"]["stars"] == len(data["stars"]) > 0
    assert headers["Cache-Control"] == "no-store" and headers["X-Content-Type-Options"] == "nosniff"
    for name in ("/", "/instrument.js", "/instrument.css"):
        status, headers, _body = web("GET", name)
        assert status == 200 and headers["Content-Security-Policy"] == PAGE_CSP, name
    assert web("GET", "/app.js")[0] == 404
    server.shutdown()
    monkeypatch.setattr(oauth, "ITERATIONS", 1000)
    auth = oauth.OAuth(":memory:", "https://example.org/sternwarte", oauth.hash_passphrase("open sesame"))
    public = make_server(("127.0.0.1", 0), McpHandler, config=Config(data_dir=tmp_path), oauth=auth)
    assert running(public)("GET", "/api/instrument.json")[0] == 404
    public.shutdown()
