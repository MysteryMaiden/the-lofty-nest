import type {
  CopyKey,
  GalleryItem,
  ListGalleryItemsOptions,
  SiteImages,
  SiteSettings,
} from "./types";

/**
 * The vendor boundary. provider.local.ts implements it over compile-time
 * constants; a future CMS-backed provider implements it over the vendor.
 *
 * EVERY method is async — including in the local provider, where the body is
 * synchronous and the result is wrapped. That is deliberate and load-bearing:
 * it forces call sites to `await` before a vendor exists, so introducing one
 * is a provider swap rather than a rewrite of every page.
 */
export interface ContentProvider {
  listGalleryItems(opts?: ListGalleryItemsOptions): Promise<GalleryItem[]>;
  getGalleryItem(slug: string): Promise<GalleryItem | null>;
  getSiteSettings(): Promise<SiteSettings>;
  getCopy(key: CopyKey): Promise<string>;
  getSiteImages(): Promise<SiteImages>;
}
