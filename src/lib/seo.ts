import type { Metadata } from "next";
import { SITE } from "@/content/site";

type PageMetaArgs = {
  title: string;
  description: string;
  path: string; // e.g. "/about"
};

// Builds per-page Metadata with OG/Twitter cards and a canonical URL.
export function pageMetadata({
  title,
  description,
  path,
}: PageMetaArgs): Metadata {
  const url = `${SITE.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} · ${SITE.name}`,
      description,
      url,
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: `${SITE.url}/logo-transparent.png`,
          width: 439,
          height: 470,
          alt: `${SITE.name} logo`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${title} · ${SITE.name}`,
      description,
      images: [`${SITE.url}/logo-transparent.png`],
    },
  };
}
