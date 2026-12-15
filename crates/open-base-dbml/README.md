# open-base-dbml

DBML (Database Markup Language) parser and format generators — powers
`open-base db`, `/api/dbml/*`, and `open_base_dbml_*` MCP tools. Faithful port
of the Go `dbml` tool.

## Purpose

`open-base-dbml` parses DBML schema definitions and generates output in
multiple formats:

- **Parse** — `parse`/`parse_file` → `Project` AST
- **SQL** — `to_sql()` → PostgreSQL DDL
- **Mermaid** — `to_mermaid()` → `erDiagram` diagrams
- **SVG** — `to_svg()` → standalone SVG entity-relationship diagrams
- **Summary** — `summary::summarize()` → JSON overview

## Layout

- `src/` — pure parser + generators, no I/O beyond `parse_file`

## Conventions

- Faithful port of the Go `dbml` tool — keep behaviour identical (permissive
  line scanner, same type map, same SVG layout constants).
- Consumed by: `open-base db` subcommand, `/api/dbml/*` routes,
  `open_base_dbml_*` MCP tools.

## Commands

```bash
cargo test -p open-base-dbml
cargo clippy -p open-base-dbml --all-targets -- -D warnings
cargo fmt -p open-base-dbml -- --check
```

## Validation

`cargo test -p open-base-dbml`.

See [`AGENTS.md`](AGENTS.md) for the full implementation contract.
