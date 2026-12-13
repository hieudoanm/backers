# AGENTS.md — open-base-kv

Key-value crate for OpenBase. See the root [`AGENTS.md`](../../AGENTS.md).

## Layout

- `src/cache/` — `CacheStore`: in-memory + SQLite-backed cache with typed ops
  (strings, hashes, lists) shared by the REST cache API in `open-base-server`.
- `src/kvproto/` — Redis-style inline-protocol TCP listener (`open-base kv`
  command), sharing the same `CacheStore`.

## Commands

```bash
cargo test -p open-base-kv
```

## Conventions

- Depends on `open-base-core` (db/models) only; no HTTP handlers — the REST
  surface lives in `open-base-server/src/handlers/cache*.rs`.
- Tests live in per-module `tests/` dirs.

## Validation

- `cargo test -p open-base-kv`.
