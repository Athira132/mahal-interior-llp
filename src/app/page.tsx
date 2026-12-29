import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { IntroSection } from "@/components/home/IntroSection";
import { StrengthSection } from "@/components/home/StrengthSection";
import { ServicesEditorialSection } from "@/components/home/ServicesEditorialSection";
import { VideoShowcaseSection } from "@/components/home/VideoShowcaseSection";
import { SectorsSection } from "@/components/home/SectorsSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { Glory2027Section } from "@/components/home/Glory2027Section";
import { VisionSection } from "@/components/home/VisionSection";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { HOMEPAGE_FEATURED_VIDEOS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Interior Designers in Nadapuram, Kozhikode | MAHAL",
  description:
    "MAHAL INTERIOR LLP offers premium home and commercial interiors, modular kitchens and customized interior solutions in Kozhikode with 17+ years of experience.",
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
};

export default function HomePage() {
  const videoObjectsJsonLd = HOMEPAGE_FEATURED_VIDEOS.map((video) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `${SITE_CONFIG.domain}${video.thumbnail}`,
    contentUrl: `${SITE_CONFIG.domain}${video.videoSource}`,
    duration: `PT${video.durationSeconds}S`,
    uploadDate: video.uploadDate,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.domain}${SITE_CONFIG.logo}`,
      },
    },
  }));

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoObjectsJsonLd),
        }}
      />
      <HeroSection />
      <IntroSection />
      <StrengthSection />
      <ServicesEditorialSection />
      <VideoShowcaseSection />
      <SectorsSection />
      <ProcessSection />
      <Glory2027Section />
      <VisionSection />
      <ContactBannerSection />
    </>
  );
}
