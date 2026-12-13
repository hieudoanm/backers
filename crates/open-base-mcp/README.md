# open-base-mcp

Model Context Protocol server for OpenBase — exposes the database as MCP tools
over stdio.

## How it works

- Newline-delimited JSON-RPC 2.0 on stdin/stdout; diagnostics on stderr.
- Opens the same SQLite database as the HTTP server (`open_base_core::db`).
- `src/lib.rs` — `run()` entrypoint, `Server`, tool registration.
- `src/protocol.rs` — JSON-RPC + MCP types (no I/O).
- `src/transport.rs` — frame reader/writer.
- `src/handlers.rs` — tool implementations against a `DbHandle`
  (`Arc<Mutex<rusqlite::Connection>>`).
- `src/tools.rs` — tool schemas (`open_base_*` names).
- `src/tests.rs` — protocol + handler tests (`#[cfg(test)]`).

## Tools

`open_base_health`, `open_base_collections_list/create/delete`,
`open_base_records_list/get/create/update/delete`, `open_base_export`,
`open_base_import`.

Run: `open-base mcp serve` (handled by the `open-base` binary).

## Rules

- Handlers must do real DB work — no stubbed responses.
- `per_page` is capped at 200.
- `cargo test -p open-base-mcp`.
