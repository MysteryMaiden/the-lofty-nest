import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import GalleryGrid from "@/components/GalleryGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import { listGalleryItems, getSiteSettings, getSiteImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Gallery",
    description:
      "A look at the kind of consigned and new furniture, lighting, and home décor The Lofty Nest carries in Duck Creek Village, Utah — and how we style it. Stock is one-of-a-kind and always changing.",
    path: "/gallery",
  });
}

export default async function GalleryPage() {
  const [items, settings, siteImages] = await Promise.all([
    listGalleryItems(),
    getSiteSettings(),
    getSiteImages(),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ label: "Gallery", href: "/gallery" }]} />
      <PageHeader
        title="Gallery"
        subtitle="A look at the kind of furniture, lighting, and home décor we carry — and how we style it in the shop."
        image={siteImages.galleryHeader}
      />

      <Section tone="white">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-lg text-taupe">
            These are real pieces we&apos;ve carried and styled at The Lofty
            Nest — a sense of the look and feel of the shop, not a live
            inventory list. Everything on our floor is one-of-a-kind and moves
            quickly, so what you see here has likely found a home. Come see
            what&apos;s in the shop today.
          </p>
        </div>
        <GalleryGrid items={items} />
      </Section>

      <Section tone="cream">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl text-charcoal">
            One-of-a-kind finds, always changing
          </h2>
          <p className="mt-5 text-lg text-taupe">
            New arrivals come in all the time. Follow us on{" "}
            <a
              href={settings.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              Instagram
            </a>{" "}
            for the latest, or stop by the shop to see what&apos;s new.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/consign" className="btn-primary">
              Want to sell yours? Consign with us
            </Link>
            <Link href="/visit" className="btn-secondary">
              Visit the shop
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
