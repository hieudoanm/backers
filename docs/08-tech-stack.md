# 08 — Tech Stack

| Layer        | Technology                                            |
| ------------ | ----------------------------------------------------- |
| Language     | Rust 2024 edition, `rust-version` 1.91-era toolchain  |
| HTTP         | axum (`backers-server`)                               |
| Storage      | SQLite via `backers-core` migrations                  |
| Realtime     | WebSocket + SSE                                       |
| MCP          | newline JSON-RPC 2.0 / streamable HTTP (`/mcp`)       |
| KV           | `backers-kv` shared `CacheStore` + `kvproto` TCP      |
| DBML         | `backers-dbml` parser → SQL/Mermaid/SVG               |
| SDK          | `backers-sdk` Rust + wasm-bindgen JS facade           |
| Web          | Next.js 16 static export, React, TypeScript, Tailwind + DaisyUI |
| Packaging    | Docker image `ghcr.io/hieudoanm/backers`              |
| CI/Deploy    | GitHub Actions: `make all`, release binaries, Pages   |
| Package mgr  | cargo + pnpm workspaces + Turborepo                   |
