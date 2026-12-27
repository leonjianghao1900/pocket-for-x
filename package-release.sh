#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
npm ci --ignore-scripts
mkdir -p dist
for target in darwin-arm64 darwin-x64 win32-x64; do
  archive="electron-v45.8.2-$target.zip"
  if [ ! -f "$archive" ]; then
    curl --retry 3 -fSL "https://github.com/electron/electron/releases/download/v45.8.2/$archive" -o "$archive.part"
    mv "$archive.part" "$archive"
  fi
  grep -F "*$archive" sums | shasum -a 256 -c -
  if [ -d "$target" ]; then echo "Move existing $target aside before rebuilding"; exit 1; fi
  unzip -qo "$archive" -d "$target"
done
bash build.sh
for target in darwin-arm64 darwin-x64 win32-x64; do
  (cd "$target" && zip -qry1 "../dist/Pocket-for-X-$target.zip" .)
done
