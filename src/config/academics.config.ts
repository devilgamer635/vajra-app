export const CLASS_OPTIONS = ["10th", "11th", "12th", "Dropper"] as const;

export const STREAM_OPTIONS = [
  "PCM",
  "PCB",
  "PCMB",
  "Commerce",
  "Humanities",
  "Other",
] as const;

export const TARGET_EXAM_OPTIONS = [
  "JEE Main",
  "JEE Advanced",
  "BITSAT",
  "VITEEE",
  "MHT CET",
  "TG EAPCET",
  "NEET",
  "CUET",
  "WBJEE",
  "KCET",
] as const;

export type StudentStream = (typeof STREAM_OPTIONS)[number];
export type TargetExam = (typeof TARGET_EXAM_OPTIONS)[number];