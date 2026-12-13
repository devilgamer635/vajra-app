// ===== [SECTION: CONFIG / mock.config] =====
export interface MockSubjectOption {
  slug: string;
  label: string;
  shortLabel: string;
  hasSyllabusChapters?: boolean;
}

export interface ExamPatternConfig {
  examSlug: string;
  label: string;
  conductingBody: string;
  badgeLabel: string;
  positiveMarks: number;
  negativeMarks: number;
  defaultDurationMin: number;
  defaultQuestionCount: number;
  sectionStructure: string;
  availableSubjects: MockSubjectOption[];
  instructions: string[];
  presets: {
    id: string;
    name: string;
    questions: number;
    durationMin: number;
    description: string;
  }[];
}

const PCM_SUBJECTS: MockSubjectOption[] = [
  { slug: "physics", label: "Physics", shortLabel: "Physics", hasSyllabusChapters: true },
  { slug: "chemistry", label: "Chemistry", shortLabel: "Chemistry", hasSyllabusChapters: true },
  { slug: "mathematics", label: "Mathematics", shortLabel: "Maths", hasSyllabusChapters: true },
];

const PCM_ENG_APT_SUBJECTS: MockSubjectOption[] = [
  ...PCM_SUBJECTS,
  { slug: "english-aptitude", label: "English & Aptitude", shortLabel: "Eng & Apt", hasSyllabusChapters: false },
];

export const MOCK_EXAM_PATTERNS: Record<string, ExamPatternConfig> = {
  "jee-main": {
    examSlug: "jee-main",
    label: "JEE Main (NTA Pattern)",
    conductingBody: "National Testing Agency (NTA)",
    badgeLabel: "NTA JEE Main CBT",
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 75,
    sectionStructure: "Section A: 20 MCQs (+4/-1) + Section B: 5 Numericals (+4/-1) per subject",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 for correct, -1 for incorrect in both MCQ and Numerical sections.",
      "Unanswered or Marked-for-Review questions without a saved option carry 0 marks.",
      "Use the Question Palette to jump between subjects and track Answered and Marked states.",
      "Timer runs continuously and auto-submits at 00:00.",
    ],
    presets: [
      { id: "quick-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 30, description: "30m focused practice" },
      { id: "subject-30", name: "Subject Test (30 Qs)", questions: 30, durationMin: 60, description: "60m subject benchmark" },
      { id: "full-75", name: "Full NTA Mock (75 Qs)", questions: 75, durationMin: 180, description: "Full 3-hour NTA CBT" },
    ],
  },
  "jee-advanced": {
    examSlug: "jee-advanced",
    label: "JEE Advanced (IIT Pattern)",
    conductingBody: "Joint Admission Board (IITs)",
    badgeLabel: "IIT JEE Advanced CBT",
    positiveMarks: 4,
    negativeMarks: 2,
    defaultDurationMin: 180,
    defaultQuestionCount: 54,
    sectionStructure: "Single Correct (+3/-1), Multi-Correct (+4/-2), and Numerical (+4/0)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Multi-Concept Marking: Check the question type tag before locking your response.",
      "Avoid blind guessing in negative-marking sections; use Mark for Review to revisit tough problems.",
      "The 180-minute paper clock runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-15", name: "Concept Drill (15 Qs)", questions: 15, durationMin: 45, description: "Multi-concept drill" },
      { id: "full-54", name: "Paper Simulation (54 Qs)", questions: 54, durationMin: 180, description: "Full 3-hour IIT paper" },
    ],
  },
  bitsat: {
    examSlug: "bitsat",
    label: "BITSAT (BITS Pilani CBT)",
    conductingBody: "BITS Pilani",
    badgeLabel: "BITS Pilani CBT",
    positiveMarks: 3,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 100,
    sectionStructure: "Physics (30), Chemistry (30), English & LR (30), Maths (40) — +3 / -1",
    availableSubjects: [
      ...PCM_SUBJECTS,
      { slug: "english-lr", label: "English & Logical Reasoning", shortLabel: "Eng & LR", hasSyllabusChapters: false },
    ],
    instructions: [
      "Marking Scheme: +3 for correct and -1 for incorrect across all 4 sections.",
      "Speed & Accuracy: Average ~1.35 minutes per question — skip lengthy calculations early.",
      "Timer runs continuously and auto-submits when the allotted duration ends.",
    ],
    presets: [
      { id: "speed-30", name: "Speed Drill (30 Qs)", questions: 30, durationMin: 40, description: "High-speed accuracy" },
      { id: "full-100", name: "Full BITSAT Mock (100 Qs)", questions: 100, durationMin: 180, description: "PCM + English & LR" },
    ],
  },
  viteee: {
    examSlug: "viteee",
    label: "VITEEE (VIT CBT)",
    conductingBody: "Vellore Institute of Technology (VIT)",
    badgeLabel: "VITEEE CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 150,
    defaultQuestionCount: 75,
    sectionStructure: "Maths (40), Physics (35), Chemistry (35), Aptitude (10), English (5) — +1 / 0",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for correct and 0 deducted for incorrect answers.",
      "Attempt every question before final submission since wrong responses carry no penalty.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-25", name: "Practice Set (25 Qs)", questions: 25, durationMin: 30, description: "No negative marking" },
      { id: "full-75", name: "VITEEE Mock (75 Qs)", questions: 75, durationMin: 150, description: "PCM + English & Aptitude" },
    ],
  },
  "mht-cet": {
    examSlug: "mht-cet",
    label: "MHT CET (Maharashtra CBT)",
    conductingBody: "State CET Cell, Maharashtra",
    badgeLabel: "MHT CET CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 90,
    defaultQuestionCount: 50,
    sectionStructure: "Physics & Chemistry (1 mark/Q) + Mathematics (2 marks/Q) — Zero Negative",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: No marks deducted for wrong answers — attempt all questions.",
      "80% syllabus weightage comes from Class 12th and 20% from Class 11th.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-20", name: "Practice Set (20 Qs)", questions: 20, durationMin: 25, description: "No negative (+1 / 0)" },
      { id: "full-50", name: "CET Mock (50 Qs)", questions: 50, durationMin: 90, description: "90-minute CBT session" },
    ],
  },
  "tg-eapcet": {
    examSlug: "tg-eapcet",
    label: "TG EAPCET (Telangana CBT)",
    conductingBody: "JNTUH / TGCHE",
    badgeLabel: "TG EAPCET CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 180,
    defaultQuestionCount: 80,
    sectionStructure: "Mathematics (80), Physics (40), Chemistry (40) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for every correct answer and 0 deduction for wrong answers.",
      "Mathematics carries 50% of total marks in the full TG EAPCET paper.",
      "Attempt every question before submitting.",
    ],
    presets: [
      { id: "quick-20", name: "Speed Test (20 Qs)", questions: 20, durationMin: 25, description: "No negative (+1 / 0)" },
      { id: "full-80", name: "EAPCET Mock (80 Qs)", questions: 80, durationMin: 90, description: "Balanced PCM sprint" },
    ],
  },
  "ap-eapcet": {
    examSlug: "ap-eapcet",
    label: "AP EAPCET (Andhra Pradesh CBT)",
    conductingBody: "JNTU Kakinada / APSCHE",
    badgeLabel: "AP EAPCET CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 180,
    defaultQuestionCount: 80,
    sectionStructure: "Mathematics (80), Physics (40), Chemistry (40) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 mark per correct answer, 0 penalty for wrong attempts.",
      "Focus on speed and direct formula recall across Intermediate 1st & 2nd Year syllabus.",
    ],
    presets: [
      { id: "quick-20", name: "Speed Test (20 Qs)", questions: 20, durationMin: 25, description: "No negative (+1 / 0)" },
      { id: "full-80", name: "AP EAPCET Mock (80 Qs)", questions: 80, durationMin: 90, description: "Balanced PCM sprint" },
    ],
  },
  srmjeee: {
    examSlug: "srmjeee",
    label: "SRMJEEE (SRMIST Online)",
    conductingBody: "SRM Institute of Science & Technology",
    badgeLabel: "SRMJEEE CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 150,
    defaultQuestionCount: 75,
    sectionStructure: "Maths (40), Physics (35), Chemistry (35), English & Aptitude (15) — +1 / 0",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for every correct answer, 0 negative marking.",
      "Covers NCERT-level PCM along with English & Quantitative Aptitude.",
    ],
    presets: [
      { id: "quick-25", name: "Quick Drill (25 Qs)", questions: 25, durationMin: 30, description: "No negative marking" },
      { id: "full-75", name: "SRMJEEE Mock (75 Qs)", questions: 75, durationMin: 150, description: "PCM + Eng & Aptitude" },
    ],
  },
  aeee: {
    examSlug: "aeee",
    label: "AEEE (Amrita Engineering CBT)",
    conductingBody: "Amrita Vishwa Vidyapeetham",
    badgeLabel: "Amrita AEEE CBT",
    positiveMarks: 3,
    negativeMarks: 1,
    defaultDurationMin: 150,
    defaultQuestionCount: 75,
    sectionStructure: "Maths (40), Physics (30), Chemistry (25), English (5) — +3 / -1",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Marking Scheme: +3 for correct answer and -1 for incorrect answer.",
      "Questions are aligned with JEE Main / NCERT Class 11 & 12 difficulty.",
    ],
    presets: [
      { id: "quick-20", name: "Quick Drill (20 Qs)", questions: 20, durationMin: 30, description: "+3 / -1 accuracy drill" },
      { id: "full-75", name: "AEEE Mock (75 Qs)", questions: 75, durationMin: 150, description: "Full Amrita pattern" },
    ],
  },
  met: {
    examSlug: "met",
    label: "MET (Manipal Entrance Test)",
    conductingBody: "Manipal Academy of Higher Education (MAHE)",
    badgeLabel: "Manipal MET CBT",
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 120,
    defaultQuestionCount: 60,
    sectionStructure: "Maths (20), Physics (15), Chemistry (15), English (10) — +4 / -1",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 for correct MCQ, -1 for incorrect MCQ; Numericals carry 0 negative.",
      "High-speed 120-minute exam; manage time across PCM and English.",
    ],
    presets: [
      { id: "quick-20", name: "Quick Drill (20 Qs)", questions: 20, durationMin: 30, description: "30m Manipal drill" },
      { id: "full-60", name: "Full MET Mock (60 Qs)", questions: 60, durationMin: 120, description: "Official 60-Q format" },
    ],
  },
  comedk: {
    examSlug: "comedk",
    label: "COMEDK UGET (Karnataka)",
    conductingBody: "COMEDK",
    badgeLabel: "COMEDK UGET CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 180,
    defaultQuestionCount: 90,
    sectionStructure: "Physics (60), Chemistry (60), Mathematics (60) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for correct answer and 0 deduction for wrong answers.",
      "Extreme speed test (1 minute per question in the full 180-Q exam).",
    ],
    presets: [
      { id: "speed-30", name: "Speed Sprint (30 Qs)", questions: 30, durationMin: 30, description: "1 min/Q speed drill" },
      { id: "full-90", name: "COMEDK Mock (90 Qs)", questions: 90, durationMin: 90, description: "90m half-length CBT" },
    ],
  },
  kcet: {
    examSlug: "kcet",
    label: "KCET (Karnataka CET)",
    conductingBody: "KEA Karnataka",
    badgeLabel: "KCET Pattern",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 180,
    defaultQuestionCount: 90,
    sectionStructure: "Physics (60), Chemistry (60), Mathematics (60) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for correct, 0 negative marking.",
      "Heavily based on 1st & 2nd PUC (NCERT) concepts and direct applications.",
    ],
    presets: [
      { id: "speed-30", name: "PUC Drill (30 Qs)", questions: 30, durationMin: 35, description: "NCERT/PUC speed test" },
      { id: "full-90", name: "KCET Mock (90 Qs)", questions: 90, durationMin: 105, description: "90-Q PCM simulation" },
    ],
  },
  wbjee: {
    examSlug: "wbjee",
    label: "WBJEE (West Bengal JEE)",
    conductingBody: "WBJEEB",
    badgeLabel: "WBJEE Pattern",
    positiveMarks: 2,
    negativeMarks: 0.5,
    defaultDurationMin: 180,
    defaultQuestionCount: 75,
    sectionStructure: "Mathematics (100 marks) + Physics & Chemistry (100 marks) — Cat I/II/III",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Includes single-correct with 1/4th negative marking and multi-correct conceptual questions.",
      "Mathematics holds 50% of the total score weightage.",
    ],
    presets: [
      { id: "quick-25", name: "Concept Drill (25 Qs)", questions: 25, durationMin: 40, description: "WBJEE level drill" },
      { id: "full-75", name: "WBJEE Mock (75 Qs)", questions: 75, durationMin: 150, description: "Full PCM simulation" },
    ],
  },
  ugee: {
    examSlug: "ugee",
    label: "IIIT-H UGEE (SUPR + REAP)",
    conductingBody: "IIIT Hyderabad",
    badgeLabel: "IIIT-H UGEE CBT",
    positiveMarks: 2,
    negativeMarks: 0.5,
    defaultDurationMin: 180,
    defaultQuestionCount: 60,
    sectionStructure: "SUPR (PCM Fundamentals) + REAP (Logical Reasoning & Linguistics)",
    availableSubjects: [
      ...PCM_SUBJECTS,
      { slug: "english-lr", label: "REAP Logical Reasoning & Linguistics", shortLabel: "REAP LR", hasSyllabusChapters: false },
    ],
    instructions: [
      "Combines Subject Proficiency (SUPR) in PCM with Research Aptitude (REAP).",
      "Focus on deep reasoning, puzzles, data interpretation, and clean conceptual physics/maths.",
    ],
    presets: [
      { id: "quick-20", name: "SUPR+REAP Drill (20 Qs)", questions: 20, durationMin: 40, description: "Mixed reasoning drill" },
      { id: "full-60", name: "UGEE Mock (60 Qs)", questions: 60, durationMin: 150, description: "Full SUPR + REAP mock" },
    ],
  },
  keam: {
    examSlug: "keam",
    label: "KEAM (Kerala Engineering)",
    conductingBody: "CEE Kerala",
    badgeLabel: "KEAM CBT",
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 75,
    sectionStructure: "Maths (75), Physics (45), Chemistry (30) — +4 / -1",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 for every correct answer and -1 for every incorrect answer.",
      "Mathematics carries the highest weightage in the KEAM engineering paper.",
    ],
    presets: [
      { id: "quick-25", name: "Quick Drill (25 Qs)", questions: 25, durationMin: 35, description: "+4 / -1 drill" },
      { id: "full-75", name: "KEAM Mock (75 Qs)", questions: 75, durationMin: 120, description: "Half-length KEAM CBT" },
    ],
  },
  gujcet: {
    examSlug: "gujcet",
    label: "GUJCET (Gujarat CET)",
    conductingBody: "GSEB Gujarat",
    badgeLabel: "GUJCET Pattern",
    positiveMarks: 1,
    negativeMarks: 0.25,
    defaultDurationMin: 180,
    defaultQuestionCount: 60,
    sectionStructure: "Physics (40), Chemistry (40), Mathematics (40) — +1 / -0.25",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +1 for correct answer and -0.25 for incorrect answer.",
      "Strictly aligned with NCERT Class 12th syllabus.",
    ],
    presets: [
      { id: "quick-20", name: "NCERT Drill (20 Qs)", questions: 20, durationMin: 25, description: "+1 / -0.25 drill" },
      { id: "full-60", name: "GUJCET Mock (60 Qs)", questions: 60, durationMin: 90, description: "Balanced PCM mock" },
    ],
  },
  kiitee: {
    examSlug: "kiitee",
    label: "KIITEE (KIIT Engineering)",
    conductingBody: "KIIT University",
    badgeLabel: "KIITEE CBT",
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 150,
    defaultQuestionCount: 60,
    sectionStructure: "Physics (40), Chemistry (40), Mathematics (40) — +4 / -1",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 for correct answer and -1 for incorrect answer.",
      "Balanced Class 11 & 12 NCERT-level objective questions.",
    ],
    presets: [
      { id: "quick-20", name: "Quick Drill (20 Qs)", questions: 20, durationMin: 30, description: "30m practice set" },
      { id: "full-60", name: "KIITEE Mock (60 Qs)", questions: 60, durationMin: 120, description: "Balanced PCM mock" },
    ],
  },
};

export function estimatePercentile(scorePct: number): number {
  if (scorePct >= 92) return 99.8;
  if (scorePct >= 82) return 99.1;
  if (scorePct >= 70) return 97.6;
  if (scorePct >= 58) return 94.8;
  if (scorePct >= 45) return 89.5;
  if (scorePct >= 33) return 81.2;
  if (scorePct >= 20) return 68.4;
  return Math.max(15, Math.round(scorePct * 2.5 * 10) / 10);
}
// ===== [END SECTION] =====
