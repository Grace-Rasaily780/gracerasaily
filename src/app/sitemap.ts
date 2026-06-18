import type { MetadataRoute } from "next";
import { profile, projects } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/projects", "/experience", "/contact"].map(
    (route) => ({
      url: `${profile.siteUrl}${route}`,
      lastModified: new Date(),
    }),
  );

  const projectRoutes = projects.map((p) => ({
    url: `${profile.siteUrl}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...projectRoutes];
}
