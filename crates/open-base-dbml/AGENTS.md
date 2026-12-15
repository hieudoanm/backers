# AGENTS.md — open-base-dbml

DBML (Database Markup Language) parser and format generators. See the root
[`AGENTS.md`](../../AGENTS.md).

## Layout

- `src/` — pure parser + generators, no I/O beyond `parse_file`.

## Commands

```bash
cargo test -p open-base-dbml
```

## Conventions

- `parse`/`parse_file` → `Project`, then `to_sql()` (PostgreSQL DDL),
  `to_mermaid()` (`erDiagram`), `to_svg()` (standalone SVG) and
  `summary::summarize()` (JSON).
- Faithful port of the Go `dbml` tool — keep behaviour identical (permissive
  line scanner, same type map, same SVG layout constants).
- Consumed by: `open-base db` subcommand (`crates/open-base/src/db.rs`),
  `/api/dbml/*` routes (`open-base-server/src/dbml.rs`), `open_base_dbml_*` MCP
  tools (`open-base-mcp/src/handlers/dbml.rs`).

## Validation

- `cargo test -p open-base-dbml`.
