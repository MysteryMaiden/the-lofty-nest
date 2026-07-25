import { Resend } from "resend";

// Email delivery via Resend, with graceful degradation.
//
// IMPORTANT: The app MUST build and run without secrets. If RESEND_API_KEY is
// not set, we log the submission server-side and return success so the user UX
// is unaffected. TODO(go-live): set RESEND_API_KEY + RESEND_FROM_EMAIL +
// CONSIGN_DEST_EMAIL in Vercel and verify the sending domain in Resend.

type SendArgs = {
  subject: string;
  html: string;
  replyTo?: string;
};

export async function sendOwnerEmail({
  subject,
  html,
  replyTo,
}: SendArgs): Promise<{ delivered: boolean }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONSIGN_DEST_EMAIL || "theloftynest.erica@gmail.com";
  const from = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey) {
    // Degrade gracefully — no secret configured yet.
    console.warn(
      "[email] RESEND_API_KEY not set — skipping send. " +
        "TODO: configure Resend env vars before launch. Subject:",
      subject
    );
    return { delivered: false };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: `The Lofty Nest <${from}>`,
      to: [to],
      subject,
      html,
      ...(replyTo ? { replyTo } : {}),
    });
    if (error) {
      console.error("[email] Resend returned an error:", error);
      return { delivered: false };
    }
    return { delivered: true };
  } catch (err) {
    console.error("[email] Failed to send via Resend:", err);
    return { delivered: false };
  }
}
