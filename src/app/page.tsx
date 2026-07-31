import Link from "next/link";
import Section from "@/components/Section";
import SiteImage from "@/components/SiteImage";
import GalleryGrid from "@/components/GalleryGrid";
import {
  listGalleryItems,
  getSiteSettings,
  getCopy,
  getSiteImages,
} from "@/lib/content";

export default async function HomePage() {
  const [heroEyebrow, heroTitle, settings, siteImages, featuredItems] =
    await Promise.all([
      getCopy("home.hero.eyebrow"),
      getCopy("home.hero.title"),
      getSiteSettings(),
      getSiteImages(),
      listGalleryItems({ featured: true, limit: 6 }),
    ]);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <SiteImage image={siteImages.heroHome} fill rounded={false} priority />
          {/* Directional scrim: dark on the left where the copy sits (for legible
              near-white text) fading to clear on the right so the sunset and tree
              stay vivid. Replaces the old flat white wash that fogged the image. */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent"
            aria-hidden="true"
          />
        </div>
        <div className="container-page relative py-24 sm:py-32">
          <p className="font-heading text-sm uppercase tracking-[0.2em] text-sage-50">
            {heroEyebrow}
          </p>
          <h1 className="mt-3 max-w-2xl font-heading text-5xl text-cream sm:text-6xl">
            {heroTitle}
          </h1>
          <p className="mt-5 max-w-xl text-lg text-cream/90">
            {settings.shortDescription}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/consign" className="btn-primary">
              Consign With Us
            </Link>
            <Link href="/visit" className="btn-secondary">
              Visit the Shop
            </Link>
          </div>
        </div>
      </section>

      {/* Intro / what we are */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl text-charcoal">
            A curated home-décor boutique in the mountains
          </h2>
          <p className="mt-5 text-lg text-taupe">
            The Lofty Nest is a consignment furniture and home-décor boutique in
            Duck Creek Village, Utah — quality consigned pieces and new items
            alike, styled professionally in a warm, inviting setting. We&apos;re a
            curated shop, not a thrift pile: come find something one-of-a-kind for
            your cabin, home, or next gift.
          </p>
        </div>
      </Section>

      {/* Hours + location strip */}
      <Section tone="sage" ariaLabel="Hours and location">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl text-charcoal">Come see us</h2>
            <p className="mt-3 text-lg text-charcoal/80">{settings.hoursSummary}</p>
            <address className="mt-3 not-italic text-taupe">
              {settings.address.street}
              <br />
              {settings.address.city}, {settings.address.region} {settings.address.postalCode}
            </address>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <Link href="/visit" className="btn-secondary">
              Hours &amp; directions
            </Link>
            <a
              href={settings.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Get directions
            </a>
          </div>
        </div>
      </Section>

      {/* Featured gallery teaser */}
      <Section tone="white" ariaLabel="Featured gallery">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl text-charcoal">
              A look inside the shop
            </h2>
            <p className="mt-2 text-taupe">
              A few favorites — items sell quickly and change often.
            </p>
          </div>
          <Link
            href="/gallery"
            className="hidden shrink-0 font-heading text-sm text-taupe hover:text-charcoal sm:inline"
          >
            See the gallery →
          </Link>
        </div>
        <div className="mt-8">
          <GalleryGrid items={featuredItems} />
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link href="/gallery" className="btn-secondary">
            See the gallery
          </Link>
        </div>
      </Section>

      {/* Consign teaser */}
      <Section tone="cream" ariaLabel="Consign with us">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl text-charcoal">
            Turn your quality pieces into cash
          </h2>
          <p className="mt-5 text-lg text-taupe">
            We make consigning easy: a simple <strong>50/50 split</strong> on all
            items, collaborative pricing, and professional merchandising. No need
            to advertise, answer calls, handle showings, or manage security —
            we&apos;ll take it from there.
          </p>
          <div className="mt-8">
            <Link href="/consign" className="btn-primary">
              Start a consignment
            </Link>
          </div>
        </div>
      </Section>

      {/* Setting / area band */}
      <Section tone="white" ariaLabel="Our setting">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
            <SiteImage
              image={siteImages.settingBand}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="font-heading text-3xl text-charcoal">
              In the heart of Duck Creek Village
            </h2>
            <p className="mt-5 text-lg text-taupe">
              Tucked into a four-season mountain village at 8,400 feet, The Lofty
              Nest sits just up the road from Cedar Breaks and within an easy
              drive of Bryce Canyon, Zion, and Cedar City. Whether you&apos;re a
              local or passing through on a Southern Utah getaway, stop in and
              find a little something to take home.
            </p>
            <div className="mt-8">
              <Link href="/visit" className="btn-secondary">
                Plan your visit
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
