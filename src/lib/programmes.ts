/**
 * Programme directory + detail content from Website Revamp Brief R1 §§6–12.
 * Imagery URLs filled from the live centre CDN where the brief gives direction only.
 */

export const PROGRAMME_NOT_SURE = "Not sure yet";

export const programmeDirectoryCopy = {
  eyebrow: "Speech Academy Asia Upper Thomson + M & A Education",
  title: "Find Your Learning Pathway",
  supporting:
    "Explore learning opportunities that build strong foundations, confident communication and skills for the future. Discover programmes from Speech Academy Asia Upper Thomson and M & A Education, with options for early learners, school students, young adults and adults.",
  preLaunchNote:
    "An expanded programme range is planned for 2027. Contact our team to check individual programme start dates and availability.",
  jumpLabel: "Jump to a category",
  beginTitle: "Begin Your Learning Journey",
  beginSupporting:
    "Not sure where to begin? Share a little about the learner and your goals. Our team will help you explore a suitable programme.",
} as const;

export type ProgrammeOutcomeGroup = {
  label: string;
  items: string[];
};

export type ProgrammePathway = {
  label: string;
  copy: string;
};

export type ProgrammeRecord = {
  slug: string;
  title: string;
  categoryId: ProgrammeCategoryId;
  cardSummary: string;
  suitableFor: string;
  availabilityLabel: string;
  overview: string;
  /** Second overview paragraph: which learners the programme is a good fit for. */
  whoItSuits: string;
  keyLearningAreas: string[];
  subjectsByStage?: { stage: string; subjects: string[] }[];
  pathways?: ProgrammePathway[];
  format: string;
  outcomes: string[] | ProgrammeOutcomeGroup[];
  modules?: string[];
  extras?: string[];
  details: {
    duration: string;
    lessonDuration: string;
    frequency: string;
    location: string;
  };
  image: { src: string; alt: string };
  providerLine: string;
};

export const programmeCategories = [
  {
    id: "little-explorers",
    title: "Little Explorers",
    description: "Playful foundations in language, literacy and readiness for school.",
    intro: "Playful learning experiences that support early language, literacy, communication and readiness for school.",
    href: "/our-programmes#little-explorers",
  },
  {
    id: "confident-communicators",
    title: "Confident Communicators",
    description: "English and Chinese public speaking for clearer, more confident expression.",
    intro: "Practical English and Chinese public speaking to build clear expression, confident delivery and thoughtful interaction.",
    href: "/our-programmes#confident-communicators",
  },
  {
    id: "academic-growth",
    title: "Academic Growth",
    description: "Subject coaching and English oral preparation matched to learning needs.",
    intro: "Focused support to strengthen understanding, communication and study skills, matched to school stage and learning goals.",
    href: "/our-programmes#academic-growth",
  },
  {
    id: "talent-milestones",
    title: "Talent & Milestones",
    description: "Focused preparation for admissions, communication examinations and speaking competitions.",
    intro: "Personalised preparation for selection processes, communication examinations and speaking competitions.",
    href: "/our-programmes#talent-milestones",
  },
  {
    id: "future-skills",
    title: "Future Skills",
    description: "Practical learning in leadership, entrepreneurship, innovation and digital marketing.",
    intro: "Explore leadership, entrepreneurship, innovation and marketing through practical challenges, creative work and guided reflection.",
    href: "/our-programmes#future-skills",
  },
] as const;

export type ProgrammeCategoryId = (typeof programmeCategories)[number]["id"];

const PROVIDER_LINE =
  "Speech Academy Asia Upper Thomson, in collaboration with M & A Education.";

export const programmes: ProgrammeRecord[] = [
  {
    slug: "playgroup",
    title: "Playgroup",
    categoryId: "little-explorers",
    cardSummary: "A joyful introduction to learning through stories, music, movement and hands-on play.",
    suitableFor: "18 months–2 years",
    availabilityLabel: "Enquire for availability",
    overview: "Give your toddler opportunities to explore, communicate and create in a nurturing environment. Short, varied activities introduce early learning concepts while supporting coordination, curiosity and growing independence at an age-appropriate pace.",
    whoItSuits: "This suits toddlers who are ready to explore, and parents who want a gentle first step into learning. Your child doesn’t need to be talking in sentences yet.",
    keyLearningAreas: [
      "Early language and literacy through songs, rhymes, stories and playful letter activities.",
      "Hand–eye coordination through sorting, stacking, matching and pasting.",
      "Gross motor development through movement games, dance and simple obstacle activities.",
      "Fine motor skills through crayons, stickers, playdough, crafts and mark-making.",
      "Creativity and participation through colouring, sensory exploration and shared play.",
    ],
    format: "Sessions combine guided play, sensory exploration, music, movement, art and story time. Activities are kept short and adapted to toddlers’ developmental needs, with opportunities to listen, participate and gradually attempt tasks more independently.",
    outcomes: [
      "Develop early language, listening and communication skills.",
      "Explore early literacy concepts through stories and play.",
      "Strengthen hand–eye coordination and fine and gross motor control.",
      "Participate with growing confidence in guided activities.",
      "Explore ideas, colours and materials creatively.",
      "Build curiosity, independence and positive learning habits.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "90 minutes",
      frequency: "Attendance schedule to be confirmed",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/joyful-classroom-presentation.png",
      alt: "Toddler engaged in shared classroom learning and play",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "6sense-mandarin",
    title: "6Sense Mandarin",
    categoryId: "little-explorers",
    cardSummary: "Discover Mandarin through songs, stories, sensory activities and imaginative play. No prior Mandarin knowledge is required.",
    suitableFor: "18 months–7 years",
    availabilityLabel: "Enquire for availability",
    overview: "A fully Mandarin-immersive programme for local and international children, including learners from English-dominant and multilingual families. Activities are matched to each child’s abilities, helping them explore everyday Mandarin through music, movement, picture books, crafts and storytelling.",
    whoItSuits: "Families who speak mostly English at home are welcome, and your child can begin with no Mandarin at all. At Seedling level a parent joins in, so you learn the songs and phrases together.",
    keyLearningAreas: [
      "Listening and vocabulary through Mandarin songs, rhymes and familiar expressions.",
      "Visual recognition, picture–word connections and story sequencing.",
      "Sensory exploration, coordination and creative movement.",
      "Storytelling, dramatic play and spoken expression.",
      "Early reading, Hanyu Pinyin, character recognition and introductory writing at Bloom level.",
    ],
    format: "Three progressive levels support different stages: Seedling uses parent-accompanied songs, crafts and shared interaction; Sprout develops independent participation through picture books, dramatic play and storytelling; Bloom develops spoken expression and early literacy, with a Mandarin podcast recording experience. Placement considers ability, with age as a guide. Parents receive guidance for reinforcing learning at home.",
    outcomes: [
      "Recognise familiar pictures, Mandarin vocabulary and story sequences.",
      "Understand and use everyday Mandarin words and expressions.",
      "Express ideas and feelings with growing confidence.",
      "Use imagination through stories, drama and creative activities.",
      "Participate with curiosity and enjoyment in Mandarin.",
      "At Bloom level, develop foundations in Pinyin, character recognition and early writing.",
    ],
    details: {
      duration: "3, 6 or 12 months; 12, 24 or 48 lessons",
      lessonDuration: "Seedling 60 minutes; Sprout and Bloom 90 minutes",
      frequency: "Once weekly recommended; timetable to be confirmed",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/independence-day-dance.jpg",
      alt: "Learners taking part in an expressive Mandarin-friendly centre activity",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "junior-literacy",
    title: "Junior Literacy Programme",
    categoryId: "little-explorers",
    cardSummary: "Build early language and literacy through phonics, stories, drama and creative activities.",
    suitableFor: "2–6 years",
    availabilityLabel: "Enquire for availability",
    overview: "Support your child’s early reading, communication and self-expression through playful, guided practice. Sessions are adapted to the learner’s age and developmental stage, combining language activities with opportunities to listen, interact and create.",
    whoItSuits: "If you are looking for a speech and drama class for a young child, start here. Phonics and early reading sit alongside storytelling, role-play and movement, so children practise using their voices as they learn to read.",
    keyLearningAreas: [
      "Phonics, letter recognition and letter–sound connections.",
      "Simple word recognition, early reading and vocabulary.",
      "Storytelling, speech and drama, creative movement and role-play.",
      "Listening, responding, turn-taking and group participation.",
      "Pre-writing, pencil control, penmanship and language-based crafts.",
    ],
    format: "Weekly sessions combine phonics, stories, drama, movement, guided writing and crafts. Tasks are adjusted to the child’s learning needs so that they can participate comfortably and practise at an appropriate level.",
    outcomes: [
      "Recognise letters and connect them with their sounds.",
      "Apply letter–sound knowledge to simple words and early reading.",
      "Use a wider range of age-appropriate vocabulary.",
      "Listen to and retell simple stories and experiences.",
      "Express ideas and feelings with greater clarity and confidence.",
      "Participate more comfortably in conversations, role-play and group activities.",
      "Develop pencil control, early handwriting and fine motor coordination.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/discover-out-story.webp",
      alt: "Child engaged in early literacy and reading practice",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "p1-preparatory",
    title: "P1 Preparatory Programme",
    categoryId: "little-explorers",
    cardSummary: "Practise the literacy, communication and classroom habits that support the move to Primary 1.",
    suitableFor: "5–6 years",
    availabilityLabel: "Enquire for availability",
    overview: "Help your child approach Primary 1 with greater confidence and independence. Guided reading, writing, speaking and classroom activities develop foundational English skills alongside the routines and social skills used in everyday school life.",
    whoItSuits: "This suits children in their last year before primary school, including those who know their letters but are still shy about speaking up in class. The programme runs from October to December, just before Primary 1 begins.",
    keyLearningAreas: [
      "English literacy: phonics, reading, vocabulary, basic grammar, sentence building and writing.",
      "Speaking and listening: clear responses, following instructions and logical story retelling.",
      "Classroom readiness: focus, task completion, asking for help and organising materials.",
      "Social and emotional readiness: cooperation, respectful communication and expressing needs.",
    ],
    format: "The structured programme combines phonics, reading, writing, storytelling, speaking practice, classroom simulations and collaborative tasks. Guidance and feedback gradually encourage learners to work and participate more independently.",
    outcomes: [
      "Apply foundational phonics, reading and writing skills.",
      "Understand and follow classroom instructions more independently.",
      "Express ideas and answer questions with greater clarity.",
      "Participate with greater confidence in individual and group activities.",
      "Develop focus, organisation and task-completion habits.",
      "Interact respectfully and cooperatively with teachers and classmates.",
      "Approach the transition to Primary 1 with greater readiness.",
    ],
    details: {
      duration: "October–December; 12 lessons over 3 months",
      lessonDuration: "90 minutes",
      frequency: "Once a week",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/discover-out-story.webp",
      alt: "School-readiness literacy and classroom discussion",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "public-speaking-english-junior",
    title: "Public Speaking (Junior Level)",
    categoryId: "confident-communicators",
    cardSummary: "Discover the confidence to share ideas through stories, show-and-tell and expressive speaking.",
    suitableFor: "6 years",
    availabilityLabel: "Enquire for availability",
    overview: "An engaging introduction to speaking in front of others for six-year-olds. Children practise organising simple ideas, speaking clearly and using voice, facial expressions and gestures through guided activities in a supportive setting.",
    whoItSuits: "Public speaking for 6-year-olds looks a lot like play: a favourite toy to talk about, a story to retell, a part to act out. It suits quiet children who need a gentle first audience, and chatty ones who are learning to take turns.",
    keyLearningAreas: [
      "Clear speech, pronunciation, appropriate pace and volume.",
      "Expressive voice, pauses, facial expressions and simple gestures.",
      "Idea generation and organising thoughts in a logical sequence.",
      "Storytelling, imagination, show-and-tell and short presentations.",
      "Listening, asking and answering questions, and respectful turn-taking.",
    ],
    format: "Weekly lessons combine guided speaking exercises, storytelling, show-and-tell, role-play, games and short presentations. Activities progress from simple responses to more structured speaking tasks, supported by personalised guidance and encouraging feedback.",
    outcomes: [
      "Speak with greater clarity, volume and confidence.",
      "Express ideas in complete, organised sentences.",
      "Use tone, facial expressions and gestures more purposefully.",
      "Retell stories and share experiences or opinions with greater ease.",
      "Deliver simple show-and-tell and short presentations.",
      "Respond to questions, listen and take turns appropriately.",
      "Use imagination to make speaking more engaging and approach communication more independently.",
    ],
    details: {
      duration: "3, 6 or 12 months; 12, 24 or 48 lessons",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/joyful-classroom-presentation.png",
      alt: "Young learner presenting during show-and-tell",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "public-speaking-english-intermediate",
    title: "Public Speaking (Intermediate Level)",
    categoryId: "confident-communicators",
    cardSummary: "Organise stronger ideas, tell engaging stories and respond with greater confidence.",
    suitableFor: "7–12 years",
    availabilityLabel: "Enquire for availability",
    overview: "Develop speaking beyond basic confidence through prepared presentations, persuasive speaking and impromptu challenges. Learners practise supporting opinions, connecting with listeners and responding thoughtfully in both prepared and spontaneous situations.",
    whoItSuits: "This is our public speaking course for primary school children. It suits the child who freezes in front of the class, and the one who talks easily but loses the thread. Both learn to plan what they want to say and to say it so that others listen.",
    keyLearningAreas: [
      "Expressive delivery: articulation, projection, pace, pauses and vocal variety.",
      "Structured ideas, engaging openings, supporting examples and clear conclusions.",
      "Storytelling, descriptive language and audience engagement.",
      "Persuasive speaking, reasons, evidence and introductory rebuttal.",
      "Impromptu responses, discussions, presentations and Q&A.",
    ],
    format: "Weekly sessions combine targeted techniques with storytelling, role-play, persuasive speaking, impromptu challenges, discussion and presentations. Learners progress from guided practice towards more independent speaking, with feedback on both content and delivery.",
    outcomes: [
      "Speak with greater confidence, clarity and expression.",
      "Organise ideas into clear, engaging presentations.",
      "Support arguments with reasons, examples and relevant details.",
      "Respond more confidently to unfamiliar speaking topics.",
      "Use voice, gestures, posture and eye contact more purposefully.",
      "Tell structured, expressive stories that connect with listeners.",
      "Participate thoughtfully in discussions and Q&A, including different viewpoints.",
      "Develop a more distinctive personal speaking style.",
    ],
    details: {
      duration: "3, 6 or 12 months",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "Learner presenting ideas to classmates",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "public-speaking-english-advanced",
    title: "Public Speaking (Advanced Level)",
    categoryId: "confident-communicators",
    cardSummary: "Develop persuasive arguments, critical thinking and a distinctive speaking voice.",
    suitableFor: "13–16 years",
    availabilityLabel: "Enquire for availability",
    overview: "Strengthen the ability to communicate complex ideas with clarity and purpose. Through speeches, debates, presentations and challenging Q&A, students practise evidence-based reasoning, audience adaptation and composed responses under pressure.",
    whoItSuits: "Teenagers are asked to do more than speak clearly. They have to make a point, back it up and answer the other side. This suits teens who want practice in debate and persuasive speaking, or who present and lead at school.",
    keyLearningAreas: [
      "Advanced delivery, vocal variety, presence and strategic message structure.",
      "Persuasive argument, evidence, assumptions, counterarguments and rebuttals.",
      "Critical thinking, abstract topics and advanced impromptu responses.",
      "Audience analysis, storytelling, rhetorical techniques and personal voice.",
      "Leadership presentations, proposals, discussions and challenging Q&A.",
    ],
    format: "Weekly training combines communication principles with speeches, debates, presentation simulations, impromptu tasks, panel-style discussion and individual assignments. Students take increasing ownership of research and ideas. Feedback considers reasoning, message quality, delivery and audience impact.",
    outcomes: [
      "Communicate complex ideas with greater clarity and maturity.",
      "Structure speeches and presentations around purpose and audience.",
      "Develop and defend arguments using relevant evidence and reasoning.",
      "Represent opposing viewpoints fairly and respond with effective rebuttals.",
      "Think critically and handle unfamiliar or challenging questions with composure.",
      "Adapt language, delivery, storytelling and rhetorical techniques thoughtfully.",
      "Contribute to and lead discussions, proposals and persuasive pitches.",
      "Develop an authentic speaking style with stronger presence and credibility.",
    ],
    details: {
      duration: "3, 6 or 12 months",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "Teenagers presenting and discussing ideas",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "public-speaking-young-adults",
    title: "Public Speaking (Young Adults)",
    categoryId: "confident-communicators",
    cardSummary: "Prepare for interviews, presentations and the conversations that come next.",
    suitableFor: "17–19 years, including JC, Polytechnic, ITE, IB and equivalent learners",
    availabilityLabel: "Enquire for availability",
    overview: "Practise communicating with clarity and credibility in tertiary, leadership and early professional settings. Sessions develop thoughtful, adaptable communication through presentations, interview practice, persuasive pitches, discussion and realistic interaction.",
    whoItSuits: "This suits students with interviews, project presentations or internships ahead, and anyone who wants to sound like themselves in a formal setting.",
    keyLearningAreas: [
      "Professional presence, articulation, confident delivery and appropriate formality.",
      "Strategic message design, concise explanation and persuasive presentations.",
      "Interview responses, personal introductions and selection communication.",
      "Impromptu thinking, advanced Q&A and challenging conversations.",
      "Discussion leadership, networking, active listening and authentic personal communication.",
    ],
    format: "Weekly sessions simulate academic and early professional communication. Learners practise pitches, panels, interviews, networking and leadership situations, supported by personalised feedback on message strategy, delivery, credibility and audience response. Tasks become more independent and less scripted as learners progress.",
    outcomes: [
      "Present complex ideas clearly, concisely and with audience awareness.",
      "Deliver persuasive proposals, recommendations and pitches.",
      "Articulate strengths, experiences and aspirations in interviews.",
      "Respond thoughtfully under pressure, including difficult questions or objections.",
      "Contribute to discussions and facilitate productive conversations.",
      "Build rapport through active listening and conversational awareness.",
      "Use persuasion and introductory negotiation techniques responsibly.",
      "Develop an authentic, credible communication style for future study and work.",
    ],
    details: {
      duration: "3, 6 or 12 months",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "Young adults practising presentation and discussion",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "public-speaking-chinese",
    title: "Public Speaking (Chinese)",
    categoryId: "confident-communicators",
    cardSummary: "Think, speak and connect more confidently in Mandarin.",
    suitableFor: "Intermediate 7–12 years; Advanced 13–16 years",
    availabilityLabel: "Enquire for availability",
    overview: "Develop spoken Mandarin through storytelling, prepared speeches, presentations, persuasive speaking and spontaneous responses. The Intermediate and Advanced pathways build progressively from clearer expression to more demanding reasoning, audience adaptation and influential communication.",
    whoItSuits: "This suits learners who understand Mandarin but hesitate to speak it, as well as confident speakers who want a richer vocabulary and stronger arguments.",
    keyLearningAreas: [
      "Mandarin pronunciation, articulation, fluency and expressive delivery.",
      "Vocabulary, sentence development and increasingly precise language choices.",
      "Speech structure, storytelling and audience engagement.",
      "Persuasive argument, critical thinking and impromptu speaking.",
      "Discussion, presentations, Q&A and leadership communication.",
    ],
    format: "Weekly lessons combine Chinese-language instruction with speaking practice, role-play, discussion and presentations. A different communication topic or theme is introduced each month. Feedback covers pronunciation, fluency, vocabulary, organisation, delivery and reasoning. Learners are placed in an appropriate pathway.",
    outcomes: [
      {
        label: "Intermediate Level outcomes",
        items: [
          "Speak Mandarin with greater clarity, fluency and confidence.",
          "Use fuller sentences and a wider spoken vocabulary.",
          "Organise speeches and tell stories with expression.",
          "Explain opinions with reasons and examples.",
          "Respond to impromptu tasks and participate in discussion and Q&A.",
          "Use voice, gestures and eye contact to engage listeners.",
        ],
      },
      {
        label: "Advanced Level outcomes",
        items: [
          "Communicate complex ideas with greater maturity and precision.",
          "Structure speeches strategically and defend persuasive arguments.",
          "Use more sophisticated vocabulary naturally and purposefully.",
          "Respond to challenging questions and different viewpoints with composure.",
          "Adapt delivery to audience and context, and lead discussions.",
          "Develop a distinctive and authentic Chinese-speaking voice.",
        ],
      },
    ],
    details: {
      duration: "3, 6 or 12 months",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/independence-day-dance.jpg",
      alt: "Learner presenting in a Mandarin speaking activity",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "academic-enrichment-subject-coaching",
    title: "Academic Enrichment and Subject Coaching",
    categoryId: "academic-growth",
    cardSummary: "Strengthen subject understanding and develop more confident, independent learning.",
    suitableFor: "Primary, Secondary and Junior College students",
    availabilityLabel: "Enquire for availability",
    overview: "Personalised academic coaching helps learners address gaps, deepen subject understanding and apply ideas more independently. Sessions combine concept teaching, targeted practice, written work and feedback, matched to the student’s school stage and selected subject.",
    whoItSuits: "This suits students who have fallen behind on a topic, and those who know the content but lose marks in how they write their answers.",
    keyLearningAreas: [
      "Concept understanding and subject-specific knowledge.",
      "Academic vocabulary, writing, essay structure and answer development.",
      "Question interpretation, critical thinking and analytical reasoning.",
      "Application, problem-solving and learning from guided corrections.",
      "Revision strategies, time management and independent study habits.",
    ],
    subjectsByStage: [
      {
        stage: "Primary",
        subjects: ["English Language", "Mother Tongue (Malay and Hindi)", "Science", "Social Studies"],
      },
      {
        stage: "Secondary",
        subjects: [
          "English Language",
          "Mother Tongue (Malay and Hindi)",
          "Humanities",
          "Geography",
          "History",
          "Commerce (Elements of Business Skills)",
        ],
      },
      {
        stage: "Junior College",
        subjects: [
          "General Paper",
          "English Language and Linguistics",
          "Geography",
          "History",
          "Literature in English",
          "Management of Business",
        ],
      },
    ],
    format: "Lessons follow a structured but personalised pathway based on the learner’s current abilities and goals. Sessions may include relevant school assignments, examination-style questions, discussion and revision, with gradually greater independence in applying and reviewing work.",
    outcomes: [
      "Understand and apply key subject concepts more confidently.",
      "Identify and address gaps in knowledge.",
      "Structure written answers clearly, using suitable vocabulary.",
      "Interpret questions and information critically.",
      "Support explanations with relevant reasoning, evidence and examples.",
      "Apply knowledge to unfamiliar tasks and assessments.",
      "Use more effective revision strategies and take greater ownership of learning.",
    ],
    details: {
      duration: "3, 6 or 12 months; 12, 24 or 48 lessons",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/discover-out-story.webp",
      alt: "Teacher guiding academic coaching work",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "psle-secondary-english-oral",
    title: "PSLE and Secondary English Oral Coaching",
    categoryId: "academic-growth",
    cardSummary: "Develop clearer responses, stronger spoken expression and a more confident approach to English oral tasks.",
    suitableFor: "9–16 years; placement also depends on examination and school level",
    availabilityLabel: "Enquire for availability",
    overview: "Prepare through personalised oral practice, response planning, simulated tasks and constructive feedback. Coaching is adapted to the learner’s examination level, abilities and areas for development.",
    whoItSuits: "For PSLE oral practice, learners work on reading aloud and stimulus-based conversation: reading a passage with expression, then giving an opinion with reasons and a personal example. Coaching starts from age 9, so Primary 3 and 4 pupils can build these habits well before the P6 oral exam. Secondary students follow a separate pathway for their own examination.",
    keyLearningAreas: [
      "Clear pronunciation, articulation, fluency, pace and vocal expression.",
      "Relevant idea generation, examples and organised responses.",
      "Listening, spoken interaction and direct responses to questions.",
      "Critical and reflective thinking, personal perspective and language accuracy.",
      "Examination practice, preparation strategies and time management.",
    ],
    format: "Customised sessions may include guided oral practice, response planning, timed tasks, simulations and focused feedback. PSLE and secondary examination preparation are presented as distinct learning pathways, using the relevant approved syllabus and component names for the learner’s examination year.",
    outcomes: [
      "Apply appropriate strategies for the relevant examination components.",
      "Generate, organise and develop relevant ideas within preparation time.",
      "Express personal perspectives using suitable vocabulary and language.",
      "Speak with clearer pronunciation, fluency, pace and expression.",
      "Listen carefully and sustain meaningful spoken interaction.",
      "Use voice, eye contact and body language purposefully.",
      "Manage oral tasks with greater composure and readiness.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "90 minutes",
      frequency: "Customised",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/joyful-classroom-presentation.png",
      alt: "Learner practising English oral responses",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "dsa-coaching-primary",
    title: "DSA Coaching Programme (Primary)",
    categoryId: "talent-milestones",
    cardSummary: "Practise presenting strengths and responding confidently during DSA selection activities.",
    suitableFor: "Primary 5–6 students",
    availabilityLabel: "Enquire for availability",
    overview: "Prepare for relevant DSA interviews, auditions, trials and selection tasks through personalised coaching. Practice is matched to the learner’s existing abilities, talent area and target school requirements.",
    whoItSuits: "This suits Primary 5 and 6 pupils who have a talent to show and want help talking about it. Schools set their own criteria, so bring the details of the schools you are applying to and we’ll match the practice to them.",
    keyLearningAreas: [
      "Communicating interests, strengths, experiences and motivation.",
      "Practice in the selected talent area and relevant selection tasks.",
      "Thoughtful interview responses and suitable personal examples.",
      "Vocal delivery, body language and personal presentation.",
      "Mock practice, constructive feedback and performance refinement.",
    ],
    format: "Coaching combines relevant techniques, guided exercises and mock selection activities. Practice may cover talent areas such as debate, public speaking, English, Malay, Chinese, humanities and leadership, matched to the target school’s published categories.",
    outcomes: [
      "Understand the expectations of the selected talent area.",
      "Explain interests, strengths, experiences and motivations clearly.",
      "Demonstrate relevant skills through appropriate practice tasks.",
      "Respond thoughtfully during interviews or other selection activities.",
      "Present ideas with more effective voice, body language and presence.",
      "Apply feedback and approach the selection process with greater readiness.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "2 hours",
      frequency: "Customised",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "Learner presenting interests in a mock interview setting",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "dsa-coaching-secondary",
    title: "DSA Coaching Programme (Secondary)",
    categoryId: "talent-milestones",
    cardSummary: "Articulate achievements, interests and aspirations with greater clarity and maturity.",
    suitableFor: "Secondary 3–4 students preparing for DSA-JC",
    availabilityLabel: "Enquire for availability",
    overview: "Prepare for the DSA-JC process through personalised practice in communication, analytical expression and relevant talent-area tasks. Coaching is matched to the learner’s abilities, chosen area and target institution’s requirements.",
    whoItSuits: "This suits students who have achievements to share but find it hard to explain why they matter. Bring the requirements of the junior colleges you are considering, and we’ll match the practice to them.",
    keyLearningAreas: [
      "Communicating achievements, values, academic interests and aspirations.",
      "Analytical responses, subject knowledge and thoughtful explanation.",
      "Interview practice and responses to reflective or unexpected questions.",
      "Relevant talent-area exercises and selection simulations.",
      "Personal presence, feedback and performance refinement.",
    ],
    format: "Sessions combine techniques, targeted exercises, interviews and mock assessments. Practice may cover areas such as debate, journalism and creative writing, public speaking, humanities, leadership and character, matched to the institution’s current DSA-JC categories and selection process.",
    outcomes: [
      "Understand relevant DSA-JC expectations and selection tasks.",
      "Explain interests, achievements, values and aspirations convincingly.",
      "Demonstrate analytical thinking, curiosity and relevant subject knowledge.",
      "Present strengths clearly in the selected talent area.",
      "Respond effectively to challenging, spontaneous and reflective questions.",
      "Approach selection activities with greater confidence, maturity and readiness.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "2 hours",
      frequency: "Customised",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "Teenager practising interview and analytical responses",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "trinity-communication-skills",
    title: "Trinity Communication Skills Examination Coaching",
    categoryId: "talent-milestones",
    cardSummary: "Build practical communication skills while preparing for an appropriate Trinity grade.",
    suitableFor: "Learners aged 7 and above; Grades 1–8",
    availabilityLabel: "Enquire for availability",
    overview: "Personalised coaching develops articulate, adaptable communication through presentations, discussion and practical tasks. Preparation is matched to the learner’s selected grade and current abilities.",
    whoItSuits: "This suits learners who like having a clear goal to work towards. We match the grade to the learner’s current abilities, so preparation builds everyday communication skills as well as exam readiness.",
    keyLearningAreas: [
      "Speech and presentation structure, message development and audience awareness.",
      "Articulation, projection, pace, expression and non-verbal delivery.",
      "Discussion, active listening, interaction and spontaneous response.",
      "Research, analysis and evidence-based reasoning where relevant to grade.",
      "Grade-appropriate tasks, mock practice and examination readiness.",
    ],
    format: "Sessions combine targeted techniques, practical exercises, guided preparation and mock examination tasks. Feedback supports improvement in communication and grade-appropriate performance, aligned with the current syllabus.",
    outcomes: [
      "Plan and deliver purposeful talks and presentations.",
      "Use voice, pacing, eye contact, posture and gestures effectively.",
      "Organise information and develop well-supported viewpoints.",
      "Listen, interact and respond thoughtfully in discussions.",
      "Adapt communication to the audience, situation and practical task.",
      "Respond with greater confidence to follow-up and spontaneous questions.",
      "Use preparation, research, feedback and reflection to refine performance.",
      "Work towards the communication expectations of the selected Trinity grade.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "90 minutes",
      frequency: "Customised",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/joyful-classroom-presentation.png",
      alt: "Learner delivering a prepared communication presentation",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "national-youth-orator-championship",
    title: "National Youth Orator Championship Preparation",
    categoryId: "talent-milestones",
    cardSummary: "Shape an original speech and practise delivering it with clarity, confidence and personal voice.",
    suitableFor: "Primary 1 through tertiary-level learners, subject to the competition’s current eligibility",
    availabilityLabel: "Enquire for availability",
    overview: "Focused, personalised coaching helps learners develop meaningful ideas and communicate them effectively on a competition stage. Preparation addresses speech content, structure, delivery and individual expression, matched to the learner and relevant competition category.",
    whoItSuits: "This suits learners who enjoy the stage, and first-time competitors who want to know what to expect. Entry rules can change, so please check the current eligibility with us before you start.",
    keyLearningAreas: [
      "Language and delivery: diction, fluency, word choice, presence and poise.",
      "Content and relevance: clear structure, developed ideas and supporting detail.",
      "Personal voice: authenticity, creativity and originality.",
      "Audience connection, expression and memorable key messages.",
      "Timed rehearsal, mock presentations and constructive feedback.",
    ],
    format: "Coaching may include topic exploration, speech planning and refinement, vocal and physical delivery exercises, timed practice and mock presentations. Activities are adapted to the learner’s age, current abilities and applicable competition category.",
    outcomes: [
      "Develop original and relevant ideas for an oratorical speech.",
      "Structure a compelling opening, coherent development and clear conclusion.",
      "Support key messages with appropriate examples and reasoning.",
      "Use stronger diction, fluency, vocal variety and presence.",
      "Express an authentic personal voice and connect with listeners.",
      "Refine performance through rehearsals, feedback and mock presentations.",
      "Approach competition preparation with greater confidence and awareness.",
    ],
    details: {
      duration: "Customised according to individual needs",
      lessonDuration: "90 minutes",
      frequency: "Customised",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/june-showcase-2026-thumbnail.jpg",
      alt: "Learner rehearsing an oratorical speech on stage",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "futureready-leaders",
    title: "FutureReady Leaders: Entrepreneurship, Innovation and Digital Marketing",
    categoryId: "future-skills",
    cardSummary: "Turn ideas into practical projects through teamwork, problem-solving and responsible digital marketing.",
    suitableFor: "7–16 years, grouped into 7–9, 10–12 and 13–16",
    availabilityLabel: "Launching January 2027",
    overview: "FutureReady Leaders brings leadership, entrepreneurship, innovation and digital marketing together through practical challenges and a progressive team venture. Learners identify needs, develop and test ideas, explore simple business decisions and communicate the value of their solutions.",
    whoItSuits: "Learners are grouped by age, so a 7-year-old and a 15-year-old take on very different challenges. It suits children who are full of ideas, and those who need practice explaining their ideas to a team.",
    keyLearningAreas: [
      "Leadership, self-awareness, responsibility, communication and teamwork.",
      "Customer needs, entrepreneurial thinking and meaningful problem-solving.",
      "Design thinking, creative ideas, prototypes, testing and improvement.",
      "Venture planning, costs, pricing, value and introductory business sustainability.",
      "Branding, audience understanding, content and digital marketing.",
      "Digital safety, ethical promotion, privacy and responsible AI for older learners.",
    ],
    pathways: [
      {
        label: "7–9 years",
        copy: "Explore, Create & Discover: visual, guided activities, stories, games, simple prototypes and introductory business decisions.",
      },
      {
        label: "10–12 years",
        copy: "Investigate, Build & Communicate: customer needs, team venture development, simple budgets, branding and structured presentations.",
      },
      {
        label: "13–16 years",
        copy: "Analyse, Strategise & Lead: research, assumptions, risks, pricing, campaign strategy, ethical questions and evidence-based pitching.",
      },
    ],
    format: "A 26-week experiential journey combines mini-lessons, teamwork challenges, research activities, prototypes, business exercises, simulations, presentations and reflection. Weekly learning follows Explore → Learn → Create → Test → Improve → Reflect. The programme culminates in FutureReady Leaders Pitch Day and a student portfolio. Digital activities use supervised classroom simulations rather than requiring personal accounts, public posting or real transactions.",
    outcomes: [
      {
        label: "Ages 7–9 outcomes",
        items: [
          "Recognise positive leadership behaviours and cooperate within a team.",
          "Express ideas confidently and identify familiar problems or customer needs.",
          "Generate ideas, create a simple prototype and improve it through feedback.",
          "Understand introductory cost, price and value decisions.",
          "Create simple, honest messages for an audience.",
          "Explain and present a simple business or social-impact idea.",
        ],
      },
      {
        label: "Ages 10–12 outcomes",
        items: [
          "Take greater responsibility in a team and explain why a problem matters.",
          "Gather simple customer evidence and compare possible solutions.",
          "Build, test and improve a prototype while identifying basic assumptions or risks.",
          "Calculate simple costs and propose pricing.",
          "Develop a basic brand and connected marketing content for a target audience.",
          "Use evidence to explain decisions and deliver a structured team pitch.",
        ],
      },
      {
        label: "Ages 13–16 outcomes",
        items: [
          "Lead projects with greater independence and evaluate customer evidence.",
          "Assess assumptions, risks and trade-offs when developing a venture concept.",
          "Apply cost, pricing and basic margin concepts.",
          "Build and justify brand, channel and campaign choices.",
          "Examine ethical implications of marketing, data, AI and impact claims.",
          "Present and defend a venture concept using research, prototype evidence and considered responses to questions.",
        ],
      },
    ],
    extras: [
      "Final milestone: FutureReady Leaders Pitch Day and a student portfolio showing the learner’s development.",
    ],
    details: {
      duration: "26 weeks (about 6 months)",
      lessonDuration: "90 minutes",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/whatsapp-image-2026-11-03-at-3-19-46-pm.jpeg",
      alt: "Learners collaborating on creative projects and presentations",
    },
    providerLine: PROVIDER_LINE,
  },
  {
    slug: "marketing-minds",
    title: "Marketing Minds: Branding, Content and Campaigns",
    categoryId: "future-skills",
    cardSummary: "Understand audiences, build brand ideas and create purposeful marketing campaigns.",
    suitableFor: "13 and above: Secondary 13–16; Advanced 17–19; Professional 20+",
    availabilityLabel: "Launching January 2027",
    overview: "Marketing Minds connects consumer insight, brand strategy, content and campaigns with practical measurement. Learners follow the same broad marketing journey at increasing levels of independence, strategic reasoning and commercial application, producing work they can explain, revise and present.",
    whoItSuits: "Three levels keep teenagers, young adults and working adults with people at a similar stage. It suits students who are curious about how brands work, and adults who want a structured way to plan and measure a campaign.",
    keyLearningAreas: [
      "Brand foundations, positioning, identity, messaging and storytelling.",
      "Consumer insight, audience research and competitor understanding.",
      "Social content, short-form video, creators and community.",
      "Responsible generative AI and search and discovery marketing.",
      "Integrated campaign planning, media roles and simulated budgets.",
      "Customer journeys, conversion, retention, analytics and responsible advertising.",
    ],
    pathways: [
      {
        label: "Secondary 13–16",
        copy: "Guided brand discovery, customer personas, creative content and simple campaigns.",
      },
      {
        label: "Advanced 17–19",
        copy: "Research-led strategy, positioning, integrated campaigns, simulated media budgets and performance interpretation.",
      },
      {
        label: "Professional 20+",
        copy: "Business or client challenges, investment decisions, acquisition and retention, marketing operations and commercial recommendations.",
      },
    ],
    format: "A 24-week journey comprises ten two-week modules followed by a four-week Applied Campaign & Portfolio Showcase. Weekly sessions combine concept teaching, brand examples, research, creative tasks, simulations, analysis, presentation and revision. Each module produces a practical output. Evaluation is practical, criterion-based and formative, with feedback and improvement throughout.",
    outcomes: [
      {
        label: "Secondary outcomes",
        items: [
          "Explain how audiences, positioning, identity, content and media shape marketing.",
          "Use basic research to develop customer personas and a simple brand direction.",
          "Create purposeful content and short-form video concepts for an audience.",
          "Use AI for ideas and drafting while checking and improving outputs.",
          "Plan a simple integrated campaign, customer journey and simulated budget.",
          "Interpret basic metrics and present a responsible brand-and-campaign recommendation.",
        ],
      },
      {
        label: "Advanced outcomes",
        items: [
          "Analyse audiences, competitors and research to develop useful consumer insights.",
          "Defend positioning, value propositions and coherent brand messaging.",
          "Plan content, creators and media according to audience, channel role and objectives.",
          "Build and justify integrated campaigns and realistic simulated budgets.",
          "Interpret campaign metrics, identify performance issues and propose evidence-based improvements.",
          "Apply responsible AI and advertising principles and defend a client-style recommendation.",
        ],
      },
      {
        label: "Professional outcomes",
        items: [
          "Define a business or marketing challenge and measurable objectives.",
          "Translate customer, market and competitor evidence into strategic recommendations.",
          "Build coherent brand, content and customer-experience systems.",
          "Plan campaign investment, acquisition, conversion, CRM and retention journeys.",
          "Evaluate commercial metrics, attribution limits and performance; recommend justified improvements.",
          "Integrate AI responsibly and present professional recommendations with clear evidence and commercial reasoning.",
        ],
      },
    ],
    modules: [
      "Brand Builder",
      "Know Your Audience",
      "Brand Identity & Storytelling",
      "Content That Connects",
      "Short-Form Video, Creators & Community",
      "AI for Modern Marketing",
      "Search & Discovery Marketing",
      "Integrated Campaign Planning",
      "Customer Journey & Conversion",
      "Analytics, Optimisation & Responsible Advertising",
    ],
    extras: [
      "The last four weeks are an applied project: the Brand & Campaign Showcase for Secondary learners, the Integrated Marketing Campaign Challenge for Advanced, and the Applied Marketing Strategy Challenge for Professional.",
    ],
    details: {
      duration: "24 weeks (about 6 months)",
      lessonDuration: "2 hours",
      frequency: "Once weekly",
      location: "Speech Academy Asia Upper Thomson, 215H Upper Thomson Road, Singapore 574349",
    },
    image: {
      src: "/images/site/whatsapp-image-2026-11-03-at-3-19-46-pm.jpeg",
      alt: "Learners developing campaign ideas and presenting recommendations",
    },
    providerLine: PROVIDER_LINE,
  },
];

export const programmeOptions = [
  PROGRAMME_NOT_SURE,
  ...programmes.map((programme) => programme.title),
] as const;

export type ProgrammeOption = (typeof programmeOptions)[number];

export function getProgrammeBySlug(slug: string): ProgrammeRecord | undefined {
  return programmes.find((programme) => programme.slug === slug);
}

export function getProgrammesByCategory(categoryId: ProgrammeCategoryId): ProgrammeRecord[] {
  return programmes.filter((programme) => programme.categoryId === categoryId);
}

export function resolveProgrammeOption(programme?: string | null): string {
  if (!programme) return PROGRAMME_NOT_SURE;
  const trimmed = programme.trim();
  if (!trimmed) return PROGRAMME_NOT_SURE;
  const exact = programmeOptions.find(
    (option) => option.toLowerCase() === trimmed.toLowerCase(),
  );
  return exact ?? trimmed.slice(0, 120);
}

export function isOutcomeGroup(
  outcomes: ProgrammeRecord["outcomes"],
): outcomes is ProgrammeOutcomeGroup[] {
  return Array.isArray(outcomes) && outcomes.length > 0 && typeof outcomes[0] === "object";
}

