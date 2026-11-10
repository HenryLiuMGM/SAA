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

const CDN = "https://cdn.prod.website-files.com/68cbab439f39b47b759e0048";

function youtubePoster(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export const lensMediaItems: LensMediaItem[] = [
  {
    id: "students-on-air-sep-2026",
    type: "video",
    category: "highlights",
    title: "Students On Air · September Holidays 2026",
    dateLabel: "Sep 2026",
    caption:
      "Holiday programme highlight — student emcees, a junior reporter and a radio DJ introduce creative writing and Silat sessions on camera.",
    imageSrc: youtubePoster("24_cmrLDiR4"),
    imageAlt: "Students hosting an on-air holiday programme segment",
    videoUrl: "https://www.youtube.com/watch?v=24_cmrLDiR4",
    youtubeId: "24_cmrLDiR4",
  },
  {
    id: "national-day-aug-2026",
    type: "video",
    category: "highlights",
    title: "Happy National Day, Singapore! · August 2026",
    dateLabel: "Aug 2026",
    caption:
      "Featured event — National Day celebration with students dancing together at the Upper Thomson centre.",
    imageSrc: `${CDN}/6ae05f8c2cd0d0e4b6bb3697_Independence%20Day%20Dance.jpg`,
    imageAlt: "Students dancing during a National Day celebration",
    videoUrl: "https://www.youtube.com/watch?v=VtnWYdGDMkM",
    youtubeId: "VtnWYdGDMkM",
    featured: true,
  },
  {
    id: "voices-debate-jun-2026",
    type: "video",
    category: "showcase",
    title: "Voices in Action · Debate",
    dateLabel: "Jun 2026",
    caption:
      "June showcase — live debate on whether homework should be banned, presented before parents, teachers and judges.",
    imageSrc: `${CDN}/6ae0602ff1a850b6ba818a5f_thumbnail%20(debate)%204.png`,
    imageAlt: "Students presenting debate points on stage",
    videoUrl: "https://www.youtube.com/shorts/OWnoSNIUfJE",
    youtubeId: "OWnoSNIUfJE",
  },
  {
    id: "voices-reporter-jun-2026",
    type: "video",
    category: "showcase",
    title: "Voices in Action · Reporter",
    dateLabel: "Jun 2026",
    caption:
      "June showcase — young reporters deliver a news segment with focus, expression and confidence.",
    imageSrc: `${CDN}/6ae060004f444a427b3ff644_June%20Showcase%202026_Thumbnail.jpg`,
    imageAlt: "Young reporters presenting a news segment on stage",
    videoUrl: "https://www.youtube.com/shorts/ZNwf-US7xcc",
    youtubeId: "ZNwf-US7xcc",
  },
  {
    id: "voices-storytelling-jun-2026",
    type: "video",
    category: "showcase",
    title: "Voices in Action · Storytelling",
    dateLabel: "Jun 2026",
    caption:
      "June showcase — storytellers perform The Lost Backpack for parents and judges.",
    imageSrc: `${CDN}/6ae05fe9666accf5392666d7_UPP%20Cover%20Reel.png`,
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
    imageSrc: `${CDN}/6ae01b2418991563f67c0eee_WhatsApp%20Image%202026-10-21%20at%201.06.42%20PM%20(1).jpeg`,
    imageAlt: "Learners practising together in a classroom session",
  },
  {
    id: "classroom-02",
    type: "photo",
    category: "classroom",
    title: "Group discussion",
    dateLabel: "Classroom Moments",
    caption: "Small-group discussion and collaborative classroom work.",
    imageSrc: `${CDN}/6ae01b09608ccaf5f5ccc98d_WhatsApp%20Image%202026-10-21%20at%201.06.50%20PM%20(2).jpeg`,
    imageAlt: "Learners collaborating during a classroom discussion",
  },
  {
    id: "classroom-03",
    type: "photo",
    category: "classroom",
    title: "Presentation practice",
    dateLabel: "Classroom Moments",
    caption: "Presentation practice in a supportive classroom setting.",
    imageSrc: `${CDN}/6ae01ae807c33e02869cbc4b_WhatsApp%20Image%202026-10-21%20at%201.06.45%20PM.jpeg`,
    imageAlt: "Learner presenting ideas during class",
  },
  {
    id: "classroom-04",
    type: "photo",
    category: "classroom",
    title: "Centre activity",
    dateLabel: "Classroom Moments",
    caption: "Centre activity capturing everyday learning energy.",
    imageSrc: `${CDN}/6ae01ad54edd1f69c9ec33dd_WhatsApp%20Image%202026-10-21%20at%201.06.53%20PM%20(1).jpeg`,
    imageAlt: "Learners taking part in a centre activity",
  },
  {
    id: "classroom-05",
    type: "photo",
    category: "classroom",
    title: "Speaking practice",
    dateLabel: "Classroom Moments",
    caption: "Speaking practice with peers and educators.",
    imageSrc: `${CDN}/6ae01abefc6d6049f6f4a059_WhatsApp%20Image%202026-10-21%20at%201.06.45%20PM%20(2).jpeg`,
    imageAlt: "Learners practising speaking skills together",
  },
  {
    id: "classroom-06",
    type: "photo",
    category: "classroom",
    title: "Project moment",
    dateLabel: "Classroom Moments",
    caption: "Project work and hands-on classroom exploration.",
    imageSrc: `${CDN}/6ae01aa1fa8dde5348e4d1da_WhatsApp%20Image%202026-10-21%20at%201.06.49%20PM.jpeg`,
    imageAlt: "Learners working on a classroom project",
  },
  {
    id: "classroom-07",
    type: "photo",
    category: "classroom",
    title: "Performance rehearsal",
    dateLabel: "Classroom Moments",
    caption: "Rehearsal energy ahead of a centre performance moment.",
    imageSrc: `${CDN}/6ae01a77733cd32d89a50627_WhatsApp%20Image%202026-10-21%20at%201.06.48%20PM%20(1).jpeg`,
    imageAlt: "Learners rehearsing for a centre performance",
  },
  {
    id: "classroom-08",
    type: "photo",
    category: "classroom",
    title: "Learning together",
    dateLabel: "Classroom Moments",
    caption: "Everyday learning moments across the Upper Thomson centre.",
    imageSrc: `${CDN}/6ae019c95049f7585ebbb124_WhatsApp%20Image%202026-10-21%20at%201.06.47%20PM%20(1).jpeg`,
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
