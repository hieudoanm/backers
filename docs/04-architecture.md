# 04 — Architecture

See [`architecture.md`](architecture.md) for the detailed engineering notes.

- **`crates/backers-core`** — storage layer only: `db/` (schema, migrations,
  all SQL split by domain) + `models/` (wire types, `AppError` → HTTP
  statuses, split by domain). Must not depend on server/kv crates.
- **`crates/backers-kv`** — `CacheStore` (typed ops shared with server) +
  `kvproto` (Redis-style TCP for `backers kv`).
- **`crates/backers-dbml`** — DBML parser + SQL/Mermaid/SVG generators;
  powers `backers db`, `/api/dbml/*` and `backers_dbml_*` MCP tools.
- **`crates/backers-server`** — everything HTTP: feature modules + `app.rs`
  (router, `rust-embed` dashboard, `serve_http`).
- **`crates/backers-mcp`** — newline-delimited JSON-RPC 2.0 MCP server;
  depends on `backers-core` only (stateless DBML tools need no DB).
- **`crates/backers-sdk`** — `@backers/sdk`: Rust client + `wasm_bindgen`
  JS facade (`wasm-pack build` → `pkg/`).
- **`crates/backers`** — thin binary: `serve` (HTTP), `mcp serve`
  (stdio/`--http`/`--kv`), `db`, `kv`.
- **JS workspace** — `packages/landing` (site + docs), `packages/app`
  (demo SPA on `workspace:*` SDK).
