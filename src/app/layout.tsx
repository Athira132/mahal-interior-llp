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
    default: "Interior Designers in Nadapuram, Kozhikode | MAHAL",
    template: "%s",
  },
  description:
    "MAHAL INTERIOR LLP offers premium home and commercial interiors, modular kitchens and customized interior solutions in Kozhikode with 17+ years of experience.",
  keywords: [
    "Interior designers in Nadapuram",
    "Interior designers in Kallachi",
    "Interior designers in Kozhikode",
    "Interior designers in Calicut",
    "Best interior designers in Nadapuram",
    "Interior design company in Kozhikode",
    "Modular kitchen in Nadapuram",
    "Home interior designers in Kozhikode",
    "Luxury interior designers in Kerala",
    "Commercial interior designers in Kozhikode",
    "Premium interior design company in Kerala",
    "MAHAL INTERIOR LLP",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.name,
    title: "Interior Designers in Nadapuram, Kozhikode | MAHAL",
    description:
      "MAHAL INTERIOR LLP offers premium home and commercial interiors, modular kitchens and customized interior solutions in Kozhikode with 17+ years of experience.",
    images: [
      {
        url: "/images/supplied/S1ecaMLg.webp",
        width: 1200,
        height: 900,
        alt: "Luxury interior design lounge by MAHAL INTERIOR LLP in Kozhikode",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interior Designers in Nadapuram, Kozhikode | MAHAL",
    description:
      "MAHAL INTERIOR LLP offers premium home and commercial interiors, modular kitchens and customized interior solutions in Kozhikode with 17+ years of experience.",
    images: ["/images/supplied/S1ecaMLg.webp"],
  },
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = [
    SITE_CONFIG.social.instagram,
    SITE_CONFIG.social.facebook,
    SITE_CONFIG.social.youtube,
    SITE_CONFIG.social.googleBusiness,
  ];

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "InteriorDesigner",
      "@id": `${SITE_CONFIG.domain}/#localbusiness`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      logo: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
      image: `${SITE_CONFIG.domain}/images/supplied/S1ecaMLg.webp`,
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
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_CONFIG.domain}/#organization`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+919048310317",
          contactType: "customer service",
          areaServed: "IN",
        },
        {
          "@type": "ContactPoint",
          telephone: "+918891376317",
          contactType: "customer service",
          areaServed: "IN",
        },
      ],
      sameAs,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.domain}/#website`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.domain,
      publisher: {
        "@id": `${SITE_CONFIG.domain}/#organization`,
      },
    },
  ];

  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${instrumentSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-porcelain text-onyx selection:bg-bronze selection:text-porcelain">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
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
