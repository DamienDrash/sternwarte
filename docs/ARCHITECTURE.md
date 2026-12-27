# Architecture

| Module | Job |
|---|---|
| `net.py` | the only module that opens connections: checks the address, redirects, size and time |
| `github.py` | GET requests with a token, without one, or through `gh` |
| `collect.py` | one collection run; every part fails on its own and is logged in the table `sync` |
| `outside.py` | the only way to services other than GitHub; refuses requests about private repositories |
| `publications.py` | finds publications; each source is asked at most once a day |
| `pypi.py` | downloads of the Python package, asked at most once a day |
| `shape.py` | checks that an answer has the expected form |
| `store.py` | SQLite schema with migrations, upserts, backup and restore |
| `metrics.py`, `texts.py` | figures, windows, warnings, briefing |
| `instrument.py` | what the page is told: every figure, jumps, and for each judgement the day from which it held |
| `mcp.py` | JSON-RPC and tools, independent of the transport |
| `oauth.py` | authorization server for one person |
| `web.py` | two HTTP servers with separate handlers |
| `static/` | the page: `index.html`, `instrument.css` and the bundle `instrument.js`, built from `frontend/` |
| `frontend/` | sources of the page, its build tool and its checks; nothing in it is needed at runtime |

## Decisions

- **No dependencies at runtime.** The service holds a token and has a public port. What is not there needs no updates.
- **Two ports instead of one with rules.** A mistake in the proxy cannot expose the dashboard, because the public handler
  does not know its routes. A test checks this.
- **Unknown is not zero.** GitHub leaves out days without traffic and reports late. A missing day in a successful answer
  counts as zero from the third day on; before that it stays unknown. A stored count is never replaced by zero.
- **An answer of another form is a failure.** Any error of a part is caught, stored with its type in `sync`, and the next
  part runs. Only the list of repositories is needed by all: without it a run ends, because nothing else says which
  repositories are private now. The daily backup is written in any case.
- **Stars from the history, not from snapshots.** GitHub counts stars per day (in Pacific time), so the history is complete
  from the first day. The list with names needs a token that may write code, so it is not used. Stars taken back later are kept with the date they disappeared and are no longer counted.
- **A publication is compared with its own past.** The week before is the yardstick, so no control group is needed. That
  shows a coincidence in time and never a cause; the page and the MCP server say so.
- **PyPI downloads stay apart.** They count requests, many of them by machines, and would drown the downloads of releases.
  A package counts only if it has the name of the repository and its page links back.
- **The schema has a number.** `pragma user_version` counts the steps in `MIGRATIONS`. Missing ones run in one transaction,
  after a backup; without that backup nothing is changed. A released step is never edited, the next one is appended.
- **Checked address, used address.** `net.py` looks a host up once, sorts out private and local addresses and connects to
  one of the rest, so a second answer of the name server changes nothing. Redirects take the same way. A token stays with
  the first host, and requests to GitHub follow no redirect to another one. A test fails if another module connects.
- **The name of a private repository goes to GitHub alone.** Every source gets an `Outside` instead of a function that
  fetches, and has to say which repository a request is about; requests about private ones are refused there. A new
  source inherits this, and a test runs all sources with a private repository and reads every address.
- **A star's place depends on its repository and its order**, not on chance, so the sky looks the same on every visit.
  The dust and the background are decoration, and the page says so.
- **Up to 60 stars, a repository is drawn as a constellation**: each star is tied to the nearest older one.
- **The page is an instrument, not a set of cards.** One sky, one time wheel, eight views of the same stars and grains,
  a table behind each. Warnings and the state of the sources sit behind one quiet line at the wheel. What the old
  dashboard showed has a place in it; [frontend/README.md](../frontend/README.md) lists where.
- **The page judges nothing.** The verdict on a publication, what counts as a jump and how far the evidence for a cause
  carries are decided in `metrics.py` and `instrument.py` only. For each publication the server sends how the verdict
  grew day by day, so the page can turn its wheel back without a second copy of the rule.
- **A time of day is shown only where GitHub named it.** A read-only token yields the day of a star, not its moment. Such
  a star stands on its day in the galaxy, and the view of the hours counts it apart instead of placing it on an hour.
  The close-up of a jump needs stars with a known time; without them the jump stays a mark in the galaxy.
- **All moments are shown in UTC**, the clock of GitHub's traffic days, and the page says so beside the time. The day of a
  star without a time is GitHub's Pacific day.
- **The bundle is checked in.** `sternwarte/static/instrument.js` contains three.js (MIT) and is built by esbuild from
  `frontend/src`, both pinned in `frontend/package-lock.json`. Installing and running Sternwarte needs no JavaScript
  tool; CI builds the bundle again and fails if it differs. The page loads nothing from another server, and the
  content security policy allows scripts from the service itself only.
