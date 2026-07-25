import { NextResponse } from "next/server";
import {
  ALLOWED_IMAGE_TYPES,
  MAX_FILE_BYTES,
} from "@/lib/schemas";
import {
  rateLimit,
  pruneRateLimits,
  clientIpFromHeaders,
} from "@/lib/rateLimit";

export const runtime = "nodejs";

// Direct-to-Blob upload token endpoint (design §4).
//
// This route uses Vercel Blob's `handleUpload` to mint SHORT-LIVED, single-use
// upload tokens scoped to a single submission, and to RE-VALIDATE allowed content
// types and size limits server-side (never trusting the client).
//
// Graceful degradation: if BLOB_READ_WRITE_TOKEN is not set, or the optional
// `@vercel/blob` package isn't installed, the route returns 503 and the form
// proceeds without photo upload (field data still reaches Erica). To enable real
// uploads: `npm i @vercel/blob` and set BLOB_READ_WRITE_TOKEN in Vercel.

// 20 token requests per IP per 10 minutes (each submission needs a few).
const LIMIT = 20;
const WINDOW_MS = 10 * 60 * 1000;

export async function POST(req: Request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "Photo upload is not configured yet." },
      { status: 503 }
    );
  }

  pruneRateLimits();
  const ip = clientIpFromHeaders(req.headers);
  const limit = rateLimit(`upload:${ip}`, LIMIT, WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many upload requests. Please try again later." },
      { status: 429 }
    );
  }

  // Dynamically import so the app builds without the optional dependency.
  let handleUpload: typeof import("@vercel/blob/client").handleUpload;
  try {
    ({ handleUpload } = await import("@vercel/blob/client"));
  } catch {
    return NextResponse.json(
      { error: "Photo upload is not available." },
      { status: 503 }
    );
  }

  let body: import("@vercel/blob/client").HandleUploadBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  try {
    const result = await handleUpload({
      body,
      request: req,
      onBeforeGenerateToken: async () => ({
        // Server-side allowlist + size cap. The client cannot widen these.
        allowedContentTypes: [...ALLOWED_IMAGE_TYPES],
        maximumSizeInBytes: MAX_FILE_BYTES,
        addRandomSuffix: true,
        // Short token lifetime keeps the upload window tight.
        tokenPayload: JSON.stringify({ scope: "consign-photo" }),
        validUntil: Date.now() + 60_000,
      }),
      onUploadCompleted: async () => {
        // No DB persistence in v1; nothing to do on completion.
      },
    });
    return NextResponse.json(result);
  } catch (err) {
    // Log the real upstream error server-side; never echo it to the client
    // (it can leak token/internal details). Return a fixed generic message.
    console.error("[upload] handleUpload failed:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 400 });
  }
}
