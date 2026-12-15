## OpenBase — latest build

OpenBase is a single-binary Backend-as-a-Service written in Rust: auth, a
schema-less document database on SQLite, file buckets, realtime
(WebSocket + SSE), webhooks, cron jobs, an encrypted secrets vault,
cache, pub/sub, notifications, an embedded admin dashboard, OpenAPI docs
and an MCP server.

### Download

| Platform            | Asset                                       |
| ------------------- | ------------------------------------------- |
| Linux x86_64        | `cli-open-base-x86_64-unknown-linux-gnu`    |
| Linux ARM64         | `cli-open-base-aarch64-unknown-linux-gnu`   |
| macOS Apple Silicon | `cli-open-base-aarch64-apple-darwin`        |
| macOS Intel         | `cli-open-base-x86_64-apple-darwin`         |
| Windows x86_64      | `cli-open-base-x86_64-pc-windows-msvc.exe`  |
| Windows ARM64       | `cli-open-base-aarch64-pc-windows-msvc.exe` |

Or use the published Docker image (`ghcr.io/hieudoanm/open.base`).

### Quick start

```sh
open-base serve          # HTTP API + dashboard on :8090
open-base mcp serve      # MCP server over stdio
```

Data lives in `$OPEN_BASE_DATA` (default `~/.open-base`).

### Documentation

- [README](https://github.com/hieudoanm/open.base#readme)
- [Docs site](https://hieudoanm.github.io/open.base/docs/)
