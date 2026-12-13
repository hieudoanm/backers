# AGENTS.md — open-base-core

Storage crate for OpenBase. See the root [`AGENTS.md`](../../AGENTS.md).

## Layout

- `src/db/`: schema + migrations (`migrate.rs`, `core.rs`) + all SQL helpers,
  one file per domain (`collections.rs`, `records.rs` + `records_query.rs`
  for filter/sort listing, `cache.rs`, `settings.rs`, …). `data_dir()`
  resolves `$OPEN_BASE_DATA` else `~/.open-base`.
- `src/filter/`: PocketBase-style filter expression engine (tokenizer,
  parser, evaluator, sort keys) shared by `?filter=` and collection record
  rules.
- `src/models/`: wire types + `AppError` (`IntoResponse` → JSON + status),
  one file per domain.

## Commands

```bash
cargo test -p open-base-core
```

## Conventions

- No HTTP handlers, no feature logic — features live in `open-base-server`.
- Must stay dependency-light: only `open-base-*`-free crates (axum is used solely
  for `AppError`'s `IntoResponse`).
- Tests live in `src/db/tests/` and `src/models/tests/`.

## Validation

- `cargo test -p open-base-core`.
