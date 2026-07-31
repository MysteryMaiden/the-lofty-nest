"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { NavLink } from "@/lib/content/types";

type Props = {
  siteName: string;
  navLinks: readonly NavLink[];
};

export default function Header({ siteName, navLinks }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-taupe/15 bg-white/90 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-3"
          aria-label={`${siteName} — home`}
        >
          <Image
            src="/logo-transparent.png"
            alt={`${siteName} logo`}
            width={56}
            height={60}
            className="h-12 w-auto"
            priority
          />
          <span className="sr-only sm:not-sr-only font-heading text-lg text-charcoal">
            {siteName}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`font-heading text-sm transition-colors hover:text-charcoal ${
                isActive(link.href) ? "text-charcoal" : "text-taupe"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/consign" className="btn-primary !px-5 !py-2 text-sm">
            Consign With Us
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-taupe/15 bg-white lg:hidden"
        >
          <ul className="container-page flex flex-col py-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`block py-3 font-heading text-base ${
                    isActive(link.href) ? "text-charcoal" : "text-taupe"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/consign"
                onClick={() => setOpen(false)}
                className="btn-primary w-full"
              >
                Consign With Us
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
