"""A small OAuth 2.1 authorization server for one person: PKCE, client registration, rotating refresh tokens.

The owner approves a client by typing one passphrase. Only its PBKDF2 hash is configured, and only SHA-256
digests of codes and tokens are stored.
"""

import base64
import hashlib
import hmac
import json
import secrets
import sqlite3
import threading
import time
from pathlib import Path
from urllib.parse import urlencode, urlsplit

REDIRECT_HOSTS = ("chatgpt.com", "openai.com", "claude.ai", "claude.com")
SCOPES = ["read", "offline_access"]
ACCESS_TTL = 3600
REFRESH_TTL = 90 * 24 * 3600
CODE_TTL = 300
FORM_TTL = 900
ITERATIONS = 600_000
MAX_FAILURES = 5
FAILURE_WINDOW = 600
MAX_CLIENTS = 50

SCHEMA = """
create table if not exists clients(id text primary key, secret text, redirects text, method text, name text, at int);
create table if not exists codes(
  digest text primary key, client text, redirect text, challenge text, expires int, used int default 0);
create table if not exists tokens(digest text primary key, kind text, client text, expires int, revoked int default 0);
"""


class OAuthError(Exception):
    def __init__(self, code: str, detail: str = "", status: int = 400):
        super().__init__(detail or code)
        self.code, self.detail, self.status = code, detail, status


def hash_passphrase(passphrase: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", passphrase.encode(), salt, ITERATIONS)
    # Colons instead of "$": Docker Compose would expand a "$" in an env file.
    return f"pbkdf2:{ITERATIONS}:{salt.hex()}:{digest.hex()}"


def check_passphrase(passphrase: str, stored: str) -> bool:
    try:
        kind, rounds, salt, digest = stored.split(":")
        got = hashlib.pbkdf2_hmac("sha256", passphrase.encode(), bytes.fromhex(salt), int(rounds))
    except ValueError:
        return False
    return kind == "pbkdf2" and hmac.compare_digest(got.hex(), digest)


def _digest(value: str) -> str:
    return hashlib.sha256(value.encode()).hexdigest()


def redirect_allowed(uri: object) -> bool:
    if not isinstance(uri, str):
        return False
    try:
        parts = urlsplit(uri)
        host, port = (parts.hostname or "").lower(), parts.port
    except ValueError:
        return False
    if parts.scheme != "https" or port not in (None, 443) or parts.username is not None or parts.fragment:
        return False
    return any(host == h or host.endswith("." + h) for h in REDIRECT_HOSTS)


class OAuth:
    def __init__(self, path: Path | str, issuer: str, passphrase_hash: str, clock=time.time):
        self.issuer, self.resource, self._hash, self._clock = issuer, issuer + "/mcp", passphrase_hash, clock
        self._lock = threading.Lock()
        self._db = sqlite3.connect(path, check_same_thread=False)
        self._db.executescript(SCHEMA)
        self._form_key = secrets.token_bytes(32)
        self._failures: list[tuple[str, float]] = []

    def _q(self, sql: str, *args) -> list[tuple]:
        with self._lock, self._db:
            return self._db.execute(sql, args).fetchall()

    def now(self) -> int:
        return int(self._clock())

    # ---- metadata ------------------------------------------------------------------------------------

    def resource_metadata(self) -> dict:
        return {
            "resource": self.resource,
            "authorization_servers": [self.issuer],
            "bearer_methods_supported": ["header"],
            "scopes_supported": SCOPES,
            "resource_name": "Sternwarte",
        }

    def server_metadata(self) -> dict:
        return {
            "issuer": self.issuer,
            "authorization_endpoint": self.issuer + "/oauth/authorize",
            "token_endpoint": self.issuer + "/oauth/token",
            "registration_endpoint": self.issuer + "/oauth/register",
            "response_types_supported": ["code"],
            "grant_types_supported": ["authorization_code", "refresh_token"],
            "code_challenge_methods_supported": ["S256"],
            "scopes_supported": SCOPES,
            "token_endpoint_auth_methods_supported": ["none", "client_secret_post", "client_secret_basic"],
        }

    # ---- clients -------------------------------------------------------------------------------------

    def register(self, data: object) -> dict:
        redirects = data.get("redirect_uris") if isinstance(data, dict) else None
        if not isinstance(redirects, list) or not 1 <= len(redirects) <= 5 or not all(map(redirect_allowed, redirects)):
            raise OAuthError("invalid_redirect_uri", "only https redirects to ChatGPT or Claude are accepted")
        # Registrations that never led to a token are dropped after a day, so strangers cannot fill the table.
        self._q("delete from clients where at < ? and id not in (select client from tokens)", self.now() - 86400)
        if self._q("select count(*) from clients")[0][0] >= MAX_CLIENTS:
            raise OAuthError("temporarily_unavailable", "too many registered clients", 503)
        method = data.get("token_endpoint_auth_method", "client_secret_basic")
        if method not in ("none", "client_secret_post", "client_secret_basic"):
            raise OAuthError("invalid_client_metadata", "unsupported token_endpoint_auth_method")
        ident = secrets.token_urlsafe(16)
        secret = None if method == "none" else secrets.token_urlsafe(32)
        name = "".join(c for c in str(data.get("client_name") or "Client") if c.isprintable())[:80]
        self._q(
            "insert into clients values(?,?,?,?,?,?)",
            ident, _digest(secret) if secret else None, json.dumps(redirects), method, name, self.now(),
        )  # fmt: skip
        answer = {
            "client_id": ident,
            "client_id_issued_at": self.now(),
            "client_name": name,
            "redirect_uris": redirects,
            "token_endpoint_auth_method": method,
            "grant_types": ["authorization_code", "refresh_token"],
            "response_types": ["code"],
            "scope": " ".join(SCOPES),
        }
        return answer | ({"client_secret": secret, "client_secret_expires_at": 0} if secret else {})

    def _client(self, ident: str) -> dict | None:
        rows = self._q("select id, secret, redirects, method, name from clients where id=?", ident)
        if not rows:
            return None
        ident, secret, redirects, method, name = rows[0]
        return {"id": ident, "secret": secret, "redirects": json.loads(redirects), "method": method, "name": name}

    # ---- approval ------------------------------------------------------------------------------------

    def start(self, query: dict) -> tuple[str, str, str]:
        """Checks an authorization request; returns client name, redirect host and the signed form state."""
        client = self._client(query.get("client_id", ""))
        if client is None:
            raise OAuthError("invalid_client", "unknown client")
        redirect = query.get("redirect_uri", "")
        if redirect not in client["redirects"]:
            raise OAuthError("invalid_request", "redirect_uri does not belong to this client")
        challenge = query.get("code_challenge", "")
        if query.get("response_type") != "code" or query.get("code_challenge_method") != "S256" or len(challenge) != 43:
            raise OAuthError("invalid_request", "response_type=code with PKCE S256 is required")
        if query.get("resource", self.resource).rstrip("/") not in (self.resource, self.issuer):
            raise OAuthError("invalid_target", "unknown resource")
        state = {
            "client": client["id"], "redirect": redirect, "state": query.get("state", ""),
            "challenge": challenge, "at": self.now(),
        }  # fmt: skip
        return client["name"], urlsplit(redirect).hostname or "", self._sign(state)

    def _sign(self, data: dict) -> str:
        body = base64.urlsafe_b64encode(json.dumps(data).encode()).decode()
        return body + "." + hmac.new(self._form_key, body.encode(), "sha256").hexdigest()

    def read_form(self, blob: str) -> dict:
        body, _, signature = blob.partition(".")
        good = hmac.new(self._form_key, body.encode(), "sha256").hexdigest()
        if not hmac.compare_digest(good.encode(), signature.encode()):
            raise OAuthError("invalid_request", "form is invalid, please connect again")
        data = json.loads(base64.urlsafe_b64decode(body))
        if self.now() - data["at"] > FORM_TTL:
            raise OAuthError("invalid_request", "form has expired, please connect again")
        return data

    def approve(self, blob: str, passphrase: str, ip: str) -> str | None:
        """Returns the redirect with a code, or None for a wrong passphrase."""
        form = self.read_form(blob)
        since = self._clock() - FAILURE_WINDOW
        with self._lock:
            self._failures = [f for f in self._failures if f[1] > since]
            blocked = sum(f[0] == ip for f in self._failures) >= MAX_FAILURES or len(self._failures) >= 50
        if blocked:
            raise OAuthError("access_denied", "too many attempts, try again in ten minutes", 429)
        if not check_passphrase(passphrase, self._hash):
            with self._lock:
                self._failures.append((ip, self._clock()))
            return None
        code = secrets.token_urlsafe(32)
        self._q(
            "insert into codes values(?,?,?,?,?,0)",
            _digest(code), form["client"], form["redirect"], form["challenge"], self.now() + CODE_TTL,
        )  # fmt: skip
        query = {"code": code, "iss": self.issuer} | ({"state": form["state"]} if form["state"] else {})
        return form["redirect"] + ("&" if "?" in form["redirect"] else "?") + urlencode(query)

    # ---- tokens --------------------------------------------------------------------------------------

    def token(self, form: dict, basic: tuple[str, str] | None = None) -> dict:
        ident, secret = basic or (form.get("client_id", ""), form.get("client_secret", ""))
        client = self._client(ident)
        if client is None or (client["secret"] and not hmac.compare_digest(_digest(secret), client["secret"])):
            raise OAuthError("invalid_client", status=401)
        grant = form.get("grant_type")
        if grant == "authorization_code":
            self._redeem_code(form, client)
        elif grant == "refresh_token":
            self._redeem_refresh(form, client)
        else:
            raise OAuthError("unsupported_grant_type")
        return self._issue(client["id"])

    def _redeem_code(self, form: dict, client: dict) -> None:
        digest = _digest(form.get("code", ""))
        rows = self._q("select client, redirect, challenge, expires from codes where digest=?", digest)
        # The update is the lock: of two simultaneous requests with one code, only one changes the row.
        fresh = self._q("update codes set used=1 where digest=? and used=0 returning digest", digest)
        if not rows or not fresh or rows[0][0] != client["id"] or rows[0][3] < self.now():
            raise OAuthError("invalid_grant")
        verifier = hashlib.sha256(form.get("code_verifier", "").encode()).digest()
        if not hmac.compare_digest(base64.urlsafe_b64encode(verifier).decode().rstrip("="), rows[0][2]):
            raise OAuthError("invalid_grant", "PKCE verification failed")
        if form.get("redirect_uri", rows[0][1]) != rows[0][1]:
            raise OAuthError("invalid_grant", "redirect_uri differs")

    def _redeem_refresh(self, form: dict, client: dict) -> None:
        digest = _digest(form.get("refresh_token", ""))
        rows = self._q("select client, expires, revoked from tokens where digest=? and kind='refresh'", digest)
        if not rows or rows[0][0] != client["id"] or rows[0][1] < self.now():
            raise OAuthError("invalid_grant")
        if not self._q("update tokens set revoked=1 where digest=? and revoked=0 returning digest", digest):
            # A used refresh token shows up again: someone has a copy, so the client must be approved anew.
            self._q("update tokens set revoked=1 where client=?", client["id"])
            raise OAuthError("invalid_grant", "refresh token was already used")

    def _issue(self, client: str) -> dict:
        now = self.now()
        self._q("delete from tokens where expires < ?", now)
        self._q("delete from codes where expires < ?", now)
        access, refresh = secrets.token_urlsafe(32), secrets.token_urlsafe(32)
        self._q("insert into tokens values(?,?,?,?,0)", _digest(access), "access", client, now + ACCESS_TTL)
        self._q("insert into tokens values(?,?,?,?,0)", _digest(refresh), "refresh", client, now + REFRESH_TTL)
        return {
            "access_token": access, "token_type": "Bearer", "expires_in": ACCESS_TTL,
            "refresh_token": refresh, "scope": " ".join(SCOPES),
        }  # fmt: skip

    def valid(self, authorization: str) -> bool:
        scheme, _, token = authorization.partition(" ")
        if scheme.lower() != "bearer" or not token:
            return False
        sql = "select 1 from tokens where digest=? and kind='access' and revoked=0 and expires>?"
        return bool(self._q(sql, _digest(token.strip()), self.now()))
