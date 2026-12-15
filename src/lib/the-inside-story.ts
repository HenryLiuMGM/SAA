/**
 * The Inside Story newsletter editions — structure follows Website Revamp Brief R1 §16.
 * Titles, dates, excerpts and cover images filled from the live centre site
 * where the brief does not supply edition-level content.
 */

export const insideStoryPageCopy = {
  title: "The Inside Story",
  description:
    "Ever wonder what has been happening at the centre? Step inside for classroom highlights, student experiences, programme updates and the latest stories from Speech Academy Asia Upper Thomson.",
  supporting:
    "Newsletters, holiday programme highlights and centre news from Speech Academy Asia Upper Thomson, with the latest edition always at the top.",
} as const;

export type NewsletterEdition = {
  id: string;
  title: string;
  dateLabel: string;
  /** ISO-ish sort key YYYY-MM for archive ordering */
  sortKey: string;
  excerpt: string;
  coverSrc: string;
  coverAlt: string;
  isCurrent: boolean;
  /** Two photos shown inside the edition. */
  photos: readonly { src: string; alt: string }[];
  /** Opening line beside the story. */
  lead: string;
  /** Story text. Only events we have a record of (see through-our-lens.ts). */
  sections: readonly { heading?: string; body: string }[];
};

export const newsletterEditions: NewsletterEdition[] = [
  {
    id: "sep-2026",
    title: "September 2026 Newsletter",
    dateLabel: "Sep 2026",
    sortKey: "2026-09",
    excerpt:
      "A special edition featuring our September Holiday Workshops, student experiences and what's next at the centre.",
    lead: "Our learners picked up the microphone and ran the show.",
    sections: [
      {
        body: "This edition looks back at our September Holiday Workshops, with student experiences and a look at what’s next at the centre.",
      },
      {
        heading: "Students On Air",
        body: "Student emcees, a junior reporter and a radio DJ took to the camera to introduce our creative writing and Silat sessions.",
      },
      {
        heading: "A National Day dance",
        body: "In August, students danced together at the Upper Thomson centre to celebrate National Day.",
      },
    ],
    coverSrc: "/images/site/discover-our-story-2.webp",
    coverAlt: "Students presenting on stage at a centre showcase",
    isCurrent: true,
    photos: [
      { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg", alt: "A learner presenting to classmates around the room" },
      { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-42-pm-1.jpeg", alt: "A learner writing on the whiteboard in front of the class" },
    ],
  },
  {
    id: "jul-2026",
    title: "June Holidays: Chatter Champs & Wonders of Reading",
    dateLabel: "Jul 2026",
    sortKey: "2026-07",
    excerpt:
      "Two programmes. Six days of learning, expression and confident speaking.",
    lead: "Two programmes, six days and plenty of chances to speak up.",
    sections: [
      {
        body: "Chatter Champs and Wonders of Reading ran over the June holidays. Across six days, learners read, expressed their ideas and practised speaking with confidence.",
      },
      {
        heading: "Voices in Action",
        body: "June also brought our showcase, with students performing for parents and judges. Debaters argued over whether homework should be banned, young reporters delivered a news segment, and storytellers performed The Lost Backpack.",
      },
    ],
    coverSrc: "/images/site/discover-our-story-3.webp",
    coverAlt: "A row of smiling learners waiting for their turn",
    isCurrent: false,
    photos: [
      { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-53-pm-1.jpeg", alt: "Three learners listening during a class discussion" },
      { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg", alt: "Two learners practising a conversation" },
    ],
  },
  {
    id: "mar-2026",
    title: "Passage of Hope",
    dateLabel: "Mar 2026",
    sortKey: "2026-03",
    excerpt:
      "Celebrating our students' growth, recent activities and highlights from the term.",
    lead: "A look back at the term, and at how our students have grown.",
    sections: [
      {
        body: "For more of our students in action, from classroom practice to the June showcase, visit our gallery.",
      },
    ],
    coverSrc: "/images/site/vibrant-left.webp",
    coverAlt: "Two learners on stage with their speaking trophies",
    isCurrent: false,
    photos: [
      { src: "/images/site/vibrant-journey-bottom-right.webp", alt: "Learners posing with their notes before a showcase" },
      { src: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg", alt: "An educator explaining an idea at the whiteboard" },
    ],
  },
];

export function getCurrentEdition(
  editions: NewsletterEdition[] = newsletterEditions,
): NewsletterEdition | undefined {
  return (
    editions.find((edition) => edition.isCurrent) ??
    [...editions].sort((a, b) => b.sortKey.localeCompare(a.sortKey))[0]
  );
}

export function getArchiveEditions(
  editions: NewsletterEdition[] = newsletterEditions,
): NewsletterEdition[] {
  const current = getCurrentEdition(editions);
  return editions
    .filter((edition) => edition.id !== current?.id)
    .sort((a, b) => b.sortKey.localeCompare(a.sortKey));
}

export function getEdition(id: string): NewsletterEdition | undefined {
  return newsletterEditions.find((edition) => edition.id === id);
}

export function editionHref(edition: NewsletterEdition): string {
  return `/the-inside-story/${edition.id}`;
}
