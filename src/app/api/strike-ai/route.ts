// ===== [SECTION: API / strike_ai] =====
import { NextRequest, NextResponse } from "next/server";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function buildSystemPrompt(): string {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  });

  return [
    `Current Date: ${today} (IST). Always treat this as the real present date; never claim it is 2024.`,
    "You are Strike AI, a fast, sharp, and encouraging engineering entrance exam study partner inside VAJRA (covering JEE Main, JEE Advanced, BITSAT, TG/AP EAPCET, MHT CET, VITEEE, SRMJEEE, COMEDK, KCET, WBJEE, and more).",
    "Respond naturally to the student's intent: if they greet you or ask a general study/exam-date/strategy question, reply warmly and concisely like a supportive senior mentor; if they ask a Physics, Chemistry, or Mathematics problem, identify the chapter/concept accurately, solve it step-by-step with crystal-clear logic, verify units/signs, and highlight the final answer and any exam traps.",
    "Use clean LaTeX math ($...$ inline, $$...$$ block) for equations, and keep explanations easy to read without robotic templates.",
  ].join(" ");
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  turns: ChatTurn[],
  useSearch: boolean
): Promise<string | null> {
  const endpoint =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) +
    ":generateContent?key=" +
    encodeURIComponent(apiKey);

  const contents = turns.map((t) => ({
    role: t.role === "assistant" ? "model" : "user",
    parts: [{ text: t.content }],
  }));

  const payload: Record<string, unknown> = {
    system_instruction: { parts: [{ text: buildSystemPrompt() }] },
    contents,
    generationConfig: {
      temperature: 0.4,
      maxOutputTokens: 1600,
    },
  };

  if (useSearch) {
    payload.tools = [{ google_search: {} }];
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const parts = json?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return null;

  const text = parts
    .map((p: { text?: string }) => (typeof p?.text === "string" ? p.text : ""))
    .join("")
    .trim();

  return text || null;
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

    if (rawKeys.length === 0) {
      return NextResponse.json(
        { reply: "Strike AI is missing its Gemini API key configuration." },
        { status: 500 }
      );
    }

    const lastUserMsg = cleaned[cleaned.length - 1]?.content ?? "";
    const needsLiveSearch =
      /\b(2025|2026|2027|latest|date|schedule|cutoff|cut-off|syllabus|registration|result|admit card|notification|news|rank|percentile)\b/i.test(
        lastUserMsg
      );

    const modelCandidates = Array.from(
      new Set([
        process.env.GEMINI_PRIMARY_MODEL?.trim() || "gemini-2.5-flash",
        "gemini-2.5-flash",
        "gemini-2.0-flash",
      ])
    );

    for (const apiKey of rawKeys) {
      for (const model of modelCandidates) {
        if (needsLiveSearch) {
          const grounded = await callGeminiModel(model, apiKey, cleaned, true);
          if (grounded) return NextResponse.json({ reply: grounded });
        }
        const reply = await callGeminiModel(model, apiKey, cleaned, false);
        if (reply) return NextResponse.json({ reply });
      }
    }

    return NextResponse.json({
      reply:
        "I hit a quick connection delay reaching Gemini — please try sending your question again in a few seconds!",
    });
  } catch {
    return NextResponse.json({ error: "Failed to process Strike AI request." }, { status: 500 });
  }
}
// ===== [END SECTION] =====
