import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.domain;
  const staticRoutes = ["", "/about", "/services", "/projects", "/contact"].map(
    (route) => ({
      url: `${base}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.85,
    })
  );

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${base}/services/${service.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
