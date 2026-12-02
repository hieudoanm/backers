# 12 — Operations

See [`operations.md`](operations.md) for the detailed runbook.

- **Backups:** stop the server, archive `$BACKERS_DATA`; restore by
  copying back and restarting. `data.db` is a single SQLite file.
- **Secrets:** `JWT_SECRET` and `BACKERS_SECRETS_KEY` must be stable across
  restarts; vault data is unreadable if `secrets.key` is lost.
- **Monitoring:** `/api/health`; logs on stdout.
- **Security:** bind to localhost or front with TLS; the dashboard and API
  share the port — restrict exposure accordingly. Never commit `data.db`,
  `secrets.key`, or `uploads/`.
- **Rollback:** revert to the previous release binary/image; SQLite
  migrations are forward-only — restore a pre-upgrade `data.db` backup if
  a migration must be undone.
- **Upgrade:** replace binary/image, restart; migrations run at startup.
