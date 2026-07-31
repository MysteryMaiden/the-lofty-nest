import type { ContentProvider } from "./provider";
import { localProvider } from "./provider.local";

// ---------------------------------------------------------------------------
// THE PROVIDER SWAP. A future CMS-backed phase changes this single line to the
// CMS provider and nothing else in the application changes.
const provider: ContentProvider = localProvider;
// ---------------------------------------------------------------------------

export const listGalleryItems: ContentProvider["listGalleryItems"] = (opts) =>
  provider.listGalleryItems(opts);
export const getGalleryItem: ContentProvider["getGalleryItem"] = (slug) =>
  provider.getGalleryItem(slug);
export const getSiteSettings: ContentProvider["getSiteSettings"] = () =>
  provider.getSiteSettings();
export const getCopy: ContentProvider["getCopy"] = (key) => provider.getCopy(key);
export const getSiteImages: ContentProvider["getSiteImages"] = () =>
  provider.getSiteImages();

export type * from "./types";
export type { ContentProvider } from "./provider";
