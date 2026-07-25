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
    src: "placeholder:hero",
    alt: "The Lofty Nest boutique interior, warmly styled with consignment furniture and home décor",
    placeholderLabel: "Hero — Duck Creek landscape or styled boutique interior",
  },
  aboutHeader: {
    src: "placeholder:hero",
    alt: "Inside The Lofty Nest, a curated consignment boutique in Duck Creek Village",
    placeholderLabel: "Our Story header image",
  },
  ericaPortrait: {
    src: "placeholder:portrait",
    alt: "Erica, owner of The Lofty Nest",
    placeholderLabel: "Photo of Erica (owner)",
  },
  consignHeader: {
    src: "placeholder:band",
    alt: "Beautifully merchandised furniture and décor at The Lofty Nest",
    placeholderLabel: "Consign header image",
  },
  galleryHeader: {
    src: "placeholder:band",
    alt: "A look inside The Lofty Nest boutique",
    placeholderLabel: "Gallery header image",
  },
  visitHeader: {
    src: "placeholder:band",
    alt: "The Lofty Nest storefront in Duck Creek Village, Utah",
    placeholderLabel: "Visit header / storefront photo",
  },
  contactHeader: {
    src: "placeholder:band",
    alt: "Warm corner of The Lofty Nest boutique",
    placeholderLabel: "Contact header image",
  },
  settingBand: {
    src: "placeholder:landscape",
    alt: "Duck Creek Village mountain landscape in Southern Utah",
    placeholderLabel: "Duck Creek landscape (Jade Harris / Manic Depictions)",
  },
} satisfies Record<string, ImageRef>;

export type SiteImageKey = keyof typeof SITE_IMAGES;

export function isPlaceholder(src: string): boolean {
  return src.startsWith("placeholder:");
}

export function placeholderVariant(src: string): string {
  return src.slice("placeholder:".length) || "default";
}
