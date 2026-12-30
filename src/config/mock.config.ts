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
      { id: "sprint-10", name: "Quick Sprint (10 Qs)", questions: 10, durationMin: 24, description: "24m rapid drill" },
      { id: "drill-20", name: "Concept Drill (20 Qs)", questions: 20, durationMin: 48, description: "48m focused practice" },
      { id: "single-25", name: "Single Subject (25 Qs)", questions: 25, durationMin: 60, description: "1 subject full NTA section" },
      { id: "dual-50", name: "Two Subjects (50 Qs)", questions: 50, durationMin: 120, description: "2 subjects combined benchmark" },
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
      { id: "sprint-10", name: "Quick Drill (10 Qs)", questions: 10, durationMin: 35, description: "35m tough concept check" },
      { id: "single-18", name: "Single Subject (18 Qs)", questions: 18, durationMin: 60, description: "1 subject IIT section" },
      { id: "dual-36", name: "Two Subjects (36 Qs)", questions: 36, durationMin: 120, description: "2 subjects IIT practice" },
      { id: "full-54", name: "Full IIT Paper (54 Qs)", questions: 54, durationMin: 180, description: "Full 3-hour IIT paper" },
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
    defaultQuestionCount: 130,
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
      { id: "sprint-15", name: "Quick Sprint (15 Qs)", questions: 15, durationMin: 20, description: "20m speed drill" },
      { id: "section-30", name: "Single Section (30 Qs)", questions: 30, durationMin: 42, description: "1 subject BITSAT section" },
      { id: "half-65", name: "Half Mock (65 Qs)", questions: 65, durationMin: 90, description: "90m balanced speed test" },
      { id: "full-130", name: "Full BITSAT Mock (130 Qs)", questions: 130, durationMin: 180, description: "Official 130-Q BITS CBT" },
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
    defaultQuestionCount: 125,
    sectionStructure: "Maths (40), Physics (35), Chemistry (35), Aptitude (10), English (5) — +1 / 0",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for correct and 0 deducted for incorrect answers.",
      "Attempt every question before final submission since wrong responses carry no penalty.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "sprint-15", name: "Quick Sprint (15 Qs)", questions: 15, durationMin: 18, description: "No negative marking" },
      { id: "single-35", name: "Single Subject (35 Qs)", questions: 35, durationMin: 42, description: "1 subject full VIT section" },
      { id: "half-60", name: "Half Mock (60 Qs)", questions: 60, durationMin: 75, description: "75m balanced VIT set" },
      { id: "full-125", name: "Full VITEEE Mock (125 Qs)", questions: 125, durationMin: 150, description: "Full 150m VIT CBT" },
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
    defaultQuestionCount: 150,
    sectionStructure: "Physics & Chemistry (1 mark/Q) + Mathematics (2 marks/Q) — Zero Negative",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: No marks deducted for wrong answers — attempt all questions.",
      "80% syllabus weightage comes from Class 12th and 20% from Class 11th.",
      "Timer runs continuously and auto-submits when time expires.",
    ],
    presets: [
      { id: "sprint-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 18, description: "No negative (+1 / 0)" },
      { id: "single-50", name: "Single Subject (50 Qs)", questions: 50, durationMin: 60, description: "1 full CET subject" },
      { id: "dual-100", name: "Two Subjects (100 Qs)", questions: 100, durationMin: 120, description: "Physics + Chemistry full" },
      { id: "full-150", name: "Full MHT-CET (150 Qs)", questions: 150, durationMin: 180, description: "Complete 180m CET paper" },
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
    defaultQuestionCount: 160,
    sectionStructure: "Mathematics (80), Physics (40), Chemistry (40) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for every correct answer and 0 deduction for wrong answers.",
      "Mathematics carries 50% of total marks in the full TG EAPCET paper.",
      "Attempt every question before submitting.",
    ],
    presets: [
      { id: "sprint-20", name: "Speed Sprint (20 Qs)", questions: 20, durationMin: 22, description: "No negative (+1 / 0)" },
      { id: "single-40", name: "Single Subject (40 Qs)", questions: 40, durationMin: 45, description: "Phy / Chem full section" },
      { id: "half-80", name: "Half Mock (80 Qs)", questions: 80, durationMin: 90, description: "90m balanced PCM sprint" },
      { id: "full-160", name: "Full TG EAPCET (160 Qs)", questions: 160, durationMin: 180, description: "Complete 160-Q EAPCET" },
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
    defaultQuestionCount: 160,
    sectionStructure: "Mathematics (80), Physics (40), Chemistry (40) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 mark per correct answer, 0 penalty for wrong attempts.",
      "Focus on speed and direct formula recall across Intermediate 1st & 2nd Year syllabus.",
    ],
    presets: [
      { id: "sprint-20", name: "Speed Sprint (20 Qs)", questions: 20, durationMin: 22, description: "No negative (+1 / 0)" },
      { id: "single-40", name: "Single Subject (40 Qs)", questions: 40, durationMin: 45, description: "Phy / Chem full section" },
      { id: "half-80", name: "Half Mock (80 Qs)", questions: 80, durationMin: 90, description: "90m balanced PCM sprint" },
      { id: "full-160", name: "Full AP EAPCET (160 Qs)", questions: 160, durationMin: 180, description: "Complete 160-Q EAPCET" },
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
    defaultQuestionCount: 125,
    sectionStructure: "Maths (40), Physics (35), Chemistry (35), English & Aptitude (15) — +1 / 0",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for every correct answer, 0 negative marking.",
      "Covers NCERT-level PCM along with English & Quantitative Aptitude.",
    ],
    presets: [
      { id: "sprint-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 18, description: "No negative marking" },
      { id: "single-35", name: "Single Subject (35 Qs)", questions: 35, durationMin: 42, description: "1 subject SRM section" },
      { id: "half-60", name: "Half Mock (60 Qs)", questions: 60, durationMin: 75, description: "75m PCM + Aptitude" },
      { id: "full-125", name: "Full SRMJEEE (125 Qs)", questions: 125, durationMin: 150, description: "Full 150m SRM pattern" },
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
    defaultQuestionCount: 100,
    sectionStructure: "Maths (40), Physics (30), Chemistry (25), English (5) — +3 / -1",
    availableSubjects: PCM_ENG_APT_SUBJECTS,
    instructions: [
      "Marking Scheme: +3 for correct answer and -1 for incorrect answer.",
      "Questions are aligned with JEE Main / NCERT Class 11 & 12 difficulty.",
    ],
    presets: [
      { id: "sprint-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 22, description: "+3 / -1 accuracy drill" },
      { id: "single-30", name: "Single Subject (30 Qs)", questions: 30, durationMin: 45, description: "1 subject Amrita test" },
      { id: "half-50", name: "Half Mock (50 Qs)", questions: 50, durationMin: 75, description: "75m balanced test" },
      { id: "full-100", name: "Full AEEE Mock (100 Qs)", questions: 100, durationMin: 150, description: "Full 100-Q Amrita CBT" },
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
      { id: "sprint-10", name: "Quick Sprint (10 Qs)", questions: 10, durationMin: 20, description: "20m Manipal drill" },
      { id: "single-20", name: "Single Subject (20 Qs)", questions: 20, durationMin: 40, description: "1 subject MET benchmark" },
      { id: "dual-40", name: "Two Subjects (40 Qs)", questions: 40, durationMin: 80, description: "2 subjects combined" },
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
    defaultQuestionCount: 180,
    sectionStructure: "Physics (60), Chemistry (60), Mathematics (60) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for correct answer and 0 deduction for wrong answers.",
      "Extreme speed test (1 minute per question in the full 180-Q exam).",
    ],
    presets: [
      { id: "sprint-20", name: "Speed Sprint (20 Qs)", questions: 20, durationMin: 20, description: "1 min/Q speed drill" },
      { id: "single-60", name: "Single Subject (60 Qs)", questions: 60, durationMin: 60, description: "1 full COMEDK subject" },
      { id: "half-90", name: "Half Mock (90 Qs)", questions: 90, durationMin: 90, description: "90m half-length CBT" },
      { id: "full-180", name: "Full COMEDK (180 Qs)", questions: 180, durationMin: 180, description: "Full 180-Q COMEDK CBT" },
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
    defaultQuestionCount: 180,
    sectionStructure: "Physics (60), Chemistry (60), Mathematics (60) — +1 / 0 (Zero Negative)",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Zero Negative Marking: +1 for correct, 0 negative marking.",
      "Heavily based on 1st & 2nd PUC (NCERT) concepts and direct applications.",
    ],
    presets: [
      { id: "sprint-20", name: "PUC Sprint (20 Qs)", questions: 20, durationMin: 24, description: "NCERT/PUC speed test" },
      { id: "single-60", name: "Single Subject (60 Qs)", questions: 60, durationMin: 70, description: "1 full KCET paper" },
      { id: "half-90", name: "Half Mock (90 Qs)", questions: 90, durationMin: 105, description: "90-Q PCM simulation" },
      { id: "full-180", name: "Full KCET PCM (180 Qs)", questions: 180, durationMin: 210, description: "All 3 KCET papers combined" },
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
    defaultQuestionCount: 155,
    sectionStructure: "Mathematics (100 marks) + Physics & Chemistry (100 marks) — Cat I/II/III",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Includes single-correct with 1/4th negative marking and multi-correct conceptual questions.",
      "Mathematics holds 50% of the total score weightage.",
    ],
    presets: [
      { id: "sprint-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 24, description: "WBJEE level drill" },
      { id: "single-40", name: "Single Subject (40 Qs)", questions: 40, durationMin: 60, description: "1 full Phy / Chem paper" },
      { id: "half-75", name: "Maths Paper (75 Qs)", questions: 75, durationMin: 120, description: "Full 2-hour Paper I" },
      { id: "full-155", name: "Full WBJEE (155 Qs)", questions: 155, durationMin: 240, description: "Paper I + Paper II full" },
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
      { id: "sprint-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 30, description: "SUPR + REAP warmup" },
      { id: "supr-30", name: "SUPR Focus (30 Qs)", questions: 30, durationMin: 60, description: "60m subject proficiency" },
      { id: "full-60", name: "Full UGEE Mock (60 Qs)", questions: 60, durationMin: 150, description: "Full SUPR + REAP mock" },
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
    defaultQuestionCount: 150,
    sectionStructure: "Maths (75), Physics (45), Chemistry (30) — +4 / -1",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 for every correct answer and -1 for every incorrect answer.",
      "Mathematics carries the highest weightage in the KEAM engineering paper.",
    ],
    presets: [
      { id: "sprint-20", name: "Quick Drill (20 Qs)", questions: 20, durationMin: 24, description: "+4 / -1 accuracy drill" },
      { id: "single-50", name: "Single Subject (50 Qs)", questions: 50, durationMin: 60, description: "1 subject KEAM test" },
      { id: "half-75", name: "Half Mock (75 Qs)", questions: 75, durationMin: 90, description: "90m half-length CBT" },
      { id: "full-150", name: "Full KEAM Mock (150 Qs)", questions: 150, durationMin: 180, description: "Full 180m KEAM CBT" },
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
    defaultQuestionCount: 120,
    sectionStructure: "Physics (40), Chemistry (40), Mathematics (40) — +1 / -0.25",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +1 for correct answer and -0.25 for incorrect answer.",
      "Strictly aligned with NCERT Class 12th syllabus.",
    ],
    presets: [
      { id: "sprint-15", name: "NCERT Sprint (15 Qs)", questions: 15, durationMin: 22, description: "+1 / -0.25 drill" },
      { id: "single-40", name: "Single Subject (40 Qs)", questions: 40, durationMin: 60, description: "1 full GUJCET subject" },
      { id: "dual-80", name: "Two Subjects (80 Qs)", questions: 80, durationMin: 120, description: "Phy + Chem combined" },
      { id: "full-120", name: "Full GUJCET (120 Qs)", questions: 120, durationMin: 180, description: "Full 120-Q PCM paper" },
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
    defaultQuestionCount: 120,
    sectionStructure: "Physics (40), Chemistry (40), Mathematics (40) — +4 / -1",
    availableSubjects: PCM_SUBJECTS,
    instructions: [
      "Marking Scheme: +4 for correct answer and -1 for incorrect answer.",
      "Balanced Class 11 & 12 NCERT-level objective questions.",
    ],
    presets: [
      { id: "sprint-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 22, description: "+4 / -1 drill" },
      { id: "single-40", name: "Single Subject (40 Qs)", questions: 40, durationMin: 60, description: "1 full KIITEE subject" },
      { id: "half-60", name: "Half Mock (60 Qs)", questions: 60, durationMin: 90, description: "90m PCM benchmark" },
      { id: "full-120", name: "Full KIITEE (120 Qs)", questions: 120, durationMin: 180, description: "Full 120-Q KIITEE CBT" },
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
