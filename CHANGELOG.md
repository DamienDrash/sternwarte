# Changelog

All notable changes to Sternwarte. The project follows [Semantic Versioning](https://semver.org/).

## Unreleased

### Added
- The page is now "the instrument": a galaxy in three.js with a time wheel that turns every figure back to any day, and
  eight views of the same stars (galaxy, growth, shares, hours, visitors, origin, orbit, mentions), each with a table.
  Warnings and the state of every source sit behind the line "Sources" at the wheel; the table of the galaxy compares
  the repositories. Where each part of the old dashboard went: [frontend/README.md](frontend/README.md)
- Jumps: a day that brought at least 5 stars and as many as a usual week. The newest one gets a close-up with up to two
  publications near it, staged from "cause open" to "well supported" ([docs/PUBLICATIONS.md](docs/PUBLICATIONS.md#jumps))
- `/api/instrument.json` on the dashboard port: everything the page shows, with how well the moment of each star is
  known, the state of each group of sources, and for each publication how its verdict grew day by day
- The moment a publication was first seen is stored (`found_at`, schema 2); it is unknown for older rows
- Sources of the page in `frontend/`, built with esbuild into a bundle that is checked in; CI fails if they differ.
  Checks that measure the running page in 16 sizes
- Publications: GitHub lists (dated by pull request or commit), Hacker News, feeds, referring sites, X with a paid token, and entries by hand
- Their effect: visitors and stars in the 7 days before and after, with a verdict, a card, marks in the charts and in the time lapse
- MCP tool `get_publications`, a section in the briefing, two rules (`publication_new`, `publication_worked`)
- Rings with the share of each repository in stars, visitors, cloners and downloads
- Small curves of the last 14 days in the key figures
- Downloads from PyPI per day (PyPIStats), for repositories whose package of the same name links back to them; shown apart from the downloads of releases, with the share that names an operating system
- Commands `sternwarte backup` and `sternwarte restore`
- Numbered migrations of the database, with a backup before the first change

### Changed
- The page loads three.js (MIT) from its own bundle and nothing from another server. The former page (`app.js`,
  `charts.js`, `galaxy.js`, `style.css`) is gone; `/api/dashboard.json` still answers
- A time of day is shown for a star only where GitHub named it. With a read-only token the day is known, and the view
  of the hours counts such stars apart
- All moments on the page are UTC
- The demo tells a longer story: three years, two old jumps, a lost day, a failing source and a jump yesterday
- **Action needed on a server:** the dashboard answers only under `localhost`, IP addresses and the host names in the new setting `STERNWARTE_ALLOWED_HOSTS`. Enter the name you open it with, for example that of `tailscale serve`; until then it answers 403 and says what to enter ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md#update)). The MCP port is unchanged
- A backup is written to a temporary file and checked before it gets its name
- Every part of a collection fails on its own, whatever the error; its type is stored in the table `sync`. An answer of an unexpected form counts as a failure and leaves stored figures alone
- The daily backup is written after a failed collection too, and a failed backup is reported
- Private repositories (`STERNWARTE_INCLUDE_PRIVATE`) are looked up nowhere but at `api.github.com`; for them, publications come from referring sites, feeds and by hand
- Requests go to public addresses only; every redirect is checked again, at most three are followed, and size and total time are limited. Feeds in a private network are no longer read, feeds over plain `http` are, and `HTTP_PROXY` and `HTTPS_PROXY` are not used
- A token is sent to the first host only, never after a redirect to another one
- Posts on X are kept with their author, and their views and replies are measured again for seven days. The bare entry "X" disappears once a post is found
- Every recent jump names its likeliest publication with its time and the stars recorded before and after it, also with a read-only token.
  If a channel without a known moment, such as X without a token, sent more visitors, it says that the cause is open and names the channel
- The demo says clearly that it is one, links to the project, and describes itself to search engines
- A jump no longer claims that mentions were not recorded when stored ones lie near it; this concerned mentions found before the update
- Feeds appear in the log and the database under their host only, no longer with their address, which may hold a key; stored addresses are removed at the next collection. If yours holds one, replace it: older logs and backups still have it
- New icon: an observatory with a telescope
- Glowing line charts with gradients, smooth curves that never leave the range of the real values, and a label on the highest day
- Charts on a phone are drawn narrower, so their text stays readable

### Fixed
- Downloads, open issues, pull requests and watchers are unknown (`null`) in the summaries, for assistants too, until
  GitHub has answered about them once; they were reported as 0. A total is unknown while one repository is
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
