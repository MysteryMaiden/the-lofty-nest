// Gallery content. v1 renders these as a visual gallery only.
// The price/status/sku/consignorRef fields are e-commerce SEAMS — present in the
// model but UNUSED in v1. When commerce is enabled, the same records render as
// shoppable product cards with no data migration. (See design §5.1.)

export type ItemStatus = "available" | "sold" | "pending";

export type ItemCategory =
  | "furniture"
  | "lighting"
  | "decor"
  | "seasonal"
  | "other";

export interface GalleryItem {
  id: string; // stable slug, used for /gallery/[id]
  title: string;
  category: ItemCategory;
  description?: string;
  images: { src: string; alt: string }[]; // alt required for SEO/a11y

  // --- e-commerce seams (unused/ignored in v1) ---
  price?: number; // cents
  status?: ItemStatus; // defaults "available"
  sku?: string;
  consignorRef?: string; // internal, never rendered publicly
  featured?: boolean;
}

export const CATEGORY_LABELS: Record<ItemCategory, string> = {
  furniture: "Furniture",
  lighting: "Lighting",
  decor: "Décor & Accessories",
  seasonal: "Seasonal",
  other: "Other",
};

// Placeholder catalog. Images point at the branded placeholder component via
// the `src` convention "placeholder:<variant>" (see lib/images.ts). Swap each
// `src` for a real photo path under /public/images when photos arrive.
// Every spot that needs a real photo is tracked in CONTENT-TODO.md.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "log-frame-bed",
    title: "Rustic Log-Frame Bed",
    category: "furniture",
    description:
      "A handsome log-frame bed in warm, natural wood tones — the kind of statement piece that anchors a mountain bedroom. Solidly built and styled for a cozy cabin retreat.",
    images: [{ src: "placeholder:furniture", alt: "Rustic log-frame bed in warm natural wood" }],
    status: "available",
    featured: true,
  },
  {
    id: "antler-table-lamp",
    title: "Antler Table Lamp",
    category: "lighting",
    description:
      "A sculptural antler-style table lamp that casts a warm glow — a natural fit for a lodge nightstand or entry console.",
    images: [{ src: "placeholder:lighting", alt: "Antler-style table lamp with warm shade" }],
    status: "available",
    featured: true,
  },
  {
    id: "terracotta-candle-holders",
    title: "Terracotta Candle Holders",
    category: "decor",
    description:
      "Earthy terracotta candle holders — a customer favorite. Simple, warm, and perfect for layering a tablescape.",
    images: [{ src: "placeholder:decor", alt: "Set of earthy terracotta candle holders" }],
    status: "available",
    featured: true,
  },
  {
    id: "cowhide-butterfly-chair",
    title: "Cowhide Butterfly Chair",
    category: "furniture",
    description:
      "A cowhide butterfly chair with rustic character — texture and comfort in equal measure for a reading nook or den.",
    images: [{ src: "placeholder:furniture", alt: "Cowhide butterfly chair with metal frame" }],
    status: "available",
    featured: true,
  },
  {
    id: "galvanized-olive-bucket",
    title: "Galvanized Olive-Bucket Florals",
    category: "decor",
    description:
      "A galvanized olive bucket arranged with seasonal florals — farmhouse charm that brightens an entry or mantel.",
    images: [{ src: "placeholder:decor", alt: "Galvanized olive bucket with floral arrangement" }],
    status: "available",
    featured: true,
  },
  {
    id: "carved-wood-console",
    title: "Carved Wood Console Table",
    category: "furniture",
    description:
      "A carved wood console with plenty of presence — ideal behind a sofa or as a welcoming entry table.",
    images: [{ src: "placeholder:furniture", alt: "Carved wood console table" }],
    status: "available",
    featured: true,
  },
  {
    id: "woven-throw-pillows",
    title: "Woven Throw Pillows",
    category: "decor",
    description:
      "A curated mix of woven throw pillows in warm, natural tones to layer onto a sofa or bed.",
    images: [{ src: "placeholder:decor", alt: "Woven throw pillows in warm natural tones" }],
    status: "available",
  },
  {
    id: "vintage-lantern-pair",
    title: "Vintage Lantern Pair",
    category: "lighting",
    description:
      "A matched pair of vintage-style lanterns — candle-ready, with a soft, rustic patina.",
    images: [{ src: "placeholder:lighting", alt: "Pair of vintage-style metal lanterns" }],
    status: "available",
  },
  {
    id: "pine-cone-garland",
    title: "Pinecone Holiday Garland",
    category: "seasonal",
    description:
      "A natural pinecone garland for the holiday season — equal parts cabin and Christmas.",
    images: [{ src: "placeholder:seasonal", alt: "Natural pinecone holiday garland" }],
    status: "available",
  },
  {
    id: "stoneware-serving-bowl",
    title: "Stoneware Serving Bowl",
    category: "decor",
    description:
      "A generous stoneware serving bowl in a soft glaze — beautiful on a table or a shelf.",
    images: [{ src: "placeholder:decor", alt: "Glazed stoneware serving bowl" }],
    status: "available",
  },
  {
    id: "reclaimed-wood-shelf",
    title: "Reclaimed Wood Wall Shelf",
    category: "furniture",
    description:
      "A reclaimed wood wall shelf with iron brackets — a practical, characterful spot for small décor.",
    images: [{ src: "placeholder:furniture", alt: "Reclaimed wood wall shelf with iron brackets" }],
    status: "available",
  },
  {
    id: "string-light-bundle",
    title: "Warm String Lights",
    category: "lighting",
    description:
      "Soft warm-white string lights to add a gentle glow to a porch, mantel, or window.",
    images: [{ src: "placeholder:lighting", alt: "Bundle of warm-white string lights" }],
    status: "available",
  },
];

export const FEATURED_ITEMS = GALLERY_ITEMS.filter((i) => i.featured);

export function getItemById(id: string): GalleryItem | undefined {
  return GALLERY_ITEMS.find((i) => i.id === id);
}
