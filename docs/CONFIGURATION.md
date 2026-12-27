# Configuration

All settings are environment variables.

| Variable | Default | Meaning |
|---|---|---|
| `STERNWARTE_OWNER` | required | GitHub login whose repositories are observed |
| `STERNWARTE_SINCE` | `2008-01-01` | only repositories created on or after this day |
| `STERNWARTE_EXCLUDE` | empty | repository names to leave out, separated by commas |
| `STERNWARTE_INCLUDE_PRIVATE` | `false` | also observe private repositories; their names and issue titles then appear in the dashboard **and over MCP**. No service other than `api.github.com` is asked about them, so publications are found for them only through referring sites and feeds |
| `GITHUB_TOKEN_FILE` | empty | file with the token, read again before every collection |
| `GITHUB_TOKEN` | empty | the token itself, if you prefer no file |
| `STERNWARTE_FEEDS` | empty | RSS or Atom addresses to search for your repositories, separated by commas; `http` or `https`, without a login, and only on public addresses |
| `X_BEARER_TOKEN_FILE`, `X_BEARER_TOKEN` | empty | token of the paid X API; without it X is not searched. Steps and cost: [PUBLICATIONS.md](PUBLICATIONS.md#x) |
| `STERNWARTE_DATA` | `data` | folder for the database and its backups, seven daily ones and those described in [DEPLOYMENT.md](DEPLOYMENT.md#backup) |
| `STERNWARTE_INTERVAL_HOURS` | `6` | hours between collections, at least 1 |
| `STERNWARTE_BIND` | `127.0.0.1` | address of both ports |
| `STERNWARTE_PORT` | `8080` | dashboard |
| `STERNWARTE_ALLOWED_LOGINS` | empty | Tailscale logins that may open the dashboard; empty means everybody who reaches the port |
| `STERNWARTE_ALLOWED_HOSTS` | empty | host names under which the dashboard answers, separated by commas, e.g. `server.your-tailnet.ts.net`; `localhost` and IP addresses always work. Does not concern the MCP port |
| `STERNWARTE_MCP_PORT` | `8081` | MCP and OAuth |
| `STERNWARTE_PUBLIC_URL` | empty | public address of the MCP server without `/mcp`, e.g. `https://example.org/sternwarte` |
| `STERNWARTE_PASSPHRASE_HASH` | empty | output of `sternwarte hash`; without it and the public address the MCP port stays closed |

All requests go out directly: the variables `HTTPS_PROXY` and `HTTP_PROXY` are not used, because a proxy would choose the
address itself and bypass the check that it is a public one. `collect --via-gh` leaves the requests to GitHub to `gh`.

Forks are never observed. A repository keeps its colour for good, even when others are added or removed.

`STERNWARTE_ALLOWED_LOGINS` trusts the header `Tailscale-User-Login`. `tailscale serve` sets it itself, so use this
setting only when the port is reachable through `tailscale serve` alone.

## Commands

| Command | Does |
|---|---|
| `sternwarte serve` | dashboard, MCP endpoint and scheduled collection in one process |
| `sternwarte collect` | collects once; `--via-gh` uses the signed-in GitHub CLI instead of a token |
| `sternwarte publication <repo> <url>` | adds a post or article by hand; `--date`, `--title`, `--remove` |
| `sternwarte briefing` | prints the daily briefing as JSON |
| `sternwarte backup [file]` | writes a checked copy of the database to a new file, by default `backup/manual-<time>.db` in the data folder |
| `sternwarte restore <file>` | replaces the content of the database by that of a backup and keeps the present state in `backup/` |
| `sternwarte mcp` | MCP over stdio |
| `sternwarte hash` | turns a passphrase into its hash |
| `sternwarte demo <folder>` | writes a static page with simulated data |

Without installation, write `python3 -m sternwarte` instead of `sternwarte`.
