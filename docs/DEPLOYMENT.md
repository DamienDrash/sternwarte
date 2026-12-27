# Deployment

A server with Docker, a reverse proxy in the Docker network `web`, and [Tailscale](https://tailscale.com) for the private
dashboard. Other private networks work as well; what matters is that port 8080 never becomes public.

## 1. Token

Create a [fine-grained token](https://github.com/settings/personal-access-tokens/new):

- **Repository access:** the repositories you want to observe, or all.
- **Permissions, all read-only:** Administration (traffic), Actions (CI state), Issues, Pull requests. They are under
  *Repositories*, not *Account*; which of them GitHub offers depends on the repository access you chose.
- **Expiration:** as you like. When it expires, the dashboard warns and names the day from which traffic is lost.

## 2. Files

```bash
git clone https://github.com/DamienDrash/sternwarte /opt/sternwarte && cd /opt/sternwarte/deploy
cp env.example .env && chmod 600 .env
mkdir -p data secrets
install -m 400 /dev/null secrets/github_token   # then paste the token into this file
chown -R 10001 data secrets
docker compose up -d --build
```

The token file is read before every collection, so a renewed token needs no restart. `docker exec sternwarte python -m
sternwarte collect` collects at once.

## 3. Dashboard in the Private Network

```bash
tailscale serve --bg --https=8000 http://127.0.0.1:8151
```

Use any port that is free and that your tailnet policy allows; a port the policy blocks looks like a timeout.

The dashboard answers only under names it knows. Put the name from the address you open into `.env`, without `https://`
and without the port, and run `docker compose up -d`:

```bash
STERNWARTE_ALLOWED_HOSTS=server.your-tailnet.ts.net
```

`tailscale serve status` shows the name. If you also use the short name `server` or a domain of your own, add it after a
comma. `localhost` and IP addresses need no entry. Under any other name the page answers 403 and says what to enter; the log
names the host as well. The MCP endpoint is not concerned.

If other people share your tailnet, set `STERNWARTE_ALLOWED_LOGINS`.

## 4. MCP Endpoint, Public

1. Generate a long passphrase in your password manager, and put the output of
   `docker run --rm -i sternwarte hash` into `.env` as `STERNWARTE_PASSPHRASE_HASH`.
2. Set `STERNWARTE_PUBLIC_URL`, e.g. `https://example.org/sternwarte`, and run `docker compose up -d`.
3. Add the block from [`deploy/Caddyfile.example`](../deploy/Caddyfile.example) to your proxy. It forwards the MCP and
   OAuth paths to port 8081 and nothing else.
4. Check: `curl -i -X POST https://example.org/sternwarte/mcp` answers 401 with a `WWW-Authenticate` header.

Then connect a client: [MCP.md](MCP.md).

## Backup

`data/sternwarte.db` holds figures that exist nowhere else. A copy is written to `data/backup/` after the collections of
each day, failed ones included, and kept for seven days. Each copy is checked before it gets its name. Include that
folder in the backup of the server, because it lies on the same disk as the database.

| File in `data/backup/` | Written | Deleted |
|---|---|---|
| `sternwarte-<day>.db` | daily | after seven newer ones |
| `before-schema-<n>-<day>.db` | before an update changes the database | never |
| `before-restore-<time>.db`, `damaged-<time>.db` | by `restore`, the state it replaced | never |
| `manual-<time>.db` | by `backup` | never |

```bash
docker exec sternwarte python -m sternwarte backup
docker exec sternwarte python -m sternwarte restore /data/backup/sternwarte-2026-12-20.db
```

`restore` checks the file first and refuses one that is damaged, belongs to something else or comes from a newer version.
The service may keep running. Only if the present database is damaged, stop it and run the command in its place:

```bash
docker compose stop
docker compose run --rm sternwarte restore /data/backup/sternwarte-2026-12-20.db
docker compose up -d
```

`data/oauth.db` is not part of these copies. Without it, ChatGPT and Claude have to be connected again.

## Update

**From a version without `STERNWARTE_ALLOWED_HOSTS`:** enter the name of the dashboard as described in
[section 3](#3-dashboard-in-the-private-network) before the update. Until then the dashboard answers 403 with this advice, while
collection, health check and MCP endpoint go on.

```bash
cd /opt/sternwarte && git pull && cd deploy && docker compose up -d --build
```

The first start of a version with a new schema saves the database and then changes it in one step; if that fails, the
database stays as it was and the log says why. A version older than the database refuses to start; to go back, install
the older version and let it `restore` the matching `before-schema` file. Versions from before the numbering of the
schema can read schema 1 as it is.
