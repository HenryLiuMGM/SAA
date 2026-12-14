import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      {
        source: "/academics",
        destination: "/our-programmes",
        permanent: true,
      },
      // Old Webflow URLs (live sitemap, ads, Google Business Profile links).
      // /home never existed as a page — Webflow linked to it by mistake.
      { source: "/home", destination: "/", permanent: true },
      // Temporary until the matching standalone pages ship, then repoint.
      { source: "/free-trial-class", destination: "/contact-us", permanent: false },
      { source: "/admissions", destination: "/#getting-started", permanent: false },
      // Same programme (ages 7–12) lives on its own page here, so this one is permanent.
      {
        source: "/public-speaking-programme",
        destination: "/programmes/public-speaking-english-intermediate",
        permanent: true,
      },
      { source: "/confidence-building-programme", destination: "/our-programmes", permanent: false },
      { source: "/holiday-workshops", destination: "/#programmes", permanent: false },
      { source: "/year-end-holiday-adventures-2026", destination: "/#programmes", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
