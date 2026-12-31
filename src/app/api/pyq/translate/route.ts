import { NextRequest, NextResponse } from "next/server";
import { generateIndependentStrikeReply } from "@/lib/strike-ai/engine";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { text?: string; hint?: string };
    const text = String(body.text || "").trim();
    const hint = String(body.hint || "").trim();
    if (!text) {
      return NextResponse.json({ error: "Question text required" }, { status: 400 });
    }

    const prompt = [
      "Translate the following JEE exam question (and optional hint) into clear, natural NTA-style Hindi (Devanagari script).",
      "STRICT RULES:",
      "1. Preserve ALL LaTeX math expressions inside $...$ or $$...$$ EXACTLY as written—do not translate variable names, units, or LaTeX commands.",
      "2. Return ONLY valid JSON with keys: {\"question_hi\": \"...\", \"hint_hi\": \"...\"}.",
      "",
      "QUESTION:",
      text,
      hint ? `\nHINT:\n${hint}` : "",
    ].join("\n");

    const reply = await generateIndependentStrikeReply([
      { role: "system", content: "You are a precise NTA JEE bilingual translator. Return strictly valid JSON only." },
      { role: "user", content: prompt },
    ]);

    if (!reply?.text) {
      return NextResponse.json({ error: "Translation service temporarily busy." }, { status: 503 });
    }

    const cleaned = reply.text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    try {
      const parsed = JSON.parse(cleaned) as { question_hi?: string; hint_hi?: string };
      return NextResponse.json({
        question_hi: parsed.question_hi || cleaned,
        hint_hi: parsed.hint_hi || "",
      });
    } catch {
      return NextResponse.json({ question_hi: cleaned, hint_hi: "" });
    }
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
