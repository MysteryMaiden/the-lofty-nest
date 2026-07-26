import Link from "next/link";
import Image from "next/image";
import {
  SITE,
  NAV_LINKS,
  HOURS_SUMMARY,
  GOOGLE_MAPS_DIRECTIONS,
} from "@/content/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-taupe/15 bg-cream">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-3" aria-label={`${SITE.name} — home`}>
            <Image
              src="/logo-transparent.png"
              alt={`${SITE.name} logo`}
              width={48}
              height={52}
              className="h-12 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-taupe">
            {SITE.tagline}. Consignment furniture &amp; home décor in Duck Creek
            Village, Utah.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-base text-charcoal">Visit</h2>
          <address className="mt-3 not-italic text-sm text-taupe">
            {SITE.address.street}
            <br />
            {SITE.address.city}, {SITE.address.region} {SITE.address.postalCode}
            <br />
            <a href={SITE.phoneHref} className="link-underline mt-2 inline-block">
              {SITE.phone}
            </a>
            <br />
            <a href={`mailto:${SITE.email}`} className="link-underline">
              {SITE.email}
            </a>
          </address>
          <a
            href={GOOGLE_MAPS_DIRECTIONS}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline mt-3 inline-block text-sm"
          >
            Get directions
          </a>
        </div>

        <div>
          <h2 className="font-heading text-base text-charcoal">Hours</h2>
          <p className="mt-3 text-sm text-taupe">{HOURS_SUMMARY}</p>
          <p className="mt-2 text-xs text-taupe">
            Hours can vary seasonally — call ahead or check our socials.
          </p>
        </div>

        <div>
          <h2 className="font-heading text-base text-charcoal">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-taupe hover:text-charcoal">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-4">
            <a
              href={SITE.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-taupe hover:text-charcoal"
              aria-label="The Lofty Nest on Instagram"
            >
              Instagram
            </a>
            <a
              href={SITE.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-taupe hover:text-charcoal"
              aria-label="The Lofty Nest on Facebook"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-taupe/15">
        <div className="container-page py-6 text-xs text-taupe">
          <div className="flex flex-col items-center justify-between gap-2 sm:flex-row">
            <p>
              © {year} {SITE.name} · Est. {SITE.foundedYear}
            </p>
            <p>Duck Creek Village, Utah</p>
          </div>
          <p className="mt-4 text-center sm:text-left">
            Landscape photography © Makayla Jade Harris / Manic Depictions (
            <a
              href="https://duckcreekphotography.com"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              duckcreekphotography.com
            </a>
            ), used with permission.
          </p>
        </div>
      </div>
    </footer>
  );
}
