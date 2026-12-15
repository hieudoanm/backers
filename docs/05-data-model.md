# 05 — Data Model

- **`data.db` (SQLite)** — single file under `$OPEN_BASE_DATA`; schema and
  migrations live in `open-base-core/src/db/`, split by domain (auth, app
  collections/records, files, realtime, webhooks, cron, vault metadata,
  notifications, …).
- **Collections** — user-defined named document stores; records are
  schema-less JSON documents with system fields (id, created/updated).
- **Files** — binaries stored under `uploads/`, metadata in the DB.
- **Secrets** — encrypted at rest using `secrets.key` in `$OPEN_BASE_DATA`;
  never stored plaintext.
- **KV** — `CacheStore` shared between server cache/pub-sub and the `kv`
  TCP protocol; typed ops, TTL support.
- **Migrations** — applied at startup; keep them append-only and
  backwards compatible within a release.
