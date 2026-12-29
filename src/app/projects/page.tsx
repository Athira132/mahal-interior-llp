import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ProjectsShowroomClient } from "@/components/projects/ProjectsShowroomClient";
import { ContactBannerSection } from "@/components/home/ContactBannerSection";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { PROJECT_VIDEOS } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Interior Design Projects & Portfolio | MAHAL",
  description:
    "Explore completed interior design projects and video walkthroughs by MAHAL INTERIOR LLP across Nadapuram, Kallachi and Kozhikode, Kerala.",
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
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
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
        image="/images/supplied/S1ecaMLg.webp"
        imageAlt="Luxury living lounge with recessed arched lighting, curved white sofas, and chandelier by MAHAL INTERIOR LLP"
      />

      <ProjectsShowroomClient />

      <ContactBannerSection />
    </>
  );
}
