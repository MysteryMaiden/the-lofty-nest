import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { listGalleryItems } from "@/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const routes = ["", "/about", "/gallery", "/consign", "/visit", "/contact"];

  const staticEntries: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));

  const items = await listGalleryItems();
  const itemEntries: MetadataRoute.Sitemap = items.map((item) => ({
    url: `${SITE_URL}/gallery/${item.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  return [...staticEntries, ...itemEntries];
}
