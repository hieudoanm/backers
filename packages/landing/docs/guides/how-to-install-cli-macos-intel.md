# How to install the OpenBase CLI on macOS (Intel)

For Intel-based Macs. The single-binary Back-end as a Service

## Option 1: install script (recommended)

```sh
curl -fsSL https://github.com/hieudoanm/open.base/master/scripts/install.sh | bash
```

The script detects `macos/x86_64` and downloads
`cli-open-base-x86_64-apple-darwin` from the
[latest release](https://github.com/hieudoanm/open.base/releases/latest). It
installs to `~/.local/bin/open-base` — override with `INSTALL_DIR=/path`.

## Option 2: manual download

1. Open the [downloads page](https://hieudoanm.github.io/open.base/downloads/)
   and download **macOS (Intel)** under **CLI** —
   `cli-open-base-x86_64-apple-darwin`.
2. Make it executable and move it onto your `PATH`:

```sh
chmod +x cli-open-base-x86_64-apple-darwin
mv cli-open-base-x86_64-apple-darwin ~/.local/bin/open-base
```

3. Verify:

```sh
open-base --version
```

## Troubleshooting

- `open-base: command not found` — the install directory is not on your `PATH`.
  Add `export PATH="$HOME/.local/bin:$PATH"` to your shell profile.
- Gatekeeper warning — the binary is unsigned. Right-click → Open, or run
  `xattr -d com.apple.quarantine` on the installed binary.
