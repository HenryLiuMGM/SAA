/**
 * Extra sections and parent FAQs for programme pages (SEO audit, Dec 2026,
 * "Page copy" tab). Every statement restates facts already in lib/programmes
 * or on the free trial page, except the exam formats, which are sourced below.
 */

import type { FaqItem } from "@/components/editorial/faq";

export type ProgrammeSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  facts?: { title: string; rows: { label: string; value: string }[] }[];
  note?: string;
};

type ProgrammeExtras = {
  /** Shown straight after the overview. */
  sections?: ProgrammeSection[];
  faqs?: FaqItem[];
};

/**
 * Programmes covered by the free trial at /free-trial-class (English public
 * speaking, ages 6–16). Add Chinese or Young Adults here once SAA confirms
 * the trial is free for them too.
 */
const FREE_TRIAL_SLUGS = new Set([
  "public-speaking-english-junior",
  "public-speaking-english-intermediate",
  "public-speaking-english-advanced",
]);

export function hasFreeTrial(slug: string): boolean {
  return FREE_TRIAL_SLUGS.has(slug);
}

export const publicSpeakingFaqs: FaqItem[] = [
  {
    question: "Which level is right for my child?",
    answer:
      "Junior is for age 6, Intermediate for ages 7 to 12 and Advanced for ages 13 to 16. Age is a guide, and the free trial helps us place your child.",
  },
  {
    question: "What if my child is shy?",
    answer:
      "Tell us when you book and we will let the teacher know. There is nothing to prepare or pass.",
  },
  {
    question: "Is the trial class free?",
    answer:
      "Yes, the public speaking trial is free. The teacher meets your child, checks their level and recommends a class.",
  },
];

const extras: Record<string, ProgrammeExtras> = {
  "junior-literacy": {
    sections: [
      {
        id: "speech-and-drama",
        heading: "Speech and drama classes for young children in Upper Thomson",
        paragraphs: [
          "In Junior Literacy, children aged 2 to 6 learn through stories, role-play and creative movement. They practise listening, taking turns and joining in with a group, while phonics helps them connect letters with sounds.",
          "Each 90-minute lesson takes place once a week at 215H Upper Thomson Road. Activities are adjusted to what each child can already do.",
        ],
      },
      {
        id: "phonics",
        heading: "Phonics classes for ages 2 to 6",
        paragraphs: [
          "Children begin with letters and the sounds they make. They use those sounds to read simple words, then move on to early reading, picking up new vocabulary as they go.",
          "Writing grows alongside reading, through pencil control, handwriting and language-based crafts. Phonics is taught together with speech and drama, so children say new words aloud and use them in stories.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is this a speech and drama class or a phonics class?",
        answer:
          "It is both. Storytelling, role-play and movement are combined with phonics, early reading and pre-writing.",
      },
      {
        question: "What age can my child start?",
        answer:
          "The programme is for ages 2 to 6. Tell us your child’s age and we will suggest where to start.",
      },
      { question: "How long is each lesson?", answer: "Lessons are 90 minutes, once a week." },
      {
        question: "What comes after Junior Literacy?",
        answer: "Children can start public speaking classes from age 6.",
      },
    ],
  },
  "public-speaking-english-junior": { faqs: publicSpeakingFaqs },
  "public-speaking-english-intermediate": { faqs: publicSpeakingFaqs },
  "public-speaking-english-advanced": { faqs: publicSpeakingFaqs },
  "public-speaking-young-adults": {
    faqs: [
      {
        question: "Who is this class for?",
        answer:
          "Students aged 17 to 19, including those in JC, Polytechnic, ITE and IB programmes. Younger teens can join our Advanced level, for ages 13 to 16.",
      },
      {
        question: "Will it help with interviews?",
        answer:
          "Interview practice is part of the programme. Learners also work on introductions, presentations, pitches and answering difficult questions.",
      },
      {
        question: "How often are classes?",
        answer: "Once a week, for 90 minutes. You can enrol for 3, 6 or 12 months.",
      },
    ],
  },
  "public-speaking-chinese": {
    faqs: [
      {
        question: "Which level is right for my child?",
        answer:
          "Intermediate is for ages 7 to 12 and Advanced is for ages 13 to 16. Age is a guide, and we’ll help you choose a suitable starting point.",
      },
      {
        question: "What if my child understands Mandarin but rarely speaks it?",
        answer:
          "This class suits them. Learners build vocabulary and fuller sentences, then use them in stories, discussions and short speeches.",
      },
      {
        question: "How often are classes?",
        answer: "Once a week, for 90 minutes. You can enrol for 3, 6 or 12 months.",
      },
    ],
  },
  "psle-secondary-english-oral": {
    sections: [
      {
        /*
         * Checked 29 Dec 2026 against SEAB's own syllabus documents:
         *   PSLE English Language 0001 (2026), Paper 4
         *   SEC G3 English Language K300 (2027), Paper 4
         * Re-check every year when SEAB publishes the next syllabus.
         */
        id: "exam-format",
        heading: "What the English oral exams involve",
        paragraphs: [
          "PSLE and secondary students sit different oral papers, so we prepare them separately.",
        ],
        facts: [
          {
            title: "PSLE English oral",
            rows: [
              { label: "Reading aloud", value: "Read a passage aloud to suit its purpose, audience and context. 15 marks." },
              { label: "Conversation", value: "Talk with the examiners about a topic based on a photo. 25 marks." },
              { label: "Time", value: "About 10 minutes, including 5 minutes to prepare." },
              { label: "Weight", value: "40 marks, 20% of the PSLE English grade." },
            ],
          },
          {
            title: "Secondary English oral (G3, formerly O-Level)",
            rows: [
              { label: "Planned response", value: "Watch a video clip, then speak for up to 2 minutes on a prompt. 15 marks." },
              { label: "Spoken interaction", value: "Discuss a related topic with the examiners. 15 marks." },
              { label: "Time", value: "About 20 minutes, including 10 minutes to prepare." },
              { label: "Weight", value: "30 marks, 20% of the English grade." },
            ],
          },
        ],
        note: "From the SEAB syllabuses for PSLE 2026 (Standard English) and the 2027 Secondary Education Certificate (G3 English). Formats can change, so check seab.gov.sg for your child’s exam year.",
      },
    ],
    faqs: [
      {
        question: "When should my child start preparing for the PSLE oral?",
        answer:
          "Coaching starts from age 9, so Primary 3 and 4 pupils can build good habits early. Primary 6 pupils can focus on practice tasks and feedback before the exam.",
      },
      {
        question: "What will my child practise?",
        answer:
          "Reading aloud with expression, planning a response, and giving an opinion with reasons and a personal example. Sessions can include timed tasks and simulated oral exams.",
      },
      {
        question: "Do PSLE and secondary students learn together?",
        answer:
          "They follow separate pathways, because the exams are different. We match coaching to the student’s exam level and what they need to work on.",
      },
      {
        question: "How long is each lesson?",
        answer: "Lessons are 90 minutes. How often your child comes depends on their needs and exam date.",
      },
    ],
  },
};

export function getProgrammeExtras(slug: string): ProgrammeExtras {
  return extras[slug] ?? {};
}
