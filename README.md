# The Lofty Nest — Website

Marketing + consignment-intake site for **The Lofty Nest**, a consignment
furniture & home-décor boutique in Duck Creek Village, Utah.

Built with **Next.js 15 (App Router, TypeScript)** + **Tailwind CSS**, designed
to deploy on **Vercel**.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript (strict)
- Tailwind CSS (brand tokens in `tailwind.config.ts`)
- Fonts: **Varela Round** (headings) + **Nunito Sans** (body) via `next/font`
- Consignment + contact form delivery via **Resend**
- Photo uploads via **Vercel Blob** (`@vercel/blob`)

## Run locally

This project needs **Node 18.18+** (built and tested on Node 24).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

The app **builds and runs with no secrets set.** Without email/storage env vars,
the forms still submit and show a success state — submissions are logged
server-side with a TODO and email/upload are skipped (graceful degradation).

## Environment variables

Copy `.env.example` → `.env.local` for local dev, and set the same keys in
**Vercel → Project Settings → Environment Variables** for production.

| Variable | Required to go live? | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical origin; drives canonical URLs, the sitemap, `metadataBase`, and the JSON-LD `@id`. Defaults to `https://theloftynest.com`. |
| `RESEND_API_KEY` | Yes (for email) | Resend API key. Without it, form submissions are logged but **not emailed**. |
| `CONSIGN_DEST_EMAIL` | Recommended | Destination inbox for submissions. Defaults to `theloftynest.erica@gmail.com`. |
| `RESEND_FROM_EMAIL` | Recommended | Verified "from" address. Use `onboarding@resend.dev` until the real domain is verified in Resend, then switch to e.g. `hello@theloftynest.com`. |
| `BLOB_READ_WRITE_TOKEN` | Optional | Vercel Blob token for photo uploads. Without it, the form works but **photos aren't uploaded** (field data still emails). |
| `BLOB_PUBLIC_HOSTNAME` | Optional | Extra Blob hostname to allowlist for photo URLs if you serve Blob from a custom domain. Defaults to accepting any `*.public.blob.vercel-storage.com` host. |
| `FORM_TOKEN_SECRET` | **Yes — set before first deploy** | HMAC secret signing the anti-spam form timing token. In dev the app falls back to a built-in secret so it builds/runs without config. In production this repo is public, so that fallback can't be trusted: if this var is unset, the app uses a random per-process secret instead (tokens won't verify across serverless instances, so real submissions can be rejected) and logs a loud warning. Set a real random value (`openssl rand -base64 32`) before going live. |

**Never commit secrets.** `.env*.local` is gitignored.

## Going live (checklist)

1. Push this `site/` folder to a GitHub repo and import it into Vercel.
2. Create a **Resend** account, add an API key, and set `RESEND_API_KEY`.
   Verify the real sending domain in Resend for deliverability; until then use
   the onboarding sender and have Erica whitelist it.
3. **Set `FORM_TOKEN_SECRET`** to a long random string (`openssl rand -base64 32`)
   **before the first deploy.** This signs the anti-spam form timing token. This
   repo is public, so the built-in dev fallback must not be relied on in
   production; if this var is unset the app falls back to a random per-process
   secret that can reject legitimate submissions across serverless instances.
4. (Optional) Create a **Vercel Blob** store; set `BLOB_READ_WRITE_TOKEN` to
   enable consignment photo uploads.
5. Set `CONSIGN_DEST_EMAIL` to the confirmed destination inbox.
6. Connect the real domain in Vercel and set `NEXT_PUBLIC_SITE_URL` in
   **Vercel → Project Settings → Environment Variables** (drives canonical
   URLs, sitemap, and JSON-LD `@id`).
7. Confirm the **hours**, **address pin (geo coords)**, and other items in
   `CONTENT-TODO.md` before launch — wrong hours in structured data is worse
   than none.

## Project structure

```
src/
  app/                 routes (App Router)
    page.tsx           /            Home
    about/             /about       Our Story
    gallery/           /gallery     Gallery (+ [id] detail pages)
    consign/           /consign     Consign terms + intake form
    visit/             /visit       Visit & hours + map
    contact/           /contact     Contact form
    not-found.tsx      branded 404
    api/
      consign/route.ts          consignment submission handler
      consign/upload/route.ts   Vercel Blob upload-token handler
      contact/route.ts          contact submission handler
    sitemap.ts · robots.ts
  components/          shared UI (Header, Footer, forms, gallery, etc.)
  content/             typed content modules (site facts, hours, gallery items)
  lib/                 schemas (Zod), email, rate-limit, html-escape, seo, images
public/                logo + image assets
```

## Editing content (no CMS in v1)

- **Business facts / hours / socials:** `src/content/site.ts`
- **Gallery items:** `src/content/items.ts` (the `GalleryItem` model carries
  `price`/`status`/`sku` fields that are **unused in v1** — reserved seams for a
  future shop; see the design doc §5).
- **Image slots:** `src/lib/images.ts` (one place to swap placeholders for real
  photos). Every placeholder is listed in `CONTENT-TODO.md`.

## E-commerce seams (not built in v1)

Per the design doc, commerce is **not** implemented, but the structure is left
open: the `GalleryItem` model is product-shaped, `/gallery/[id]` detail pages
already exist (and become product pages), and `/shop`, `/cart`, `/checkout`
routes are reserved for later. No data migration will be needed to turn commerce
on.
