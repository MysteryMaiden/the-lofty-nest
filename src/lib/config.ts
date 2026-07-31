// Deploy-scoped configuration and last-resort constants.
// NOT content: nothing here becomes CMS-editable.
//   - SITE_URL is deploy-scoped. A CMS-editable canonical URL is an SEO outage.
//   - SHOP_PHONE_* is the single source for the phone. The content adapter reads
//     it, and the error boundaries read it directly — an error boundary must not
//     depend on the CMS, because the CMS may be why it is rendering.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://theloftynest.com"
).replace(/\/+$/, "");

export const SHOP_PHONE_DISPLAY = "(435) 682-3526";
export const SHOP_PHONE_E164 = "+14356823526";
export const SHOP_PHONE_HREF = `tel:${SHOP_PHONE_E164}`;
