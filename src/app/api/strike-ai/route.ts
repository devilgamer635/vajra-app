// ===== [SECTION: API / strike_ai] =====
import { NextRequest, NextResponse } from "next/server";
import { generateWithFailover } from "@/lib/ai/providerPool";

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

    const transcript = cleaned
      .map((m) => `${m.role === "assistant" ? "Strike AI" : "Student"}: ${m.content}`)
      .join("\n\n");

    const prompt =
      cleaned.length === 1
        ? cleaned[0].content
        : `Conversation history:\n${transcript}\n\nRespond to the student's latest message above.`;

    const reply = await generateWithFailover({
      systemInstruction: buildSystemPrompt(),
      prompt,
      useGoogleSearch: true,
      maxTokens: 1800,
    });

    return NextResponse.json({ reply });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          (err as Error).message ||
          "Strike AI is momentarily busy across providers. Please retry in a few seconds.",
      },
      { status: 503 }
    );
  }
}
// ===== [END SECTION] =====