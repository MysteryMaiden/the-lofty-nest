import { z } from "zod";

// Shared bounds keep payloads sane and limit abuse.
const MAX_TEXT = 5000;

export const CATEGORY_VALUES = [
  "furniture",
  "lighting",
  "decor",
  "seasonal",
  "other",
] as const;

export const HEARD_VALUES = [
  "instagram",
  "facebook",
  "friend",
  "walk-in",
  "search",
  "other",
] as const;

// Expected Vercel Blob public hostname suffix. Uploaded photo URLs must live on
// the Blob store so arbitrary external links can't be injected into Erica's
// email. An optional override lets a custom Blob domain be allowlisted via env.
const BLOB_HOST_SUFFIX = ".public.blob.vercel-storage.com";

// True if a photo URL is an https URL whose host is a Vercel Blob store host.
export function isAllowedBlobUrl(raw: string): boolean {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  const host = url.hostname.toLowerCase();
  const extra = process.env.BLOB_PUBLIC_HOSTNAME?.toLowerCase();
  if (extra && host === extra) return true;
  return host.endsWith(BLOB_HOST_SUFFIX) && host.length > BLOB_HOST_SUFFIX.length;
}

// One uploaded photo: a Blob URL returned by the upload step + light metadata.
// The URL is re-validated to originate from the Vercel Blob store (design §4).
const photoSchema = z.object({
  url: z
    .string()
    .url()
    .max(2000)
    .refine(isAllowedBlobUrl, {
      message: "Photo URL must be a Vercel Blob upload.",
    }),
  name: z.string().max(255).optional(),
});

export const consignSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(254),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  category: z.enum(CATEGORY_VALUES, {
    errorMap: () => ({ message: "Please choose a category" }),
  }),
  description: z
    .string()
    .trim()
    .min(1, "Please describe your item")
    .max(MAX_TEXT),
  originalCost: z.string().trim().max(60).optional().or(z.literal("")),
  notes: z.string().trim().max(MAX_TEXT).optional().or(z.literal("")),
  heardAbout: z.enum(HEARD_VALUES).optional(),
  photos: z.array(photoSchema).max(5).optional().default([]),
  consent: z
    .union([z.literal(true), z.literal("true"), z.literal("on")], {
      errorMap: () => ({
        message: "Please confirm you agree to the consignment terms.",
      }),
    })
    .transform(() => true),
  // Anti-spam: honeypot is handled by looksLikeSpam (silent accept), NOT by
  // validation — a 400 here would leak that the honeypot exists. Accept any
  // string and bound its length only to limit payload size.
  company: z.string().max(200).optional(),
  // Server-minted, HMAC-signed timing token (see lib/formToken). Replaces the
  // old client-supplied renderedAt, which couldn't be trusted.
  formToken: z.string().max(512).optional(),
});

export type ConsignInput = z.infer<typeof consignSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(120),
  email: z.string().trim().email("Please enter a valid email").max(254),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message")
    .max(MAX_TEXT),
  // See note on consignSchema.company — honeypot handled by looksLikeSpam.
  company: z.string().max(200).optional(),
  // Server-minted, HMAC-signed timing token (see lib/formToken).
  formToken: z.string().max(512).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

// Server-side file constraints, re-checked against upload requests.
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;

export const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_FILES = 5;

// Honeypot gate. Returns true if the hidden field was filled (a bot). The
// timing trap now lives in lib/formToken (server-trusted), not here.
export function looksLikeSpam(opts: { honeypot?: string }): boolean {
  return Boolean(opts.honeypot && opts.honeypot.length > 0);
}
