import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectsShowroomClient } from "@/components/projects/ProjectsShowroomClient";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import { PROJECT_VIDEOS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects — Digital Showroom | Real Interior Walkthroughs",
  description:
    "Explore MAHAL INTERIOR LLP's digital showroom featuring real executed interior video walkthroughs and architectural photography of luxury bedrooms, modular kitchens, dining areas, and staircase handrails.",
  alternates: {
    canonical: `${SITE_CONFIG.domain}/projects`,
  },
};

export default function ProjectsPage() {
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

      <PageHero
        eyebrow="Digital Showroom"
        title="Spaces That Speak for Themselves."
        subtitle="Walk through our completed residential interiors—featuring bespoke wardrobes, marble-finish dining spaces, staircase handrails, and handleless modular kitchens."
        image="/images/concept/living-room.jpg"
        imageAlt="Bright contemporary luxury interior with white walls, large daylight windows, and sculptural furniture"
        isIllustrative
      />

      <ProjectsShowroomClient />

      <ContactBannerSection />
    </>
  );
}
