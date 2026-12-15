# 03 — User Stories

- **As an indie developer**, I want one binary that gives me auth, a
  database and file storage so I can ship a backend without DevOps.
  _Acceptance:_ `docker run -p 8080:8080 ghcr.io/hieudoanm/open.base` →
  register → create collection → insert records via curl.
- **As an LLM client user**, I want the backend exposed as MCP tools so my
  assistant can query my data.
  _Acceptance:_ `open-base mcp serve` lists `open_base_*` tools; remote clients
  use `--http` with `Authorization: Bearer`.
- **As a DBA**, I want to convert DBML to SQL/Mermaid/SVG so I can document
  schemas quickly.
  _Acceptance:_ `open-base db all schema.dbml -d ./out` produces all formats.
- **As an operator**, I want data confined to `$OPEN_BASE_DATA` so backups
  are a directory copy.
  _Acceptance:_ stop the server, archive `~/.open-base`, restore elsewhere.
