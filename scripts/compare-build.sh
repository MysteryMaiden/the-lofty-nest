#!/usr/bin/env bash
# usage: bash scripts/compare-build.sh <baseline-label> <candidate-label>
set -uo pipefail
A=".snapshots/${1:?}"; B=".snapshots/${2:?}"
rc=0

echo "=== TIER 1 (strict: includes RSC flight payload) ==="
if diff -rq "$A/strict" "$B/strict" >/dev/null 2>&1; then
  echo "  CLEAN"
else
  diff -rq "$A/strict" "$B/strict" 2>&1 | sed 's/^/  /'
  rc=1
fi

echo "=== TIER 2 (visitor-visible HTML) ==="
if diff -rq "$A/visible" "$B/visible" >/dev/null 2>&1; then
  echo "  CLEAN"
else
  echo "  *** VISITOR-VISIBLE CHANGE — STOP ***"
  diff -r "$A/visible" "$B/visible" 2>&1 | cut -c1-200 | head -60 | sed 's/^/  /'
  rc=2
fi
exit $rc
