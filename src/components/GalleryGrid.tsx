import Link from "next/link";
import SiteImage from "./SiteImage";
import { CATEGORY_LABELS, type GalleryItem } from "@/content/items";

// Renders gallery tiles. Each tile links to its detail page. v1 shows image +
// title + category only. When commerce is enabled, price/status render here.
export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={`/gallery/${item.id}`}
            className="group block overflow-hidden rounded-2xl bg-white shadow-soft transition-transform focus-visible:outline-charcoal motion-safe:hover:-translate-y-1"
          >
            <div className="relative aspect-[4/3] w-full">
              <SiteImage
                image={item.images[0]}
                fill
                rounded={false}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-5">
              <p className="font-heading text-xs uppercase tracking-wide text-taupe">
                {CATEGORY_LABELS[item.category]}
              </p>
              <h3 className="mt-1 font-heading text-lg text-charcoal">
                {item.title}
              </h3>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
