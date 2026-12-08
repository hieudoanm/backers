# backers-dbml

DBML (Database Markup Language) parser and format generators — powers
`backers db`, `/api/dbml/*`, and `backers_dbml_*` MCP tools. Faithful port
of the Go `dbml` tool.

## Purpose

`backers-dbml` parses DBML schema definitions and generates output in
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
- Consumed by: `backers db` subcommand, `/api/dbml/*` routes,
  `backers_dbml_*` MCP tools.

## Commands

```bash
cargo test -p backers-dbml
cargo clippy -p backers-dbml --all-targets -- -D warnings
cargo fmt -p backers-dbml -- --check
```

## Validation

`cargo test -p backers-dbml`.

See [`AGENTS.md`](AGENTS.md) for the full implementation contract.
