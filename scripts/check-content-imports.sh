#!/usr/bin/env bash
# Fails if application code imports content sources directly instead of the
# adapter at @/lib/content. Substitutes for the eslint no-restricted-imports
# rule proposed in issue #13 — eslint is not installed in this repo and Phase 1
# is not permitted to add dependencies.
set -uo pipefail

# Allowlisted, with reasons:
#   src/app/api/consign/route.ts       Phase 0 surface — out of scope, must not be touched
#   src/components/GalleryGrid.tsx     zero-line-diff mandate (issue #13)
#   src/components/ConsignForm.tsx     client component, needs CATEGORY_LABELS
#   src/app/gallery/[id]/page.tsx      needs CATEGORY_LABELS for the category label
#                                      and metadata description fallback. CATEGORY_LABELS
#                                      is a fixed enum-to-label lookup keyed by
#                                      ItemCategory (not owner-editable CMS data), the
#                                      same reasoning that allowlists GalleryGrid.tsx and
#                                      ConsignForm.tsx above — not in the BUILD-SPEC's
#                                      original 3-item allowlist, added here because the
#                                      spec's own call-site table requires this file to
#                                      keep reading CATEGORY_LABELS.
ALLOW='src/app/api/consign/route\.ts|src/components/GalleryGrid\.tsx|src/components/ConsignForm\.tsx|src/app/gallery/\[id\]/page\.tsx'

violations=$(grep -rn '@/content/' src/app src/components 2>/dev/null | grep -Ev "^($ALLOW)")

if [ -n "$violations" ]; then
  echo "FAIL: direct @/content/* imports outside the adapter:"
  echo "$violations"
  exit 1
fi
echo "OK: no direct content imports outside the adapter."
