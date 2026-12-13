# 08 — Tech Stack

| Layer       | Technology                                                      |
| ----------- | --------------------------------------------------------------- |
| Language    | Rust 2024 edition, `rust-version` 1.91-era toolchain            |
| HTTP        | axum (`open-base-server`)                                       |
| Storage     | SQLite via `open-base-core` migrations                          |
| Realtime    | WebSocket + SSE                                                 |
| MCP         | newline JSON-RPC 2.0 / streamable HTTP (`/mcp`)                 |
| KV          | `open-base-kv` shared `CacheStore` + `kvproto` TCP              |
| DBML        | `open-base-dbml` parser → SQL/Mermaid/SVG                       |
| SDK         | `open-base-sdk` Rust + wasm-bindgen JS facade                   |
| Web         | Next.js 16 static export, React, TypeScript, Tailwind + DaisyUI |
| Packaging   | Docker image `ghcr.io/hieudoanm/open.base`                      |
| CI/Deploy   | GitHub Actions: `make all`, release binaries, Pages             |
| Package mgr | cargo + pnpm workspaces + Turborepo                             |
