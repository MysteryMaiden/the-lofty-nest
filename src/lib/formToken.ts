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
// SECRET HANDLING
// FORM_TOKEN_SECRET is REQUIRED in production (any long random string, e.g.
// `openssl rand -base64 32`) and must be set BEFORE the first deploy — see the
// README "Going live" checklist and .env.example.
//
// When FORM_TOKEN_SECRET is unset we branch on the environment:
//   - Development / test: use a fixed, well-known fallback so the app builds and
//     runs with zero config. This value is intentionally public and provides NO
//     security; it exists only for local ergonomics.
//   - Production: we must NOT use that public fallback. This repo is public, so
//     anyone could read the fallback string, mint a token with an arbitrary
//     issuedAt, and walk straight past MIN/MAX_FORM_AGE_MS to spam the owner's
//     inbox. Instead we generate a cryptographically random secret once per
//     process and warn loudly (see below).
//
// Trade-off of the per-process random secret (deliberate):
//   A token is minted when the form PAGE renders (one serverless instance) and
//   verified when the form is SUBMITTED (potentially a DIFFERENT instance). Each
//   instance holds its own random secret, so a token minted by instance A will
//   not verify on instance B and legitimate submissions can be rejected as
//   "invalid". We accept this because it is the correct failure mode for a
//   misconfiguration:
//     * Safe — forged tokens are impossible, so there is no spam bypass.
//     * Loud and self-announcing — the warning below, plus forms that broadly
//       stop working, make the missing env var obvious; the fix (set the secret)
//       is trivial and permanent.
//   The alternative (keep the public fallback in prod) fails the other way: forms
//   appear to "work" while silently accepting forged tokens. We prefer a visible,
//   non-exploitable failure over an invisible security hole.
//
//   We considered basing the secret on a stable per-deployment Vercel value
//   (e.g. VERCEL_DEPLOYMENT_ID or VERCEL_GIT_COMMIT_SHA) so it would be identical
//   across all instances of one deployment. Rejected: those identifiers are NOT
//   secret — the deployment id leaks via the `x-vercel-id` response header and
//   the commit SHA lives in this public repo — so they cannot serve as an HMAC
//   key. The only real fix is to set FORM_TOKEN_SECRET.

// Public, non-secret fallback for LOCAL/DEV ergonomics ONLY. Never used in prod.
const DEV_FALLBACK_SECRET =
  "lofty-nest-dev-form-token-secret-do-not-use-in-production";

const IS_PRODUCTION = process.env.NODE_ENV === "production";

// Per-process random secret, minted once at module load. Only used in production
// when FORM_TOKEN_SECRET is missing (see the trade-off note above).
const EPHEMERAL_SECRET = crypto.randomBytes(32).toString("base64url");

if (IS_PRODUCTION && !process.env.FORM_TOKEN_SECRET) {
  console.error(
    "\n============================================================\n" +
      "SECURITY WARNING: FORM_TOKEN_SECRET is not set in production.\n" +
      "The anti-spam form token is falling back to a random per-process\n" +
      "secret. Tokens will NOT verify across serverless instances, so\n" +
      "legitimate consign/contact submissions may be rejected.\n" +
      "FIX: set FORM_TOKEN_SECRET (e.g. `openssl rand -base64 32`) in\n" +
      "Vercel -> Project Settings -> Environment Variables and redeploy.\n" +
      "============================================================\n"
  );
}

function getSecret(): string {
  const configured = process.env.FORM_TOKEN_SECRET;
  if (configured) return configured;
  return IS_PRODUCTION ? EPHEMERAL_SECRET : DEV_FALLBACK_SECRET;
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
