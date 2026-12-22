# ROADMAP · Sternwarte

**As of:** 2026-12-22 · v0.1.0 · stage alpha

## M1 · Core · Gewicht 40 · erfüllt: 40
- [x] **M1.1 Collector and storage** — `tests/test_sternwarte.py`, first real run without failures 2026-12-22
- [x] **M1.2 Early warnings** — 16 rules, `docs/ALERTS.md`
- [x] **M1.3 MCP server with OAuth** — whole flow tested over HTTP

## M2 · Dashboard · Gewicht 30 · erfüllt: 30
- [x] **M2.1 Galaxy with time lapse** — checked in Chrome, desktop and phone width
- [x] **M2.2 Key figures, charts, comparison** — `docs/images/dashboard.webp`

- [x] **M2.3 Publications and their effect** — `docs/PUBLICATIONS.md`, tests, first run with real data 2026-12-22

## M3 · Operation · Gewicht 30 · erfüllt: 20
- [x] **M3.1 Running on a server** ⚙ — dashboard answers in the tailnet only; the public MCP endpoint answers 401 without a token and serves both OAuth documents (2026-12-22)
- [x] **M3.2 Read-only token in place** 👤 — first collection on the server with traffic and without a failure (2026-12-22)
- [ ] **M3.3 Connected to ChatGPT, first briefing** 👤

## Later, without a date
- Badges for a README
- Checked by hand in Safari and Firefox
