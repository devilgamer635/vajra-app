// ===== [SECTION: API / strike_ai] =====
import { NextRequest, NextResponse } from "next/server";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = [
  "You are Strike AI, a friendly, sharp, and encouraging JEE Main & JEE Advanced study partner inside Vajra.",
  "Respond naturally to the student intent: if they greet you or ask a general study question, reply warmly and conversationally like a supportive senior mentor; if they paste or ask a Physics, Chemistry, or Mathematics question, identify the chapter/concept accurately, solve it step-by-step with crystal-clear logic, verify units/signs, and highlight the final answer and any exam traps.",
  "Use clean LaTeX math ($...$ inline, $$...$$ block) for equations, and keep explanations easy to read without robotic templates.",
].join(" ");

async function callGeminiModel(model: string, apiKey: string, turns: ChatTurn[]): Promise<string | null> {
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) +
    ":generateContent?key=" +
    encodeURIComponent(apiKey);

  const contents = turns.map((t) => ({
    role: t.role === "assistant" ? "model" : "user",
    parts: [{ text: t.content }],
  }));

  const useTemp = !model.startsWith("gemini-3.6") && !model.startsWith("gemini-3.8");

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
      contents,
      generationConfig: {
        ...(useTemp ? { temperature: 0.45 } : {}),
        maxOutputTokens: 1600,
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
      .slice(-14);

    if (cleaned.length === 0) {
      return NextResponse.json({ error: "Message is required." }, { status: 400 });
    }

    const rawKeys = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean);

    const modelCandidates = Array.from(
      new Set([
        process.env.GEMINI_PRIMARY_MODEL?.trim() || "gemini-3.6-flash",
        "gemini-3.8-flash",
        "gemini-3.5-flash-lite",
        "gemini-3.1-flash-lite",
      ])
    );

    for (const apiKey of rawKeys) {
      for (const model of modelCandidates) {
        const reply = await callGeminiModel(model, apiKey, cleaned);
        if (reply) {
          return NextResponse.json({ reply });
        }
      }
    }

    return NextResponse.json({
      reply:
        "I hit a quick connection delay reaching Gemini—please try sending your question again in a few seconds!",
    });
  } catch {
    return NextResponse.json({ error: "Failed to process Strike AI request." }, { status: 500 });
  }
}
// ===== [END SECTION] =====