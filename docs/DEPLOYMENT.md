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

`data/sternwarte.db` holds figures that exist nowhere else. A copy is written to `data/backup/` once a day and kept for
seven days; it is consistent, so include that folder in the backup of the server.
