#!/usr/bin/env bash
# Mustard Bio brand skill — one-time setup.
#   bash skills/mustard-brand/setup.sh
set -e
cd "$(dirname "$0")"

say() { printf '\n  %s\n' "$1"; }
ok()  { printf '  ✓ %s\n' "$1"; }
die() { printf '\n  ✗ %s\n\n' "$1"; exit 1; }

say "Mustard Bio brand skill — setup"

command -v node >/dev/null 2>&1 || die "Node is not installed. Get it from https://nodejs.org (version 18 or newer), then run this again."
NODE_MAJOR=$(node -p "process.versions.node.split('.')[0]")
[ "$NODE_MAJOR" -ge 18 ] || die "Node $(node -v) is too old. Version 18 or newer, please."
ok "Node $(node -v)"

say "Installing the renderer (about 30 seconds)"
npm install --silent --no-audit --no-fund
ok "Playwright installed"

say "Downloading the browser it renders with (about 2 minutes, once)"
npx --yes playwright install chromium >/dev/null 2>&1
ok "Chromium ready"

say "Checking the design system is in sync"
node ../design-system/build.mjs --check >/dev/null && ok "Design tokens up to date" \
  || die "Design tokens are stale. Run: node design-system/build.mjs"

say "Test render"
OUT=$(mktemp -d)
node scripts/render.mjs templates/print.html --out "$OUT" >/dev/null 2>&1 \
  && [ -f "$OUT/a5-untitled.png" ] && ok "Rendered a test artboard" \
  || die "The test render failed. Paste the output of: node skills/mustard-brand/scripts/render.mjs skills/mustard-brand/templates/print.html"
rm -rf "$OUT"

cat <<'TXT'

  Setup is done. You can now ask your AI assistant for brand work, for example:

      Make an A5 flyer for a partner briefing.
      Design three social posts about the facility.
      Is this on brand?  (with a file)

  If it does not pick the skill up on its own, say:
      Read skills/mustard-brand/SKILL.md and follow it.

  To turn what it writes into files:
      node skills/mustard-brand/scripts/render.mjs <file.html> --dpi 300 --pdf
      node skills/mustard-brand/scripts/brandcheck.mjs <file.html> --deep
      node skills/mustard-brand/scripts/brandcheck.mjs <file.html> --direction

TXT
