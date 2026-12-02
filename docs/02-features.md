# 02 — Features

| Feature            | Description                                                        |
| ------------------ | ------------------------------------------------------------------ |
| Auth               | Register/login, JWT bearer tokens                                  |
| Collections/Records| Schema-less documents, list/get/create/update/delete, filters      |
| File buckets       | Upload/download files per collection                               |
| Realtime           | WebSocket + SSE subscriptions                                      |
| Webhooks & cron    | Event-driven HTTP calls and scheduled jobs                         |
| Secrets vault      | Encrypted key-value secrets at rest                                |
| Cache & pub/sub    | In-process cache plus publish/subscribe                            |
| Notifications      | In-app notification records                                        |
| Admin dashboard    | Embedded SPA served at `/` (rust-embed)                            |
| OpenAPI docs       | Interactive docs at `/api/docs`                                    |
| MCP server         | stdio JSON-RPC, streamable HTTP `/mcp`, optional KV proxy tools    |
| DBML converter     | `backers db` → SQL DDL, Mermaid ER, SVG; `/api/dbml/*`, MCP tools |
| KV server          | `backers kv` TCP listener, Redis-style protocol                    |
| SDK                | `@backers/sdk` Rust + WASM JS client                               |
| Landing + docs     | `packages/landing` marketing + `/docs` → GitHub Pages              |
| Demo app           | `packages/app` live SPA on :3001                                   |
