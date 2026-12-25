#!/usr/bin/env bash
# Deterministic DS build for Claude Design sync (chess-site / frontend).
# Emits ds-lib/ : compiled JS + .d.ts (for component discovery) from the
# presentational-component barrel, plus the Tailwind v3 compiled stylesheet.
set -euo pipefail
cd "$(dirname "$0")/.."   # frontend package root
export PATH="$HOME/.local/node/bin:$PATH"

OUT="ds-lib"
rm -rf "$OUT"

# Compile the barrel + its component/type deps with @/ alias resolved via the
# app tsconfig (tsconfig.ds.json extends ../tsconfig.json). rootDir=.. so the
# tree is preserved under ds-lib/components/* and ds-lib/types/*.
npx tsc -p .design-sync/tsconfig.ds.json

cat > "$OUT/package.json" <<'JSON'
{
  "name": "chess-site",
  "version": "0.1.0",
  "main": "components/ds-index.js",
  "types": "components/ds-index.d.ts"
}
JSON

# Tailwind v3: compiled stylesheet (dark theme base + used utilities), scoped to
# the carded components and the authored previews so preview classes are present.
npx tailwindcss -c .design-sync/tailwind.ds.cjs -i .design-sync/ds-input.css -o "$OUT/ds.css" --minify

echo "built $OUT ($(find "$OUT" -name '*.d.ts' | wc -l | tr -d ' ') .d.ts files) + ds.css ($(wc -c < "$OUT/ds.css" | tr -d ' ') bytes)"
