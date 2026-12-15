# AGENTS.md — open-base (binary)

Binary crate for OpenBase. See the root [`AGENTS.md`](../../AGENTS.md).

## Layout

- `src/main.rs` — arg parsing + delegation only.
- `src/db.rs` — `open-base db sql|mermaid|svg|all|parse` (`-` = stdin).
- `tests/api/` — end-to-end suite spawning the compiled binary.

## Commands

```bash
cargo run -p open-base -- serve    # HTTP server
cargo test -p open-base            # e2e API tests
```

## Conventions

- `src/main.rs` only parses args and delegates: HTTP →
  `open_base_server::app::serve_http()`, KV TCP →
  `open_base_kv::kvproto::serve_kv()`, MCP → `open_base_mcp::run()`
  (local DB) or `open_base_mcp::run_remote()` (`--kv` proxy mode), DBML →
  `src/db.rs`.
- `tests/api/` is the authoritative end-to-end gate — it spawns the compiled
  binary, so run `cargo test -p open-base` after changing routes or startup.
- The binary name is `open-base`; env vars are `OPEN_BASE_*` (never `BACKBONE_*`).

## Validation

- `cargo test -p open-base` after any route or startup change.
