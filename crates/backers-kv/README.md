# backers-kv

Key-value crate for Backers — `CacheStore` (in-memory + SQLite-backed cache
with typed ops: strings, hashes, lists) plus a Redis-style inline-protocol
TCP listener (`backers kv` command). Shared by the REST cache API in
`backers-server`.

## Purpose

`backers-kv` provides the caching layer for the Backers BaaS:

- **CacheStore** — typed key-value operations backed by SQLite, shared by
  the REST cache endpoints in `backers-server`
- **kvproto** — Redis-style inline protocol over TCP, exposed via the
  `backers kv` CLI command
- **No HTTP handlers** — the REST surface lives in
  `backers-server/src/handlers/cache*.rs`

## Layout

- `src/cache/` — `CacheStore` implementation
- `src/kvproto/` — Redis-style inline-protocol TCP listener

## Conventions

- Depends on `backers-core` (db/models) only — no HTTP handlers here.
- Tests live in per-module `tests/` directories.

## Commands

```bash
cargo test -p backers-kv
cargo clippy -p backers-kv --all-targets -- -D warnings
cargo fmt -p backers-kv -- --check
```

## Validation

`cargo test -p backers-kv`.

See the root [`AGENTS.md`](../../AGENTS.md).
