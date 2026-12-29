import type { Metadata } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StickyContactButtons } from "@/components/layout/StickyContactButtons";
import { SITE_CONFIG } from "@/data/site";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: `${SITE_CONFIG.name} | Luxury Interior Architecture in Kozhikode, Kerala`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Interior designers in Kozhikode",
    "Interior designers in Nadapuram",
    "Interior designers in Kallachi",
    "Interior design company in Calicut",
    "Luxury interior designers in Kerala",
    "Modular kitchen in Kozhikode",
    "Modular kitchen in Nadapuram",
    "Home interior designers in Kozhikode",
    "Commercial interior designers in Kerala",
    "Bedroom interior design in Kozhikode",
    "Ceiling design in Nadapuram",
    "MAHAL INTERIOR LLP",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.primaryTagline}`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/posters/dining-interior.webp",
        width: 576,
        height: 1024,
        alt: "MAHAL INTERIOR LLP Luxury Dining and Staircase Interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.primaryTagline}`,
    description: SITE_CONFIG.description,
    images: ["/images/posters/dining-interior.webp"],
  },
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "InteriorDesigner",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.domain,
    logo: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
    image: `${SITE_CONFIG.domain}/images/posters/dining-interior.webp`,
    description: SITE_CONFIG.description,
    telephone: ["+919048310317", "+918891376317"],
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Nadapuram, Kallachi",
      addressLocality: "Kozhikode",
      addressRegion: "Kerala",
      postalCode: "673506",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.6877345,
      longitude: 75.6725224,
    },
    areaServed: ["Nadapuram", "Kallachi", "Kozhikode", "Calicut", "Kerala"],
    sameAs: [
      SITE_CONFIG.social.instagram,
      SITE_CONFIG.social.facebook,
      SITE_CONFIG.social.youtube,
      SITE_CONFIG.social.googleBusiness,
    ],
  };

  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-porcelain text-onyx selection:bg-bronze selection:text-porcelain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyContactButtons />
      </body>
    </html>
  );
}
