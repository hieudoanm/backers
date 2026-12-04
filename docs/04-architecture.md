# 04 — Architecture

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

---

## Topology

```
                 ┌──────────────────────────────────────────┐
   HTTP clients ─┤ backers-server (axum)                     │
   MCP clients ──┤   ├─ feature modules (auth, collections,  │
   KV clients ───┤   │  files, realtime, webhooks, cron,     │
                 │   │  vault, cache, pubsub, notifications) │
                 │   └─ app.rs: router + rust-embed dashboard│
                 └───────┬──────────────────────────────────┘
                         │
              ┌──────────▼───────────┐
              │  backers-core        │
              │  db/ (SQLite + SQL)  │
              │  models/ (AppError)  │
              └───────┬──────────────┘
        ┌─────────────┼──────────────┐
        │             │              │
  backers-mcp    backers-kv     backers-dbml
  (JSON-RPC)     (CacheStore +  (DBML→SQL/Mermaid/SVG)
                 kvproto TCP)
        │
  backers-sdk (@backers/sdk: Rust + WASM JS facade)
```

## Request lifecycle

1. axum handler in a `backers-server` feature module parses input.
2. Calls `backers-core` storage functions (`db/` domain modules).
3. `models::AppError` maps failures to HTTP status; success serializes to
   the wire types in `models/`.

## Key decisions

- **Acyclic crates:** `backers-core` knows nothing about HTTP/MCP/KV;
  `backers-server` owns all axum handlers; `backers-mcp` depends on core
  only — MCP tools reuse the same storage functions as HTTP.
- **Single embedded dashboard:** `rust-embed` ships the admin SPA inside
  the binary — one artifact, one port.
- **Shared KV:** `CacheStore` lives in `backers-kv` so server cache/pub-sub
  and the `kv` TCP protocol operate on identical typed ops.
- **Stateless DBML:** `backers-dbml` conversions need no database — usable
  from CLI, HTTP and MCP alike.

## Data layout (`$BACKERS_DATA`)

`data.db` (all state), `secrets.key` (vault encryption), `uploads/` (files).
