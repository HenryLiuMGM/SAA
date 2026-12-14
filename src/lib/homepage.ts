/**
 * Homepage content — Immersive Scroll V4 + Website Revamp Brief R1 §§4–5 / §14.
 */

import {
  getProgrammesByCategory,
  programmeCategories as sharedProgrammeCategories,
  type ProgrammeCategoryId,
} from "@/lib/programmes";

export const homepageCopy = {
  hero: {
    eyebrow: "Speech Academy Asia Upper Thomson + M & A Education",
    // SEO plan 2.1: keyword H1 (was "Learning That Builds Confidence and Possibility").
    titleBefore: "Public Speaking & ",
    titleEmphasis: "Confidence",
    titleAfter: " Classes for Kids in Upper Thomson",
    supporting:
      "Discover public speaking, early learning, academic support and future skills at Upper Thomson. Together with M & A Education, we help children, young people and adults explore a suitable next step in their learning journey.",
    primaryCta: { label: "Explore Our Programmes", href: "/#programmes" },
    secondaryCta: { label: "Speak With Our Team", href: "/#contact" },
    scrollCaption: "Scroll to experience our learning world",
    stickerTitle: "A place to grow",
    stickerSub: "Learning, expression and discovery",
    expandedEyebrow: "Find your learning pathway",
    expandedTitle: "Every learner has a voice worth developing.",
    expandedSupporting:
      "From playful first steps to confident communication and future-ready skills.",
    image: {
      src: "/images/site/vibrant-journey-left.webp",
      alt: "Students participating in a group learning activity at Speech Academy Asia Upper Thomson",
    },
  },
  pathways: {
    eyebrow: "01 / Our Programmes",
    title: "Find Your Learning Pathway",
    supporting:
      "Explore learning opportunities that build strong foundations, confident communication and skills for the future.",
    footLead: "Not sure which pathway is right?",
    footLinkLabel: "Speak With Our Team",
    footHref: "/#contact",
  },
  howLearning: {
    eyebrow: "02 / Our approach",
    titleBefore: "How Learning ",
    titleEmphasis: "Takes Shape.",
    supporting:
      "The learning journey develops through practice, thoughtful guidance and meaningful application.",
    scenes: [
      {
        label: "Guided practice",
        tag: "01 / THE LEARNING EXPERIENCE",
        title: "Guided practice",
        copy: "Opportunities to try, receive feedback and improve.",
        image: {
          src: "/images/site/vibrant-left.webp",
          alt: "Learners taking part in guided class activities",
        },
      },
      {
        label: "A suitable starting point",
        tag: "02 / THE LEARNING EXPERIENCE",
        title: "A suitable starting point",
        copy: "Guidance informed by the learner’s age, interests, abilities and goals.",
        image: {
          src: "/images/site/vibrant-journey-bottom-right.webp",
          alt: "A learner participating in a learning session",
        },
      },
      {
        label: "Purposeful application",
        tag: "03 / THE LEARNING EXPERIENCE",
        title: "Purposeful application",
        copy: "Activities that connect learning with presentations, school tasks and practical projects.",
        image: {
          src: "/images/site/vibrant-journey-left.webp",
          alt: "Learners practising communication and collaborative activities",
        },
      },
    ],
  },
  opportunities2027: {
    beforeEyebrow: "03 / Looking ahead",
    beforeHint: "SCROLL TO EXPLORE THE NEXT CHAPTER ↓",
    eyebrow: "New Learning Opportunities",
    title: "New Learning Opportunities for 2027.",
    supporting:
      "Speech Academy Asia Upper Thomson and M & A Education have prepared an expanded programme range for 2027. Explore the pathways and speak with our team about upcoming availability.",
    cta: {
      label: "Explore the 2027 Programme Range",
      href: "/#programmes",
    },
    note: "Upcoming programmes: Launching January 2027. Please enquire about individual start dates.",
    badge: "LEARN · COLLABORATE · CREATE",
    image: {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85",
      alt: "Illustrative collaborative project activity for teenagers and adults",
    },
  },
  insideOurWorld: {
    eyebrow: "04 / Our community",
    title: "Inside Our World",
    supporting:
      "Get to know the people, experiences and ideas behind our learning community.",
    cards: [
      {
        tag: "Our story",
        title: "About Us",
        linkLabel: "Discover our centre and collaboration",
        href: "/about-us",
        image: {
          src: "/images/site/discover-out-story.webp",
          alt: "Students smiling during a public speaking class",
        },
      },
      {
        tag: "Ideas & insights",
        title: "The Inside Story",
        linkLabel: "Discover the stories behind learning",
        href: "/the-inside-story",
        image: {
          src: "/images/site/discover-our-story-2.webp",
          alt: "An educator guiding students",
        },
      },
      {
        tag: "Life at our centre",
        title: "Through Our Lens",
        linkLabel: "See learning moments",
        href: "/through-our-lens",
        image: {
          src: "/images/site/vibrant-journey-bottom-right.webp",
          alt: "A moment of learning and participation",
        },
      },
    ],
  },
  gettingStarted: {
    eyebrow: "05 / Getting Started",
    title: "Begin Your Learning Journey",
    supporting:
      "Explore our programmes, speak with our team and find a suitable learning pathway for you or your child.",
    ctaLabel: "Speak With Our Team",
    ctaHref: "/#contact",
    guideNote: "Ask about a trial or assessment where an offer is confirmed.",
    footNote:
      "Our team at Speech Academy Asia Upper Thomson and M & A Education can help you explore the available options.",
    steps: [
      {
        step: "01",
        title: "Tell us about the learner",
        copy: "Share age, interests, current strengths and what you hope to develop.",
      },
      {
        step: "02",
        title: "Explore a suitable pathway",
        copy: "Discuss the programme, level and any relevant assessment or preparation goals.",
      },
      {
        step: "03",
        title: "Confirm the practical details",
        copy: "Check timetable, duration, availability, fees and current enrolment terms.",
      },
      {
        step: "04",
        title: "Begin the learning journey",
        copy: "Start with appropriate guidance and build through regular practice and feedback.",
      },
    ],
  },
  contact: {
    eyebrow: "06 / Contact Us",
    title: "Let's find the right next step.",
    supporting:
      "Not sure where to begin? Share a little about the learner and your goals. Our team will help you explore a suitable programme.",
    visitLabel: "Visit us at 215H Upper Thomson Road",
    reachLabel: "Reach our team",
    hoursLabel: "Opening hours",
    findLabel: "Find us",
    formTitle: "How can we help?",
    formDescription:
      "Share a few details and our team will help you explore a suitable programme.",
  },
} as const;

/** Shared with /our-programmes so homepage pathway cards stay aligned. */
export const programmeCategories = sharedProgrammeCategories;

export type PathwayCardMeta = {
  id: ProgrammeCategoryId;
  num: string;
  tag: string;
  image: { src: string; alt: string };
};

export const pathwayCards: PathwayCardMeta[] = [
  {
    id: "little-explorers",
    num: "01",
    tag: "Early learners",
    image: {
      src: "/images/site/discover-our-story-3.webp",
      alt: "Guided early learning activity",
    },
  },
  {
    id: "confident-communicators",
    num: "02",
    tag: "Children & young adults",
    image: {
      src: "/images/site/discover-our-story-2.webp",
      alt: "Students practising speaking and communication",
    },
  },
  {
    id: "academic-growth",
    num: "03",
    tag: "School learners",
    image: {
      src: "/images/site/discover-out-story.webp",
      alt: "Learners engaging with an educator",
    },
  },
  {
    id: "talent-milestones",
    num: "04",
    tag: "Milestone preparation",
    image: {
      src: "/images/site/vibrant-journey-bottom-left-resized.webp",
      alt: "Students participating in guided learning",
    },
  },
  {
    id: "future-skills",
    num: "05",
    tag: "Young people & adults",
    image: {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
      alt: "Illustrative image of older learners collaborating on a practical project",
    },
  },
];

export function getPathwayPreview(categoryId: ProgrammeCategoryId) {
  const category = programmeCategories.find((c) => c.id === categoryId);
  const programmes = getProgrammesByCategory(categoryId);
  return {
    category,
    programmeTitles: programmes.map((p) => p.title),
  };
}

export const holidayBanner = {
  enabledKey: "holidayProgrammesEnabled" as const,
  label: "Holiday Programmes are open — explore current dates and enquire today.",
  href: "/holiday-programmes",
};
