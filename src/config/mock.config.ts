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
    sectionStructure:
      "Section A: 20 Single-Choice MCQs (+4/-1) + Section B: 5 Numerical Value Qs (+4/-1) per subject",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 marks for every correct answer and -1 mark for every incorrect answer in both MCQ and Numerical sections.",
      "Unanswered or Marked-for-Review questions without a saved option carry 0 marks.",
      "Use the Question Palette on the right to jump between subjects and track Answered, Not Answered, and Marked states.",
      "Do not refresh or leave the test window during the exam. The timer runs continuously and auto-submits at 00:00.",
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
    sectionStructure:
      "Single Correct (+3/-1), One-or-More Correct (+4/-2), and Non-Negative Numerical (+4/0)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Multi-Concept Marking: Single-choice MCQs carry +3/-1; Multi-correct & Matrix questions carry +4/-2; Numericals carry +4/0.",
      "Check the question type tag at the top of each problem before locking your response.",
      "Avoid blind guessing in -2 negative marking sections; use Mark for Review to revisit tough problems.",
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
    sectionStructure:
      "Physics (30), Chemistry (30), English & Logical Reasoning (30), Mathematics (40) — +3 / -1",
    availableSubjects: [
      ...PCM_SUBJECTS,
      {
        slug: "english-lr",
        label: "English & Logical Reasoning",
        shortLabel: "Eng & LR",
        hasSyllabusChapters: false,
      },
    ],
    instructions: [
      "Marking Scheme: +3 marks for every correct answer and -1 mark for every incorrect answer across all 4 sections.",
      "Includes Physics, Chemistry, Mathematics, and English Proficiency & Logical Reasoning.",
      "Speed & Accuracy: Average ~1.35 minutes per question—skip lengthy calculations early and return via the palette.",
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
    sectionStructure:
      "Maths (40), Physics (35), Chemistry (35), Aptitude (10), English (5) — +1 / 0 (No Negative)",
    availableSubjects: [
      ...PCM_SUBJECTS,
      {
        slug: "english-aptitude",
        label: "English & Aptitude",
        shortLabel: "Eng & Apt",
        hasSyllabusChapters: false,
      },
    ],
    instructions: [
      "Zero Negative Marking: +1 mark for each correct answer and 0 marks deducted for incorrect answers.",
      "Covers Mathematics, Physics, Chemistry, Quantitative Aptitude, and English.",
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
    sectionStructure:
      "Physics & Chemistry (1 mark/Q) + Mathematics (2 marks/Q) — Zero Negative Marking",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: No marks are deducted for incorrect answers—do not leave any question unattempted.",
      "80% syllabus weightage comes from Class 12th and 20% from Class 11th.",
      "Use Save & Next to record your answer cleanly before switching questions.",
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
    sectionStructure:
      "Mathematics (80), Physics (40), Chemistry (40) — +1 / 0 (Zero Negative Marking)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 mark for every correct answer and 0 deduction for wrong or unattempted questions.",
      "Attempt All Questions: Because there is no negative penalty, mark your best choice on every question.",
      "Mathematics carries 50% of total marks in the full TG EAPCET paper.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-20", name: "Speed Test (20 Qs)", questions: 20, durationMin: 25, description: "No negative (+1 / 0)" },
      { id: "full-80", name: "EAPCET Mock (80 Qs)", questions: 80, durationMin: 90, description: "20 Phy + 20 Chem + 40 Maths" },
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