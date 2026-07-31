import { SITE, OPENING_HOURS_SPEC } from "@/content/site";
import { safeJsonLd } from "@/lib/jsonld";

// LocalBusiness (FurnitureStore) structured data for the global layout.
// Hours mirror content/site.ts — NEEDS-ERICA confirmation before launch
// (wrong hours in structured data is worse than none).
export default function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    description: SITE.shortDescription,
    image: `${SITE.url}/logo-transparent.png`,
    logo: `${SITE.url}/logo-transparent.png`,
    url: SITE.url,
    telephone: "+14356823526",
    email: SITE.email,
    priceRange: SITE.priceRange,
    foundingDate: SITE.foundedDateISO,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.geo.latitude,
      longitude: SITE.geo.longitude,
    },
    openingHoursSpecification: OPENING_HOURS_SPEC.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.days,
      opens: spec.opens,
      closes: spec.closes,
    })),
    sameAs: [SITE.socials.instagram, SITE.socials.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
    />
  );
}
