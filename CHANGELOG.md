# Changelog

All notable changes to Sternwarte. The project follows [Semantic Versioning](https://semver.org/).

## Unreleased

### Added
- Publications: GitHub lists (dated by pull request or commit), Hacker News, feeds, referring sites, X with a paid token, and entries by hand
- Their effect: visitors and stars in the 7 days before and after, with a verdict, a card, marks in the charts and in the time lapse
- MCP tool `get_publications`, a section in the briefing, two rules (`publication_new`, `publication_worked`)
- Rings with the share of each repository in stars, visitors, cloners and downloads
- Small curves of the last 14 days in the key figures
- Downloads from PyPI per day (PyPIStats), for repositories whose package of the same name links back to them; shown apart from the downloads of releases, with the share that names an operating system
- Commands `sternwarte backup` and `sternwarte restore`
- Numbered migrations of the database, with a backup before the first change

### Changed
- **Action needed on a server:** the dashboard answers only under `localhost`, IP addresses and the host names in the new setting `STERNWARTE_ALLOWED_HOSTS`. Enter the name you open it with, for example that of `tailscale serve`; until then it answers 403 and says what to enter ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md#update)). The MCP port is unchanged
- A backup is written to a temporary file and checked before it gets its name
- Every part of a collection fails on its own, whatever the error; its type is stored in the table `sync`. An answer of an unexpected form counts as a failure and leaves stored figures alone
- The daily backup is written after a failed collection too, and a failed backup is reported
- Private repositories (`STERNWARTE_INCLUDE_PRIVATE`) are looked up nowhere but at `api.github.com`; for them, publications come from referring sites, feeds and by hand
- Requests go to public addresses only; every redirect is checked again, at most three are followed, and size and total time are limited. Feeds in a private network are no longer read, feeds over plain `http` are, and `HTTP_PROXY` and `HTTPS_PROXY` are not used
- A token is sent to the first host only, never after a redirect to another one
- New icon: an observatory with a telescope
- Glowing line charts with gradients, smooth curves that never leave the range of the real values, and a label on the highest day
- Charts on a phone are drawn narrower, so their text stays readable

### Fixed
- Downloads are unknown instead of 0 as long as GitHub has never answered the question about releases
- The change of downloads and forks over all repositories is unknown while it is unknown for one of them; it was shown as 0
- `.zsync` files, the update manifests of AppImages, no longer count as downloads
- The MCP server says that downloads leave out checksums, signatures and manifests, so assistants do not take the difference to GitHub's asset sum for a loss
- Stars come from the star history per day, because GitHub names stargazers only to tokens with write access since July 2026
- The image starts when the checkout was made under a strict umask

## Sternwarte v0.1.0 — 2026-12-22

Stage: alpha

### Added
- Collector for stars, traffic, referrers, popular pages, releases, issues and CI state, with SQLite storage
- Dashboard in German and English with a WebGL galaxy, time lapse, key figures, charts and comparison table
- 14 early-warning rules with a suggested action
- MCP server with six read-only tools, over stdio and over HTTPS with OAuth 2.1
- Static demo with simulated data
