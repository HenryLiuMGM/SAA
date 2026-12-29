/**
 * Page titles, meta descriptions and SEO-led H1s, from the SEO Action Plan,
 * "Phase 2 – Page Copy" tab, mapped from the old Webflow URLs onto this site.
 * Kept in one file so the client can review all search-facing copy at once.
 *
 * Rules: title ≤ 60 characters, description 120–160 characters, every page
 * names Upper Thomson. Wording deliberately avoids claims that aren't
 * confirmed yet (group size, prices; see Phase 1 item 1.9).
 */

import type { Metadata } from "next";

type ShareImage = { url: string; width: number; height: number; alt: string };

/** `image` is the link-preview picture; pages without one use SHARE_IMAGE. */
type PageSeo = { title: string; description: string; image?: ShareImage };

const shareImage = (name: string, alt: string): ShareImage => ({
  url: `/images/share/${name}.jpg`,
  width: 1200,
  height: 630,
  alt,
});

/** Brand suffix used by the root layout's title template. */
export const SITE_NAME = "Speech Academy Asia Upper Thomson";

/** Default link-preview image (1200×630, cropped from the hero photo). */
export const SHARE_IMAGE = {
  url: "/images/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Students taking part in a group learning activity at Speech Academy Asia Upper Thomson",
};

/** Webflow "/" row. */
export const homeSeo: PageSeo = {
  title: "Kids Public Speaking Classes, Upper Thomson | Speech Academy",
  description:
    "Public speaking and confidence classes for kids at Upper Thomson, near Bishan and Sin Ming, plus early learning, academic coaching and future skills.",
};

/** Webflow "/academics" row → /our-programmes. */
export const ourProgrammesSeo: PageSeo = {
  title: "Enrichment Classes & PSLE Oral Prep | Upper Thomson",
  description:
    "Public speaking, English and Chinese enrichment, PSLE oral coaching, subject coaching and leadership programmes for kids at Upper Thomson. Enquire today.",
  image: shareImage("our-programmes", "An educator listening alongside his students"),
};

/** /contact-us (enquiry form, centre details and map). */
export const contactSeo: PageSeo = {
  title: "Contact Us | Upper Thomson Enrichment Centre",
  description:
    "Speak with Speech Academy Asia Upper Thomson and M & A Education about programmes, availability or a visit to our centre at 215H Upper Thomson Road.",
};

/** Webflow "/admissions" row → /getting-started. */
export const gettingStartedSeo: PageSeo = {
  title: "Admissions & Enrolment | Speech Academy Asia Upper Thomson",
  description:
    "How to enrol at Speech Academy Asia Upper Thomson: tell us about the learner, explore a suitable programme, confirm the practical details, then begin.",
};

/** Webflow "/free-trial-class" row: the main Google Ads landing page. */
export const freeTrialSeo: PageSeo = {
  title: "Free Public Speaking Trial Class for Kids | Upper Thomson",
  description:
    "Book a free public speaking trial class at Speech Academy Asia Upper Thomson. Meet our teachers, get a level assessment, then choose the right programme.",
  image: shareImage("free-trial", "Two learners practising a conversation"),
};

/** Old Webflow page, back as a real page (SEO audit, Dec 2026). */
export const confidenceSeo: PageSeo = {
  title: "Confidence-Building Classes for Kids | Upper Thomson",
  description:
    "Confidence-building classes for kids aged 6–16 at Upper Thomson. Children practise storytelling, role-play and short talks, with feedback every step.",
  image: shareImage("confidence", "A learner writing on the whiteboard in front of the class"),
};

/** Webflow "/the-inside-story" row. */
export const insideStorySeo: PageSeo = {
  title: `The Inside Story | ${SITE_NAME}`,
  description:
    "Newsletters, classroom highlights, student activities and centre updates from Speech Academy Asia Upper Thomson, with the latest edition at the top.",
};

/** /about-us. */
export const aboutSeo: PageSeo = {
  title: `About Us | ${SITE_NAME}`,
  description:
    "Get to know Speech Academy Asia Upper Thomson and our collaboration with M & A Education: communication, early learning, academics and future skills.",
  image: shareImage("about", "The Speech Academy Asia centre at 215H Upper Thomson Road"),
};

/** Webflow "/through-our-lens" row. */
export const throughOurLensSeo: PageSeo = {
  title: `Through Our Lens | ${SITE_NAME}`,
  description:
    "Watch student performances, classroom activities, showcases and centre celebrations at Speech Academy Asia Upper Thomson, in photos and video.",
};

type ProgrammeSeo = PageSeo & {
  /** Replaces the visible H1 when set; otherwise the programme title is used. */
  h1?: string;
};

/**
 * Per-programme copy. Public Speaking (Intermediate, ages 7–12) carries the
 * Webflow "/public-speaking-programme" row, so that old URL redirects here.
 */
export const programmeSeo: Record<string, ProgrammeSeo> = {
  playgroup: {
    title: "Playgroup for Toddlers (18 Months–2 Years) | Upper Thomson",
    description:
      "A joyful first step into learning for toddlers aged 18 months to 2 years, through stories, music, movement and play at Speech Academy Asia Upper Thomson.",
  },
  "6sense-mandarin": {
    title: "6Sense Mandarin for Young Children | Upper Thomson",
    description:
      "Mandarin immersion for children aged 18 months to 7 years through songs, stories and play at Upper Thomson. No prior Mandarin needed. Enquire today.",
  },
  "junior-literacy": {
    title: "Speech and Drama & Phonics for Ages 2–6 | Upper Thomson",
    description:
      "Speech and drama with phonics for children aged 2–6: stories, role-play, movement and early reading in our Junior Literacy Programme at Upper Thomson.",
    image: shareImage("junior-literacy", "A row of smiling learners"),
    h1: "Junior Literacy: Speech and Drama with Phonics for Ages 2–6",
  },
  "p1-preparatory": {
    title: "P1 Preparatory Programme (Ages 5–6) | Upper Thomson",
    description:
      "Prepare your child for Primary 1 with literacy, speaking and classroom routines. For ages 5–6 at Speech Academy Asia Upper Thomson. Enquire today.",
  },
  "public-speaking-english-junior": {
    title: "Public Speaking for 6-Year-Olds | Upper Thomson",
    description:
      "A first public speaking class for six-year-olds: stories, show-and-tell and expressive speaking in a supportive group at Speech Academy Asia Upper Thomson.",
    h1: "Public Speaking Classes for 6-Year-Olds in Upper Thomson",
  },
  "public-speaking-english-intermediate": {
    title: "Public Speaking Classes for Kids (Ages 7–12) | Upper Thomson",
    description:
      "Public speaking classes for kids aged 7–12 at Upper Thomson: structured speeches, voice projection, storytelling and impromptu speaking. Enquire today.",
    image: shareImage("public-speaking", "A learner presenting to classmates around the room"),
    h1: "Public Speaking Classes for Kids Aged 7–12 in Upper Thomson",
  },
  "public-speaking-english-advanced": {
    title: "Public Speaking Classes for Teens (13–16) | Upper Thomson",
    description:
      "Public speaking for teens aged 13–16: persuasive speeches, debate, critical thinking and confident Q&A at Speech Academy Asia Upper Thomson. Enquire today.",
    h1: "Public Speaking Classes for Teens Aged 13–16 in Upper Thomson",
  },
  "public-speaking-young-adults": {
    title: "Public Speaking for Young Adults (17–19) | Upper Thomson",
    description:
      "Interview, presentation and pitch practice for JC, Polytechnic, ITE and IB students aged 17–19 at Speech Academy Asia Upper Thomson. Enquire today.",
    h1: "Public Speaking for Young Adults Aged 17–19 in Upper Thomson",
  },
  "public-speaking-chinese": {
    title: "Chinese Public Speaking Classes (Ages 7–16) | Upper Thomson",
    description:
      "Speak Mandarin with more confidence through storytelling, speeches and spontaneous responses. Intermediate (7–12) and Advanced (13–16) at Upper Thomson.",
    h1: "Chinese Public Speaking Classes for Ages 7–16 in Upper Thomson",
  },
  "academic-enrichment-subject-coaching": {
    title: "Academic Enrichment & Subject Coaching | Upper Thomson",
    description:
      "Personalised subject coaching for Primary, Secondary and JC students at Upper Thomson, matched to school stage and learning goals. Enquire today.",
  },
  "psle-secondary-english-oral": {
    title: "PSLE & Secondary English Oral Coaching | Upper Thomson",
    description:
      "PSLE and Secondary English oral coaching for ages 9–16 at Upper Thomson: response planning, simulated oral tasks and feedback. Enquire today.",
    image: shareImage("psle-oral", "Three learners listening during a class discussion"),
  },
  "dsa-coaching-primary": {
    title: "DSA Interview Coaching for Primary 5–6 | Upper Thomson",
    description:
      "DSA coaching for Primary 5–6 students at Upper Thomson: practise interviews and selection tasks, and present your strengths with confidence.",
  },
  "dsa-coaching-secondary": {
    title: "DSA-JC Interview Coaching for Sec 3–4 | Upper Thomson",
    description:
      "DSA-JC coaching for Secondary 3–4 students at Upper Thomson: articulate achievements and aspirations clearly for interviews and selection tasks.",
  },
  "trinity-communication-skills": {
    title: "Trinity Communication Skills Exam Coaching | Upper Thomson",
    description:
      "Coaching for Trinity Communication Skills exams, Grades 1–8, for learners aged 7 and above at Speech Academy Asia Upper Thomson. Enquire today.",
  },
  "national-youth-orator-championship": {
    title: "National Youth Orator Championship Prep | Upper Thomson",
    description:
      "Coaching for the National Youth Orator Championship at Upper Thomson: write an original speech and deliver it with clarity, confidence and personal voice.",
  },
  "futureready-leaders": {
    title: "Leadership & Entrepreneurship for Kids 7–16 | Upper Thomson",
    description:
      "FutureReady Leaders: leadership, entrepreneurship, innovation and digital marketing through team projects for ages 7–16 at Speech Academy Asia Upper Thomson.",
  },
  "marketing-minds": {
    title: "Marketing Minds: Branding & Content Course | Upper Thomson",
    description:
      "Learn audience insight, brand strategy, content and campaigns. For ages 13 and above, with secondary, advanced and professional levels, at Upper Thomson.",
  },
};

/**
 * Full page metadata: title (bypassing the root template, since it's already
 * branded), description, canonical URL, and Open Graph / Twitter tags. A
 * page's `openGraph` replaces the layout's rather than merging, so the shared
 * fields (including the share image) are repeated here.
 */
export function pageMetadata(
  { title, description, image = SHARE_IMAGE }: PageSeo,
  path: string,
): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_SG",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
