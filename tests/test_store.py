"""Migrations, backup and restore. What these files hold exists nowhere else."""

import sqlite3
import threading
from contextlib import closing

import pytest

from sternwarte import cli, store
from sternwarte.store import MIGRATIONS, Damaged, Store, StoreError, backup, restore

DAY = {"repo": "alpha", "kind": "views", "day": "2026-11-01", "count": 5, "uniques": 2}
# Two tables as the first release created them, before versions were numbered.
FIRST_RELEASE = """
create table repos(
  name text primary key, slot integer not null, created_at text not null, description text, url text, homepage text,
  language text, pushed_at text, private int default 0, active int default 1, stars int default 0, forks int default 0,
  watchers int, open_issues int, open_prs int, ci_failing text);
create table traffic(
  repo text, kind text check(kind in ('views','clones')), day text, count int, uniques int,
  primary key(repo, kind, day));
insert into repos(name, slot, created_at, stars) values('alpha', 3, '2026-10-01T00:00:00Z', 7);
insert into traffic values('alpha', 'views', '2026-11-01', 5, 2);
"""


def dump(path):
    with closing(sqlite3.connect(path)) as db:
        return db.execute("pragma user_version").fetchone()[0], list(db.iterdump())


def views(path):
    with closing(sqlite3.connect(path)) as db:
        return db.execute("select count from traffic order by day").fetchall()


@pytest.fixture
def path(tmp_path):
    path = tmp_path / "sternwarte.db"
    with Store(path) as s:
        s.upsert("traffic", ("repo", "kind", "day"), [DAY])
    return path


@pytest.fixture
def old(tmp_path):
    path = tmp_path / "sternwarte.db"
    with closing(sqlite3.connect(path)) as db:
        db.execute("pragma journal_mode=wal")
        db.executescript(FIRST_RELEASE)
    return path


def saved(path, pattern="*"):
    return sorted((path.parent / "backup").glob(pattern))


def leftovers(path):
    return [f for f in path.parent.rglob("*") if f.name.endswith((".part", "-wal", "-shm"))]


def test_a_database_without_a_version_keeps_everything_and_is_saved_before(old):
    before = dump(old)
    with Store(old) as s:
        assert s.rows("select * from traffic") == [DAY]
        assert s.rows("select name, slot, stars from repos") == [{"name": "alpha", "slot": 3, "stars": 7}]
        assert s.rows("select * from pypi") == []
        assert s.rows("pragma user_version") == [{"user_version": len(MIGRATIONS)}]
    (copy,) = saved(old)
    assert copy.name.startswith("before-schema-")
    assert dump(copy) == before
    Store(old).db.close()
    assert saved(old) == [copy]


def test_a_new_database_needs_no_backup(path):
    assert dump(path)[0] == len(MIGRATIONS)
    assert not (path.parent / "backup").exists()


def test_a_later_migration_runs_once_and_in_order(path, monkeypatch):
    later = ("alter table repos add column github_id int;", "update repos set github_id=1; create table t(a int);")
    monkeypatch.setattr(store, "MIGRATIONS", MIGRATIONS + later)
    with Store(path) as s:
        s.upsert("repos", ("name",), [{"name": "a", "slot": 0, "created_at": "x", "github_id": 9}])
        assert s.rows("select * from traffic") == [DAY]
    with Store(path) as s:
        assert s.rows("select github_id from repos") == [{"github_id": 9}]
    assert dump(path)[0] == len(MIGRATIONS) + 2


def test_a_failed_migration_changes_nothing(path, monkeypatch):
    before = dump(path)
    monkeypatch.setattr(store, "MIGRATIONS", (*MIGRATIONS, "drop table traffic; alter table nowhere add column a int;"))
    for _ in range(2):
        with pytest.raises(sqlite3.OperationalError):
            Store(path)
    assert dump(path) == before
    assert len(saved(path)) == 1  # not one for each attempt


def test_no_migration_without_a_backup(old, monkeypatch):
    def full(*_a):
        raise OSError("disk full")

    before = dump(old)
    monkeypatch.setattr(store, "backup", full)
    with pytest.raises(OSError, match="disk full"):
        Store(old)
    assert dump(old) == before


def test_two_processes_migrate_once(old):
    failed = []

    def work():
        try:
            Store(old).db.close()
        except Exception as e:
            failed.append(e)

    threads = [threading.Thread(target=work) for _ in range(6)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    assert failed == []
    assert views(old) == [(5,)]
    assert dump(saved(old)[0])[0] == 0


def test_a_database_of_a_newer_version_is_refused_unchanged(path):
    with closing(sqlite3.connect(path)) as db:
        db.execute("pragma user_version=999")
    with pytest.raises(StoreError, match="newer version"):
        Store(path)
    assert dump(path)[0] == 999


def test_a_backup_is_one_complete_file_even_while_the_database_is_in_use(path, tmp_path):
    target = tmp_path / "elsewhere" / "copy.db"
    with Store(path) as s:
        s.upsert("traffic", ("repo", "kind", "day"), [DAY | {"day": "2026-11-02", "count": 6}])
        backup(path, target)
    assert [f.name for f in target.parent.iterdir()] == ["copy.db"]
    assert views(target) == [(5,), (6,)]


def test_a_damaged_database_never_replaces_a_good_backup(path, tmp_path):
    with Store(path) as s:
        s.upsert("traffic", ("repo", "kind", "day"), [DAY | {"day": f"2026-{n}"} for n in range(5000)])
    target = tmp_path / "copy.db"
    backup(path, target)
    good = target.read_bytes()
    data = bytearray(path.read_bytes())
    data[20480:60000] = b"\xff" * (60000 - 20480)
    path.write_bytes(data)
    with pytest.raises(Damaged):
        backup(path, target)
    path.write_bytes(b"no database at all" * 1000)
    with pytest.raises(Damaged):
        backup(path, target)
    assert target.read_bytes() == good
    assert leftovers(path) == []


def test_restore_brings_the_content_back_and_keeps_the_present(path, tmp_path):
    copy = backup(path, tmp_path / "copy.db")
    with Store(path) as s:
        s.run("update traffic set count=99")
    with Store(path) as service:  # one that keeps running sees the restored content as well
        kept = restore(copy, path)
        assert service.rows("select count from traffic") == [{"count": 5}]
        service.run("update traffic set uniques=3")
    assert views(path) == [(5,)]
    assert views(kept) == [(99,)]
    assert leftovers(path) == []


def test_restore_of_a_backup_from_before_the_numbering(old, tmp_path):
    copy = backup(old, tmp_path / "copy.db")
    old.unlink()
    assert restore(copy, old) is None
    assert dump(old)[0] == len(MIGRATIONS)
    assert views(old) == [(5,)]


def test_the_way_back_to_an_older_version(path, monkeypatch):
    monkeypatch.setattr(store, "MIGRATIONS", (*MIGRATIONS, "drop table pypi;"))
    Store(path).db.close()
    (copy,) = saved(path)
    monkeypatch.undo()
    with pytest.raises(StoreError):
        Store(path)
    restore(copy, path)
    assert dump(path) == dump(copy)


def test_restore_replaces_a_damaged_database_and_keeps_its_files(path, tmp_path):
    copy = backup(path, tmp_path / "copy.db")
    path.write_bytes(b"broken" * 1000)
    (tmp_path / "sternwarte.db-wal").write_bytes(b"log")
    kept = restore(copy, path)
    assert kept.read_bytes() == b"broken" * 1000
    assert views(path) == [(5,)]


@pytest.mark.parametrize("content", ["missing", "text", "other", "newer", "itself"])
def test_restore_refuses_what_is_no_backup(path, tmp_path, content):
    source = tmp_path / "source.db"
    if content == "text":
        source.write_bytes(b"hello" * 1000)
    elif content == "other":
        with closing(sqlite3.connect(source)) as db:
            db.execute("create table x(a)")
    elif content == "newer":
        backup(path, source)
        with closing(sqlite3.connect(source)) as db:
            db.execute("pragma user_version=999")
    elif content == "itself":
        source = path
    before = dump(path)
    with pytest.raises(StoreError):
        restore(source, path)
    assert dump(path) == before
    assert leftovers(path) == []


def test_the_commands(path, tmp_path, monkeypatch, capsys):
    monkeypatch.setenv("STERNWARTE_DATA", str(tmp_path))

    def run(*args):
        monkeypatch.setattr("sys.argv", ["sternwarte", *args])
        cli.main()
        return capsys.readouterr().out

    copy = run("backup").strip()
    assert views(copy) == [(5,)]
    run("backup", str(tmp_path / "mine.db"))
    with pytest.raises(SystemExit, match="exists already"):
        run("backup", str(tmp_path / "mine.db"))
    with Store(path) as s:
        s.run("delete from traffic")
    assert "before-restore-" in run("restore", copy)
    assert views(path) == [(5,)]
    with pytest.raises(SystemExit, match="no backup"):
        run("restore", str(tmp_path / "nothing.db"))
    monkeypatch.setenv("STERNWARTE_DATA", str(tmp_path / "empty"))
    with pytest.raises(SystemExit, match="no database"):
        run("backup")
    assert not (tmp_path / "empty" / "sternwarte.db").exists()
