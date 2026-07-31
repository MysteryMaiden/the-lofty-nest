import Link from "next/link";
import Image from "next/image";
import { getSiteSettings } from "@/lib/content";

export default async function NotFound() {
  const settings = await getSiteSettings();
  return (
    <section className="bg-sage-50">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <Image
          src="/logo-transparent.png"
          alt={`${settings.name} logo`}
          width={72}
          height={78}
          className="h-16 w-auto"
        />
        <p className="mt-8 font-heading text-sm uppercase tracking-[0.2em] text-taupe">
          404
        </p>
        <h1 className="mt-3 font-heading text-4xl text-charcoal sm:text-5xl">
          This nest is empty
        </h1>
        <p className="mt-4 max-w-md text-lg text-taupe">
          The page you&apos;re looking for has flown off — items sell quickly and
          pages move around. Let&apos;s get you back to something lovely.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">
            Back home
          </Link>
          <Link href="/gallery" className="btn-secondary">
            Browse the gallery
          </Link>
          <Link href="/consign" className="btn-secondary">
            Consign with us
          </Link>
        </div>
      </div>
    </section>
  );
}
