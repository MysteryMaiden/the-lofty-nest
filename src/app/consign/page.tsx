import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import ConsignForm from "@/components/ConsignForm";
import { getSiteSettings, getSiteImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { issueFormToken } from "@/lib/formToken";

// Always render dynamically so each visitor gets a fresh, server-minted timing
// token (the anti-spam trap). A statically cached token would be stale on load.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Consign With Us",
    description:
      "Consign quality furniture and home décor at The Lofty Nest in Duck Creek Village, Utah. 50/50 split, collaborative pricing, professional merchandising. Submit your item online.",
    path: "/consign",
  });
}

const STEPS = [
  {
    n: "1",
    title: "Submit your item",
    body: "Send us a photo and a few details using the form below. For large furniture, a photo first saves you a trip; small décor can be brought straight to the shop.",
  },
  {
    n: "2",
    title: "We evaluate & price together",
    body: "If it's a good fit, we set the price collaboratively — based on condition, style, original cost, and what's selling now.",
  },
  {
    n: "3",
    title: "We display & sell — you get paid",
    body: "We merchandise your piece professionally for a quick sale, with a simple 50/50 split on all items.",
  },
];

const ACCEPT = [
  "Quality, stylish furniture in new or near-new condition",
  "Home-décor accessories that appeal to today's buyers",
  "Lighting, lamps, and accent pieces",
  "Seasonal and gift items",
];

const REJECT = ["Appliances", "Mattresses", "Crafts", "Dirty or worn items"];

export default async function ConsignPage() {
  const [settings, siteImages] = await Promise.all([
    getSiteSettings(),
    getSiteImages(),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ label: "Consign", href: "/consign" }]} />
      <PageHeader
        title="Consign With Us"
        subtitle="Consign to Design — turn your quality pieces into cash, beautifully merchandised."
        image={siteImages.consignHeader}
      />

      {/* How it works */}
      <Section tone="white">
        <h2 className="font-heading text-3xl text-charcoal">How it works</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl bg-cream p-6 shadow-soft"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage font-heading text-charcoal">
                {step.n}
              </span>
              <h3 className="mt-4 font-heading text-xl text-charcoal">
                {step.title}
              </h3>
              <p className="mt-2 text-taupe">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Terms */}
      <Section tone="sage">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl text-charcoal">Our terms</h2>
            <p className="mt-5 text-lg text-charcoal/80">
              There&apos;s a straightforward <strong>50/50 split on all
              items</strong>. Pricing is set collaboratively between you and the
              shop, based on condition, style, original cost, and current market
              appeal.
            </p>
            <p className="mt-4 text-charcoal/80">
              {/* NEEDS-ERICA: payout timing, contract length, markdown policy,
                  unsold-item handling — not yet published. */}
              Have questions about payout timing or how long items stay on the
              floor? Just ask when you submit — we&apos;re happy to walk you
              through the details.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-heading text-lg text-charcoal">
                What we accept
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-taupe">
                {ACCEPT.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span aria-hidden="true" className="text-charcoal">
                      ✓
                    </span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-6">
              <h3 className="font-heading text-lg text-charcoal">
                What we don&apos;t accept
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-taupe">
                {REJECT.map((r) => (
                  <li key={r} className="flex gap-2">
                    <span aria-hidden="true" className="text-taupe">
                      ✕
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Intake form */}
      <Section tone="white" id="intake">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl text-charcoal">
            Submit your item
          </h2>
          <p className="mt-3 text-taupe">
            Tell us about your piece and attach a photo or two. For large
            furniture, please submit a photo first rather than hauling it in. For
            small décor, you&apos;re welcome to bring it straight to the shop. You
            can also email us directly at{" "}
            <a href={`mailto:${settings.email}`} className="link-underline">
              {settings.email}
            </a>
            .
          </p>
          <div className="mt-8">
            <ConsignForm formToken={issueFormToken()} />
          </div>
        </div>
      </Section>
    </>
  );
}
