import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000";

  return [
    {
      url: siteUrl,
      lastModified: "2026-12-06",
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
