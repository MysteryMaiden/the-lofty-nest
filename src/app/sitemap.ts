import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { GALLERY_ITEMS } from "@/content/items";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["", "/about", "/gallery", "/consign", "/visit", "/contact"];

  const staticEntries: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const itemEntries: MetadataRoute.Sitemap = GALLERY_ITEMS.map((item) => ({
    url: `${SITE.url}/gallery/${item.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticEntries, ...itemEntries];
}
