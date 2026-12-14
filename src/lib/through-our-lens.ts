/**
 * Through Our Lens media — structure follows Website Revamp Brief R1 §16.
 * Copy, YouTube URLs and image assets filled from the live centre site
 * where the brief does not supply edition-level content.
 */

export const lensPageCopy = {
  title: "Through Our Lens",
  description:
    "Pull up a chair and see learning in action. From storytelling and debate to student-led presentations and centre celebrations, these are the moments that bring Speech Academy Asia Upper Thomson to life.",
  supporting:
    "Stay connected with what's happening at our centre, from classroom highlights and student achievements to upcoming programmes and special events.",
} as const;

export const lensCategories = [
  { id: "all", label: "All" },
  { id: "highlights", label: "Highlights" },
  { id: "showcase", label: "Showcase" },
  { id: "classroom", label: "Classroom" },
] as const;

export type LensCategoryId = (typeof lensCategories)[number]["id"];

export type LensMediaItem = {
  id: string;
  type: "photo" | "video";
  category: Exclude<LensCategoryId, "all">;
  title: string;
  dateLabel: string;
  caption: string;
  /** Poster / thumbnail image */
  imageSrc: string;
  imageAlt: string;
  /** YouTube watch or shorts URL — videos only */
  videoUrl?: string;
  youtubeId?: string;
  featured?: boolean;
};

/** Full-size poster; unlike hqdefault it has no black bars. */
export function getYoutubePoster(id: string) {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

export const lensMediaItems: LensMediaItem[] = [
  {
    id: "students-on-air-sep-2026",
    type: "video",
    category: "highlights",
    title: "Students On Air",
    dateLabel: "Sep 2026",
    caption:
      "Student emcees, a junior reporter and a radio DJ introduce creative writing and Silat sessions on camera.",
    imageSrc: getYoutubePoster("24_cmrLDiR4"),
    imageAlt: "Students hosting an on-air holiday programme segment",
    videoUrl: "https://www.youtube.com/watch?v=24_cmrLDiR4",
    youtubeId: "24_cmrLDiR4",
  },
  {
    id: "national-day-aug-2026",
    type: "video",
    category: "highlights",
    title: "Happy National Day, Singapore!",
    dateLabel: "Aug 2026",
    caption:
      "Students dance together to celebrate National Day at the Upper Thomson centre.",
    imageSrc: "/images/site/independence-day-dance.jpg",
    imageAlt: "Students dancing during a National Day celebration",
    videoUrl: "https://www.youtube.com/watch?v=VtnWYdGDMkM",
    youtubeId: "VtnWYdGDMkM",
    featured: true,
  },
  {
    id: "voices-debate-jun-2026",
    type: "video",
    category: "showcase",
    title: "Voices in Action: Debate",
    dateLabel: "Jun 2026",
    caption:
      "A live debate at the June showcase on whether homework should be banned, presented before parents, teachers and judges.",
    imageSrc: "/images/site/thumbnail-debate-4.png",
    imageAlt: "Students presenting debate points on stage",
    videoUrl: "https://www.youtube.com/shorts/OWnoSNIUfJE",
    youtubeId: "OWnoSNIUfJE",
  },
  {
    id: "voices-reporter-jun-2026",
    type: "video",
    category: "showcase",
    title: "Voices in Action: Reporter",
    dateLabel: "Jun 2026",
    caption:
      "Young reporters deliver a news segment at the June showcase with focus, expression and confidence.",
    imageSrc: "/images/site/june-showcase-2026-thumbnail.jpg",
    imageAlt: "Young reporters presenting a news segment on stage",
    videoUrl: "https://www.youtube.com/shorts/ZNwf-US7xcc",
    youtubeId: "ZNwf-US7xcc",
  },
  {
    id: "voices-storytelling-jun-2026",
    type: "video",
    category: "showcase",
    title: "Voices in Action: Storytelling",
    dateLabel: "Jun 2026",
    caption:
      "Storytellers perform The Lost Backpack for parents and judges at the June showcase.",
    imageSrc: "/images/site/upp-cover-reel.png",
    imageAlt: "Students performing a storytelling piece on stage",
    videoUrl: "https://www.youtube.com/shorts/Nf2qtiVwpgQ",
    youtubeId: "Nf2qtiVwpgQ",
  },
  {
    id: "classroom-01",
    type: "photo",
    category: "classroom",
    title: "Classroom practice",
    dateLabel: "Classroom Moments",
    caption: "Guided classroom practice during a centre learning session.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-42-pm-1.jpeg",
    imageAlt: "Learners practising together in a classroom session",
  },
  {
    id: "classroom-02",
    type: "photo",
    category: "classroom",
    title: "Group discussion",
    dateLabel: "Classroom Moments",
    caption: "Small-group discussion and collaborative classroom work.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-50-pm-2.jpeg",
    imageAlt: "Learners collaborating during a classroom discussion",
  },
  {
    id: "classroom-03",
    type: "photo",
    category: "classroom",
    title: "Presentation practice",
    dateLabel: "Classroom Moments",
    caption: "Presentation practice in a supportive classroom setting.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm.jpeg",
    imageAlt: "Learner presenting ideas during class",
  },
  {
    id: "classroom-04",
    type: "photo",
    category: "classroom",
    title: "Centre activity",
    dateLabel: "Classroom Moments",
    caption: "Centre activity capturing everyday learning energy.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-53-pm-1.jpeg",
    imageAlt: "Learners taking part in a centre activity",
  },
  {
    id: "classroom-05",
    type: "photo",
    category: "classroom",
    title: "Speaking practice",
    dateLabel: "Classroom Moments",
    caption: "Speaking practice with peers and educators.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-45-pm-2.jpeg",
    imageAlt: "Learners practising speaking skills together",
  },
  {
    id: "classroom-06",
    type: "photo",
    category: "classroom",
    title: "Project moment",
    dateLabel: "Classroom Moments",
    caption: "Project work and hands-on classroom exploration.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-49-pm.jpeg",
    imageAlt: "Learners working on a classroom project",
  },
  {
    id: "classroom-07",
    type: "photo",
    category: "classroom",
    title: "Performance rehearsal",
    dateLabel: "Classroom Moments",
    caption: "Rehearsal energy ahead of a centre performance moment.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-48-pm-1.jpeg",
    imageAlt: "Learners rehearsing for a centre performance",
  },
  {
    id: "classroom-08",
    type: "photo",
    category: "classroom",
    title: "Learning together",
    dateLabel: "Classroom Moments",
    caption: "Everyday learning moments across the Upper Thomson centre.",
    imageSrc: "/images/site/whatsapp-image-2026-10-21-at-1-06-47-pm-1.jpeg",
    imageAlt: "Learners and educators sharing a classroom moment",
  },
];

export const LENS_INITIAL_VISIBLE = 8;

export function filterLensMedia(
  category: LensCategoryId,
  items: LensMediaItem[] = lensMediaItems,
): LensMediaItem[] {
  if (category === "all") return items;
  return items.filter((item) => item.category === category);
}

export function getFeaturedLensItem(
  items: LensMediaItem[] = lensMediaItems,
): LensMediaItem | undefined {
  return items.find((item) => item.featured);
}

export function getYoutubeEmbedSrc(youtubeId: string) {
  return `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`;
}
