#!/usr/bin/env bash
# usage: bash scripts/snapshot-build.sh <label>
# Builds and snapshots the prerendered output to .snapshots/<label>/
set -euo pipefail
LABEL="${1:?usage: snapshot-build.sh <label>}"
OUT=".snapshots/$LABEL"

npm run build >/dev/null
BID="$(cat .next/BUILD_ID)"
BID_ALT="${BID//-/_}"   # Next mangles '-' to '_' in the <!--buildid--> comment

rm -rf "$OUT"; mkdir -p "$OUT/strict" "$OUT/visible"

(cd .next/server/app && find . \( -name '*.html' -o -name '*.body' \) | sort) |
while read -r f; do
  mkdir -p "$OUT/strict/$(dirname "$f")" "$OUT/visible/$(dirname "$f")"
  # Tier 1: normalise the only two sources of build-to-build non-determinism.
  sed -e "s/${BID}/__BUILDID__/g" \
      -e "s/${BID_ALT}/__BUILDID__/g" \
      -e 's#<lastmod>[^<]*</lastmod>#<lastmod>__TS__</lastmod>#g' \
      ".next/server/app/$f" > "$OUT/strict/$f"
  # Tier 2: drop the RSC flight payload entirely; tokenise for readable diffs.
  # Also normalise webpack content-hashed static asset filenames
  # (/_next/static/.../name-<hash>.js|css) — a source change to ANY file that
  # feeds a client/shared chunk (e.g. Header.tsx picking up props instead of a
  # direct content import) legitimately changes that chunk's content hash even
  # when the rendered markup is byte-identical. That's a build-artifact detail,
  # not something a visitor perceives, so Tier 2 (visitor-visible) normalises
  # it the same way Tier 1 normalises BUILD_ID. Tier 1 stays fully raw.
  perl -0777 -pe 's{<script>\(?self\.__next_f.*?</script>}{}gs' "$OUT/strict/$f" \
    | tr '<' '\n<' | grep -v '^$' \
    | sed -E 's#(/_next/static/[A-Za-z0-9_./-]*/)([A-Za-z0-9_.]+)-[0-9a-f]{6,20}\.(js|css)#\1\2-__HASH__.\3#g' \
    > "$OUT/visible/$f"
done

echo "snapshot: $OUT  (BUILD_ID $BID)"
