// Lightweight in-memory, per-IP fixed-window rate limiter.
//
// This guards the form endpoints against burst abuse (email/Blob quota). It is
// best-effort: serverless instances are ephemeral and not shared, so a determined
// attacker across many cold starts can exceed the nominal limit. For production
// hardening, swap this for Upstash/Vercel KV (design §4). It is intentionally
// dependency-free so the app builds and runs with no external services.

type Bucket = { count: number; resetAt: number };

const buckets = new Map<string, Bucket>();

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
};

export function rateLimit(
  key: string,
  limit: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const existing = buckets.get(key);

  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    buckets.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: limit - 1, resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: limit - existing.count,
    resetAt: existing.resetAt,
  };
}

// Periodically drop expired buckets so the map doesn't grow unbounded.
// Runs lazily on each call rather than via a timer (timers don't survive
// serverless suspension).
export function pruneRateLimits(): void {
  const now = Date.now();
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key);
  }
}

// Best-effort client IP extraction.
//
// IMPORTANT: a raw `x-forwarded-for` is client-spoofable, so an attacker could
// rotate it to dodge the per-IP limit. On Vercel, prefer the platform-set
// headers, which the edge populates from the real connection and the client
// cannot forge: `x-real-ip` and `x-vercel-forwarded-for`. We only fall back to
// the left-most XFF entry when those are absent (e.g. local dev), and never
// trust XFF over the Vercel-provided values.
//
// NOTE: this whole limiter is in-memory and per-instance — fine as a burst
// guard, but real abuse protection needs a shared store (Upstash / Vercel KV).
export function clientIpFromHeaders(headers: Headers): string {
  const trusted =
    headers.get("x-real-ip") || headers.get("x-vercel-forwarded-for");
  if (trusted) {
    const first = trusted.split(",")[0]?.trim();
    if (first) return first;
  }

  // Untrusted fallback for non-Vercel/local environments only.
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return "unknown";
}
