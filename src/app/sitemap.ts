import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://susthojibon.pages.dev";
  const routes = [
    "",
    "/news",
    "/nutrition",
    "/diet-planner",
    "/heart-health",
    "/blood-pressure-guide",
    "/cholesterol-guide",
    "/food-database",
    "/assistant",
    "/about",
    "/privacy-policy",
    "/medical-disclaimer",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/news" || route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
