import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Section from "@/components/Section";
import SiteImage from "@/components/SiteImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CATEGORY_LABELS } from "@/content/items";
import { listGalleryItems, getGalleryItem, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

// Pre-render all item detail pages at build time.
export async function generateStaticParams() {
  const items = await listGalleryItems();
  return items.map((item) => ({ id: item.id }));
}

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({
  params,
}: Params): Promise<Metadata> {
  const { id } = await params;
  const item = await getGalleryItem(id);
  if (!item) {
    return pageMetadata({
      title: "Item not found",
      description: "This gallery item could not be found.",
      path: `/gallery/${id}`,
    });
  }
  return pageMetadata({
    title: item.title,
    description:
      item.description ??
      `${item.title} — ${CATEGORY_LABELS[item.category]} at The Lofty Nest, Duck Creek Village, Utah.`,
    path: `/gallery/${item.id}`,
  });
}

export default async function GalleryItemPage({ params }: Params) {
  const { id } = await params;
  const item = await getGalleryItem(id);
  if (!item) notFound();
  const settings = await getSiteSettings();

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Gallery", href: "/gallery" },
          { label: item.title, href: `/gallery/${item.id}` },
        ]}
      />
      <Section tone="white">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <SiteImage
              image={item.images[0]}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <p className="font-heading text-sm uppercase tracking-wide text-taupe">
              {CATEGORY_LABELS[item.category]}
            </p>
            <h1 className="mt-2 font-heading text-4xl text-charcoal">
              {item.title}
            </h1>
            {item.description ? (
              <p className="mt-5 text-lg text-taupe">{item.description}</p>
            ) : null}

            {/* v1 is a visual gallery only — no prices or cart. The price/status
                fields on GalleryItem are reserved for a future shop. These are
                representative photos, not live stock, so the copy invites a
                visit rather than promising this exact piece is available. */}
            <div className="mt-8 rounded-2xl bg-sage-50 p-6">
              <p className="text-charcoal">
                This is a look at the kind of piece we love to carry, from an
                earlier season on the floor. Our stock is one-of-a-kind and
                always changing — call or stop by to see what&apos;s in the shop
                right now.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a href={settings.phoneHref} className="btn-primary">
                  Call {settings.phone}
                </a>
                <Link href="/visit" className="btn-secondary">
                  Visit the shop
                </Link>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href="/gallery"
                className="font-heading text-sm text-taupe hover:text-charcoal"
              >
                ← Back to the gallery
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
