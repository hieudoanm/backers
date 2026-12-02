# Operations — backers

## Run

```bash
cargo run -p backers -- serve          # HTTP on :8080
./target/release/backers               # same
backers mcp serve                      # MCP stdio
backers mcp serve --http 127.0.0.1:8080 --token "$MCP_AUTH_TOKEN"
backers kv                             # KV TCP listener
backers db all schema.dbml -d ./out    # DBML conversions
```

## Configuration

| Env var              | Purpose                              |
| -------------------- | | ------------------------------------ |
| `PORT`               | HTTP listen port (default 8080)      |
| `BACKERS_DATA`       | Data dir (default `~/.backers`)      |
| `JWT_SECRET`         | JWT signing secret — set in prod     |
| `BACKERS_SECRETS_KEY`| Vault encryption key material        |
| `MCP_AUTH_TOKEN`     | Bearer token for `--http` MCP        |

## Data safety

- Back up `$BACKERS_DATA` while the server is stopped (SQLite + key +
  uploads must travel together).
- Losing `secrets.key` makes vault entries unrecoverable.
- Migrations run at startup; take a `data.db` snapshot before upgrades.

## CI / release

`.github/workflows/ci.yaml`: `make all` gate, release binaries,
`ghcr.io/hieudoanm/backers` image, Pages deploy for landing+docs.

## Debugging

- HTTP issues: hit `/api/docs` or `/api/health`; check stdout logs.
- MCP issues: reproduce over stdio (`backers mcp serve`) before blaming
  the client; `--http` requires the bearer token when configured.
- KV issues: `backers_kv_ping` via MCP `--kv` mode exercises the wire path.
