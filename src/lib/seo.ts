import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { getSiteSettings } from "@/lib/content";

type PageMetaArgs = {
  title: string;
  description: string;
  path: string; // e.g. "/about"
};

// Builds per-page Metadata with OG/Twitter cards and a canonical URL.
// Async: the site name is content (owner-editable). The canonical origin is
// SITE_URL from @/lib/config — deploy-scoped, not content (see issue #15) —
// and stays synchronous.
export async function pageMetadata({
  title,
  description,
  path,
}: PageMetaArgs): Promise<Metadata> {
  const settings = await getSiteSettings();
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${settings.name}`,
      description,
      url,
      siteName: settings.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${SITE_URL}/logo-transparent.png`,
          width: 439,
          height: 470,
          alt: `${settings.name} logo`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${title} · ${settings.name}`,
      description,
      images: [`${SITE_URL}/logo-transparent.png`],
    },
  };
}
