"""SQLite storage. Traffic older than 14 days exists nowhere else, so nothing here deletes it."""

import sqlite3
from collections.abc import Iterable
from contextlib import closing
from pathlib import Path

SCHEMA = """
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
"""


class Store:
    def __init__(self, path: Path | str):
        if str(path) != ":memory:":
            Path(path).parent.mkdir(parents=True, exist_ok=True)
        self.db = sqlite3.connect(path, timeout=30)
        self.db.row_factory = sqlite3.Row
        if str(path) != ":memory:":
            self.db.execute("pragma journal_mode=wal")
        self.db.executescript(SCHEMA)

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

    def backup(self, target: Path) -> None:
        target.parent.mkdir(parents=True, exist_ok=True)
        with closing(sqlite3.connect(target)) as copy:
            self.db.backup(copy)
