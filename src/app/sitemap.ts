import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { HOMEPAGE_FEATURED_VIDEOS, PROJECT_VIDEOS } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const lastModified = new Date("2026-12-29");

  const toSitemapVideos = (videos: typeof PROJECT_VIDEOS) =>
    videos.map((v) => ({
      title: v.title,
      thumbnail_loc: `${base}${v.thumbnail}`,
      description: v.description,
      content_loc: `${base}${v.videoSource}`,
      duration: v.durationSeconds,
      publication_date: v.uploadDate,
    }));

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      videos: toSitemapVideos(HOMEPAGE_FEATURED_VIDEOS),
    },
    {
      url: `${base}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${base}/services`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${base}/projects`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      videos: toSitemapVideos(PROJECT_VIDEOS),
    },
    {
      url: `${base}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: `${base}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
