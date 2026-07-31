"use client";

import { SHOP_PHONE_DISPLAY, SHOP_PHONE_HREF } from "@/lib/config";

// Root-level error boundary. Replaces the entire root layout (including
// <html>/<body>), so it must render both itself and cannot assume anything
// from layout.tsx -- including the next/font CSS variables that font-heading
// depends on. Uses plain Tailwind color/spacing utilities only.
//
// Deliberately does NOT import the content adapter -- if the content layer
// is what threw, a boundary that depends on it would fail to render too.
// Does not render the error's message, stack, or digest.
export default function GlobalError({
  error: _error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <section role="alert" className="bg-sage-50">
          <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-20 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-taupe">
              One moment
            </p>
            <h1 className="mt-3 text-4xl text-charcoal sm:text-5xl">
              The Lofty Nest is taking a moment
            </h1>
            <p className="mt-4 max-w-md text-lg text-taupe">
              Call us at{" "}
              <a href={SHOP_PHONE_HREF} className="underline">
                {SHOP_PHONE_DISPLAY}
              </a>{" "}
              or stop by the shop, and we&apos;ll help you find what
              you&apos;re looking for.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => reset()}
                className="rounded-full bg-charcoal px-6 py-3 text-cream"
              >
                Try again
              </button>
              <a
                href={SHOP_PHONE_HREF}
                className="rounded-full border border-charcoal px-6 py-3 text-charcoal"
              >
                Call {SHOP_PHONE_DISPLAY}
              </a>
              <a
                href="/"
                className="rounded-full border border-charcoal px-6 py-3 text-charcoal"
              >
                Back home
              </a>
            </div>
          </div>
        </section>
      </body>
    </html>
  );
}
