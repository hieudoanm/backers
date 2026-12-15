# open-base

The OpenBase binary — a thin argument-parsing entrypoint over the library
crates.

- `src/main.rs` — `open-base` / `open-base serve` → `open_base_server::app::serve_http()`;
  `open-base mcp serve` → `open_base_mcp::run(stderr)`; `--help` / `--version`.
- `tests/api.rs` — end-to-end suite: builds the real binary
  (`CARGO_BIN_EXE_open-base`), boots it on a random port with a temp
  `OPEN_BASE_DATA` dir, and exercises health/auth/CRUD over HTTP.

Keep `main.rs` thin — all logic lives in `open-base-server` / `open-base-mcp`.
