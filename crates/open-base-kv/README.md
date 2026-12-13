# open-base-kv

Key-value crate for OpenBase — `CacheStore` (in-memory + SQLite-backed cache
with typed ops: strings, hashes, lists) plus a Redis-style inline-protocol
TCP listener (`open-base kv` command). Shared by the REST cache API in
`open-base-server`.

## Purpose

`open-base-kv` provides the caching layer for the OpenBase BaaS:

- **CacheStore** — typed key-value operations backed by SQLite, shared by
  the REST cache endpoints in `open-base-server`
- **kvproto** — Redis-style inline protocol over TCP, exposed via the
  `open-base kv` CLI command
- **No HTTP handlers** — the REST surface lives in
  `open-base-server/src/handlers/cache*.rs`

## Layout

- `src/cache/` — `CacheStore` implementation
- `src/kvproto/` — Redis-style inline-protocol TCP listener

## Conventions

- Depends on `open-base-core` (db/models) only — no HTTP handlers here.
- Tests live in per-module `tests/` directories.

## Commands

```bash
cargo test -p open-base-kv
cargo clippy -p open-base-kv --all-targets -- -D warnings
cargo fmt -p open-base-kv -- --check
```

## Validation

`cargo test -p open-base-kv`.

See the root [`AGENTS.md`](../../AGENTS.md).
