import SiteImage from "./SiteImage";
import type { ImageRef } from "@/lib/images";

type Props = {
  title: string;
  subtitle?: string;
  image?: ImageRef;
};

// Header band used at the top of inner pages.
export default function PageHeader({ title, subtitle, image }: Props) {
  return (
    <section className="relative overflow-hidden bg-sage-50">
      {image ? (
        <div className="absolute inset-0">
          <SiteImage image={image} fill rounded={false} priority />
          <div className="absolute inset-0 bg-white/55" aria-hidden="true" />
        </div>
      ) : null}
      <div className="container-page relative py-16 sm:py-20">
        <h1 className="font-heading text-4xl text-charcoal sm:text-5xl">{title}</h1>
        {subtitle ? (
          <p className="mt-4 max-w-2xl text-lg text-taupe">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}
