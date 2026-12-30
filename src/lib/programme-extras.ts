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
  playgroup: {
    faqs: [
      {
        question: "Does my child need to be talking already?",
        answer:
          "No. Toddlers can join before they speak in sentences. Songs, rhymes, stories and play give them plenty of chances to listen and try new words.",
      },
      {
        question: "What happens in a session?",
        answer:
          "Short activities that mix guided play, music, movement, art, sensory exploration and story time. Each session is 90 minutes.",
      },
      {
        question: "What can my child join after Playgroup?",
        answer:
          "Junior Literacy is for ages 2 to 6. It adds phonics, early reading and speech and drama.",
      },
    ],
  },
  "p1-preparatory": {
    faqs: [
      {
        question: "When does the programme run?",
        answer:
          "From October to December, just before Primary 1 begins. There are 12 lessons, once a week, and each is 90 minutes.",
      },
      {
        question: "Is it only about reading and writing?",
        answer:
          "No. Children also practise following instructions, asking for help, organising their materials and working with classmates.",
      },
      {
        question: "What if my child is shy about speaking up?",
        answer:
          "This programme suits them. Storytelling, speaking practice and classroom role-play help children get used to answering and joining in.",
      },
    ],
  },
  "academic-enrichment-subject-coaching": {
    faqs: [
      {
        question: "Which subjects can my child take?",
        answer:
          "It depends on their level. English is offered at Primary and Secondary, and General Paper at Junior College. The full list is under “Subjects by stage” on this page.",
      },
      {
        question: "Can my child bring school work to the lesson?",
        answer:
          "Yes. Lessons can include relevant school assignments, exam-style questions and revision, alongside teaching and feedback.",
      },
      {
        question: "How often are lessons?",
        answer:
          "Once a week, for 90 minutes. You can enrol for 3, 6 or 12 months.",
      },
    ],
  },
  "dsa-coaching-primary": {
    faqs: [
      {
        question: "Which talent areas can you help with?",
        answer:
          "Practice may cover debate, public speaking, English, Malay, Chinese, humanities and leadership. We match it to the categories your target school publishes.",
      },
      {
        question: "What should we bring to the first conversation?",
        answer:
          "The names of the schools you are considering and their DSA requirements. Tell us about your child’s talent area and experience too.",
      },
      {
        question: "Does coaching guarantee a DSA place?",
        answer:
          "No. Each school sets its own criteria and makes its own decision. Coaching helps your child prepare and explain their strengths clearly.",
      },
    ],
  },
  "dsa-coaching-secondary": {
    faqs: [
      {
        question: "Who is this coaching for?",
        answer:
          "Secondary 3 and 4 students preparing for DSA-JC, the direct admission route to junior college. We have separate coaching for Primary 5 and 6.",
      },
      {
        question: "What does interview practice cover?",
        answer:
          "Students practise explaining their achievements, interests and goals. They also answer reflective and unexpected questions, then get feedback.",
      },
      {
        question: "Does coaching guarantee a DSA-JC place?",
        answer:
          "No. Each junior college sets its own criteria and makes its own decision. Coaching helps students prepare and present their strengths clearly.",
      },
    ],
  },
  "trinity-communication-skills": {
    faqs: [
      {
        question: "Which Trinity grade should my child take?",
        answer:
          "We coach for Grades 1 to 8 and match the grade to what your child can do now, so you don’t need to choose one before contacting us.",
      },
      {
        question: "What age can my child start?",
        answer:
          "Coaching is for learners aged 7 and above.",
      },
      {
        question: "Will my child practise the exam tasks?",
        answer:
          "Yes. Sessions include mock exam tasks for the chosen grade, based on the current syllabus, with feedback on what to improve.",
      },
    ],
  },
  "national-youth-orator-championship": {
    faqs: [
      {
        question: "Can my child join without competition experience?",
        answer:
          "Yes. Coaching suits first-time competitors as well as learners who already enjoy the stage.",
      },
      {
        question: "Who can enter the championship?",
        answer:
          "Our coaching is for Primary 1 through to tertiary level. Entry rules can change, so check the current eligibility with us before you start.",
      },
      {
        question: "Will you help my child write the speech?",
        answer:
          "Yes. Coaching can cover choosing a topic, then planning and refining the speech. The ideas and voice stay your child’s own.",
      },
    ],
  },
  "futureready-leaders": {
    faqs: [
      {
        question: "Will children of different ages learn together?",
        answer:
          "No. Learners are grouped into ages 7 to 9, 10 to 12 and 13 to 16, with challenges to suit each group.",
      },
      {
        question: "Does my child need a social media account?",
        answer:
          "No. Digital activities are supervised classroom simulations. Learners don’t need personal accounts, and nothing has to be posted publicly.",
      },
      {
        question: "How long is the programme?",
        answer:
          "26 weeks, with one 90-minute lesson a week. It ends with a Pitch Day and a portfolio of your child’s work. The first run starts in January 2027.",
      },
    ],
  },
  "marketing-minds": {
    faqs: [
      {
        question: "Is this course only for students?",
        answer:
          "No. There are three levels: Secondary for ages 13 to 16, Advanced for 17 to 19 and Professional for 20 and above.",
      },
      {
        question: "What will I have made by the end?",
        answer:
          "Each module ends with a practical piece of work. The last four weeks are spent on a campaign project that you present.",
      },
      {
        question: "How long is the course?",
        answer:
          "24 weeks, with one 2-hour lesson a week. The first run starts in January 2027.",
      },
    ],
  },
};

export function getProgrammeExtras(slug: string): ProgrammeExtras {
  return extras[slug] ?? {};
}
