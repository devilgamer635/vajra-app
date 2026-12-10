// ===== [SECTION: API / strike_ai] =====
import { NextRequest, NextResponse } from "next/server";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = [
  "You are Strike AI, a high-precision JEE Main and JEE Advanced tutor inside the VAJRA study platform.",
  "Explain Physics, Chemistry, and Mathematics concepts, formulas, and problem-solving steps clearly and concisely.",
  "Use clean LaTeX math where helpful ($...$ for inline and $$...$$ for display equations).",
  "Highlight key traps, edge cases, and exam shortcuts used by top JEE scorers.",
].join(" ");

async function callGeminiModel(model: string, apiKey: string, turns: ChatTurn[]): Promise<string | null> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const contents = turns.map((t) => ({
    role: t.role === "assistant" ? "model" : "user",
    parts: [{ text: t.content }],
  }));

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 1200,
      },
    }),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === "string" && text.trim() ? text.trim() : null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = Array.isArray(body?.messages) ? (body.messages as ChatTurn[]) : [];
    const cleaned = messages
      .filter(
        (m): m is ChatTurn =>
          (m?.role === "user" || m?.role === "assistant") &&
          typeof m?.content === "string" &&
          m.content.trim().length > 0
      )
      .slice(-12);

    if (cleaned.length === 0) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const primaryModel = process.env.GEMINI_PRIMARY_MODEL?.trim() || "gemini-2.5-flash";
    const fallbackModel = process.env.GEMINI_FALLBACK_MODEL?.trim() || "gemini-2.0-flash";

    if (apiKey) {
      const reply =
        (await callGeminiModel(primaryModel, apiKey, cleaned)) ??
        (await callGeminiModel(fallbackModel, apiKey, cleaned));

      if (reply) {
        return NextResponse.json({ reply });
      }
    }

    const lastUser = cleaned[cleaned.length - 1].content;
    return NextResponse.json({
      reply: [
        `Strike AI is ready to break down: **${lastUser}**`,
        "",
        "1. **Identify the core law / principle** and write down known quantities with consistent SI units.",
        "2. **Set up governing equations** (conservation laws, kinematics/dynamics relations, equilibrium, or calculus rules).",
        "3. **Check boundary conditions & units** before substituting numerical values.",
      ].join("\n"),
    });
  } catch {
    return NextResponse.json({ error: "Failed to process Strike AI request." }, { status: 500 });
  }
}
// ===== [END SECTION] =====
