"""Settings, read from environment variables only (documented in docs/CONFIGURATION.md)."""

import os
from dataclasses import dataclass, field
from pathlib import Path
from urllib.parse import urlsplit


def _names(value: str) -> frozenset[str]:
    return frozenset(part.strip().lower() for part in value.split(",") if part.strip())


def _hosts(value: str) -> frozenset[str]:
    """Names of hosts; a pasted address or a port is cut down to the name."""
    found = (urlsplit(part if "//" in part else f"//{part}").hostname for part in _names(value))
    return frozenset(host.rstrip(".") for host in found if host)


@dataclass(frozen=True)
class Config:
    owner: str = ""
    since: str = "2008-01-01"
    exclude: frozenset[str] = field(default_factory=frozenset)
    include_private: bool = False
    data_dir: Path = Path("data")
    token: str = field(default="", repr=False)
    feeds: tuple[str, ...] = ()
    x_token: str = field(default="", repr=False)
    interval_hours: float = 6.0
    bind: str = "127.0.0.1"
    port: int = 8080
    allowed_logins: frozenset[str] = field(default_factory=frozenset)
    allowed_hosts: frozenset[str] = field(default_factory=frozenset)
    mcp_port: int = 8081
    public_url: str = ""
    passphrase_hash: str = field(default="", repr=False)

    @property
    def db_path(self) -> Path:
        return self.data_dir / "sternwarte.db"

    @classmethod
    def from_env(cls, env: dict[str, str] | None = None) -> "Config":
        e = os.environ if env is None else env

        def secret(name: str) -> str:
            file = e.get(name + "_FILE", "")
            return e.get(name, "") or (Path(file).read_text().strip() if file and Path(file).is_file() else "")

        return cls(
            owner=e.get("STERNWARTE_OWNER", ""),
            since=e.get("STERNWARTE_SINCE", "2008-01-01"),
            exclude=_names(e.get("STERNWARTE_EXCLUDE", "")),
            include_private=e.get("STERNWARTE_INCLUDE_PRIVATE", "").lower() in ("1", "true", "yes"),
            data_dir=Path(e.get("STERNWARTE_DATA", "data")),
            token=secret("GITHUB_TOKEN"),
            feeds=tuple(e.get("STERNWARTE_FEEDS", "").replace(",", " ").split()),
            x_token=secret("X_BEARER_TOKEN"),
            interval_hours=max(1.0, float(e.get("STERNWARTE_INTERVAL_HOURS", "6"))),
            bind=e.get("STERNWARTE_BIND", "127.0.0.1"),
            port=int(e.get("STERNWARTE_PORT", "8080")),
            allowed_logins=_names(e.get("STERNWARTE_ALLOWED_LOGINS", "")),
            allowed_hosts=_hosts(e.get("STERNWARTE_ALLOWED_HOSTS", "")),
            mcp_port=int(e.get("STERNWARTE_MCP_PORT", "8081")),
            public_url=e.get("STERNWARTE_PUBLIC_URL", "").rstrip("/"),
            passphrase_hash=e.get("STERNWARTE_PASSPHRASE_HASH", ""),
        )
