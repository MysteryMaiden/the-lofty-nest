import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Section from "@/components/Section";
import Breadcrumbs from "@/components/Breadcrumbs";
import {
  SITE,
  HOURS,
  GOOGLE_MAPS_DIRECTIONS,
  GOOGLE_MAPS_EMBED,
} from "@/content/site";
import { SITE_IMAGES } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Visit & Hours",
  description:
    "Visit The Lofty Nest at 885 E. Movie Ranch Dr., Duck Creek Village, UT. Hours, map, and directions — about 40 minutes from Cedar City, near Cedar Breaks, Bryce Canyon, and Zion.",
  path: "/visit",
});

export default function VisitPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Visit", href: "/visit" }]} />
      <PageHeader
        title="Visit Us"
        subtitle="Find us in Duck Creek Village — and make a day of it in Southern Utah's high country."
        image={SITE_IMAGES.visitHeader}
      />

      <Section tone="white">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Hours */}
          <div>
            <h2 className="font-heading text-3xl text-charcoal">Hours</h2>
            <table className="mt-6 w-full max-w-sm border-collapse text-left">
              <caption className="sr-only">
                Store hours for The Lofty Nest
              </caption>
              <tbody>
                {HOURS.map((row) => (
                  <tr key={row.day} className="border-b border-taupe/15">
                    <th
                      scope="row"
                      className="py-3 pr-4 font-heading font-normal text-charcoal"
                    >
                      {row.day}
                    </th>
                    <td className="py-3 text-taupe">
                      {row.closed ? "Closed" : `${row.open} – ${row.close}`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-taupe">
              {/* NEEDS-ERICA: confirm current seasonal hours. */}
              Hours can vary seasonally in our mountain village — if you&apos;re
              making a special trip, give us a call first at{" "}
              <a href={SITE.phoneHref} className="link-underline">
                {SITE.phone}
              </a>
              .
            </p>
          </div>

          {/* Address + phone */}
          <div>
            <h2 className="font-heading text-3xl text-charcoal">Find us</h2>
            <address className="mt-6 not-italic text-lg text-taupe">
              {SITE.address.street}
              <br />
              {SITE.address.city}, {SITE.address.region}{" "}
              {SITE.address.postalCode}
              <br />
              <span className="text-sm">
                (Mailing: {SITE.address.mailing}, {SITE.address.city},{" "}
                {SITE.address.region} {SITE.address.postalCode})
              </span>
            </address>
            <p className="mt-4">
              <a href={SITE.phoneHref} className="link-underline text-lg">
                {SITE.phone}
              </a>
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href={GOOGLE_MAPS_DIRECTIONS}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get directions
              </a>
              <a href={SITE.phoneHref} className="btn-secondary">
                Call the shop
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* Map */}
      <Section tone="cream" ariaLabel="Map">
        <h2 className="font-heading text-3xl text-charcoal">On the map</h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-taupe/15 shadow-soft">
          <iframe
            title="Map showing The Lofty Nest in Duck Creek Village, Utah"
            src={GOOGLE_MAPS_EMBED}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full border-0"
          />
        </div>
      </Section>

      {/* Getting here */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-heading text-3xl text-charcoal">Getting here</h2>
          <p className="mt-5 text-lg text-taupe">
            The Lofty Nest is in Duck Creek Village, a four-season mountain town on
            Highway 14 at about 8,400 feet. We&apos;re roughly{" "}
            <strong>29 miles (about 40 minutes) from Cedar City</strong>, the
            nearest town with an airport and services.
          </p>
          <p className="mt-4 text-lg text-taupe">
            We&apos;re an easy add-on to a Southern Utah road trip: about 20
            minutes to <strong>Cedar Breaks National Monument</strong>, around an
            hour to <strong>Bryce Canyon</strong> and <strong>Zion National
            Park</strong>, and close to Brian Head, Navajo Lake, and the Markagunt
            ATV trail system. Stop in on your way through and find something to
            take home.
          </p>
        </div>
      </Section>
    </>
  );
}
