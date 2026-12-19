import type { MetadataRoute } from "next";
import { SERVICES, LOCATIONS, AREAS_CONFIRMED } from "@/lib/constants";
import { SITE } from "@/lib/data/site";
import { getPublishableProjects } from "@/lib/data/projects";
import { AREA_COMBOS, isComboIndexable } from "@/lib/data/area-combos";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url;
  const now = new Date();

  const coreRoutes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/about-us", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/areas", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/privacy-policy", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/terms-and-conditions", priority: 0.4, changeFrequency: "monthly" as const },
    { path: "/disclaimer", priority: 0.4, changeFrequency: "monthly" as const },
  ];

  const blogPosts = [
    "/blog/best-safety-nets-hyderabad",
    "/blog/invisible-grills-vs-traditional",
    "/blog/balcony-safety-nets-price",
    "/blog/benefits-of-invisible-grills",
    "/blog/protect-children-safety-nets",
    "/blog/bird-net-installation-guide",
    "/blog/child-and-pet-balcony-safety",
  ];

  // Confirmed Greater Hyderabad service areas & priority area×service combo routes
  const confirmedLocations = AREAS_CONFIRMED
    ? LOCATIONS.filter((loc) => loc.confirmed)
    : [];

  const confirmedCombos = AREA_COMBOS.filter((combo) =>
    isComboIndexable(combo.areaKey),
  );

  const publishedProjects = getPublishableProjects();

  return [
    ...coreRoutes.map((r) => ({
      url: `${baseUrl}${r.path}`,
      lastModified: now,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...SERVICES.map((s) => ({
      url: `${baseUrl}/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...confirmedLocations.map((l) => ({
      url: `${baseUrl}/${l.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...confirmedCombos.map((combo) => ({
      url: `${baseUrl}/areas/${combo.areaKey}/${combo.serviceSlug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...publishedProjects.map((p) => ({
      url: `${baseUrl}/projects/${p.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...blogPosts.map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
