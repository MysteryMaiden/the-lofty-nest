import SiteImage from "./SiteImage";
import type { ImageRef } from "@/lib/images";

type Props = {
  title: string;
  subtitle?: string;
  image?: ImageRef;
};

// Header band used at the top of inner pages. When a background image is present
// we lay a directional charcoal scrim over it (dark on the left where the copy
// sits, fading to clear on the right) and switch the type to near-white — the
// same treatment as the home hero. With no image, the band stays light sage with
// charcoal type.
export default function PageHeader({ title, subtitle, image }: Props) {
  const onImage = Boolean(image);
  return (
    <section
      className={`relative overflow-hidden ${onImage ? "bg-charcoal" : "bg-sage-50"}`}
    >
      {image ? (
        <div className="absolute inset-0">
          <SiteImage image={image} fill rounded={false} priority />
          <div
            className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-transparent"
            aria-hidden="true"
          />
        </div>
      ) : null}
      <div className="container-page relative py-16 sm:py-20">
        <h1
          className={`font-heading text-4xl sm:text-5xl ${onImage ? "text-cream" : "text-charcoal"}`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            className={`mt-4 max-w-2xl text-lg ${onImage ? "text-cream/90" : "text-taupe"}`}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
    </section>
  );
}
