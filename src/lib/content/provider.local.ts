import type { ContentProvider } from "./provider";
import type { GalleryItem, SiteSettings } from "./types";
import {
  SITE,
  HOURS,
  GOOGLE_MAPS_DIRECTIONS,
  GOOGLE_MAPS_EMBED,
  NAV_LINKS,
} from "@/content/site";
import { GALLERY_ITEMS } from "@/content/items";
import { SITE_IMAGES } from "@/lib/images";
import { COPY } from "@/content/copy";
import { renderHoursTable, summarizeHours, toOpeningHoursSpec } from "@/lib/hours";
import { SHOP_PHONE_DISPLAY, SHOP_PHONE_E164, SHOP_PHONE_HREF } from "@/lib/config";

// Reads today's compile-time constants and shapes them to the ContentProvider
// interface. Ships now, over content/*. A future CMS-backed provider
// implements the same interface over the vendor; src/lib/content/index.ts is
// the only place that needs to change to swap it in.
//
// This is the only module besides src/content/* itself that may import
// @/content/* — see scripts/check-content-imports.sh.

export const localProvider: ContentProvider = {
  async listGalleryItems(opts = {}) {
    let items = GALLERY_ITEMS as GalleryItem[];
    if (opts.featured) items = items.filter((i) => i.featured);
    if (opts.category) items = items.filter((i) => i.category === opts.category);
    if (typeof opts.limit === "number") items = items.slice(0, opts.limit);
    // Return a copy, not the module-scope array, so a consumer cannot mutate
    // shared state.
    return items.slice();
  },

  async getGalleryItem(slug) {
    return GALLERY_ITEMS.find((i) => i.id === slug) ?? null;
  },

  async getSiteSettings(): Promise<SiteSettings> {
    return {
      name: SITE.name,
      tagline: SITE.tagline,
      shortDescription: SITE.shortDescription,
      foundedYear: SITE.foundedYear,
      foundedDateISO: SITE.foundedDateISO,

      phone: SHOP_PHONE_DISPLAY,
      phoneHref: SHOP_PHONE_HREF,
      phoneE164: SHOP_PHONE_E164,
      email: SITE.email,

      address: { ...SITE.address },
      geo: { ...SITE.geo },
      socials: { ...SITE.socials },
      priceRange: SITE.priceRange,

      hours: renderHoursTable(HOURS),
      hoursSummary: summarizeHours(HOURS),
      openingHours: toOpeningHoursSpec(HOURS),

      mapsDirectionsUrl: GOOGLE_MAPS_DIRECTIONS,
      mapsEmbedUrl: GOOGLE_MAPS_EMBED,

      navLinks: NAV_LINKS,
    };
  },

  async getCopy(key) {
    return COPY[key];
  },

  async getSiteImages() {
    return SITE_IMAGES;
  },
};
