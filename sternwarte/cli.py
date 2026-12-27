"""Command line: `sternwarte serve | collect | publication | briefing | backup | restore | mcp | demo | hash`."""

import argparse
import getpass
import json
import logging
import sqlite3
import sys
import threading
from datetime import UTC, date, datetime
from pathlib import Path

from . import __version__
from .collect import Collector
from .config import Config
from .github import GitHub
from .mcp import serve_stdio
from .metrics import Metrics
from .net import fetch
from .oauth import OAuth, hash_passphrase
from .outside import Outside
from .publications import Publications, date_from_url
from .store import Store, StoreError, backup, restore
from .web import DashboardHandler, McpHandler, make_server

log = logging.getLogger("sternwarte")
BACKUPS = 7


def collect(config: Config, via_gh: bool = False) -> int:
    if not config.owner:
        sys.exit("STERNWARTE_OWNER is not set")
    with Store(config.db_path) as store:
        try:
            failures = Collector(config, store, GitHub(config.token, via_gh)).run()
        finally:  # what the run did store is worth a copy, however it ended
            backed_up = daily_backup(config)
    if not backed_up:
        failures.append("backup: failed, see above")
    for line in failures:
        log.warning("%s", line)
    log.info("collected, %d failures", len(failures))
    return 1 if failures else 0


def daily_backup(config: Config) -> bool:
    """One copy a day; older ones go only after the new one is there. Never hides the error of the run before it."""
    folder = config.data_dir / "backup"
    try:
        backup(config.db_path, folder / f"sternwarte-{datetime.now(UTC):%Y-%m-%d}.db")
        for old in sorted(folder.glob("sternwarte-*.db"))[:-BACKUPS]:
            old.unlink()
    except (OSError, sqlite3.Error, StoreError):
        log.exception("backup failed")
        return False
    return True


def serve(config: Config) -> None:
    if not config.owner:
        sys.exit("STERNWARTE_OWNER is not set")
    if not config.token:
        log.warning("no GitHub token: stars, releases and issues only, no traffic")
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
    names = ", ".join(["localhost", *sorted(config.allowed_hosts)])
    log.info("it answers under IP addresses and these names (STERNWARTE_ALLOWED_HOSTS): %s", names)
    if config.allowed_logins and not config.allowed_hosts:
        log.warning("STERNWARTE_ALLOWED_LOGINS is set, but no host name: `tailscale serve` needs the one it serves")
    make_server((config.bind, config.port), DashboardHandler, config=config).serve_forever()


def publication(config: Config, args: argparse.Namespace) -> None:
    now = datetime.now(UTC)
    with Store(config.db_path) as store:
        names = {r["name"].lower(): r["name"] for r in store.rows("select name from repos where active=1")}
        repo = names.get(args.repo.lower()) or sys.exit(
            f"unknown repository; known: {', '.join(sorted(names.values()))}"
        )
        if not args.url.startswith(("https://", "http://")):
            sys.exit("the address must start with https://")
        if args.remove:
            return store.run("delete from publications where repo=? and url=?", repo, args.url)
        at = f"{args.date}T12:00:00Z" if args.date else date_from_url(args.url)
        if not at:
            sys.exit("--date YYYY-MM-DD is needed; only posts on X carry their date in the address")
        store.run("delete from publications where repo=? and url=?", repo, args.url)
        Publications(config, store, GitHub(), now, Outside(fetch)).add(
            repo,
            args.url,
            title=args.title or args.url.partition("//")[2],
            published_at=at,
            dated="exact",
            origin="manual",
        )


def save(config: Config, target: Path | None) -> None:
    target = target or config.data_dir / "backup" / f"manual-{datetime.now(UTC):%Y-%m-%dT%H%M%SZ}.db"
    if target.exists():
        sys.exit(f"{target} exists already")
    print(backup(config.db_path, target))


def bring_back(config: Config, source: Path) -> None:
    kept = restore(source, config.db_path)
    print(f"restored {config.db_path} from {source}")
    if kept:
        print(f"the state before is kept in {kept}")


def main() -> None:
    try:
        run()
    except StoreError as e:
        sys.exit(str(e))


def run() -> None:
    parser = argparse.ArgumentParser(prog="sternwarte", description=__doc__)
    parser.add_argument("--version", action="version", version=f"sternwarte {__version__}")
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("serve", help="dashboard, MCP endpoint and scheduled collection in one process")
    c = commands.add_parser("collect", help="collect once and exit")
    c.add_argument("--via-gh", action="store_true", help="use the signed-in GitHub CLI instead of a token")
    p = commands.add_parser("publication", help="add a post or article that no source finds by itself")
    p.add_argument("repo")
    p.add_argument("url")
    p.add_argument("--title", default="")
    p.add_argument("--date", type=date.fromisoformat, help="day of publication, YYYY-MM-DD")
    p.add_argument("--remove", action="store_true", help="delete the entry instead")
    commands.add_parser("briefing", help="print the daily briefing as JSON")
    b = commands.add_parser("backup", help="write a checked copy of the database")
    b.add_argument("file", type=Path, nargs="?", help="a new file; by default one in the folder backup of the data")
    r = commands.add_parser("restore", help="replace the database by a backup; the present state is kept beside it")
    r.add_argument("file", type=Path)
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
    elif args.command == "publication":
        publication(config, args)
    elif args.command == "briefing":
        with Store(config.db_path) as store:
            print(json.dumps(Metrics(store).briefing(), ensure_ascii=False, indent=2))
    elif args.command == "backup":
        save(config, args.file)
    elif args.command == "restore":
        bring_back(config, args.file)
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
