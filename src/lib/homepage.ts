/**
 * Homepage content — structure and copy from Website Revamp Brief R1 §§4–5.
 * Imagery URLs filled from the live centre site where the brief does not
 * supply asset paths. Testimonials and founder quotation omitted until approved.
 */

import { programmeCategories as sharedProgrammeCategories } from "@/lib/programmes";

export const homepageCopy = {
  hero: {
    eyebrow: "Speech Academy Asia Upper Thomson + M & A Education",
    title: "Learning That Builds Confidence and Possibility",
    supporting:
      "Discover public speaking, early learning, academic support and future skills at Upper Thomson. Together with M & A Education, we help children, young people and adults explore a suitable next step in their learning journey.",
    primaryCta: { label: "Explore Our Programmes", href: "/our-programmes" },
    secondaryCta: { label: "Speak With Our Team", href: "/contact-us" },
  },
  pathways: {
    title: "Find Your Learning Pathway",
    supporting:
      "Explore learning opportunities that build strong foundations, confident communication and skills for the future.",
  },
  howLearning: {
    title: "How Learning Takes Shape",
    items: [
      {
        title: "Guided practice",
        copy: "Opportunities to try, receive feedback and improve.",
      },
      {
        title: "A suitable starting point",
        copy: "Guidance informed by the learner’s age, interests, abilities and goals.",
      },
      {
        title: "Purposeful application",
        copy: "Activities that connect learning with presentations, school tasks and practical projects.",
      },
    ],
  },
  opportunities2027: {
    title: "New Learning Opportunities for 2027",
    supporting:
      "Speech Academy Asia Upper Thomson and M & A Education have prepared an expanded programme range for 2027. Explore the pathways and speak with our team about upcoming availability.",
    cta: {
      label: "Explore the 2027 Programme Range",
      href: "/our-programmes#launching-2027",
    },
    badge: "Launching January 2027",
  },
  insideOurWorld: {
    title: "Inside Our World",
    supporting:
      "Get to know the people, experiences and ideas behind our learning community.",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "The Inside Story", href: "/the-inside-story" },
      { label: "Through Our Lens", href: "/through-our-lens" },
    ],
  },
  beginJourney: {
    title: "Begin Your Learning Journey",
    supporting:
      "Not sure where to begin? Share a little about the learner and your goals. Our team will help you explore a suitable programme.",
    ctaLabel: "Speak With Our Team",
  },
} as const;

/** Shared with /our-programmes so homepage pathway cards stay aligned. */
export const programmeCategories = sharedProgrammeCategories;

const LIVE_CDN =
  "https://cdn.prod.website-files.com/68cbab419f39b47b759dffc4";
const LENS_CDN =
  "https://cdn.prod.website-files.com/68cbab439f39b47b759e0048";

/** Live-site gap-fill: brief requires authentic learning photography but no asset URLs. */
export const homepageImages = {
  hero: {
    src: `${LIVE_CDN}/6ae98b6ab2dc6ef3c23912aa_WhatsApp%20Image%202026-11-03%20at%203.19.46%20PM.jpeg`,
    alt: "Year-End Holiday Adventures 2026 — Creative Writing Young Author’s Studio and Silat Discovery Programme at Upper Thomson",
  },
  candid: {
    src: `${LIVE_CDN}/6a3b76d0f238a1b414f73001_Discover%20Out%20Story.webp`,
    alt: "Candid learning moment in the Upper Thomson classroom",
  },
  storyThumbs: [
    {
      src: `${LENS_CDN}/6ae05f8c2cd0d0e4b6bb3697_Independence%20Day%20Dance.jpg`,
      alt: "Centre celebration and performance moment",
      href: "/through-our-lens",
      label: "Through Our Lens",
    },
    {
      src: `${LENS_CDN}/6ae060004f444a427b3ff644_June%20Showcase%202026_Thumbnail.jpg`,
      alt: "Student showcase presentation on stage",
      href: "/through-our-lens",
      label: "Latest Highlights",
    },
    {
      src: `${LENS_CDN}/6ad9c4dc3dcda66bd5306ca4_Joyful%20Classroom%20Presentation.png`,
      alt: "Classroom presentation featured in centre newsletters",
      href: "/the-inside-story",
      label: "The Inside Story",
    },
  ],
} as const;

export const holidayBanner = {
  enabledKey: "holidayProgrammesEnabled" as const,
  label: "Holiday Programmes are open — explore current dates and enquire today.",
  href: "/holiday-programmes",
};
