# Content TODO — The Lofty Nest

Everything below is a placeholder or a best-available default that should be
confirmed or replaced before (or shortly after) launch. Nothing here blocks the
site from building or running — these are content/value swaps.

## Client-provided values to confirm (Erica)

| Item | Where | Current placeholder/default | Notes |
|---|---|---|---|
| **Current seasonal hours** | `src/content/site.ts` → `HOURS`, `HOURS_SUMMARY`, `OPENING_HOURS_SPEC` | Thu–Sat 10–5, Sun 11–3, Mon–Wed closed | Best-available default from research. Confirm June 2026 + how winter differs. Wrong hours in JSON-LD is worse than none. |
| **Exact map pin (lat/long)** | `src/content/site.ts` → `SITE.geo` | 37.5266, −112.6324 (approx Duck Creek Village) | Confirm the exact storefront coordinates for JSON-LD `geo`. |
| **Destination email** | env `CONSIGN_DEST_EMAIL` (+ `SITE.email` public display) | `theloftynest.erica@gmail.com` | Confirm the inbox that should receive form submissions. |
| **Founding story / Erica's voice** | `src/app/about/page.tsx` (marked NEEDS-ERICA) | Generic narrative around Dec 2013 | Replace with Erica's real story. |
| **Erica bio** | `src/app/about/page.tsx` (marked NEEDS-ERICA) | Generic owner bio | Replace with her real bio. |
| **Consignment back-end terms** | `src/app/consign/page.tsx` (marked NEEDS-ERICA) | Omitted, with a "just ask" note | Payout timing, contract length, markdown policy, unsold-item handling — not yet public. |
| **Official socials** | `src/content/site.ts` → `SITE.socials` | IG `@theloftynest`, FB `/theloftynest` | Confirm these are the single official pages (a duplicate `/theloftynest1` may exist). |
| **Production domain** | `src/content/site.ts` → `SITE.url` | `https://theloftynest.com` | Update to the real domain once connected in Vercel (drives canonical/sitemap/JSON-LD). |

## Photo slots (replace branded placeholders with real images)

All image slots are centralized in `src/lib/images.ts` (site-wide) and
`src/content/items.ts` (gallery items). Most slots are now filled with real,
web-optimized photos from the vetted photo library (`assets/photo-library/`,
see `CATALOG.md`). The remaining placeholder(s) still render a tasteful sage/
taupe gradient — **no copyrighted stock images are used.**

### Site-wide slots (`src/lib/images.ts`)

| Key | Used on | Status |
|---|---|---|
| ~~`heroHome`~~ | Home hero | ✅ Jade — Cedar City golden sunset (`hero-home.jpg`) |
| ~~`aboutHeader`~~ | Our Story header | ✅ Erica — the storefront sign (`storefront-sign.jpg`) |
| `ericaPortrait` | Our Story → Meet Erica | ⏳ **STILL OUTSTANDING — needs a real photo of Erica.** No photo of her exists in the library; kept as a `placeholder:` slot. Do not substitute stock/AI/another person. |
| ~~`consignHeader`~~ | Consign header | ✅ Erica — knotty-pine armoire (`armoire-header.jpg`) |
| ~~`galleryHeader`~~ | Gallery header | ✅ Erica — store-interior panorama (`store-interior-pano.jpg`) |
| `visitHeader` | Visit header | ⚠️ Filled with a Jade **Duck Creek pond** landscape (`duck-creek-pond.jpg`) as a stand-in. **A real storefront/exterior photo is still wanted** — the only storefront image in the library is the porch *sign* (now on the About header), not a building exterior. |
| ~~`contactHeader`~~ | Contact header | ✅ Jade — Cedar City warm sunset (`cedar-city-sunset.jpg`) |
| ~~`settingBand`~~ | Home → setting band | ✅ Jade — Asay Knoll sage meadow (`asay-knoll-meadow.jpg`) |

**Jade Harris landscapes require the photo credit** (now shown site-wide in the
footer): "Landscape photography © Makayla Jade Harris / Manic Depictions
(duckcreekphotography.com), used with permission."

### Gallery item images (`src/content/items.ts`)

✅ **Filled.** All 12 gallery items now use real, optimized photos of pieces the
shop has carried and styled (Erica's own in-store photos, `public/images/gallery/`).
Titles, descriptions, and alt text describe what is actually in each photo.
**Important framing:** these photos are from an earlier season and are **not
current inventory** — the gallery copy is deliberately written as
"representative of what we carry and how we style it," not a live/purchasable
list. Do not present them as buyable stock.

## Nice-to-have

- **Branded favicon:** currently the layout points `icons.icon` at
  `/logo-transparent.png`. A purpose-built favicon/`.ico` set would be cleaner.
- **"Consign to Design" script font:** baked into the logo raster only. If Erica
  wants it as live text anywhere, she needs to supply the font name/file.

## Engineering notes / decisions made under ambiguity

- **Photo upload backend:** Implemented per design (direct-to-Vercel-Blob with
  short-lived, content-type/size-scoped tokens). It degrades gracefully: with no
  `BLOB_READ_WRITE_TOKEN`, the form skips upload and still emails field data.
  Submitted photo URLs are re-validated server-side to originate from the Vercel
  Blob store (`*.public.blob.vercel-storage.com`, or `BLOB_PUBLIC_HOSTNAME` if
  set) so external links can't be injected into Erica's email.
- **Anti-spam timing token:** The time-trap uses a server-minted, HMAC-signed
  token (`src/lib/formToken.ts`) instead of a client clock value, so clock skew
  can't silently drop real submissions. Signed with `FORM_TOKEN_SECRET`, which is
  **required in production and must be set before the first deploy** (this repo
  is public). In dev a built-in fallback is used so the app runs with zero
  config. In production that public fallback is deliberately NOT used: if the var
  is unset the app substitutes a random per-process secret (so a leaked repo
  string can't forge tokens) and logs a loud warning. The trade-off — tokens
  won't verify across serverless instances, so real submissions can be rejected —
  is documented at the top of `formToken.ts`; setting the env var fixes it.
- **Rate limiting:** Implemented as a dependency-free in-memory per-IP limiter so
  the app runs with zero external services. For production hardening, swap
  `src/lib/rateLimit.ts` for Upstash/Vercel KV (noted in the file). This is
  best-effort across serverless instances.
- **Map embed:** Uses a lazy-loaded Google Maps `output=embed` iframe (no API
  key required). Acceptable for v1; a static-map-image-linking-out approach is
  the more privacy-light option if desired later.
- **Email "from" address:** defaults to `onboarding@resend.dev` until the real
  domain is verified in Resend.
