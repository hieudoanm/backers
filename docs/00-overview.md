# 00 — Overview

Product vision and scope for Backers.

- **What it is:** a self-hosted Backend-as-a-Service distributed as one Rust
  binary (`backers`). Data lives in `$BACKERS_DATA` (default `~/.backers`):
  `data.db` (SQLite), `secrets.key`, `uploads/`.
- **Why it exists:** PocketBase/Supabase-style backends require several
  moving parts; Backers collapses auth, database, storage, realtime and ops
  features into a single binary you can run anywhere.
- **Surfaces:** HTTP API + embedded admin dashboard, MCP server (stdio and
  streamable HTTP), DBML CLI, KV TCP server, JS/Rust SDK, docs site, demo app.
- **Scope boundary:** single-node, file-backed persistence; no clustering,
  no managed multi-tenancy.
