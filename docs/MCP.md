# MCP server

Seven tools, all read-only and marked so (`readOnlyHint`).

| Tool | Arguments | Answers |
|---|---|---|
| `daily_briefing` | `language` | everything for a daily briefing in one call |
| `list_repositories` | none | all repositories with their figures |
| `get_repository` | `repo`, `language` | one repository in depth, with referrers, releases and open issues |
| `get_alerts` | `language` | what needs attention, with a suggested action |
| `get_traffic` | `metric`, `days`, `repo` | views or clones per day, also beyond 14 days |
| `get_publications` | `days`, `repo` | who published something, with visitors and stars before and after |
| `get_new_stars` | `days`, `repo` | which repository got a star when |

`language` is `de` (default) or `en` and concerns the texts of the warnings.

## ChatGPT

As OpenAI describes it on 2026-12-22 ([guide](https://developers.openai.com/api/docs/guides/developer-mode)):

1. Open <https://chatgpt.com/plugins>, choose the plus sign, then **Add custom MCP server**.
2. Name: `Sternwarte`. Server URL: your public address with `/mcp`, e.g. `https://example.org/sternwarte/mcp`.
3. Authentication: **OAuth**, with dynamic client registration. No client ID and no secret are needed.
4. Confirm, create the plugin and install it. The approval page of your Sternwarte opens: type your passphrase.
5. In a chat, choose the plugin with `@` and ask for the daily briefing.

OpenAI's pages differ on which plans may add custom servers; its help article names Business, Enterprise and Edu. They do
not say whether scheduled tasks may use custom servers.

A prompt for the daily briefing:

> Call `daily_briefing` of Sternwarte. Begin with one sentence on the day. Then: what changed since yesterday, what I should
> do today (at most three points, from the alerts, with links), and one chance worth using. Give figures only where they
> changed. Unknown values are unknown, not zero.

## Claude

Settings → Connectors → **Add custom connector**, with the same address.

## A Client on the Same Computer

```json
{ "mcpServers": { "sternwarte": { "command": "sternwarte", "args": ["mcp"], "env": { "STERNWARTE_DATA": "/path/to/data" } } } }
```

## What Protects the Endpoint

- OAuth 2.1 authorization code flow with PKCE (S256 only). Redirects are accepted only to ChatGPT and Claude addresses.
- Approval needs the passphrase. Five wrong attempts from one address, or 50 in total, block approval for ten minutes.
- Access tokens last one hour, refresh tokens 90 days and one use. A refresh token that shows up twice revokes the client.
- The database holds only SHA-256 digests of codes, tokens and client secrets, and the configuration a PBKDF2 hash.
- To revoke all access, delete `data/oauth.db` and restart.

What it does not cover: titles of issues and publications, logins and referrer names come from strangers and reach the model. They are shortened
and stripped of control characters, and the server tells the model not to follow them. That lowers the risk of prompt
injection; it does not remove it. If your assistant also has tools that write, let it ask before it uses them.
