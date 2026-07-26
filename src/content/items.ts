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

// A representative gallery. These are real photos of pieces The Lofty Nest has
// carried and styled — they show the KIND of furniture and décor the shop is
// known for and how it's arranged, not a live, purchasable inventory list.
// (The photos are from an earlier season; specific pieces have long since sold.)
// price/status/sku are e-commerce seams and remain UNUSED in v1 (see header).
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "shelf-vignette-lamp-and-birds",
    title: "Styled Shelf Vignette",
    category: "decor",
    description:
      "The kind of layered vignette you'll find throughout the shop: a black drum lamp banded in white lace, a nubby cream pillow, a pair of little white ceramic birds, and faux hydrangea in a galvanized bin, all set on a wood-crate shelf.",
    images: [
      {
        src: "/images/gallery/shelf-vignette-lamp-and-birds.jpg",
        alt: "Shelf vignette with a black lace-banded lamp, cream pillow, two white ceramic birds, and hydrangea in a galvanized bin",
      },
    ],
    featured: true,
  },
  {
    id: "cowhide-butterfly-chair",
    title: "Cowhide Butterfly Chair & Burl Table",
    category: "furniture",
    description:
      "Rustic-mountain seating the way we like to style it — a cowhide butterfly chair with a chunky fringe pillow beside a live-edge burl table topped with galvanized vases of berry stems, over a red Persian rug.",
    images: [
      {
        src: "/images/gallery/cowhide-butterfly-chair.jpg",
        alt: "Cowhide butterfly chair with a fringe pillow next to a live-edge burl table holding galvanized vases of berry stems on a red Persian rug",
      },
    ],
    featured: true,
  },
  {
    id: "log-loft-bed-cabin-bedroom",
    title: "Pine Log Loft Bed",
    category: "furniture",
    description:
      "A quintessential cabin bedroom set piece: a natural pine log loft bed, styled here with a cowhide butterfly chair, an antler lamp, vintage snowshoes, and a pine nightstand in soft window light.",
    images: [
      {
        src: "/images/gallery/log-loft-bed-cabin-bedroom.jpg",
        alt: "Natural pine log loft bed staged with a cowhide chair, antler lamp, snowshoes, and a pine nightstand",
      },
    ],
    featured: true,
  },
  {
    id: "spring-floral-display",
    title: "Seasonal Floral Display",
    category: "seasonal",
    description:
      "Seasonal styling comes through the shop all year. This spring display gathers galvanized olive buckets of red geraniums, daisies, and roses on a wood-spool table, with a little black owl and a \"let your joy burst forth like flowers in the spring\" sign.",
    images: [
      {
        src: "/images/gallery/spring-floral-display.jpg",
        alt: "Spring display of galvanized olive buckets filled with geraniums, daisies, and roses on a wood-spool table with a black owl figurine",
      },
    ],
    featured: true,
  },
  {
    id: "cedar-mountain-candles",
    title: "Local Cedar Mountain Candles",
    category: "decor",
    description:
      "We love carrying local makers. These Cedar Mountain candles — poured right here in Duck Creek, Utah — come under glass cloches on natural wood rounds.",
    images: [
      {
        src: "/images/gallery/cedar-mountain-candles.jpg",
        alt: "Glass cloche candles labeled Cedar Mountain Candle, Duck Creek Utah, displayed on natural wood rounds",
      },
    ],
    featured: true,
  },
  {
    id: "woodland-tableware-shelf",
    title: "Woodland Tableware Shelf",
    category: "decor",
    description:
      "A live-edge shelf merchandised with the woodland tabletop goods the shop is known for — deer-motif plates, speckled stoneware mugs, and framed moose art.",
    images: [
      {
        src: "/images/gallery/woodland-tableware-shelf.jpg",
        alt: "Live-edge wood shelf displaying woodland deer plates, stoneware mugs, and moose wall art",
      },
    ],
  },
  {
    id: "ceramic-bottle-lamps",
    title: "Whitewashed Bottle Lamps",
    category: "lighting",
    description:
      "Soft, airy lighting: whitewashed ceramic bottle lamps with a botanical transfer print, styled with greenery and a pair of gothic-arch window frames on a glass table.",
    images: [
      {
        src: "/images/gallery/ceramic-bottle-lamps.jpg",
        alt: "Whitewashed ceramic bottle lamps with botanical prints beside twin gothic-arch window frames on a glass table",
      },
    ],
    featured: true,
  },
  {
    id: "rustic-stoneware-tableware",
    title: "Rustic Stoneware & Table Goods",
    category: "decor",
    description:
      "Farmhouse-table styling: speckled stoneware bowls tucked in a wood crate, glass tumblers, and branch candle holders arranged on a burlap runner.",
    images: [
      {
        src: "/images/gallery/rustic-stoneware-tableware.jpg",
        alt: "Speckled stoneware bowls in a wood crate with glass tumblers and branch candle holders on a burlap runner",
      },
    ],
  },
  {
    id: "live-edge-dining-table",
    title: "Live-Edge Walnut Dining Table",
    category: "furniture",
    description:
      "A statement live-edge walnut dining table on a black steel base, staged over a red Persian rug with a woven runner and pottery — the kind of anchor furniture piece that turns up on the floor.",
    images: [
      {
        src: "/images/gallery/live-edge-dining-table.jpg",
        alt: "Live-edge walnut dining table on a black metal base set on a red Persian rug with a woven runner and pottery",
      },
    ],
  },
  {
    id: "antler-pinecone-light-fixtures",
    title: "Antler & Pinecone Light Fixtures",
    category: "lighting",
    description:
      "Cabin-rustic lighting through and through: branch-style vanity fixtures cast to look like antlers and pinecones, with softly frosted bell shades.",
    images: [
      {
        src: "/images/gallery/antler-pinecone-light-fixtures.jpg",
        alt: "Three antler- and pinecone-style branch light fixtures with frosted bell shades laid on weathered wood",
      },
    ],
  },
  {
    id: "knotty-pine-armoire",
    title: "Knotty-Pine Armoire",
    category: "furniture",
    description:
      "A substantial four-door knotty-pine armoire with paneled doors and wrought-iron hardware — an example of the warm, solid-wood furniture that comes through the shop.",
    images: [
      {
        src: "/images/gallery/knotty-pine-armoire.jpg",
        alt: "Rustic four-door knotty-pine armoire with paneled doors and wrought-iron hinges in warm store light",
      },
    ],
    featured: true,
  },
  {
    id: "boho-vest-and-pendant",
    title: "Boho Vest & Pendant",
    category: "other",
    description:
      "The shop carries apparel and accessories too. Here, a printed boho vest is layered on a dress form with a long stone pendant necklace.",
    images: [
      {
        src: "/images/gallery/boho-vest-and-pendant.jpg",
        alt: "Printed boho vest on a dress-form mannequin styled with a long stone pendant necklace",
      },
    ],
  },
];

export const FEATURED_ITEMS = GALLERY_ITEMS.filter((i) => i.featured);

export function getItemById(id: string): GalleryItem | undefined {
  return GALLERY_ITEMS.find((i) => i.id === id);
}
