#!/usr/bin/env bash
# Copies the web app (repo-root index.html and config.js) into app/www, plus bundled fonts,
# so the Android build always uses the latest files. Files are copied byte-for-byte.
set -euo pipefail
APP="$(cd "$(dirname "$0")/.." && pwd)"
ROOT="$(cd "$APP/.." && pwd)"
for f in index.html config.js; do
  [ -f "$ROOT/$f" ] || { echo "ERROR: $f missing at the repo root" >&2; exit 1; }
done
rm -rf "$APP/www"
mkdir -p "$APP/www"
cp "$ROOT/index.html" "$ROOT/config.js" "$APP/www/"
cp -R "$APP/web-extra/." "$APP/www/"
echo "Synced index.html + config.js -> www/"
