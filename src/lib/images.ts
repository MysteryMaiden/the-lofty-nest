// Centralized image references. This is the single place that maps named image
// "slots" used across the site to their current source. Today every slot is a
// branded placeholder. When real photos arrive, change the `src` values here
// (and in content/items.ts) — components do not need to change.
//
// A `src` beginning with "placeholder:" is rendered by <BrandPlaceholder/>.
// A normal path (e.g. "/images/hero.jpg") is rendered by next/image.
//
// Every slot below is also listed in CONTENT-TODO.md.

export type ImageRef = {
  src: string;
  alt: string;
  // label shown inside the placeholder block until a real image is supplied
  placeholderLabel?: string;
};

export const SITE_IMAGES = {
  heroHome: {
    src: "/images/hero-home.jpg",
    alt: "Golden sunset behind a lone cottonwood tree over the mountains near Duck Creek Village, Southern Utah",
  },
  aboutHeader: {
    src: "/images/storefront-sign.jpg",
    alt: "The Lofty Nest storefront sign — a black metal birch-tree cutout with a perched bird and warm string lights on the shop's porch railing",
  },
  ericaPortrait: {
    src: "placeholder:portrait",
    alt: "Erica, owner of The Lofty Nest",
    placeholderLabel: "Photo of Erica (owner)",
  },
  consignHeader: {
    src: "/images/armoire-header.jpg",
    alt: "A rustic four-door knotty-pine armoire on display at The Lofty Nest",
  },
  galleryHeader: {
    src: "/images/store-interior-pano.jpg",
    alt: "A wide view inside The Lofty Nest, filled with furniture, lamps, florals, and curated home décor",
  },
  visitHeader: {
    src: "/images/duck-creek-pond.jpg",
    alt: "A clear alpine pond ringed by meadow and pine forest in Duck Creek Village, Southern Utah",
  },
  contactHeader: {
    src: "/images/cedar-city-sunset.jpg",
    alt: "Warm golden sunset through a lone tree over the mountains near Duck Creek Village, Southern Utah",
  },
  settingBand: {
    src: "/images/asay-knoll-meadow.jpg",
    alt: "A sage meadow with yellow rabbitbrush and distant pink cliffs on the high plateau near Duck Creek Village, Southern Utah",
  },
} satisfies Record<string, ImageRef>;

export type SiteImageKey = keyof typeof SITE_IMAGES;

export function isPlaceholder(src: string): boolean {
  return src.startsWith("placeholder:");
}

export function placeholderVariant(src: string): string {
  return src.slice("placeholder:".length) || "default";
}
