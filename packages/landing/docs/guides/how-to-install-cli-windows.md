# How to install the OpenBase CLI on Windows

For 64-bit Windows. The single-binary Back-end as a Service

The release binary is a native `.exe`. The install script is bash, so on Windows
run it from **Git Bash** or **WSL** — or download the binary manually.

## Option 1: install script (recommended)

```sh
curl -fsSL https://github.com/hieudoanm/open.base/master/scripts/install.sh | bash
```

The script detects Windows and downloads
`cli-open-base-x86_64-pc-windows-msvc.exe`, installing it to
`~/.local/bin/open-base` (or the path you pass as `INSTALL_DIR`).

## Option 2: manual download

1. Open the [downloads page](https://hieudoanm.github.io/open.base/downloads/)
   and download **Windows** under **CLI** —
   `cli-open-base-x86_64-pc-windows-msvc.exe`.
2. Rename it to `open-base.exe` and place it in a directory on your `PATH` (for
   example `%LOCALAPPDATA%\Programs\open-base\` or `C:\tools\`).
3. Open a new terminal and verify:

```powershell
open-base --version
```

## Troubleshooting

- `open-base is not recognized` — the directory is not on `PATH`. Add it via
  Settings → Environment Variables, or call the binary by full path.
- SmartScreen warning — the binary is unsigned. Choose **More info → Run
  anyway**.
