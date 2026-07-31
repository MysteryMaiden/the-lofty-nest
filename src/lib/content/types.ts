// Domain types for the content layer. Zero imports. This file is the
// contract between the application and whatever supplies content — nothing
// vendor-specific may ever enter it.

// ---------- Images ----------

/** Canonical home for ImageRef. src/lib/images.ts re-exports this. */
export type ImageRef = {
  src: string;
  alt: string;
  /** Shown inside <BrandPlaceholder/> while src uses the "placeholder:" convention. */
  placeholderLabel?: string;
};

export type SiteImageKey =
  | "heroHome"
  | "aboutHeader"
  | "storefrontFeature"
  | "ericaPortrait"
  | "consignHeader"
  | "galleryHeader"
  | "visitHeader"
  | "contactHeader"
  | "settingBand";

export type SiteImages = Record<SiteImageKey, ImageRef>;

// ---------- Gallery ----------

export type ItemStatus = "available" | "sold" | "pending";

export type ItemCategory =
  | "furniture"
  | "lighting"
  | "decor"
  | "seasonal"
  | "other";

export interface GalleryItem {
  /** Stable slug. Used for /gallery/[id] and generateStaticParams. */
  id: string;
  title: string;
  category: ItemCategory;
  description?: string;
  /** MAY be empty once content is owner-editable. Consumers must not assume [0] exists. */
  images: ImageRef[];

  // --- e-commerce seams: present in the model, UNUSED in v1 ---
  price?: number; // cents
  status?: ItemStatus; // defaults "available"
  sku?: string;
  consignorRef?: string; // internal, never rendered publicly
  featured?: boolean;
}

// ---------- Hours ----------
// Unit B lifts today's shapes verbatim. Unit C makes hoursSummary and
// openingHours DERIVED inside the provider without changing this contract.

export type HoursRow = {
  day: string; // "Monday"
  short: string; // "Mon"
  closed: boolean;
  open: string | null; // display 12h, e.g. "10:00 AM". null iff closed.
  close: string | null; // display 12h, e.g. "5:00 PM".  null iff closed.
};

export type OpeningHoursSpec = {
  days: string[]; // schema.org dayOfWeek, full names
  opens: string; // 24h "10:00"
  closes: string; // 24h "17:00"
};

// ---------- Settings ----------

export type PostalAddress = {
  street: string;
  mailing: string;
  city: string;
  region: string; // "UT"
  regionName: string; // "Utah"
  postalCode: string;
  country: string; // "US"
};

export type GeoPoint = { latitude: number; longitude: number };

export type Socials = {
  instagram: string;
  instagramHandle: string;
  facebook: string;
};

export type NavLink = { href: string; label: string };

/**
 * Owner-editable business facts.
 *
 * NOTE: the canonical site URL is deliberately ABSENT. It is deploy-scoped
 * configuration and lives in src/lib/config.ts as SITE_URL. A CMS-editable
 * canonical URL would be a self-inflicted SEO outage (see issue #15).
 */
export interface SiteSettings {
  name: string;
  tagline: string;
  shortDescription: string;
  foundedYear: number;
  foundedDateISO: string;

  phone: string; // display form, e.g. "(435) 682-3526" — single source: src/lib/config.ts
  phoneHref: string; // "tel:" + E.164, for click-to-call links
  phoneE164: string; // E.164 form — the schema.org telephone value
  email: string;

  address: PostalAddress;
  geo: GeoPoint;
  socials: Socials;
  priceRange: string;

  hours: HoursRow[];
  hoursSummary: string;
  openingHours: OpeningHoursSpec[];

  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;

  navLinks: readonly NavLink[];
}

// ---------- Copy ----------

/**
 * Owner-editable prose addressed by key.
 *
 * Seeded narrowly on purpose. Extracting prose out of JSX risks whitespace and
 * entity differences that would trip the byte-identity gate, so Phase 1 moves
 * only strings that are single JSX text nodes with no entities. Later phases
 * widen this union.
 */
export type CopyKey = "home.hero.eyebrow" | "home.hero.title";

// ---------- Query options ----------

export type ListGalleryItemsOptions = {
  /** Restrict to featured items. Omit for all. */
  featured?: boolean;
  category?: ItemCategory;
  /** Max items returned, applied after filtering. */
  limit?: number;
};
