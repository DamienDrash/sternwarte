<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Sternwarte. Every GitHub star is a star. Galaxy, traffic history, early warnings, MCP server.">
</p>

<p align="center"><img src="sternwarte/static/icon-256.png" width="112" alt=""></p>

<h1 align="center">Sternwarte</h1>

<p align="center"><b>English</b> · <a href="README.de.md" lang="de">Deutsch</a></p>

<p align="center">
  A self-hosted observatory for your GitHub repositories: a galaxy in which every star is a real one,<br>
  figures that outlive GitHub's 14 days, warnings that say what to do, and an MCP server for your daily briefing.
</p>

<p align="center">
  <a href="https://github.com/DamienDrash/sternwarte/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/DamienDrash/sternwarte/actions/workflows/ci.yml/badge.svg?branch=main"></a>
  <a href="#development-status"><img alt="Stage: alpha" src="https://img.shields.io/badge/stage-alpha-d28e05?style=flat-square"></a>
  <a href="#license"><img alt="License: Apache-2.0" src="https://img.shields.io/badge/license-Apache--2.0-4C566A?style=flat-square"></a>
  <a href="pyproject.toml"><img alt="Runtime dependencies: none" src="https://img.shields.io/badge/runtime%20dependencies-none-338ced?style=flat-square"></a>
  <a href="docs/MCP.md"><img alt="MCP server" src="https://img.shields.io/badge/MCP-server-9887ef?style=flat-square"></a>
</p>

<p align="center">
  <a href="https://damiendrash.github.io/sternwarte/"><b>Live demo</b></a> ·
  <a href="#install">Install</a> ·
  <a href="#early-warnings">Early warnings</a> ·
  <a href="#ask-it-from-chatgpt-or-claude">ChatGPT and Claude</a> ·
  <a href="#how-it-compares">Comparison</a> ·
  <a href="docs/README.md">Docs</a>
</p>

<p align="center">
  <img src="docs/images/time-lapse.webp" width="100%" alt="Animation: the time lapse replays the history of seven demo repositories. Stars flash up one after another and gather into coloured constellations around the bright core of a spiral galaxy while the counter climbs to 1,081.">
</p>
<p align="center"><sub>The time lapse on simulated demo data · recorded from the running page, 2026-12-22</sub></p>

GitHub shows traffic for 14 days, one repository at a time, and then deletes it. Sternwarte collects it
every six hours, keeps it in one SQLite file, and shows all repositories on one page. The first glance is
for joy: a galaxy with one constellation per repository. The second is for work: what changed, what needs
attention, and what to do about it.

> [!NOTE]
> **Stage alpha, first version from 2026-12-22.** Built for the
> repositories of its author. Interfaces may still change. Every known gap: [Development Status](#development-status).

## Highlights

- **A galaxy that counts.** One bright star per GitHub star, one constellation per repository. Hover names who
  gave it and when, a click filters the page, the time lapse replays history. Written in plain WebGL 2.
- **History beyond 14 days** for views, visitors, clones, referrers and popular pages.
- **Unknown is not zero.** Days GitHub did not report show as gaps, and a comparison appears only when both weeks
  are complete.
- **Early warnings with a next step**: 16 rules, from a drop in visitors to an issue nobody answered.
- **Publications and their effect.** Finds list entries on GitHub, Hacker News, feeds and sites that send visitors, and
  compares the week before with the week after. See [docs/PUBLICATIONS.md](docs/PUBLICATIONS.md).
- **An MCP server with seven read-only tools**, over HTTPS with OAuth for ChatGPT and Claude, or over stdio.
- **Two separate ports.** The dashboard stays in your private network; only the MCP endpoint needs to be public.
- **Nothing to install besides Python 3.11 or Docker**: no runtime dependencies, no build step, no telemetry.
- German and English, keyboard access for the charts, a table behind every line chart, reduced motion respected.

## The Dashboard

<p align="center">
  <img src="docs/images/dashboard.webp" width="100%" alt="Dashboard with demo data: warnings with suggested actions on top, below them tiles for stars, visitors, views, cloners, downloads, star rate, open issues and forks, each with its change against the week before.">
  <img src="docs/images/charts.webp" width="100%" alt="Charts with demo data: glowing curves of stars per repository, four rings with the share of each repository in stars, visitors, cloners and downloads, and daily views and clones with the highest day labelled.">
  <img src="docs/images/publications.webp" width="100%" alt="Publications with demo data: each row shows date, source, title, a small curve of the week before and after, visitors and stars per day before and after, and a verdict such as clear rise or no rise visible.">
</p>

| Figure | What it tells you | Source |
|---|---|---|
| Stars, with the change in 7 days | interest | star history, per day |
| Visitors and views, week against week | reach | traffic API |
| Clones and cloners | use, including CI and bots | traffic API |
| Downloads | installs; checksums, signatures and manifests are left out | release assets |
| PyPI downloads, with the share that names an operating system | installs through pip or uvx, including scanners and CI | PyPIStats |
| Star rate: new stars per 100 visitors | how well the README convinces | derived |
| Open issues and pull requests | workload | issues API |
| Referrers and popular pages | where to show up again | traffic API |

<p align="center">
  <img src="docs/images/constellation.webp" width="100%" alt="One repository in focus: its constellation fills the sky while the others fade, and the counter shows only its stars.">
</p>

## Early Warnings

Each rule names its trigger and suggests a step. All thresholds: [docs/ALERTS.md](docs/ALERTS.md).

| Level | Examples |
|---|---|
| Urgent | the token has expired, and from a named date on traffic is lost for good |
| Act | 40 % fewer visitors than the week before · an outside issue unanswered for 48 hours · red CI on the main branch |
| Notice | many visitors but hardly any stars · no new star for 14 days · commits without a release for 45 days |
| Chance | a rush of views with its strongest referrer · stars doubling within a week |

## Ask It from ChatGPT or Claude

> Give me my daily GitHub briefing.

`daily_briefing` answers that in one call: changes over 24 hours and 7 days, new stars, repositories by momentum,
releases, referrers, and warnings with their suggested action. Five more tools go into depth. The server implements
OAuth 2.1 with PKCE, client registration and rotating refresh tokens; you approve a client by typing one passphrase.

Set up ChatGPT, Claude or a local client: **[docs/MCP.md](docs/MCP.md)**.

## Install

Try it on your own repositories in a minute, with the [GitHub CLI](https://cli.github.com) you are already signed in to:

```bash
git clone https://github.com/DamienDrash/sternwarte && cd sternwarte
export STERNWARTE_OWNER=your-github-login
python3 -m sternwarte collect --via-gh
python3 -m sternwarte serve
```

Then open <http://127.0.0.1:8080>. For a server with Docker, a read-only token, a reverse proxy and the MCP endpoint,
follow **[docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)**.

The token is a fine-grained one with **Administration: read** (GitHub demands it for traffic), **Actions: read**,
**Issues: read** and **Pull requests: read**. Sternwarte only sends GET requests; there is no code that writes to GitHub.
Without a token it still shows stars, releases and issues.

Since July 2026 GitHub names stargazers only to tokens with **Contents: write**. Do not grant that: Sternwarte uses the
star history, which gives the number of stars per day, so every star appears in the galaxy, only without a name.

## How It Works

```mermaid
flowchart LR
  GH[GitHub REST API] -- every 6 hours, GET only --> C[Collector]
  C --> DB[(SQLite)]
  DB --> M[Metrics and rules]
  M --> D["Dashboard :8080<br>private network"]
  M --> S["MCP + OAuth :8081<br>public over HTTPS"]
  S --> A[ChatGPT, Claude]
```

One process, about 3,000 lines of Python and 1,100 of JavaScript. More: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## How It Compares

Read from the projects' own pages on 2026-12-22; *not stated* where a page is silent.

| | Sternwarte | [ghstats](https://github.com/vladkens/ghstats) | [gghstats](https://github.com/hrodrig/gghstats) | [Grafana 26059](https://grafana.com/grafana/dashboards/26059-github-repo-traffic-downloads/) |
|---|---|---|---|---|
| Traffic beyond 14 days | yes | yes | yes | yes, through Prometheus |
| Unknown days shown as gaps | yes | *not stated* | yes | *not stated* |
| Warnings with a suggested action | yes | *not stated* | *not stated* | *not stated* |
| MCP server | yes | *not stated* | *not stated* | *not stated* |
| Badges for a README | no | yes | *not stated* | no |
| Runs as | Python, SQLite | Rust, SQLite | Go, SQLite | Grafana, Prometheus and an exporter |

ghstats and gghstats are older and more widely used. If you want figures and no galaxy, start there. The rule that
unknown days are gaps and not zeros follows gghstats.

## Development Status

| Part | Status |
|---|---|
| Collector, storage, dashboard, galaxy | **Works**, covered by tests or checked by hand in Chrome |
| MCP over stdio and HTTPS with OAuth | **Works** in automated tests of the whole flow |
| Connection from ChatGPT and Claude | **Experimental** |
| Safari and Firefox | **Experimental**, not checked by hand |
| Alerts by mail or push, comparison with other owners' repositories | **Not planned** for now |

Known gaps: download history begins with the first collection, because GitHub only reports totals. A star that was
taken back before the first collection is invisible. Repositories with more than 10,000 stars are cut at 10,000. No
external security review has taken place.

## Documentation

[Deployment](docs/DEPLOYMENT.md) · [Configuration](docs/CONFIGURATION.md) · [MCP](docs/MCP.md) ·
[Early warnings](docs/ALERTS.md) · [Architecture](docs/ARCHITECTURE.md) · [Changelog](CHANGELOG.md) ·
[Roadmap](ROADMAP.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

The code was written by an AI agent (Claude Code) on behalf of Damien Frigewski, who decides on scope and releases.

## License

[Apache License 2.0](LICENSE). Not affiliated with GitHub, OpenAI or Anthropic.
