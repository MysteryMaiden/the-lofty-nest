import { SITE_URL } from "@/lib/config";
import { getSiteSettings } from "@/lib/content";
import { safeJsonLd } from "@/lib/jsonld";

// LocalBusiness (FurnitureStore) structured data for the global layout.
// Hours mirror the content settings — NEEDS-ERICA confirmation before launch
// (wrong hours in structured data is worse than none).
export default async function LocalBusinessJsonLd() {
  const settings = await getSiteSettings();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    "@id": `${SITE_URL}/#business`,
    name: settings.name,
    description: settings.shortDescription,
    image: `${SITE_URL}/logo-transparent.png`,
    logo: `${SITE_URL}/logo-transparent.png`,
    url: SITE_URL,
    telephone: settings.phoneE164,
    email: settings.email,
    priceRange: settings.priceRange,
    foundingDate: settings.foundedDateISO,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.street,
      addressLocality: settings.address.city,
      addressRegion: settings.address.region,
      postalCode: settings.address.postalCode,
      addressCountry: settings.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: settings.geo.latitude,
      longitude: settings.geo.longitude,
    },
    openingHoursSpecification: settings.openingHours.map((spec) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: spec.days,
      opens: spec.opens,
      closes: spec.closes,
    })),
    sameAs: [settings.socials.instagram, settings.socials.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
    />
  );
}
