import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import SiteImage from "@/components/SiteImage";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getSiteSettings, getSiteImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Our Story",
    description:
      "The story behind The Lofty Nest — a curated consignment furniture and home-décor boutique in Duck Creek Village, Utah, owned by Erica since 2013.",
    path: "/about",
  });
}

export default async function AboutPage() {
  const [settings, siteImages] = await Promise.all([
    getSiteSettings(),
    getSiteImages(),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ label: "Our Story", href: "/about" }]} />
      <PageHeader
        title="Our Story"
        subtitle="Consign to Design — a curated boutique in the mountains of Southern Utah."
        image={siteImages.aboutHeader}
      />

      <Section tone="white">
        <div className="mx-auto grid max-w-4xl items-center gap-10 md:grid-cols-[1fr_320px]">
          <div>
            <h2 className="font-heading text-3xl text-charcoal">
              How The Lofty Nest began
            </h2>
            <p className="mt-5 text-lg text-taupe">
              The Lofty Nest opened its doors in Duck Creek Village in{" "}
              <strong>December 2013</strong> with a simple idea: give quality,
              stylish furniture and home décor a second life — beautifully
              presented and fairly priced. Owner <strong>Erica</strong> built the
              shop around the philosophy that consignment should feel like a
              boutique, not a bargain bin.
            </p>
            <p className="mt-4 text-lg text-taupe">
              {/* NEEDS-ERICA: replace with Erica's real founding story / personal voice. */}
              From the start, the goal has been to bring a curated, welcoming
              shopping experience to a four-season mountain town — a place where
              locals and visitors alike can find something special for their
              cabin or home.
            </p>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-soft">
            <SiteImage
              image={siteImages.storefrontFeature}
              fill
              sizes="(max-width: 768px) 100vw, 320px"
            />
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl text-charcoal">
            The &ldquo;Consign to Design&rdquo; philosophy
          </h2>
          <p className="mt-5 text-lg text-taupe">
            We&apos;re selective on purpose. Every piece on our floor is chosen
            for quality, style, and how well it fits the warm, rustic-mountain
            feel of the shop, then styled professionally so you can picture it in
            your own space. It&apos;s consignment, curated — quality pieces,
            thoughtfully displayed, always changing.
          </p>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid items-center gap-10 md:grid-cols-[260px_1fr]">
          <div className="relative mx-auto aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl">
            <SiteImage
              image={siteImages.ericaPortrait}
              fill
              sizes="260px"
            />
          </div>
          <div>
            <h2 className="font-heading text-3xl text-charcoal">Meet Erica</h2>
            <p className="mt-5 text-lg text-taupe">
              {/* NEEDS-ERICA: replace with Erica's real bio + photo. */}
              Erica is the owner and heart of The Lofty Nest. She personally
              curates the shop&apos;s inventory and works one-on-one with
              consignors to price and present each piece. Stop in and say hello —
              she loves helping people find the right thing.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-heading text-3xl text-charcoal">
            Why consign with us
          </h2>
          <p className="mt-5 text-lg text-charcoal/80">
            When you consign with The Lofty Nest, you don&apos;t need to advertise,
            answer calls, handle showings, or manage security. We display your
            items professionally and merchandise them for a quick sale — with a
            straightforward 50/50 split.
          </p>
          <div className="mt-8">
            <Link href="/consign" className="btn-primary">
              Learn how consignment works
            </Link>
          </div>
          <p className="mt-6 text-sm text-taupe">
            Questions? Call us at{" "}
            <a href={settings.phoneHref} className="link-underline">
              {settings.phone}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
