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
import { PROJECT_VIDEOS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Luxury Interior Designers in Nadapuram, Kozhikode`,
  description:
    "EXPERIENCE THE ART OF LUXURY. MAHAL INTERIOR LLP delivers bespoke residential and commercial interior solutions, modular kitchens, bedroom interiors, and architectural finishes in Nadapuram, Kallachi, Kozhikode, Kerala.",
  alternates: {
    canonical: SITE_CONFIG.domain,
  },
};

export default function HomePage() {
  const videoObjectsJsonLd = PROJECT_VIDEOS.map((video) => ({
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: `${SITE_CONFIG.domain}${video.thumbnail}`,
    contentUrl: `${SITE_CONFIG.domain}${video.videoSource}`,
    duration: `PT${video.durationSeconds}S`,
    uploadDate: "2026-12-24",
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
