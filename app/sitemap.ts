import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

// Add new routes here as the main website pages go live.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
