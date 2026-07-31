#!/usr/bin/env python3
"""Drop pure asset-loading tag lines from a tokenised (one-tag-per-line)
Tier 2 snapshot: self-closing <link .../> tags and empty-bodied
<script src="...">...</script> reference pairs.

Why: any unit that adds a new route segment or error boundary changes which
JS/CSS chunks Next.js preloads for a given page, and the set/order of those
<script src>/<link> tags in <head> changes as a direct, unavoidable
consequence -- even though the chunks referenced didn't change what a visitor
sees or how the page behaves. That's asset-manifest plumbing, not rendered
content, so Tier 2 (visitor-visible) drops it the same way it already
normalises content hashes. Tier 1 (strict) is untouched and still catches it.

Does NOT touch <script type="application/ld+json">...</script> or any other
tag carrying inline content -- only reference-only tags with nothing between
the open and close tag survive to be dropped.

Reads tokenised lines on stdin (one tag/text run per line, as produced by
`tr '<' '\\n<'`), writes the filtered lines to stdout.
"""
import re
import sys

SELF_CLOSING_LINK = re.compile(r"^link\b.*/>\s*$")
EXTERNAL_SCRIPT_OPEN = re.compile(r'^script\b[^>]*\bsrc="[^"]*"[^>]*>\s*$')
CLOSE_SCRIPT = re.compile(r"^/script>\s*$")

lines = sys.stdin.readlines()
out = []
i = 0
while i < len(lines):
    line = lines[i]
    stripped = line.rstrip("\n")
    if SELF_CLOSING_LINK.match(stripped):
        i += 1
        continue
    if EXTERNAL_SCRIPT_OPEN.match(stripped) and i + 1 < len(lines) and CLOSE_SCRIPT.match(
        lines[i + 1].rstrip("\n")
    ):
        i += 2
        continue
    out.append(line)
    i += 1

sys.stdout.writelines(out)
