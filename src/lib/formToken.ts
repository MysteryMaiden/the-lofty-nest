import crypto from "crypto";

// Server-trusted anti-spam timing token.
//
// The time-trap (reject submissions that arrive implausibly fast) must NOT rely
// on a client-supplied clock value: client clocks are unreliable and skew would
// silently drop legitimate submissions. Instead the server mints a short-lived
// HMAC-signed token when the form page is rendered. The token carries the
// server's issued-at timestamp; on submit the server verifies the signature and
// checks the elapsed time against ITS OWN clock.
//
// FORM_TOKEN_SECRET should be set in production (any long random string). A
// stable dev fallback is used when it's unset so the app builds/runs without
// secrets — see .env.example / README. The fallback is process-stable, which is
// fine for the dev/no-secret case; production should always set the env var.

const DEV_FALLBACK_SECRET =
  "lofty-nest-dev-form-token-secret-do-not-use-in-production";

function getSecret(): string {
  return process.env.FORM_TOKEN_SECRET || DEV_FALLBACK_SECRET;
}

// Minimum dwell time before a submission is considered human (anti-bot).
export const MIN_FORM_AGE_MS = 2000;
// Maximum token lifetime; submissions older than this are rejected as stale.
export const MAX_FORM_AGE_MS = 60 * 60 * 1000; // 1 hour

function sign(payload: string): string {
  return crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
}

// Mint a token of the form "<issuedAtMs>.<signature>".
export function issueFormToken(now: number = Date.now()): string {
  const issuedAt = String(now);
  return `${issuedAt}.${sign(issuedAt)}`;
}

export type FormTokenVerdict =
  | { ok: true }
  | { ok: false; reason: "missing" | "malformed" | "invalid" | "tooFast" | "stale" };

// Verify a token's signature and that the elapsed time falls in the human window.
export function verifyFormToken(
  token: unknown,
  now: number = Date.now()
): FormTokenVerdict {
  if (typeof token !== "string" || token.length === 0) {
    return { ok: false, reason: "missing" };
  }

  const dot = token.indexOf(".");
  if (dot <= 0 || dot === token.length - 1) {
    return { ok: false, reason: "malformed" };
  }

  const issuedAtRaw = token.slice(0, dot);
  const providedSig = token.slice(dot + 1);
  const issuedAt = Number(issuedAtRaw);
  if (!Number.isFinite(issuedAt) || !/^\d+$/.test(issuedAtRaw)) {
    return { ok: false, reason: "malformed" };
  }

  const expectedSig = sign(issuedAtRaw);
  // Constant-time comparison to avoid leaking signature bytes via timing.
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { ok: false, reason: "invalid" };
  }

  const elapsed = now - issuedAt;
  if (elapsed < MIN_FORM_AGE_MS) return { ok: false, reason: "tooFast" };
  if (elapsed > MAX_FORM_AGE_MS) return { ok: false, reason: "stale" };

  return { ok: true };
}
