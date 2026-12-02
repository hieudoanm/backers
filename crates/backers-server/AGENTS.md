# AGENTS.md — backers-server

HTTP + features crate for Backers. See the root [`AGENTS.md`](../../AGENTS.md).

## Layout

- `src/lib.rs` declares every feature module `pub`.
- `src/app/` — wires routes (`routes.rs`), embedded assets (`assets.rs`) and
  `serve_http` (`serve.rs`).
- `src/handlers/` — HTTP handlers split by domain.
- `src/mailer.rs` — SMTP via lettre, config in `_settings`.
- `src/backups.rs` — scheduled `VACUUM INTO` snapshots from `backup_schedule`
  setting.
- The cache store and `backers kv` TCP listener live in the `backers-kv`
  crate (`backers_kv::cache::CacheStore`, `backers_kv::kvproto`).
- `public/index.html` — admin dashboard, embedded by `rust-embed` (HTMX, no
  build step).

## Commands

```bash
cargo test -p backers-server
```

## Conventions

- `AppState` (in `handlers.rs`) is the shared context: db pool, storage dir,
  http client, secrets key, ws/sse/log/pubsub hubs, rate limiter.
- Record rules: five per-collection expressions (`*_rule`) evaluated by
  `rbac::check_rule_view`/`check_record_rule` against `backers_core::filter`
  with an `@request.auth` context; `?filter=`/`?sort=`/`?expand=` on record
  lists; WS record-change broadcasts via `websocket::broadcast_record`.
- All routes except health/register/login/openapi require
  `Authorization: Bearer <jwt>`; permissions enforced via `_permissions`.
- Prefer htmx + plain CSS over adding a JS framework to the dashboard.
- Realtime: WebSocket hub (`/ws`) + SSE streams (`/api/notifications/stream`,
  `/api/logs/stream`, `/api/pubsub/{name}/stream`).
- Unit tests live in per-module `tests/` dirs; integration tests live in
  `crates/backers/tests/api/`.

## Validation

- `cargo test -p backers-server`.
