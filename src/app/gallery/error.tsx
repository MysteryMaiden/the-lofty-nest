"use client";

import Link from "next/link";
import { SHOP_PHONE_DISPLAY, SHOP_PHONE_HREF } from "@/lib/config";

// Error boundary for the gallery route segment. Deliberately does NOT import
// the content adapter -- if the content layer is what threw, a boundary that
// depends on it would fail to render too, and the customer would fall through
// to the default Next.js error page. Does not render the error's message,
// stack, or digest -- a customer sees brand copy and a phone number, not
// internals.
export default function GalleryError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section role="alert" className="bg-sage-50">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-heading text-sm uppercase tracking-[0.2em] text-taupe">
          One moment
        </p>
        <h1 className="mt-3 font-heading text-4xl text-charcoal sm:text-5xl">
          Our gallery is taking a moment
        </h1>
        <p className="mt-4 max-w-md text-lg text-taupe">
          Call us at{" "}
          <a href={SHOP_PHONE_HREF} className="link-underline">
            {SHOP_PHONE_DISPLAY}
          </a>{" "}
          or stop by the shop, and we&apos;ll help you find what you&apos;re
          looking for.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={() => reset()} className="btn-primary">
            Try again
          </button>
          <a href={SHOP_PHONE_HREF} className="btn-secondary">
            Call {SHOP_PHONE_DISPLAY}
          </a>
          <Link href="/" className="btn-secondary">
            Back home
          </Link>
        </div>
      </div>
    </section>
  );
}
