# MCP server

`open-base mcp serve` runs a
[Model Context Protocol](https://modelcontextprotocol.io/) stdio server that
exposes your OpenBase database as agent tools — the same data the HTTP API
serves, without HTTP credentials.

## Run it

```sh
open-base mcp serve
```

It reads the same `OPEN_BASE_DATA` directory as `open-base serve`, so it can run
alongside a live server (SQLite WAL handles concurrent readers).

## Tools

| Tool                           | Does                                           |
| ------------------------------ | ---------------------------------------------- |
| `open_base_health`             | liveness / status probe                        |
| `open_base_collections_list`   | list collections + schemas                     |
| `open_base_collections_create` | create a collection                            |
| `open_base_collections_delete` | delete a collection                            |
| `open_base_records_list`       | paginated record listing                       |
| `open_base_records_get`        | fetch one record                               |
| `open_base_records_create`     | create a record                                |
| `open_base_records_update`     | update a record                                |
| `open_base_records_delete`     | delete a record                                |
| `open_base_export`             | dump collections/records/buckets/files as JSON |
| `open_base_import`             | import an export payload                       |
| `open_base_flags_list`         | list feature flags                             |
| `open_base_flags_get`          | fetch one flag                                 |
| `open_base_flags_upsert`       | create or replace a flag                       |
| `open_base_flags_delete`       | delete a flag                                  |
| `open_base_flags_evaluate`     | evaluate flags against a context object        |
| `open_base_dbml_sql`           | DBML → PostgreSQL DDL                          |
| `open_base_dbml_mermaid`       | DBML → Mermaid ER diagram                      |
| `open_base_dbml_svg`           | DBML → SVG ER diagram                          |
| `open_base_dbml_parse`         | DBML → JSON summary                            |

Tool names are prefixed `open_base_` (rebranded from the original `backbone_*`).

## Wiring into an MCP client

Example `mcp.json` / client config:

```json
{
  "mcpServers": {
    "open-base": {
      "command": "/path/to/open-base",
      "args": ["mcp", "serve"],
      "env": { "OPEN_BASE_DATA": "/path/to/data" }
    }
  }
}
```

## Remote KV mode

`open-base mcp serve --kv HOST:PORT` proxies a remote
[`open-base kv`](../api-reference/cache.md#kv-tcp-protocol) listener instead of
opening the local database — the same pattern as kevin's `mcp serve --addr`. The
tool surface becomes `open_base_kv_*` (ping, set, get, del, exists, keys, len,
ttl, expire) and each call speaks the inline TCP protocol, so the MCP server
needs no database of its own. Set `OPEN_BASE_KV_PASSWORD` when the remote
listener requires `AUTH`.

```json
{
  "mcpServers": {
    "open-base-kv": {
      "command": "/path/to/open-base",
      "args": ["mcp", "serve", "--kv", "cache.internal:6379"]
    }
  }
}
```

## Design notes

- Stdio transport only — no network listener, no auth handshake needed. `--kv`
  mode is the exception: it is a _client_ of the remote KV port.
- The MCP crate (`crates/open-base-mcp`) depends on `open-base-core` and
  `open-base-server` for shared models and handlers; tool implementations live
  in `crates/open-base-mcp/src/tools.rs`.
- Because it shares the database file, MCP writes are immediately visible over
  HTTP (and vice versa) — no sync layer needed.
