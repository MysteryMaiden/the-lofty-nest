// Centralized business facts (NAP, hours, socials). Edit here to update site-wide.
// Sources: research dossier + locked project decisions. Values tagged NEEDS-ERICA
// are best-available defaults pending owner confirmation (see CONTENT-TODO.md).

export const SITE = {
  name: "The Lofty Nest",
  tagline: "Consign to Design",
  shortDescription:
    "Quality consignment furniture and home décor, plus new items, styled professionally in a boutique setting in Duck Creek Village, Utah.",
  // The canonical production URL. Update when the real domain is connected in Vercel.
  url: "https://theloftynest.com",
  foundedYear: 2013,
  foundedDateISO: "2013-12-24",
  phone: "(435) 682-3526",
  phoneHref: "tel:+14356823526",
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
export type HoursRow = {
  day: string;
  short: string;
  open: string | null;
  close: string | null;
  closed: boolean;
};

export const HOURS: HoursRow[] = [
  { day: "Monday", short: "Mon", open: null, close: null, closed: true },
  { day: "Tuesday", short: "Tue", open: null, close: null, closed: true },
  { day: "Wednesday", short: "Wed", open: null, close: null, closed: true },
  { day: "Thursday", short: "Thu", open: "10:00 AM", close: "5:00 PM", closed: false },
  { day: "Friday", short: "Fri", open: "10:00 AM", close: "5:00 PM", closed: false },
  { day: "Saturday", short: "Sat", open: "10:00 AM", close: "5:00 PM", closed: false },
  { day: "Sunday", short: "Sun", open: "11:00 AM", close: "3:00 PM", closed: false },
];

// Condensed hours summary for footer / hero strip.
export const HOURS_SUMMARY = "Thu–Sat 10–5 · Sun 11–3 · Mon–Wed closed";

// Schema.org openingHoursSpecification format (24h). Mirrors HOURS above.
export const OPENING_HOURS_SPEC = [
  {
    days: ["Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "17:00",
  },
  {
    days: ["Sunday"],
    opens: "11:00",
    closes: "15:00",
  },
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
