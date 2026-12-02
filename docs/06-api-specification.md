# 06 — API Specification

Interactive OpenAPI docs are served at `/api/docs`. Principal surfaces:

## HTTP API (`backers serve`, default `:8080`)

- `POST /api/auth/register`, `POST /api/auth/login` → JWT
- `/api/collections`, `/api/collections/{name}/records[/{id}]` — CRUD +
  filter query params
- File bucket upload/download endpoints per collection
- Realtime: WebSocket + SSE subscription endpoints
- Webhooks, cron, secrets, notifications, pub/sub, cache endpoints
- `POST /api/dbml/convert` (+ `/convert/sql`, `/convert/mermaid`,
  `/parse`) — JSON `{dbml, formats}` or multipart `file`
- `GET /api/health`

## MCP tools (`backers mcp serve`)

`backers_health`, `backers_collections_list/create/delete`,
`backers_records_list/get/create/update/delete`, `backers_export`,
`backers_import`, `backers_dbml_sql/mermaid/svg/parse`; with
`--kv HOST:PORT` additionally `backers_kv_*` (ping/set/get/del/keys/ttl/
expire) proxied over the KV wire protocol.

## KV TCP (`backers kv`)

Redis-style text protocol listener (`kvproto`) fronting `CacheStore`.

## Errors

`models::AppError` maps domain errors to HTTP status codes; MCP surfaces
the same errors as tool error results.
