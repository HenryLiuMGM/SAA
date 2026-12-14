import type { MetadataRoute } from "next";
import { programmes } from "@/lib/programmes";
import { siteConfig } from "@/lib/site";

/**
 * Live, indexable pages only. Paused pages (Getting Started, About Us,
 * The Inside Story, Through Our Lens) currently redirect home — add them here
 * when they ship. /welcome-page is a thin landing page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/our-programmes`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/contact-us`, changeFrequency: "yearly", priority: 0.7 },
    ...programmes.map((programme) => ({
      url: `${siteConfig.url}/programmes/${programme.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteConfig.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
