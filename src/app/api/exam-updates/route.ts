import { NextResponse } from "next/server";

export const revalidate = 3600; // Cache for 1 hour to protect free-tier quota

export async function GET() {
  const apiKey = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean)[0];

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const fallback = [
    {
      exam: "JEE Main 2027",
      category: "National",
      status: "Upcoming Cycle",
      headline: "NTA JEE Main 2027 Session 1 & Session 2 Preparation Window",
      insight: "Pattern follows 75 compulsory questions (20 MCQ + 5 Numerical per subject, +4/-1). Keep Class 11 & 12 NCERT and last 5 years PYQs prioritized.",
      updatedAt: today,
    },
    {
      exam: "JEE Advanced 2027",
      category: "IIT Admission",
      status: "Eligibility & Prep",
      headline: "Top 2,50,000 JEE Main Qualifiers Advance to IIT Paper 1 & 2",
      insight: "Focus on multi-concept problem solving, partial-marking multi-correct MCQs (+4/-2), and non-negative numericals.",
      updatedAt: today,
    },
    {
      exam: "BITSAT 2027",
      category: "Private Deemed",
      status: "Speed CBT",
      headline: "BITS Pilani, Goa & Hyderabad 130-Question Speed Format",
      insight: "Includes Physics (30), Chemistry (30), English & Logical Reasoning (30), and Mathematics (40) with +3/-1 marking and 12 bonus questions.",
      updatedAt: today,
    },
    {
      exam: "TG & AP EAPCET 2027",
      category: "State CET",
      status: "Zero Negative",
      headline: "Telangana & Andhra Pradesh Engineering Entrance Alert",
      insight: "160 questions (80 Maths, 40 Physics, 40 Chemistry) with +1/0 marking. High speed and Intermediate textbook mastery drive top ranks.",
      updatedAt: today,
    },
    {
      exam: "MHT CET / COMEDK / KCET / VITEEE",
      category: "Multi-Exam",
      status: "Parallel Windows",
      headline: "Key State & Private Engineering Entrances (Aprâ€“May Window)",
      insight: "Zero negative marking in MHT CET, COMEDK, KCET & VITEEEâ€”practice 1-minute-per-question speed sprints inside VIRTUS Mock Arena.",
      updatedAt: today,
    },
  ];

  if (!apiKey) {
    return NextResponse.json({ updates: fallback, source: "curated", generatedAt: today });
  }

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const prompt = `Today is ${today}. Search the latest official news and schedules for Indian engineering entrance exams (JEE Main, JEE Advanced, BITSAT, TG EAPCET, AP EAPCET, MHT CET, VITEEE, SRMJEEE, COMEDK, KCET, WBJEE).
Return ONLY a valid JSON array of 6 concise, high-value student news cards with exact fields:
- exam: string (e.g. "JEE Main", "BITSAT", "TG EAPCET")
- category: string (e.g. "NTA Alert", "Registration", "Exam Dates", "Counseling")
- status: string (short 2-word badge)
- headline: string (clear 1-line title)
- insight: string (2-sentence actionable summary for students, zero fluff)
- updatedAt: "${today}"`;

    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: { temperature: 0.25, maxOutputTokens: 1200 },
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ updates: fallback, source: "curated", generatedAt: today });
    }

    const json = await res.json();
    const parts = json?.candidates?.[0]?.content?.parts;
    const raw = Array.isArray(parts)
      ? parts.map((p: { text?: string }) => p?.text || "").join("")
      : "";
    const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const match = cleaned.match(/\[[\s\S]*\]/);
    const parsed = match ? JSON.parse(match[0]) : null;

    if (Array.isArray(parsed) && parsed.length > 0) {
      return NextResponse.json({ updates: parsed.slice(0, 8), source: "ai-live", generatedAt: today });
    }
  } catch {
    // fall back gracefully
  }

  return NextResponse.json({ updates: fallback, source: "curated", generatedAt: today });
}
