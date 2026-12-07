import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/menu", priority: 0.95, changeFrequency: "weekly" as const },
    { path: "/bbq", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/drinks", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/reservations", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/events", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/order", priority: 0.85, changeFrequency: "weekly" as const },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
