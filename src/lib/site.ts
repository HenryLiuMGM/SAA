/**
 * Site config sourced from the live website
 * https://www.speechacademyasiaupperthomson.com/
 * Cross-checked with Website Revamp Brief R1 contact block.
 */

export const siteConfig = {
  /** Canonical origin used for canonical URLs, sitemap and structured data. */
  url: "https://www.speechacademyasiaupperthomson.com",
  brands: {
    primary: {
      name: "Speech Academy Asia Upper Thomson",
      shortName: "SAA-UT",
      logoSrc: "/SAALogoTransparent.png",
      /** White mark on transparent plate for dark footer */
      logoFooterSrc: "/SAALogoFooter.png",
      logoAlt: "Speech Academy Asia Upper Thomson",
    },
    partner: {
      name: "M & A Education",
      shortName: "M&A",
      logoSrc: "/MandALogoTransparent.png",
      logoAlt: "M & A Education",
    },
  },
  collaboration:
    "Speech Academy Asia Upper Thomson, in collaboration with M & A Education.",
  /** Business description used in structured data. */
  description:
    "Speech Academy Asia Upper Thomson is a learning centre at 215H Upper Thomson Road, Singapore. It teaches public speaking in English and Chinese, speech and drama with phonics, PSLE and secondary English oral, academic coaching and future skills, for learners from 18 months to adulthood, in collaboration with M & A Education.",
  contact: {
    /** Digits only for wa.me / api.whatsapp.com — from live site */
    whatsappE164: "6580167159",
    phoneDisplay: "+65 8016 7159",
    phoneHref: "tel:+6580167159",
    email: "admin@speechacademyasiaupperthomson.com",
    emailHref:
      "mailto:admin@speechacademyasiaupperthomson.com?subject=Enquiry%20About%20Your%20Programmes",
    address: "215H Upper Thomson Rd, Singapore 574349",
    /** Structured-data address parts; keep identical to the Google Business Profile. */
    streetAddress: "215H Upper Thomson Rd",
    postalCode: "574349",
    /** Pin of the Google Business listing (from its Maps embed). */
    geo: { latitude: 1.352442, longitude: 103.834904 },
    nearestMrt: "Upper Thomson (TEL)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=215H+Upper+Thomson+Rd+Singapore+574349",
    /** Keyless Google Maps embed of the centre listing (SEO plan 2.5). */
    mapEmbedUrl:
      "https://www.google.com/maps?q=Speech+Academy+Asia+Upper+Thomson,+215H+Upper+Thomson+Rd,+Singapore+574349&z=16&output=embed",
    /** Nearby estates (SEO plan 2.4); client to confirm. Also used as schema areaServed. */
    nearbyAreas: ["Upper Thomson", "Bishan", "Sin Ming", "Marymount", "Ang Mo Kio"],
    serviceAreas:
      "Serving families in Upper Thomson, Bishan, Sin Ming, Marymount and Ang Mo Kio.",
    /** Centre opening hours from live site footer */
    hours: [
      { day: "Monday", time: "9:30 am–6:30 pm" },
      { day: "Tuesday", time: "9:30 am–8:30 pm" },
      { day: "Wednesday", time: "11:30 am–6:30 pm" },
      { day: "Thursday", time: "9:30 am–6:30 pm" },
      { day: "Friday", time: "9:30 am–6:30 pm" },
      { day: "Saturday", time: "9:30 am–3:30 pm" },
      { day: "Sunday", time: "1:30 pm–5:30 pm" },
    ],
  },
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/speechacademyasiaupperthomson",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/speechacademyasiaupperthomson",
    },
    {
      label: "TikTok",
      href: "https://www.tiktok.com/@speechacademyuppthomson",
    },
    {
      label: "YouTube",
      href: "https://youtube.com/@speechacademyasiaupperthomson",
    },
  ],
  /** Holiday Programmes only while a campaign is active */
  holidayProgrammesEnabled: false,
} as const;

export type NavChild = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href?: string;
  children?: NavChild[];
};

export function getPrimaryNav(): NavItem[] {
  const items: NavItem[] = [
    { label: "Home", href: "/" },
    { label: "Our Programmes", href: "/our-programmes" },
    {
      label: "Inside Our World",
      children: [
        { label: "About Us", href: "/about-us" },
        { label: "The Inside Story", href: "/the-inside-story" },
        { label: "Through Our Lens", href: "/through-our-lens" },
      ],
    },
    { label: "Getting Started", href: "/getting-started" },
    { label: "Contact Us", href: "/contact-us" },
  ];

  if (siteConfig.holidayProgrammesEnabled) {
    items.splice(2, 0, {
      label: "Holiday Programmes",
      href: "/holiday-programmes",
    });
  }

  return items;
}

export const footerLinkGroups = [
  {
    // Crawlable links to programme pages from every page (SEO plan 2.2);
    // the homepage pathway sheet only renders its links after a click.
    title: "Programmes",
    links: [
      { label: "Public Speaking (Ages 7–12)", href: "/programmes/public-speaking-english-intermediate" },
      { label: "Public Speaking (Ages 13–16)", href: "/programmes/public-speaking-english-advanced" },
      { label: "Confidence-Building Classes", href: "/confidence-building-programme" },
      { label: "Chinese Public Speaking", href: "/programmes/public-speaking-chinese" },
      { label: "PSLE & Secondary English Oral", href: "/programmes/psle-secondary-english-oral" },
      { label: "Academic Enrichment", href: "/programmes/academic-enrichment-subject-coaching" },
      { label: "DSA Coaching", href: "/programmes/dsa-coaching-primary" },
      { label: "Junior Literacy", href: "/programmes/junior-literacy" },
      { label: "FutureReady Leaders", href: "/programmes/futureready-leaders" },
      { label: "All programmes", href: "/our-programmes" },
    ],
  },
  {
    title: "Inside Our World",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "The Inside Story", href: "/the-inside-story" },
      { label: "Through Our Lens", href: "/through-our-lens" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy Notice", href: "/privacy" }],
  },
] as const;
