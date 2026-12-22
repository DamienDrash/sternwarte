"""Command line: `sternwarte serve | collect | briefing | mcp | demo | hash`."""

import argparse
import getpass
import json
import logging
import sys
import threading
from datetime import UTC, datetime
from pathlib import Path

from . import __version__
from .collect import Collector
from .config import Config
from .github import GitHub
from .mcp import serve_stdio
from .metrics import Metrics
from .oauth import OAuth, hash_passphrase
from .store import Store
from .web import DashboardHandler, McpHandler, make_server

log = logging.getLogger("sternwarte")
BACKUPS = 7


def collect(config: Config, via_gh: bool = False) -> int:
    if not config.owner:
        sys.exit("STERNWARTE_OWNER is not set")
    with Store(config.db_path) as store:
        failures = Collector(config, store, GitHub(config.token, via_gh)).run()
        store.backup(config.data_dir / "backup" / f"sternwarte-{datetime.now(UTC):%Y-%m-%d}.db")
    for old in sorted((config.data_dir / "backup").glob("sternwarte-*.db"))[:-BACKUPS]:
        old.unlink()
    for line in failures:
        log.warning("%s", line)
    log.info("collected, %d failures", len(failures))
    return 1 if failures else 0


def serve(config: Config) -> None:
    if not config.owner:
        sys.exit("STERNWARTE_OWNER is not set")
    if not config.token:
        log.warning("no GitHub token: star counts, releases and issues only, no new stars in the galaxy, no traffic")
    stop = threading.Event()

    def loop() -> None:
        while True:
            try:
                collect(Config.from_env())  # read again, so that a renewed token file needs no restart
            except Exception:
                log.exception("collection failed")
            if stop.wait(config.interval_hours * 3600):
                return

    Store(config.db_path).db.close()
    threading.Thread(target=loop, daemon=True).start()
    if config.public_url and config.passphrase_hash:
        oauth = OAuth(config.data_dir / "oauth.db", config.public_url, config.passphrase_hash)
        mcp = make_server((config.bind, config.mcp_port), McpHandler, config=config, oauth=oauth)
        threading.Thread(target=mcp.serve_forever, daemon=True).start()
        log.info("MCP on %s:%d as %s/mcp", config.bind, config.mcp_port, config.public_url)
    log.info("dashboard on http://%s:%d", config.bind, config.port)
    make_server((config.bind, config.port), DashboardHandler, config=config).serve_forever()


def main() -> None:
    parser = argparse.ArgumentParser(prog="sternwarte", description=__doc__)
    parser.add_argument("--version", action="version", version=f"sternwarte {__version__}")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("serve", help="dashboard, MCP endpoint and scheduled collection in one process")
    c = commands.add_parser("collect", help="collect once and exit")
    c.add_argument("--via-gh", action="store_true", help="use the signed-in GitHub CLI instead of a token")
    commands.add_parser("briefing", help="print the daily briefing as JSON")
    commands.add_parser("mcp", help="MCP server over stdio, for clients on this computer")
    commands.add_parser("hash", help="read a passphrase and print its hash for STERNWARTE_PASSPHRASE_HASH")
    d = commands.add_parser("demo", help="write a static dashboard with simulated data")
    d.add_argument("target", type=Path)
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s", stream=sys.stderr)
    config = Config.from_env()
    if args.command == "serve":
        serve(config)
    elif args.command == "collect":
        sys.exit(collect(config, args.via_gh))
    elif args.command == "briefing":
        with Store(config.db_path) as store:
            print(json.dumps(Metrics(store).briefing(), ensure_ascii=False, indent=2))
    elif args.command == "mcp":
        serve_stdio(config.db_path)
    elif args.command == "hash":
        print(
            hash_passphrase(
                getpass.getpass("Passphrase: ") if sys.stdin.isatty() else sys.stdin.readline().rstrip("\n")
            )
        )
    elif args.command == "demo":
        from .demo import build

        build(args.target)
