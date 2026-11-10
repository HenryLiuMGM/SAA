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

export type NewsletterEditionStatus = "available" | "coming-soon";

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
  status: NewsletterEditionStatus;
  /** Webpage or story URL when published */
  href?: string;
  /** PDF download when offered — label clearly as PDF in UI */
  pdfHref?: string;
};

const CDN = "https://cdn.prod.website-files.com/68cbab439f39b47b759e0048";

export const newsletterEditions: NewsletterEdition[] = [
  {
    id: "sep-2026",
    title: "September 2026 Newsletter",
    dateLabel: "Sep 2026",
    sortKey: "2026-09",
    excerpt:
      "A special edition featuring our September Holiday Workshops, student experiences and what's next at the centre.",
    coverSrc: `${CDN}/6ad9c4dc3dcda66bd5306ca4_Joyful%20Classroom%20Presentation.png`,
    coverAlt: "Classroom presentation moment illustrating the September newsletter",
    isCurrent: true,
    status: "coming-soon",
  },
  {
    id: "jul-2026",
    title: "June Holidays: Chatter Champs & Wonders of Reading",
    dateLabel: "Jul 2026",
    sortKey: "2026-07",
    excerpt:
      "Two programmes. Six days of learning, expression and confident speaking.",
    coverSrc: `${CDN}/6ad9c1943e55a1ef4db41e95_Collaborative%20Classroom%20Learning%20Duo.png`,
    coverAlt: "Collaborative classroom learning for the June holidays edition",
    isCurrent: false,
    status: "coming-soon",
  },
  {
    id: "mar-2026",
    title: "Passage of Hope",
    dateLabel: "Mar 2026",
    sortKey: "2026-03",
    excerpt:
      "Celebrating our students' growth, recent activities and highlights from the term.",
    coverSrc: `${CDN}/6ad9c5cfc44d8a494049cc32_Confident%20Classroom%20Presentation.png`,
    coverAlt: "Confident classroom presentation for the Passage of Hope edition",
    isCurrent: false,
    status: "coming-soon",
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
