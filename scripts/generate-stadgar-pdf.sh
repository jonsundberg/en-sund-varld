#!/usr/bin/env bash
# Genererar public/stadgar-en-sund-varld.pdf från scripts/stadgar-pdf.html.
# Kräver Google Chrome eller Chromium.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$ROOT/scripts/stadgar-pdf.html"
OUT="$ROOT/public/stadgar-en-sund-varld.pdf"

CHROME="${CHROME:-}"
if [[ -z "$CHROME" ]]; then
  for candidate in google-chrome google-chrome-stable chromium chromium-browser; do
    if command -v "$candidate" >/dev/null 2>&1; then
      CHROME="$candidate"
      break
    fi
  done
fi

if [[ -z "$CHROME" ]]; then
  echo "Hittade ingen Chrome eller Chromium. Sätt CHROME till sökvägen." >&2
  exit 1
fi

timeout 30 "$CHROME" \
  --headless=new \
  --disable-gpu \
  --no-pdf-header-footer \
  --virtual-time-budget=5000 \
  --print-to-pdf="$OUT" \
  "file://$SRC"

echo "Skrev $OUT"
