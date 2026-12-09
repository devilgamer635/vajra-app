// ===== [SECTION: CONFIG / exams.config] =====
export interface ExamSectionRule {
  name: string;
  questionType: "mcq" | "numerical" | "multi_correct";
  positiveMarks: number;
  negativeMarks: number;
  ratioOfSubject: number; // e.g. 0.8 = 80% MCQ, 0.2 = 20% Numerical
}

export interface ExamPatternConfig {
  slug: string;
  name: string;
  shortName: string;
  startedYear: number;
  subjects: string[];
  allowedQuestionCounts: number[];
  defaultDurationMinutes: number;
  minutesPerQuestion: number;
  sections: ExamSectionRule[];
  description: string;
}

export const EXAM_PATTERNS: Record<string, ExamPatternConfig> = {
  "jee-main": {
    slug: "jee-main",
    name: "JEE Main",
    shortName: "JEE Main",
    startedYear: 2002,
    subjects: ["Physics", "Chemistry", "Mathematics"],
    allowedQuestionCounts: [30, 45, 60, 75],
    defaultDurationMinutes: 180,
    minutesPerQuestion: 2.4,
    sections: [
      { name: "Section A (MCQ)", questionType: "mcq", positiveMarks: 4, negativeMarks: 1, ratioOfSubject: 0.8 },
      { name: "Section B (Numerical)", questionType: "numerical", positiveMarks: 4, negativeMarks: 1, ratioOfSubject: 0.2 },
    ],
    description: "NTA pattern with Section A (Single-Choice MCQ) and Section B (Numerical Value).",
  },
  "jee-advanced": {
    slug: "jee-advanced",
    name: "JEE Advanced",
    shortName: "JEE Adv",
    startedYear: 1978,
    subjects: ["Physics", "Chemistry", "Mathematics"],
    allowedQuestionCounts: [18, 36, 54],
    defaultDurationMinutes: 180,
    minutesPerQuestion: 3.3,
    sections: [
      { name: "Single Correct", questionType: "mcq", positiveMarks: 3, negativeMarks: 1, ratioOfSubject: 0.4 },
      { name: "Multi Correct", questionType: "multi_correct", positiveMarks: 4, negativeMarks: 2, ratioOfSubject: 0.3 },
      { name: "Numerical / Integer", questionType: "numerical", positiveMarks: 4, negativeMarks: 0, ratioOfSubject: 0.3 },
    ],
    description: "Multi-section IIT pattern with partial/negative marking and non-negative numericals.",
  },
  bitsat: {
    slug: "bitsat",
    name: "BITSAT",
    shortName: "BITSAT",
    startedYear: 2005,
    subjects: ["Physics", "Chemistry", "Mathematics", "English & Logical Reasoning"],
    allowedQuestionCounts: [40, 65, 130],
    defaultDurationMinutes: 180,
    minutesPerQuestion: 1.38,
    sections: [
      { name: "MCQ", questionType: "mcq", positiveMarks: 3, negativeMarks: 1, ratioOfSubject: 1.0 },
    ],
    description: "Speed-focused BITS Pilani exam (+3 / -1) across PCM + English & Logic.",
  },
  "tg-eapcet": {
    slug: "tg-eapcet",
    name: "TG EAPCET",
    shortName: "TG EAPCET",
    startedYear: 2015,
    subjects: ["Mathematics", "Physics", "Chemistry"],
    allowedQuestionCounts: [40, 80, 160],
    defaultDurationMinutes: 180,
    minutesPerQuestion: 1.125,
    sections: [
      { name: "MCQ (No Negative)", questionType: "mcq", positiveMarks: 1, negativeMarks: 0, ratioOfSubject: 1.0 },
    ],
    description: "Telangana engineering entrance (+1, zero negative marking, 50% Maths weightage).",
  },
  "mht-cet": {
    slug: "mht-cet",
    name: "MHT CET",
    shortName: "MHT CET",
    startedYear: 2016,
    subjects: ["Physics", "Chemistry", "Mathematics"],
    allowedQuestionCounts: [50, 100, 150],
    defaultDurationMinutes: 180,
    minutesPerQuestion: 1.2,
    sections: [
      { name: "MCQ (No Negative)", questionType: "mcq", positiveMarks: 1, negativeMarks: 0, ratioOfSubject: 1.0 },
    ],
    description: "Maharashtra engineering entrance with zero negative marking (Maths carries 2 marks/Q in full paper).",
  },
  viteee: {
    slug: "viteee",
    name: "VITEEE",
    shortName: "VITEEE",
    startedYear: 2006,
    subjects: ["Mathematics", "Physics", "Chemistry", "English", "Aptitude"],
    allowedQuestionCounts: [50, 100, 125],
    defaultDurationMinutes: 150,
    minutesPerQuestion: 1.2,
    sections: [
      { name: "MCQ (No Negative)", questionType: "mcq", positiveMarks: 1, negativeMarks: 0, ratioOfSubject: 1.0 },
    ],
    description: "VIT entrance exam (+1, no negative marking).",
  },
};
// ===== [END SECTION] =====
