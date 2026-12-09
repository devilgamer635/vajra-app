// ===== [SECTION: CONFIG / mock.config] =====
export interface ExamPatternConfig {
  examSlug: string;
  label: string;
  positiveMarks: number;
  negativeMarks: number;
  defaultDurationMin: number;
  defaultQuestionCount: number;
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
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 75,
    presets: [
      { id: "quick-15", name: "Quick Drill (15 Qs)", questions: 15, durationMin: 30, description: "30-minute focused practice set" },
      { id: "subject-30", name: "Subject Test (30 Qs)", questions: 30, durationMin: 60, description: "1-hour single or mixed subject test" },
      { id: "full-75", name: "Full NTA Mock (75 Qs)", questions: 75, durationMin: 180, description: "25 Physics + 25 Chemistry + 25 Maths" },
    ],
  },
  "jee-advanced": {
    examSlug: "jee-advanced",
    label: "JEE Advanced Pattern",
    positiveMarks: 4,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 54,
    presets: [
      { id: "quick-15", name: "Concept Drill (15 Qs)", questions: 15, durationMin: 45, description: "Multi-concept problem solving" },
      { id: "full-54", name: "Paper Simulation (54 Qs)", questions: 54, durationMin: 180, description: "18 Physics + 18 Chemistry + 18 Maths" },
    ],
  },
  bitsat: {
    examSlug: "bitsat",
    label: "BITSAT Pattern",
    positiveMarks: 3,
    negativeMarks: 1,
    defaultDurationMin: 180,
    defaultQuestionCount: 90,
    presets: [
      { id: "speed-30", name: "Speed Drill (30 Qs)", questions: 30, durationMin: 40, description: "High-speed accuracy practice" },
      { id: "full-90", name: "PCM Mock (90 Qs)", questions: 90, durationMin: 180, description: "30 Physics + 30 Chemistry + 30 Maths" },
    ],
  },
  "tg-eapcet": {
    examSlug: "tg-eapcet",
    label: "TG EAPCET Pattern",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 180,
    defaultQuestionCount: 80,
    presets: [
      { id: "quick-20", name: "Speed Test (20 Qs)", questions: 20, durationMin: 25, description: "No negative marking (+1 / 0)" },
      { id: "full-80", name: "Half-Paper Mock (80 Qs)", questions: 80, durationMin: 90, description: "20 Physics + 20 Chemistry + 40 Maths" },
    ],
  },
  "mht-cet": {
    examSlug: "mht-cet",
    label: "MHT CET Pattern",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 90,
    defaultQuestionCount: 50,
    presets: [
      { id: "quick-20", name: "Practice Set (20 Qs)", questions: 20, durationMin: 25, description: "No negative marking (+1 / 0)" },
      { id: "full-50", name: "Subject Mock (50 Qs)", questions: 50, durationMin: 90, description: "Standard 90-minute session" },
    ],
  },
  viteee: {
    examSlug: "viteee",
    label: "VITEEE Pattern",
    positiveMarks: 1,
    negativeMarks: 0,
    defaultDurationMin: 150,
    defaultQuestionCount: 60,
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