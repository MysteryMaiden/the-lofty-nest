import { NextResponse } from "next/server";
import { contactSchema, looksLikeSpam } from "@/lib/schemas";
import { verifyFormToken } from "@/lib/formToken";
import { escapeHtml, escapeMultiline } from "@/lib/html";
import { sendOwnerEmail } from "@/lib/email";
import {
  rateLimit,
  pruneRateLimits,
  clientIpFromHeaders,
} from "@/lib/rateLimit";

export const runtime = "nodejs";

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

export async function POST(req: Request) {
  pruneRateLimits();
  const ip = clientIpFromHeaders(req.headers);
  const limit = rateLimit(`contact:${ip}`, LIMIT, WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0]?.message ?? "Please check your entries.";
    return NextResponse.json({ error: first }, { status: 400 });
  }

  const data = parsed.data;

  if (looksLikeSpam({ honeypot: data.company })) {
    return NextResponse.json({ ok: true });
  }

  // Server-trusted timing trap (see consign route for rationale).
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

  const html = `
    <h2>New contact message — The Lofty Nest</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif">
      <tr><td><strong>Name</strong></td><td>${escapeHtml(data.name)}</td></tr>
      <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
    </table>
    <h3>Message</h3>
    <p>${escapeMultiline(data.message)}</p>
    <hr>
    <p style="color:#6C6158;font-size:12px">Submitted via theloftynest.com contact form.</p>
  `;

  const { delivered } = await sendOwnerEmail({
    subject: `New contact message from ${data.name}`,
    html,
    replyTo: data.email,
  });

  return NextResponse.json({ ok: true, delivered });
}
