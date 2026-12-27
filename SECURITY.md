# Security

Please report vulnerabilities privately through
[GitHub → Security → Report a vulnerability](https://github.com/DamienDrash/sternwarte/security/advisories/new), not as a
public issue. You get an answer within 7 days. Only the newest version is supported.

| Threat | Protection |
|---|---|
| Stolen GitHub token | needs read permissions only; read from a file, never logged, never sent anywhere but `api.github.com`, not even after a redirect |
| Another website reads the dashboard through the browser | the dashboard answers only under `localhost`, IP addresses and the names in `STERNWARTE_ALLOWED_HOSTS` |
| Dashboard becomes public | own port, bound to the host in the example setup; the public handler has no dashboard routes |
| Stranger connects to the MCP endpoint | OAuth with PKCE and a passphrase; redirects only to ChatGPT and Claude; attempts limited |
| Stolen database | codes, tokens and client secrets are stored as digests |
| Hostile answer of a searched service or feed | 4 MB, 60 seconds and three redirects at most; only public addresses, checked again after every redirect, and the checked address is the one connected to; no way back from https to http; feeds with a document type are refused, only http(s) links are stored |
| Key in the address of a feed | the log, errors and the database name a feed by its host only |
| Names of private repositories | leave for `api.github.com` only; every other source has to pass one gate that refuses them |
| Text by strangers in titles or logins | rendered as text, never as HTML; strict Content-Security-Policy; towards the model see [docs/MCP.md](docs/MCP.md#what-protects-the-endpoint) |

No external security review has taken place.
