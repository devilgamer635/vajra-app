// ===== [SECTION: CONFIG / mock.config] =====
export interface ExamPatternConfig {
  examSlug: string;
  label: string;
  badgeLabel: string;
  positiveMarks: number;
  negativeMarks: number;
  defaultDurationMin: number;
  defaultQuestionCount: number;
  sectionStructure: string;
  instructions: string[];
  presets: {
    id: string;
    name: string;
    questions: number;
    durationMin: number;
    description: string;
  }[];
}

export const MOCK_EXAM_PATTERNS: Record<string, ExamPatternConfig> = {
  "jee-main": {
    examSlug: "jee-main",
    label: "JEE Main (NTA Pattern)",
    badgeLabel: "NTA JEE Main CBT",
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 75,
    sectionStructure: "Section A: 20 Single-Choice MCQs (+4/-1) + Section B: 5 Numerical Value Qs (+4/-1) per subject",
    instructions: [
      "Marking Scheme: +4 marks for every correct response and -1 mark for every incorrect response in both MCQ and Numerical sections.",
      "Unanswered or marked-for-review questions without a saved response carry 0 marks.",
      "For Section B Numerical questions, enter the exact integer or rounded value using the on-screen NTA keypad.",
      "The countdown timer runs continuously once started and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 30, description: "30-minute focused practice set" },
      { id: "subject-30", name: "Subject Test (30 Qs)", questions: 30, durationMin: 60, description: "1-hour single or mixed subject test" },
      { id: "full-75", name: "Full NTA Mock (75 Qs)", questions: 75, durationMin: 180, description: "25 Physics + 25 Chemistry + 25 Maths" },
    ],
  },
  "jee-advanced": {
    examSlug: "jee-advanced",
    label: "JEE Advanced (IIT Pattern)",
    badgeLabel: "IIT JEE Advanced CBT",
    positiveMarks: 4,
    negativeMarks: 2,
    defaultDurationMin: 180,
    defaultQuestionCount: 54,
    sectionStructure: "Single Correct (+3/-1), One-or-More Correct (+4/-2 with partial), and Numerical/Integer (+4/0)",
    instructions: [
      "Multi-Concept Marking: Single-choice MCQs carry +3/-1; Multi-correct & Matrix questions carry +4/-2; Non-negative Numericals carry +4/0.",
      "Read each question header carefully to verify whether partial marking or negative marking applies.",
      "Deep multi-concept problems require careful elimination—avoid blind guessing on -2 sections.",
      "The 180-minute paper clock runs continuously and auto-submits upon completion.",
    ],
    presets: [
      { id: "quick-15", name: "Concept Drill (15 Qs)", questions: 15, durationMin: 45, description: "Multi-concept problem solving" },
      { id: "full-54", name: "Paper Simulation (54 Qs)", questions: 54, durationMin: 180, description: "18 Physics + 18 Chemistry + 18 Maths" },
    ],
  },
  bitsat: {
    examSlug: "bitsat",
    label: "BITSAT (BITS Pilani CBT)",
    badgeLabel: "BITSAT Speed CBT",
    positiveMarks: 3,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 90,
    sectionStructure: "130 Total Qs in full exam (Physics 30, Chemistry 30, English & LR 30, Maths 40) — +3 / -1",
    instructions: [
      "Marking Scheme: +3 marks for every correct answer and -1 mark for every incorrect answer across all sections.",
      "Speed & Accuracy: BITSAT averages ~1.38 minutes per question—keep calculations crisp and skip time sinks early.",
      "All questions are Single-Choice MCQs with 4 options.",
      "Timer runs continuously and auto-submits when the allotted duration ends.",
    ],
    presets: [
      { id: "speed-30", name: "Speed Drill (30 Qs)", questions: 30, durationMin: 40, description: "High-speed accuracy practice" },
      { id: "full-90", name: "PCM Mock (90 Qs)", questions: 90, durationMin: 180, description: "30 Physics + 30 Chemistry + 30 Maths" },
    ],
  },
  "tg-eapcet": {
    examSlug: "tg-eapcet",
    label: "TG EAPCET (Telangana CBT)",
    badgeLabel: "TG EAPCET CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 180,
    defaultQuestionCount: 80,
    sectionStructure: "160 Total Qs in full paper (Mathematics 80, Physics 40, Chemistry 40) — +1 / 0 (No Negative)",
    instructions: [
      "Zero Negative Marking: +1 mark for every correct answer and 0 deduction for wrong or unattempted questions.",
      "Attempt All Questions: Because there is no negative penalty, ensure every question has a marked option before submitting.",
      "Mathematics carries 50% of the total weightage in the full TG EAPCET examination.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-20", name: "Speed Test (20 Qs)", questions: 20, durationMin: 25, description: "No negative marking (+1 / 0)" },
      { id: "full-80", name: "Half-Paper Mock (80 Qs)", questions: 80, durationMin: 90, description: "20 Physics + 20 Chemistry + 40 Maths" },
    ],
  },
  "mht-cet": {
    examSlug: "mht-cet",
    label: "MHT CET (Maharashtra CBT)",
    badgeLabel: "MHT CET CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 90,
    defaultQuestionCount: 50,
    sectionStructure: "Physics & Chemistry (1 mark/Q) + Mathematics (2 marks/Q) — Zero Negative Marking",
    instructions: [
      "Zero Negative Marking: No marks are deducted for incorrect answers—do not leave any question unattempted.",
      "Time-Locked Sections: In the official MHT CET, Physics + Chemistry (90 mins) and Mathematics (90 mins) are timed separately.",
      "80% syllabus weightage comes from Class 12th and 20% from Class 11th.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-20", name: "Practice Set (20 Qs)", questions: 20, durationMin: 25, description: "No negative marking (+1 / 0)" },
      { id: "full-50", name: "Subject Mock (50 Qs)", questions: 50, durationMin: 90, description: "Standard 90-minute session" },
    ],
  },
  viteee: {
    examSlug: "viteee",
    label: "VITEEE (VIT CBT)",
    badgeLabel: "VITEEE CBT",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 150,
    defaultQuestionCount: 60,
    sectionStructure: "125 Total Qs in full exam (Maths 40, Physics 35, Chemistry 35, Aptitude 10, English 5) — +1 / 0",
    instructions: [
      "Zero Negative Marking: +1 mark for each correct answer and 0 marks deducted for incorrect answers.",
      "Duration & Pacing: Official VITEEE is 2 hours 30 minutes (150 minutes) for 125 questions (~1.2 mins/question).",
      "Attempt every question before final submission since wrong answers carry no penalty.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "quick-20", name: "Practice Set (20 Qs)", questions: 20, durationMin: 30, description: "No negative marking (+1 / 0)" },
      { id: "full-60", name: "PCM Mock (60 Qs)", questions: 60, durationMin: 150, description: "20 Physics + 20 Chemistry + 20 Maths" },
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
