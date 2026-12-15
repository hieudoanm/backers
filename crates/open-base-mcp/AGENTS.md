# AGENTS.md — open-base-mcp

MCP stdio server crate. See the root [`AGENTS.md`](../../AGENTS.md).

## Layout

- `src/server.rs` + `src/server/dispatch.rs` — request dispatch.
- `src/handlers/` — db/io/kv tool handlers.
- `src/tools/` — tool registration.
- `src/protocol/` — wire types + JSON schema.
- `src/tests/` — tests.

## Commands

```bash
cargo test -p open-base-mcp
```

## Conventions

- Entry point: `open_base_mcp::run(&mut dyn Write)` — called by the `open-base`
  binary for `open-base mcp serve`. `run_remote(addr, ...)` serves `open_base_kv_*`
  tools proxying a remote `open-base kv` listener (`--kv HOST:PORT`).
- Framing: one JSON-RPC 2.0 message per line on stdin/stdout; nothing but
  frames on stdout.
- Depends on `open-base-core` only (db/models, including `ExportData` and
  `db::export_all`/`db::import_all`). Do not add HTTP handler deps here.
- Tool names are `open_base_*`; keep them stable — MCP clients cache schemas.

## Validation

- `cargo test -p open-base-mcp`.
