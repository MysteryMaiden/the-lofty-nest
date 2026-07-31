// ZERO IMPORTS. Pure. Unit-tested via `node --test` (no "@/" alias resolution).
//
// Issue #16's new failure mode: an item with an empty images array has no
// ImageRef at all (image undefined), not just a "placeholder:" src. This is
// the single point SiteImage uses to decide whether a possibly-missing image
// should fall through to the branded placeholder instead of throwing.
//
// Written as a type predicate so the caller gets real type narrowing (no
// non-null assertion needed at the call site).

export function hasImage<T>(image: T | undefined): image is T {
  return image !== undefined;
}
