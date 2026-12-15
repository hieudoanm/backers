# Installation

OpenBase ships as a single static binary. There is no runtime dependency, no
database server to provision, and no build step required on the target machine.

## Prebuilt binaries

Prebuilt binaries for Linux (x86_64), macOS (Apple Silicon), and Windows
(x86_64) are attached to each
[GitHub Release](https://github.com/hieudoanm/open.base/releases).

```sh
# macOS / Linux
curl -L -o open-base https://github.com/hieudoanm/open.base/releases/latest/download/cli-open-base-<target>
chmod +x open-base
./open-base serve
```

## Build from source

Requires a recent stable Rust toolchain (edition 2024).

```sh
cargo build --release -p open-base
./target/release/open-base serve
```

The workspace is split into four crates:

| Crate              | Purpose                                           |
| ------------------ | ------------------------------------------------- |
| `open-base-core`   | SQLite schema, migrations, models, wire types     |
| `open-base-server` | HTTP API, realtime, admin dashboard, all features |
| `open-base-mcp`    | MCP stdio server exposing OpenBase as agent tools |
| `open-base`        | Thin binary: `serve` (HTTP) and `mcp serve`       |

## Commands

```text
open-base serve        # start the HTTP server + admin dashboard (default)
open-base kv           # start the Redis-style KV TCP server (port 6379)
open-base mcp serve    # start the MCP stdio server
open-base --help       # usage
```

## Configuration

All configuration is via environment variables. Everything has a working
default, so `open-base serve` is enough to get started.

| Variable         | Default                           | Purpose                                    |
| ---------------- | --------------------------------- | ------------------------------------------ |
| `PORT`           | `8080`                            | HTTP listen port                           |
| `OPEN_BASE_DATA` | `~/.open-base`                    | Data directory (SQLite DB, uploaded files) |
| `JWT_SECRET`     | `dev-secret-change-in-production` | JWT signing secret — **set in production** |

The secrets-vault encryption key (AES-256-GCM) is generated automatically on
first run and stored inside `OPEN_BASE_DATA`. Back up that directory to keep
your secrets decryptable.

## Verify the install

```sh
curl http://localhost:8080/api/health
# {"status":"ok"}
```

Then open <http://localhost:8080/> for the admin dashboard.
