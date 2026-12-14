/**
 * Direction A presentation data: imagery and frame shapes per programme
 * pathway. Real programme names/ages come from lib/programmes; body copy is
 * lorem ipsum until final content arrives.
 */

import {
  getProgrammesByCategory,
  programmeCategories,
  type ProgrammeCategoryId,
} from "@/lib/programmes";

type Visual = {
  audience: string;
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
    audience: "Ages 5 – adult",
    image: {
      src: "/images/site/discover-our-story-2.webp",
      alt: "Students presenting at the June showcase",
    },
  },
  "academic-growth": {
    audience: "Primary & secondary",
    image: {
      src: "/images/site/discover-out-story.webp",
      alt: "Learners working with an educator",
    },
  },
  "talent-milestones": {
    audience: "Milestone preparation",
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "A student speaking on stage at a showcase",
    },
  },
  "future-skills": {
    audience: "Teens & adults",
    image: {
      src: "/images/site/vibrant-journey-bottom-right.webp",
      alt: "Learners collaborating on a project",
    },
  },
};

/** Frame shapes cycled across cards so the rail feels hand-arranged. */
export const frameShapes = [
  "rounded-[32px] rounded-tr-[160px]",
  "rounded-[999px_999px_32px_32px]",
  "rounded-[32px] rounded-bl-[160px]",
  "rounded-[160px_32px_160px_32px]",
] as const;

export function getPathwayCards() {
  return programmeCategories.map((category, index) => ({
    id: category.id,
    title: category.title,
    href: `/our-programmes#${category.id}`,
    count: getProgrammesByCategory(category.id).length,
    shape: frameShapes[index % frameShapes.length],
    ...categoryVisuals[category.id],
  }));
}

export type PathwayCard = ReturnType<typeof getPathwayCards>[number];
