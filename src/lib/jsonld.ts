// ZERO IMPORTS. Pure. Unit-tested via `node --test`, which cannot resolve "@/" aliases.

/**
 * Serializes a value for injection into a <script type="application/ld+json"> element.
 *
 * JSON.stringify does not escape "<", ">" or "&". A field value containing the
 * literal "</script>" survives stringification intact, closes the script element,
 * and everything after it is parsed as HTML. Escaping to \u00XX keeps the output
 * valid JSON while making it inert inside a script element.
 */
export function safeJsonLd(value: unknown): string {
  const json = JSON.stringify(value);
  if (json === undefined) return "null";
  // NOTE: the character class below uses \u escapes rather than the literal
  // U+2028/U+2029 characters, which are invisible in an editor. Keep it that way.
  return json.replace(
    /[<>&\u2028\u2029]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}

// Produces: "<" -> \u003c   ">" -> \u003e   "&" -> \u0026
//           U+2028 -> \u2028   U+2029 -> \u2029
