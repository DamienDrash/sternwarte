"""SQLite storage. Traffic older than 14 days exists nowhere else, so nothing here deletes it."""

import os
import shutil
import sqlite3
import tempfile
from collections.abc import Iterable
from contextlib import closing
from datetime import UTC, datetime
from pathlib import Path

# Migration n takes a database from `user_version` n - 1 to n. Never change one that was released; append the next.
# Statements end with a semicolon and contain no other one. All of a step takes effect or nothing.
# The first adopts databases from before the numbering, which have all or some of these tables: it only adds.
MIGRATIONS = (
    """
create table if not exists repos(
  name text primary key, slot integer not null, created_at text not null, description text, url text, homepage text,
  language text, pushed_at text, private int default 0, active int default 1, stars int default 0, forks int default 0,
  watchers int, open_issues int, open_prs int, ci_failing text);
create table if not exists traffic(
  repo text, kind text check(kind in ('views','clones')), day text, count int, uniques int,
  primary key(repo, kind, day));
create table if not exists snapshots(
  repo text, day text, stars int, forks int, watchers int, open_issues int, open_prs int, downloads int,
  primary key(repo, day));
create table if not exists stars(
  repo text, login text, starred_at text, removed_at text, primary key(repo, login));
create table if not exists sources(
  repo text, kind text check(kind in ('referrer','path')), day text, name text, count int, uniques int,
  primary key(repo, kind, day, name));
create table if not exists releases(
  repo text, tag text, published_at text, downloads int, prerelease int, primary key(repo, tag));
create table if not exists pypi(
  repo text, day text, downloads int, with_system int, primary key(repo, day));
create table if not exists issues(
  repo text, number int, is_pr int, title text, author text, external int, created_at text, closed_at text,
  answered int, url text, primary key(repo, number));
create table if not exists publications(
  repo text, url text, source text, title text, published_at text,
  dated text check(dated in ('exact','seen','unknown')), reach int, comments int, site text, origin text,
  primary key(repo, url));
create table if not exists sync(
  repo text, part text, last_ok text, last_try text, error text, primary key(repo, part));
""",
    # When Sternwarte first saw a publication. Older rows keep null: it is not known for them.
    "alter table publications add column found_at text;",
    # Who wrote it, where the source says so: posts on X.
    "alter table publications add column author text;",
)
WAIT = 30  # seconds for another process to finish writing


class StoreError(Exception):
    """Something the person at the command line can act on."""


class Damaged(StoreError):
    pass


def version_of(db: sqlite3.Connection) -> int:
    return db.execute("pragma user_version").fetchone()[0]


def _open_existing(path: Path) -> sqlite3.Connection:
    """Never creates a file, unlike `sqlite3.connect` with a plain path."""
    return sqlite3.connect(f"{path.resolve().as_uri()}?mode=rw", uri=True, timeout=WAIT)


def _sync(path: Path) -> None:
    handle = os.open(path, os.O_RDONLY)
    try:
        os.fsync(handle)
    finally:
        os.close(handle)


def _checked_copy(source: Path, folder: Path) -> Path:
    """A consistent copy under a temporary name, complete in one file and checked. The caller renames or deletes it."""
    folder.mkdir(parents=True, exist_ok=True)
    handle, name = tempfile.mkstemp(prefix=".copy-", suffix=".part", dir=folder)
    os.close(handle)
    copy = Path(name)
    try:
        with closing(_open_existing(source)) as original, closing(sqlite3.connect(copy)) as db:
            original.backup(db)
            db.execute("pragma journal_mode=delete")
            if db.execute("pragma integrity_check").fetchall() != [("ok",)]:
                raise Damaged(f"{source} is damaged")
        shutil.copymode(source, copy)
        _sync(copy)
    except BaseException as e:
        copy.unlink(missing_ok=True)
        if isinstance(e, sqlite3.DatabaseError) and not isinstance(e, sqlite3.OperationalError):
            raise Damaged(f"{source} is damaged or no database: {e}") from None
        raise
    return copy


def backup(source: Path, target: Path) -> Path:
    """`target` appears complete and checked, or stays as it was."""
    if not source.is_file():
        raise StoreError(f"there is no database at {source}")
    copy = _checked_copy(source, target.parent)
    try:
        for end in ("-wal", "-shm"):  # left behind if somebody opened the older backup; not for the new one
            Path(f"{target}{end}").unlink(missing_ok=True)
        os.replace(copy, target)
    finally:
        copy.unlink(missing_ok=True)
    _sync(target.parent)
    return target


def restore(source: Path, target: Path) -> Path | None:
    """Puts a backup in place of the database `target` and returns where the state before it is kept, if there was one.
    Works beside a running service: the content is replaced in one transaction, unless the old file is damaged."""
    if not source.is_file():
        raise StoreError(f"there is no backup at {source}")
    if target.exists() and source.samefile(target):
        raise StoreError("this is the database itself, not a backup")
    copy = _checked_copy(source, target.parent)
    kept = None
    try:
        with closing(sqlite3.connect(copy)) as db:
            tables = {row[0] for row in db.execute("select name from sqlite_master where type='table'")}
            if not {"repos", "traffic"} <= tables:
                raise StoreError(f"{source} is no database of Sternwarte")
            _refuse_newer(source, version_of(db))
        stamp = f"{datetime.now(UTC):%Y-%m-%dT%H%M%S.%fZ}"
        try:
            if target.exists():
                kept = backup(target, target.parent / "backup" / f"before-restore-{stamp}.db")
        except Damaged:
            pass  # then the files themselves are kept, below
        if kept:
            with closing(sqlite3.connect(copy)) as db, closing(_open_existing(target)) as live:
                db.backup(live)
        else:
            aside = target.parent / "backup" / f"damaged-{stamp}.db"
            aside.parent.mkdir(parents=True, exist_ok=True)
            for end in ("-wal", "-shm", ""):  # a log left behind would be applied to the restored file
                if Path(f"{target}{end}").exists():
                    os.replace(f"{target}{end}", f"{aside}{end}")
            kept = aside if aside.exists() else None
            os.replace(copy, target)
            _sync(target.parent)
    finally:
        copy.unlink(missing_ok=True)
    Store(target).db.close()  # brings an older backup up to date
    return kept


def _refuse_newer(path: Path | str, version: int) -> None:
    if version > len(MIGRATIONS):
        raise StoreError(
            f"{path} was written by a newer version of Sternwarte (schema {version}, this one knows "
            f"{len(MIGRATIONS)}): update Sternwarte, or restore an older backup"
        )


class Store:
    def __init__(self, path: Path | str):
        self.path = path
        if str(path) != ":memory:":
            Path(path).parent.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(path, timeout=WAIT)
        self.db.row_factory = sqlite3.Row
        try:
            _refuse_newer(path, version_of(self.db))
            if str(path) != ":memory:":
                self.db.execute("pragma journal_mode=wal")
            if version_of(self.db) < len(MIGRATIONS):
                self._migrate()
        except BaseException:
            self.db.close()
            raise

    def _migrate(self) -> None:
        self.db.execute("begin immediate")  # one process migrates, others wait here and then find nothing to do
        try:
            version = version_of(self.db)
            _refuse_newer(self.path, version)
            if version < len(MIGRATIONS) and self.db.execute("select 1 from sqlite_master").fetchone():
                # Named by day, so that a service that restarts again and again does not fill the disk.
                name = f"before-schema-{len(MIGRATIONS)}-{datetime.now(UTC):%Y-%m-%d}.db"
                if str(self.path) != ":memory:":
                    backup(Path(self.path), Path(self.path).parent / "backup" / name)
            for number, script in enumerate(MIGRATIONS[version:], version + 1):
                for statement in script.split(";"):
                    self.db.execute(statement)
                self.db.execute(f"pragma user_version={number}")
            self.db.execute("commit")
        except BaseException:
            if self.db.in_transaction:
                self.db.execute("rollback")
            raise

    def __enter__(self) -> "Store":
        return self

    def __exit__(self, *_exc) -> None:
        self.db.close()

    def rows(self, sql: str, *args) -> list[dict]:
        with closing(self.db.execute(sql, args)) as cursor:
            return [dict(row) for row in cursor.fetchall()]

    def run(self, sql: str, *args) -> None:
        with self.db:
            self.db.execute(sql, args)

    def upsert(self, table: str, key: tuple[str, ...], rows: Iterable[dict]) -> None:
        rows = list(rows)
        if not rows:
            return
        columns = list(rows[0])
        updates = ", ".join(f"{c}=excluded.{c}" for c in columns if c not in key) or f"{key[0]}={key[0]}"
        sql = (
            f"insert into {table}({', '.join(columns)}) values({', '.join(':' + c for c in columns)}) "
            f"on conflict({', '.join(key)}) do update set {updates}"
        )
        with self.db:
            self.db.executemany(sql, rows)

    def slot_for(self, name: str) -> int:
        """A repository keeps its colour slot for good; new ones take the next free number."""
        found = self.rows("select slot from repos where name=?", name)
        if found:
            return found[0]["slot"]
        return self.rows("select coalesce(max(slot), -1) + 1 as n from repos")[0]["n"]
