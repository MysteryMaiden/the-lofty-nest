import { test } from "node:test";
import assert from "node:assert/strict";
import { hasImage } from "./siteImageGuard.ts";

test("an item with an empty images array (no ImageRef) selects the placeholder branch", () => {
  const image: { src: string } | undefined = undefined;
  assert.equal(hasImage(image), false);
});

test("a real image is recognized as present", () => {
  const image: { src: string } | undefined = { src: "/images/gallery/some-item.jpg" };
  assert.equal(hasImage(image), true);
});
