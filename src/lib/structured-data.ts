/**
 * Schema.org JSON-LD (SEO plan 3.3). Name, address and phone come from
 * siteConfig and must stay identical to the Google Business Profile.
 * Validate changes with https://search.google.com/test/rich-results
 */

import { programmeCategories, programmes, type ProgrammeRecord } from "@/lib/programmes";
import { programmeSeo, SITE_NAME } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

const ORG_ID = `${siteConfig.url}/#organization`;
const { contact } = siteConfig;

/** "9:30 am" → "09:30", "1:30 pm" → "13:30" */
export function to24Hour(time: string): string {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(am|pm)$/i);
  if (!match) throw new Error(`Unrecognised time: "${time}"`);
  let hours = Number(match[1]) % 12;
  if (match[3].toLowerCase() === "pm") hours += 12;
  return `${String(hours).padStart(2, "0")}:${match[2]}`;
}

/** siteConfig hours ("9:30 am–6:30 pm") → OpeningHoursSpecification[] */
export function openingHoursSpecification() {
  return contact.hours.map(({ day, time }) => {
    const [opens, closes] = time.split(/\s*[–-]\s*/);
    return {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens: to24Hour(opens),
      closes: to24Hour(closes),
    };
  });
}

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: contact.streetAddress,
  addressLocality: "Singapore",
  postalCode: contact.postalCode,
  addressCountry: "SG",
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID,
    name: siteConfig.brands.primary.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}${siteConfig.brands.primary.logoSrc}`,
    image: `${siteConfig.url}/images/site/vibrant-journey-left.webp`,
    description: siteConfig.description,
    telephone: contact.phoneDisplay,
    email: contact.email,
    address: postalAddress,
    geo: {
      "@type": "GeoCoordinates",
      latitude: contact.geo.latitude,
      longitude: contact.geo.longitude,
    },
    hasMap: contact.mapsUrl,
    openingHoursSpecification: openingHoursSpecification(),
    areaServed: contact.nearbyAreas.map((name) => ({ "@type": "Place", name })),
    sameAs: siteConfig.social.map((s) => s.href),
  };
}

export function courseJsonLd(programme: ProgrammeRecord) {
  const url = `${siteConfig.url}/programmes/${programme.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: programme.title,
    description: programmeSeo[programme.slug]?.description ?? programme.cardSummary,
    url,
    image: programme.image.src.startsWith("/")
      ? `${siteConfig.url}${programme.image.src}`
      : programme.image.src,
    audience: { "@type": "Audience", audienceType: programme.suitableFor },
    provider: {
      "@type": "EducationalOrganization",
      "@id": ORG_ID,
      name: siteConfig.brands.primary.name,
      url: siteConfig.url,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: {
        "@type": "Place",
        name: siteConfig.brands.primary.name,
        address: postalAddress,
      },
    },
  };
}

/** Homepage only: tells Google which site name to show in search. */
export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    alternateName: "SAA Upper Thomson",
    url: `${siteConfig.url}/`,
  };
}

/** Our Programmes: the summary list behind Google's course list result. */
export function courseListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: programmes.map((programme, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${siteConfig.url}/programmes/${programme.slug}`,
    })),
  };
}

/** Mirrors the breadcrumb shown at the top of each programme page. */
export function programmeBreadcrumbJsonLd(programme: ProgrammeRecord) {
  const category = programmeCategories.find((item) => item.id === programme.categoryId);
  const trail = [
    { name: "Programmes", item: `${siteConfig.url}/our-programmes` },
    ...(category ? [{ name: category.title, item: `${siteConfig.url}${category.href}` }] : []),
    { name: programme.title },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...crumb,
    })),
  };
}

/** Serialise for a <script type="application/ld+json">, escaping "<" per the Next.js JSON-LD guide. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
