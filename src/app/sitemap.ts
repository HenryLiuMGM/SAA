import type { MetadataRoute } from "next";
import { programmes } from "@/lib/programmes";
import { siteConfig } from "@/lib/site";

/**
 * Live, indexable pages only. Newsletter editions stay out until the client
 * sends the full newsletters. /welcome-page is a thin landing page.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteConfig.url, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/our-programmes`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/free-trial-class`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteConfig.url}/confidence-building-programme`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/getting-started`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteConfig.url}/contact-us`, changeFrequency: "yearly", priority: 0.7 },
    { url: `${siteConfig.url}/about-us`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteConfig.url}/the-inside-story`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteConfig.url}/through-our-lens`, changeFrequency: "monthly", priority: 0.5 },
    ...programmes.map((programme) => ({
      url: `${siteConfig.url}/programmes/${programme.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: `${siteConfig.url}/privacy`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
