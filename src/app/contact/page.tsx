import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { getSiteSettings, getSiteImages } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { issueFormToken } from "@/lib/formToken";

// Render dynamically so each visitor gets a fresh, server-minted timing token.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({
    title: "Contact",
    description:
      "Get in touch with The Lofty Nest in Duck Creek Village, Utah — send a message, call, or find us on Instagram and Facebook.",
    path: "/contact",
  });
}

export default async function ContactPage() {
  const [settings, siteImages] = await Promise.all([
    getSiteSettings(),
    getSiteImages(),
  ]);

  return (
    <>
      <Breadcrumbs items={[{ label: "Contact", href: "/contact" }]} />
      <PageHeader
        title="Contact"
        subtitle="Send us a hello, a high five, a question, or any other lovely comment."
        image={siteImages.contactHeader}
      />

      <Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-heading text-3xl text-charcoal">Say hello</h2>
            <p className="mt-3 text-taupe">
              Have a question about an item, consigning, or visiting? Drop us a
              line and we&apos;ll get back to you.
            </p>
            <div className="mt-8">
              <ContactForm formToken={issueFormToken()} />
            </div>
          </div>

          <div>
            <h2 className="font-heading text-3xl text-charcoal">
              Reach us directly
            </h2>
            <dl className="mt-6 space-y-5 text-taupe">
              <div>
                <dt className="font-heading text-sm text-charcoal">Phone</dt>
                <dd className="mt-1">
                  <a href={settings.phoneHref} className="link-underline">
                    {settings.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-heading text-sm text-charcoal">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${settings.email}`} className="link-underline">
                    {settings.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-heading text-sm text-charcoal">Visit</dt>
                <dd className="mt-1">
                  <address className="not-italic">
                    {settings.address.street}
                    <br />
                    {settings.address.city}, {settings.address.region}{" "}
                    {settings.address.postalCode}
                  </address>
                </dd>
              </div>
              <div>
                <dt className="font-heading text-sm text-charcoal">Social</dt>
                <dd className="mt-1 flex gap-4">
                  <a
                    href={settings.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    Instagram
                  </a>
                  <a
                    href={settings.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline"
                  >
                    Facebook
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Section>
    </>
  );
}
