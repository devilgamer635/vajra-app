import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  generateIndependentStrikeReply,
  queryStrikeMemory,
  saveToStrikeMemory,
  voteStrikeMemory,
} from "@/lib/strike-ai/engine";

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
    `Current Date: ${today} (IST). Always treat this as the real present date.`,
    "You are Strike AI, an independent, sharp, and encouraging JEE / engineering entrance study mentor inside Virtus.",
    "Identify the chapter and concept accurately, solve Physics, Chemistry, and Mathematics doubts step-by-step with clear LaTeX math ($...$ inline, $$...$$ block), verify units and signs, highlight final answers and common exam traps, and keep general study/strategy answers crisp and practical.",
  ].join(" ");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Feedback / rating endpoint to continuously improve strike_memory
    if (body?.action === "feedback" && typeof body?.memoryId === "string") {
      const vote = body?.vote === "down" ? "down" : "up";
      const updated = await voteStrikeMemory(body.memoryId, vote);
      if (!updated) {
        return NextResponse.json({ error: "Memory entry not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, ...updated });
    }

    const questionId =
      typeof body?.questionId === "string" && body.questionId.trim()
        ? body.questionId.trim()
        : null;
    const mode =
      body?.mode === "hint" || body?.mode === "solution" || body?.mode === "doubt"
        ? (body.mode as "hint" | "solution" | "doubt")
        : "doubt";
    const subject = typeof body?.subject === "string" ? body.subject : null;
    const chapterSlug = typeof body?.chapterSlug === "string" ? body.chapterSlug : null;

    const admin = createAdminClient();

    // 1. Instant verified PYQ hint/solution lookup from DB (zero LLM call)
    if (questionId && (mode === "hint" || mode === "solution")) {
      const { data: pyq } = await admin
        .from("pyq_questions")
        .select("question_latex, correct_answer, solution_latex, topic, chapter_title")
        .eq("id", questionId)
        .maybeSingle();

      if (pyq) {
        const text =
          mode === "hint"
            ? `**Concept & Hint (${pyq.chapter_title} · ${pyq.topic}):** Identify the governing principle and write down the conservation or formula relation first before substituting numbers.`
            : `**Verified Solution (Answer: ${pyq.correct_answer}):**\n\n${pyq.solution_latex || "Review the key steps and check units."}`;
        return NextResponse.json({
          text,
          cached: true,
          provider: "pyq_archive_verified",
          memoryId: null,
        });
      }
    }

    const rawMessages: ChatTurn[] = Array.isArray(body?.messages)
      ? body.messages
          .filter(
            (m: unknown): m is ChatTurn =>
              Boolean(m) &&
              typeof m === "object" &&
              ((m as ChatTurn).role === "user" || (m as ChatTurn).role === "assistant") &&
              typeof (m as ChatTurn).content === "string" &&
              (m as ChatTurn).content.trim().length > 0
          )
          .slice(-8)
      : [];

    const latestUserPrompt =
      typeof body?.prompt === "string" && body.prompt.trim()
        ? body.prompt.trim()
        : [...rawMessages].reverse().find((m) => m.role === "user")?.content?.trim() || "";

    if (!latestUserPrompt) {
      return NextResponse.json({ error: "Please enter a question or prompt." }, { status: 400 });
    }

    // 2. Self-Improving RAG Memory check (strike_memory) before calling external LLMs
    const skipMemory = Boolean(body?.bypassMemory);
    if (!skipMemory) {
      const memMatch = await queryStrikeMemory({
        prompt: latestUserPrompt,
        subject,
        chapterSlug,
      });
      if (memMatch) {
        return NextResponse.json({
          text: memMatch.hit.answer_markdown,
          cached: true,
          provider: `strike_memory (${memMatch.hit.provider})`,
          memoryId: memMatch.hit.id,
          similarityScore: Number(memMatch.score.toFixed(2)),
        });
      }
    }

    // 3. Independent Multi-Provider Inference (Groq -> OpenRouter Free -> Local Ollama)
    const conversation: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: buildSystemPrompt() },
      ...(rawMessages.length > 0
        ? rawMessages.map((m) => ({ role: m.role, content: m.content.trim() }))
        : [{ role: "user" as const, content: latestUserPrompt }]),
    ];

    const generated = await generateIndependentStrikeReply(conversation);
    if (!generated) {
      return NextResponse.json(
        {
          error:
            "Strike AI providers are temporarily busy. Please ensure GROQ_API_KEY or OPENROUTER_API_KEY is active in .env.local and try again.",
        },
        { status: 503 }
      );
    }

    // 4. Persist verified resolution into strike_memory for future zero-cost RAG recall
    const memoryId = await saveToStrikeMemory({
      questionText: latestUserPrompt,
      subject,
      chapterSlug,
      answerMarkdown: generated.text,
      provider: generated.provider,
    });

    return NextResponse.json({
      text: generated.text,
      cached: false,
      provider: generated.provider,
      memoryId,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Strike AI encountered an error." },
      { status: 500 }
    );
  }
}