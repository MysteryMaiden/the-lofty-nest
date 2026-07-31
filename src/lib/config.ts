// Deploy-scoped configuration and last-resort constants.
// NOT content: nothing here becomes CMS-editable.
//   - SITE_URL is deploy-scoped. A CMS-editable canonical URL is an SEO outage.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://theloftynest.com"
).replace(/\/+$/, "");
