# 11 — Deployment

- **Docker (recommended):**
  `docker run -d -p 8080:8080 -e JWT_SECRET="$(openssl rand -hex 32)" -v backers-data:/data ghcr.io/hieudoanm/backers:latest`
  or `docker build -t backers .` from source.
- **Binary:** `cargo build --release` → `./target/release/backers serve`;
  release binaries via GitHub Releases / `install.sh` if present.
- **Env vars:** `PORT`, `BACKERS_DATA`, `JWT_SECRET`, `BACKERS_SECRETS_KEY`.
- **Data:** everything under `$BACKERS_DATA` (`data.db`, `secrets.key`,
  `uploads/`) — back up by copying the directory while stopped.
- **Docs site:** `packages/landing` static export → GitHub Pages at
  `/backers` (`BASE_PATH=/backers`).
- **Demo app:** `packages/app` dev server on :3001.
