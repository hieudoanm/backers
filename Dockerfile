# syntax=docker/dockerfile:1

# ---- build ----
FROM rust:1-bookworm AS builder
WORKDIR /src
COPY Cargo.toml Cargo.lock ./
COPY crates ./crates
RUN cargo build --release -p open-base --locked

# ---- runtime ----
FROM debian:bookworm-slim
# ca-certificates: required for outbound HTTPS (webhooks, OAuth, SMTP).
RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates \
    && rm -rf /var/lib/apt/lists/* \
    && groupadd --system open-base \
    && useradd --system --gid open-base --home-dir /data \
        --shell /usr/sbin/nologin open-base \
    && mkdir -p /data \
    && chown open-base:open-base /data

COPY --from=builder /src/target/release/open-base /usr/local/bin/open-base

ENV OPEN_BASE_DATA=/data \
    PORT=8080
VOLUME ["/data"]
EXPOSE 8080

USER open-base
CMD ["open-base", "serve"]
