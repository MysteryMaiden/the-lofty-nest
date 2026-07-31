import type { Metadata } from "next";
import { Varela_Round, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import LocalBusinessJsonLd from "@/components/LocalBusinessJsonLd";
import { SITE_URL } from "@/lib/config";
import { getSiteSettings } from "@/lib/content";

const varelaRound = Varela_Round({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-varela-round",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: `${settings.name} · Consignment Furniture & Home Décor in Duck Creek Village, Utah`,
      template: `%s · ${settings.name}`,
    },
    description: settings.shortDescription,
    applicationName: settings.name,
    keywords: [
      "consignment furniture Duck Creek Village",
      "home décor Duck Creek Village Utah",
      "consign furniture Southern Utah",
      "furniture consignment near Cedar City",
      "home décor shop near Brian Head",
      "boutique near Zion Bryce Canyon Cedar Breaks",
    ],
    openGraph: {
      type: "website",
      siteName: settings.name,
      locale: "en_US",
      url: SITE_URL,
      title: `${settings.name} · Consign to Design`,
      description: settings.shortDescription,
      images: [
        {
          url: "/logo-transparent.png",
          width: 439,
          height: 470,
          alt: `${settings.name} logo`,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: `${settings.name} · Consign to Design`,
      description: settings.shortDescription,
      images: ["/logo-transparent.png"],
    },
    icons: {
      icon: "/logo-transparent.png",
    },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  return (
    <html lang="en" className={`${varelaRound.variable} ${nunitoSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <LocalBusinessJsonLd />
        <Header siteName={settings.name} navLinks={settings.navLinks} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
