import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import GalleryGrid from "@/components/GalleryGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import { GALLERY_ITEMS } from "@/content/items";
import { SITE } from "@/content/site";
import { SITE_IMAGES } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gallery",
  description:
    "A look inside The Lofty Nest — consigned and new furniture, lighting, and home décor in Duck Creek Village, Utah. Items sell quickly and change often.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Gallery", href: "/gallery" }]} />
      <PageHeader
        title="Gallery"
        subtitle="A look inside the shop — furniture, lighting, and home décor, always changing."
        image={SITE_IMAGES.galleryHeader}
      />

      <Section tone="white">
        <GalleryGrid items={GALLERY_ITEMS} />
      </Section>

      <Section tone="cream">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl text-charcoal">
            Items sell quickly and change often
          </h2>
          <p className="mt-5 text-lg text-taupe">
            New arrivals come in all the time. Follow us on{" "}
            <a
              href={SITE.socials.instagram}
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
