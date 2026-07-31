import { test } from "node:test";
import assert from "node:assert/strict";
import { safeJsonLd } from "./jsonld.ts";

test("escapes </script> so it cannot close the script element", () => {
  const value = { name: "</script><img src=x onerror=alert(1)>" };
  const out = safeJsonLd(value);
  assert.equal(out.includes("<"), false);
  assert.equal(out.includes(">"), false);
  assert.equal(/<\/script/i.test(out), false);
});

test("output round-trips as valid JSON", () => {
  const value = {
    a: "</script>",
    b: "<b>&amp;</b>",
    c: ["x", 1, null, { d: "&" }],
  };
  const out = safeJsonLd(value);
  assert.deepEqual(JSON.parse(out), value);
});

test("ampersand is escaped and restored on parse", () => {
  const value = { name: "Salt & Pepper" };
  const out = safeJsonLd(value);
  assert.equal(out.includes("&"), false);
  assert.ok(out.includes("\\u0026"));
  const parsed = JSON.parse(out);
  assert.equal(parsed.name, "Salt & Pepper");
});

test("a realistic BreadcrumbList with an ampersand in a name field survives round-trip", () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://example.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Boho Vest & Pendant",
        item: "https://example.com/gallery/boho-vest-and-pendant",
      },
    ],
  };
  const out = safeJsonLd(jsonLd);
  assert.equal(out.includes("&"), false);
  assert.deepEqual(JSON.parse(out), jsonLd);
});
