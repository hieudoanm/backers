# 12 — Operations

- **Backups:** stop the server, archive `$OPEN_BASE_DATA`; restore by
  copying back and restarting. `data.db` is a single SQLite file.
- **Secrets:** `JWT_SECRET` and `OPEN_BASE_SECRETS_KEY` must be stable across
  restarts; vault data is unreadable if `secrets.key` is lost.
- **Monitoring:** `/api/health`; logs on stdout.
- **Security:** bind to localhost or front with TLS; the dashboard and API
  share the port — restrict exposure accordingly. Never commit `data.db`,
  `secrets.key`, or `uploads/`.
- **Rollback:** revert to the previous release binary/image; SQLite
  migrations are forward-only — restore a pre-upgrade `data.db` backup if
  a migration must be undone.
- **Upgrade:** replace binary/image, restart; migrations run at startup.

---

## Run

```bash
cargo run -p open-base -- serve          # HTTP on :8080
./target/release/open-base               # same
open-base mcp serve                      # MCP stdio
open-base mcp serve --http 127.0.0.1:8080 --token "$MCP_AUTH_TOKEN"
open-base kv                             # KV TCP listener
open-base db all schema.dbml -d ./out    # DBML conversions
```

## Configuration

| Env var | Purpose |
| -------------------- | | ------------------------------------ |
| `PORT` | HTTP listen port (default 8080) |
| `OPEN_BASE_DATA` | Data dir (default `~/.open-base`) |
| `JWT_SECRET` | JWT signing secret — set in prod |
| `OPEN_BASE_SECRETS_KEY`| Vault encryption key material |
| `MCP_AUTH_TOKEN` | Bearer token for `--http` MCP |

## Data safety

- Back up `$OPEN_BASE_DATA` while the server is stopped (SQLite + key +
  uploads must travel together).
- Losing `secrets.key` makes vault entries unrecoverable.
- Migrations run at startup; take a `data.db` snapshot before upgrades.

## CI / release

`.github/workflows/ci.yaml`: `make all` gate, release binaries,
`ghcr.io/hieudoanm/open.base` image, Pages deploy for landing+docs.

## Debugging

- HTTP issues: hit `/api/docs` or `/api/health`; check stdout logs.
- MCP issues: reproduce over stdio (`open-base mcp serve`) before blaming
  the client; `--http` requires the bearer token when configured.
- KV issues: `open_base_kv_ping` via MCP `--kv` mode exercises the wire path.
