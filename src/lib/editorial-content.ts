/**
 * Direction A presentation data: imagery and frame shapes per programme
 * pathway. Real programme names/ages come from lib/programmes; body copy is
 * lorem ipsum until final content arrives.
 */

import {
  getProgrammesByCategory,
  programmeCategories,
  type ProgrammeCategoryId,
  type ProgrammeRecord,
} from "@/lib/programmes";

type Visual = {
  audience: string;
  /** Tailwind object-position for tight crops. */
  position?: string;
  image: { src: string; alt: string };
};

export const categoryVisuals: Record<ProgrammeCategoryId, Visual> = {
  "little-explorers": {
    audience: "18 months – 7 years",
    image: {
      src: "/images/site/discover-our-story-3.webp",
      alt: "Young children in a guided early learning activity",
    },
  },
  "confident-communicators": {
    audience: "Ages 6 – 19",
    image: {
      src: "/images/site/discover-our-story-2.webp",
      alt: "Students presenting at the June showcase",
    },
  },
  "academic-growth": {
    audience: "Primary – Junior College",
    image: {
      src: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg",
      alt: "An educator explaining an idea at the whiteboard",
    },
  },
  "talent-milestones": {
    audience: "Primary 1 and up",
    position: "object-[50%_20%]",
    image: {
      src: "/images/site/vibrant-left.webp",
      alt: "Two learners on stage with their speaking trophies",
    },
  },
  "future-skills": {
    audience: "Ages 7 – adult",
    position: "object-[50%_45%]",
    image: {
      src: "/images/site/vibrant-journey-bottom-right.webp",
      alt: "Learners posing with their notes before a showcase",
    },
  },
};

/**
 * Page photography per programme. The records in lib/programmes share a few
 * poster-style images (still used for structured data); these candid photos
 * keep neighbouring pages and cards from repeating.
 */
const PHOTOS = {
  trophies: {
    src: "/images/site/vibrant-left.webp",
    alt: "Two learners on stage with their speaking trophies",
  },
  mentor: {
    src: "/images/site/vibrant-journey-left.webp",
    alt: "An educator coaching learners side by side",
  },
  backstage: {
    src: "/images/site/vibrant-journey-bottom-left-resized.webp",
    alt: "Two young learners sharing a script",
  },
  bench: {
    src: "/images/site/discover-our-story-3.webp",
    alt: "A row of smiling learners waiting for their turn",
  },
  stage: {
    src: "/images/site/discover-our-story-2.webp",
    alt: "Students presenting at the June showcase",
  },
  microphone: {
    src: "/images/site/confident-classroom-presentation.png",
    alt: "A student speaking into a microphone",
  },
  presenting: {
    src: "/images/site/joyful-classroom-presentation.png",
    alt: "A smiling learner presenting to the class",
  },
  deskwork: {
    src: "/images/site/collaborative-classroom-learning-duo.png",
    alt: "Two learners working through a book together",
  },
  whiteboard: {
    src: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg",
    alt: "An educator explaining an idea at the whiteboard",
  },
  boardwork: {
    src: "/images/site/whatsapp-image-2026-10-21-at-1-06-42-pm-1.jpeg",
    alt: "A learner writing on the whiteboard in front of the class",
  },
  listening: {
    src: "/images/site/whatsapp-image-2026-10-21-at-1-06-53-pm-1.jpeg",
    alt: "Three learners listening during a class discussion",
  },
  conversation: {
    src: "/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg",
    alt: "Two learners practising a conversation",
  },
  seminar: {
    src: "/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg",
    alt: "A learner presenting to classmates around the room",
  },
  notes: {
    src: "/images/site/vibrant-journey-bottom-right.webp",
    alt: "Learners posing with their notes before a showcase",
  },
} as const;

const programmePhotos: Record<string, Visual["image"]> = {
  playgroup: PHOTOS.backstage,
  "6sense-mandarin": PHOTOS.bench,
  "junior-literacy": PHOTOS.presenting,
  "p1-preparatory": PHOTOS.deskwork,
  "public-speaking-english-junior": PHOTOS.presenting,
  "public-speaking-english-intermediate": PHOTOS.microphone,
  "public-speaking-english-advanced": PHOTOS.stage,
  "public-speaking-young-adults": PHOTOS.whiteboard,
  "public-speaking-chinese": PHOTOS.conversation,
  "academic-enrichment-subject-coaching": PHOTOS.boardwork,
  "psle-secondary-english-oral": PHOTOS.listening,
  "dsa-coaching-primary": PHOTOS.trophies,
  "dsa-coaching-secondary": PHOTOS.mentor,
  "trinity-communication-skills": PHOTOS.seminar,
  "national-youth-orator-championship": PHOTOS.stage,
  "futureready-leaders": PHOTOS.notes,
  "marketing-minds": PHOTOS.whiteboard,
};

/** Photo shown on a programme's page and cards. */
export function getProgrammePhoto(programme: ProgrammeRecord): Visual["image"] {
  return programmePhotos[programme.slug] ?? programme.image;
}

/** Frame shapes cycled across cards so a page feels hand-arranged. */
export const frameShapes = [
  "rounded-[32px] rounded-tr-[160px]",
  "pebble-arch",
  "rounded-[32px] rounded-bl-[160px]",
  "rounded-[160px_32px_160px_32px]",
] as const;

/** Compact age labels; the full `suitableFor` text stays on each programme page. */
const shortAges: Record<string, string> = {
  playgroup: "18 months – 2 years",
  "6sense-mandarin": "18 months – 7 years",
  "junior-literacy": "Ages 2 – 6",
  "p1-preparatory": "Ages 5 – 6",
  "public-speaking-english-junior": "Age 6",
  "public-speaking-english-intermediate": "Ages 7 – 12",
  "public-speaking-english-advanced": "Ages 13 – 16",
  "public-speaking-young-adults": "Ages 17 – 19",
  "public-speaking-chinese": "Ages 7 – 16",
  "academic-enrichment-subject-coaching": "Primary – Junior College",
  "psle-secondary-english-oral": "Ages 9 – 16",
  "dsa-coaching-primary": "Primary 5 – 6",
  "dsa-coaching-secondary": "Secondary 3 – 4",
  "trinity-communication-skills": "Ages 7 and up",
  "national-youth-orator-championship": "Primary 1 and up",
  "futureready-leaders": "Ages 7 – 16",
  "marketing-minds": "Ages 13 – adult",
};

/** Pathways with every programme in them, for the homepage directory. */
export function getPathwayCards() {
  return programmeCategories.map((category) => ({
    id: category.id,
    title: category.title,
    href: `/our-programmes#${category.id}`,
    programmes: getProgrammesByCategory(category.id).map((programme) => ({
      slug: programme.slug,
      // "Marketing Minds: Branding, …" reads better here without its subtitle.
      name: programme.title.split(":")[0],
      ages: shortAges[programme.slug] ?? programme.suitableFor,
      image: getProgrammePhoto(programme),
    })),
    ...categoryVisuals[category.id],
  }));
}

export type PathwayCard = ReturnType<typeof getPathwayCards>[number];
