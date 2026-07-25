import { NextResponse } from "next/server";
import { consignSchema, looksLikeSpam } from "@/lib/schemas";
import { verifyFormToken } from "@/lib/formToken";
import { CATEGORY_LABELS } from "@/content/items";
import { escapeHtml, escapeMultiline } from "@/lib/html";
import { sendOwnerEmail } from "@/lib/email";
import {
  rateLimit,
  pruneRateLimits,
  clientIpFromHeaders,
} from "@/lib/rateLimit";

export const runtime = "nodejs";

// 5 consignment submissions per IP per 10 minutes.
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

export async function POST(req: Request) {
  pruneRateLimits();
  const ip = clientIpFromHeaders(req.headers);
  const limit = rateLimit(`consign:${ip}`, LIMIT, WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = consignSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Please check your entries.";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot: pretend success so bots get no signal.
  if (looksLikeSpam({ honeypot: data.company })) {
    return NextResponse.json({ ok: true });
  }

  // Server-trusted timing trap. A "tooFast" verdict is a bot signal — accept
  // silently. Missing/invalid/stale tokens indicate a broken or replayed form
  // (e.g. a left-open tab): surface a real error so a legitimate submission is
  // never silently discarded with a false {ok:true}.
  const verdict = verifyFormToken(data.formToken);
  if (!verdict.ok) {
    if (verdict.reason === "tooFast") {
      return NextResponse.json({ ok: true });
    }
    return NextResponse.json(
      {
        error:
          "Your session expired before submitting. Please reload the page and try again.",
      },
      { status: 400 }
    );
  }

  const categoryLabel = CATEGORY_LABELS[data.category];
  const photosHtml =
    data.photos && data.photos.length > 0
      ? `<ul>${data.photos
          .map(
            (p) =>
              `<li><a href="${escapeHtml(p.url)}">${escapeHtml(
                p.name || p.url
              )}</a></li>`
          )
          .join("")}</ul>`
      : "<p><em>No photos attached.</em></p>";

  // All user input is HTML-escaped before interpolation into the email body.
  const html = `
    <h2>New consignment submission — The Lofty Nest</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(data.name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
      <tr><td><strong>Phone</strong></td><td>${escapeHtml(data.phone || "—")}</td></tr>
      <tr><td><strong>Category</strong></td><td>${escapeHtml(categoryLabel)}</td></tr>
      <tr><td><strong>Original cost</strong></td><td>${escapeHtml(data.originalCost || "—")}</td></tr>
      <tr><td><strong>Heard about us</strong></td><td>${escapeHtml(data.heardAbout || "—")}</td></tr>
    </table>
    <h3>Description</h3>
    <p>${escapeMultiline(data.description)}</p>
    <h3>Notes</h3>
    <p>${data.notes ? escapeMultiline(data.notes) : "<em>—</em>"}</p>
    <h3>Photos</h3>
    ${photosHtml}
    <hr>
    <p style="color:#6C6158;font-size:12px">Submitted via theloftynest.com consignment form.</p>
  `;

  const { delivered } = await sendOwnerEmail({
    subject: `New consignment: ${data.name} — ${categoryLabel}`,
    html,
    replyTo: data.email,
  });

  // Even when email isn't configured (no RESEND_API_KEY), return success so the
  // user UX is unaffected. The server logs a TODO in that case (see lib/email).
  return NextResponse.json({ ok: true, delivered });
}
