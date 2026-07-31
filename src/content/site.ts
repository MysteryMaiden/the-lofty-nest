// Centralized business facts (NAP, hours, socials). Edit here to update site-wide.
// Sources: research dossier + locked project decisions. Values tagged NEEDS-ERICA
// are best-available defaults pending owner confirmation (see CONTENT-TODO.md).

export const SITE = {
  name: "The Lofty Nest",
  tagline: "Consign to Design",
  shortDescription:
    "Quality consignment furniture and home décor, plus new items, styled professionally in a boutique setting in Duck Creek Village, Utah.",
  // The canonical site origin lives in src/lib/config.ts as SITE_URL (env-driven,
  // deploy-scoped — see issue #15). The shop phone lives there too, as
  // SHOP_PHONE_DISPLAY/SHOP_PHONE_E164/SHOP_PHONE_HREF (single source).
  foundedYear: 2013,
  foundedDateISO: "2013-12-24",
  // Destination email is also read from env (CONSIGN_DEST_EMAIL) for delivery;
  // this is the public-facing address shown on the site.
  email: "theloftynest.erica@gmail.com",
  address: {
    street: "885 E. Movie Ranch Dr.",
    mailing: "PO Box 1252",
    city: "Duck Creek Village",
    region: "UT",
    regionName: "Utah",
    postalCode: "84762",
    country: "US",
  },
  // Approximate coordinates for Duck Creek Village, UT (NEEDS-ERICA: confirm exact pin).
  geo: {
    latitude: 37.5266,
    longitude: -112.6324,
  },
  socials: {
    instagram: "https://www.instagram.com/theloftynest/",
    instagramHandle: "@theloftynest",
    facebook: "https://www.facebook.com/theloftynest/",
  },
  priceRange: "$$",
} as const;

// Standard hours. NEEDS-ERICA: confirm current seasonal hours (winter differs).
// Order matters for display; `closed` rows render as "Closed".
//
// Single stored representation (24h). hoursSummary and openingHours are
// DERIVED from this by src/lib/hours.ts inside the content provider — see
// issue #14. Editing this table is now the only place hours need to change;
// the footer summary and the schema.org JSON-LD can no longer drift from it.
import type { StoredHoursRow } from "@/lib/hours";

export const HOURS: StoredHoursRow[] = [
  { day: "Monday", short: "Mon", closed: true, open: null, close: null },
  { day: "Tuesday", short: "Tue", closed: true, open: null, close: null },
  { day: "Wednesday", short: "Wed", closed: true, open: null, close: null },
  { day: "Thursday", short: "Thu", closed: false, open: "10:00", close: "17:00" },
  { day: "Friday", short: "Fri", closed: false, open: "10:00", close: "17:00" },
  { day: "Saturday", short: "Sat", closed: false, open: "10:00", close: "17:00" },
  { day: "Sunday", short: "Sun", closed: false, open: "11:00", close: "15:00" },
];

export const GOOGLE_MAPS_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("885 E Movie Ranch Dr, Duck Creek Village, UT 84762");

export const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("885 E Movie Ranch Dr, Duck Creek Village, UT 84762") +
  "&output=embed";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "Our Story" },
  { href: "/gallery", label: "Gallery" },
  { href: "/consign", label: "Consign" },
  { href: "/visit", label: "Visit" },
  { href: "/contact", label: "Contact" },
] as const;
