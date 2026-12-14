/**
 * Direction C presentation data: per-pathway tints, imagery and short labels,
 * plus placeholder copy while final content is being written.
 * Programme records (and their JSON-LD images) stay in lib/programmes.ts.
 */

import type { ProgrammeCategoryId, ProgrammeRecord } from "@/lib/programmes";

export type PathwayTheme = {
  /** Tile background */
  bg: string;
  /** Text on the tile */
  fg: string;
  /** Muted text on the tile */
  fgSoft: string;
  /** Sticker / chip background on the tile */
  chip: string;
  chipFg: string;
  /** Short age range for stickers */
  ages: string;
  image: { src: string; alt: string };
};

/** Every pathway gets its own tint of the one brand red. */
export const pathwayThemes: Record<ProgrammeCategoryId, PathwayTheme> = {
  "little-explorers": {
    bg: "#ffe1e6",
    fg: "#7e0d24",
    fgSoft: "rgb(126 13 36 / 0.78)",
    chip: "#ffffff",
    chipFg: "#7e0d24",
    ages: "18 months to 7",
    image: {
      src: "/images/site/vibrant-journey-bottom-left-resized.webp",
      alt: "Two young learners smiling during a class activity",
    },
  },
  "confident-communicators": {
    bg: "#b51232",
    fg: "#ffffff",
    fgSoft: "rgb(255 255 255 / 0.84)",
    chip: "#ffffff",
    chipFg: "#b51232",
    ages: "Ages 6 to 19",
    image: {
      src: "/images/site/joyful-classroom-presentation.png",
      alt: "A student smiling while presenting to his class",
    },
  },
  "academic-growth": {
    bg: "#f6c3cc",
    fg: "#5e0a1b",
    fgSoft: "rgb(94 10 27 / 0.8)",
    chip: "#ffffff",
    chipFg: "#7e0d24",
    ages: "Primary to JC",
    image: {
      src: "/images/site/collaborative-classroom-learning-duo.png",
      alt: "Two students reading and working together",
    },
  },
  "talent-milestones": {
    bg: "#7e0d24",
    fg: "#ffffff",
    fgSoft: "rgb(255 225 230 / 0.86)",
    chip: "#ffe1e6",
    chipFg: "#7e0d24",
    ages: "Ages 7 and up",
    image: {
      src: "/images/site/vibrant-journey-left.webp",
      alt: "An educator coaching two students",
    },
  },
  "future-skills": {
    bg: "#e8768a",
    fg: "#4a0815",
    fgSoft: "rgb(74 8 21 / 0.82)",
    chip: "#ffffff",
    chipFg: "#7e0d24",
    ages: "Ages 7 to adult",
    image: {
      src: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg",
      alt: "An educator leading a whiteboard discussion",
    },
  },
};

/** Authentic classroom photos rotated across programme cards (flyers avoided). */
const programmeImages: Record<string, string> = {
  playgroup: "/images/site/vibrant-journey-bottom-left-resized.webp",
  "6sense-mandarin": "/images/site/discover-our-story-3.webp",
  "junior-literacy": "/images/site/whatsapp-image-2026-10-21-at-1-06-53-pm-1.jpeg",
  "p1-preparatory": "/images/site/whatsapp-image-2026-10-21-at-1-06-42-pm-1.jpeg",
  "public-speaking-english-junior": "/images/site/joyful-classroom-presentation.png",
  "public-speaking-english-intermediate": "/images/site/confident-classroom-presentation.png",
  "public-speaking-english-advanced": "/images/site/discover-our-story-2.webp",
  "public-speaking-young-adults": "/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg",
  "public-speaking-chinese": "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm-2.jpeg",
  "academic-enrichment-subject-coaching": "/images/site/collaborative-classroom-learning-duo.png",
  "psle-secondary-english-oral": "/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg",
  "dsa-coaching-primary": "/images/site/vibrant-journey-bottom-right.webp",
  "dsa-coaching-secondary": "/images/site/whatsapp-image-2026-10-21-at-1-06-48-pm-1.jpeg",
  "trinity-communication-skills": "/images/site/vibrant-journey-left.webp",
  "national-youth-orator-championship": "/images/site/vibrant-left.webp",
  "futureready-leaders": "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg",
  "marketing-minds": "/images/site/whatsapp-image-2026-10-21-at-1-06-49-pm.jpeg",
};

const shortAges: Record<string, string> = {
  playgroup: "18 months to 2",
  "6sense-mandarin": "18 months to 7",
  "junior-literacy": "Ages 2 to 6",
  "p1-preparatory": "Ages 5 to 6",
  "public-speaking-english-junior": "Age 6",
  "public-speaking-english-intermediate": "Ages 7 to 12",
  "public-speaking-english-advanced": "Ages 13 to 16",
  "public-speaking-young-adults": "Ages 17 to 19",
  "public-speaking-chinese": "Ages 7 to 16",
  "academic-enrichment-subject-coaching": "Primary to JC",
  "psle-secondary-english-oral": "Ages 9 to 16",
  "dsa-coaching-primary": "Primary 5 to 6",
  "dsa-coaching-secondary": "Secondary 3 to 4",
  "trinity-communication-skills": "Ages 7 and up",
  "national-youth-orator-championship": "Primary 1 and up",
  "futureready-leaders": "Ages 7 to 16",
  "marketing-minds": "Ages 13 and up",
};

export function programmeVisual(programme: ProgrammeRecord) {
  const [name, subtitle] = programme.title.split(/:\s*/);
  return {
    image: programmeImages[programme.slug] ?? programme.image.src,
    ages: shortAges[programme.slug] ?? programme.suitableFor,
    name,
    subtitle: subtitle ?? null,
  };
}

/* ——— Placeholder copy (final content to come from the client) ——— */

export const lorem = {
  short: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  medium:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  long: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  card: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
  list: [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    "Sed do eiusmod tempor incididunt ut labore et dolore.",
    "Ut enim ad minim veniam, quis nostrud exercitation.",
    "Duis aute irure dolor in reprehenderit in voluptate.",
    "Excepteur sint occaecat cupidatat non proident.",
    "Sunt in culpa qui officia deserunt mollit anim.",
    "Nemo enim ipsam voluptatem quia voluptas sit.",
    "Neque porro quisquam est qui dolorem ipsum.",
  ],
};

/** Placeholder list with the same length as the real one. */
export function loremList(count: number) {
  return Array.from({ length: count }, (_, i) => lorem.list[i % lorem.list.length]);
}
