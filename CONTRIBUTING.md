# Contributing

Ideas and bug reports are welcome as issues, changes as pull requests.

```bash
uv sync
uv run pytest
uv run ruff check . && uv run ruff format --check .
uv run sternwarte demo site && python3 -m http.server -d site
```

The page lives in `frontend/` and is checked in as a bundle. After a change there:

```bash
cd frontend && npm ci --ignore-scripts && npm test && npm run build
```

- Commit `sternwarte/static/instrument.js` together with the sources; CI fails if they do not match.
  How to measure the running page: [frontend/README.md](frontend/README.md).
- A new sentence of the page needs both languages in `frontend/src/texte/`.
- No runtime dependencies. If a change seems to need one, open an issue first.
- A new warning needs a rule, texts in both languages, a line in `docs/ALERTS.md` and a test.
- Never commit real traffic figures or other people's logins; the demo generates simulated ones.
- Contributions are licensed under Apache-2.0.
