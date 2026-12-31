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

interface LiveQuestionRow {
  id: string;
  question_latex: string | null;
  question_type: string | null;
  correct_answer: { value?: string; numeric?: number } | null;
  solution_latex: string | null;
  hint_latex: string | null;
  year: number | null;
  shift: string | null;
  chapters?: { name?: string } | { name?: string }[] | null;
  topics?: { name?: string } | { name?: string }[] | null;
}

const OFF_TOPIC_REGEX =
  /\b(movie|movies|netflix|bollywood|hollywood|anime|cricket|ipl|football|fifa|celebrity|gossip|recipe|cooking|biryani|dating|girlfriend|boyfriend|crush|horoscope|astrology|roast me|tell me a joke|write a poem|write a story|rap song|politics|election|prime minister|crypto|bitcoin|stock market|betting|bgmi|pubg|valorant|minecraft|gta)\b/i;

const STUDY_ALLOW_REGEX =
  /\b(jee|nta|neet|bitsat|eapcet|cet|viteee|physics|chemistry|math|maths|mathematics|calculus|algebra|trigonometry|vector|matrix|matrices|integral|derivative|limit|probability|binomial|conic|parabola|ellipse|hyperbola|circle|kinematics|newton|force|torque|rotation|electrostatics|capacitor|magnetism|optics|thermodynamics|entropy|enthalpy|equilibrium|kinetics|organic|inorganic|mole|molar|orbital|hybridization|isomer|reaction|acid|base|ph|emf|circuit|resistor|diode|wave|shm|gravitation|formula|solve|explain|step|hint|solution|doubt|syllabus|mock|pyq|chapter|ncert|rank|percentile|revision|schedule|study)\b/i;

function isClearlyOffTopic(prompt: string): boolean {
  const text = prompt.trim();
  if (!text || text.length < 4) return false;
  if (STUDY_ALLOW_REGEX.test(text)) return false;
  if (/[=^$\\]|\d\s*[+\-*/]\s*\d/.test(text)) return false;
  return OFF_TOPIC_REGEX.test(text);
}

function unwrapName(rel: { name?: string } | { name?: string }[] | null | undefined): string {
  if (!rel) return "";
  if (Array.isArray(rel)) return rel[0]?.name || "";
  return rel.name || "";
}

function formatAnswerValue(ans: { value?: string; numeric?: number } | null): string {
  if (!ans) return "See solution";
  if (typeof ans.value === "string" && ans.value.trim()) return `Option (${ans.value.trim()})`;
  if (typeof ans.numeric === "number" && Number.isFinite(ans.numeric)) return String(ans.numeric);
  return "See solution";
}

function buildSystemPrompt(liveQuestionContext?: string): string {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  });

  const parts = [
    `Current Date: ${today} (IST). Treat this as the real present date.`,
    "You are Strike AI, VAJRA's dedicated JEE & engineering entrance doubt-solving mentor (Physics, Chemistry, Mathematics, and exam prep ONLY).",
    "STRICT SCOPE RULE: ONLY answer academic doubts in Physics, Chemistry, Mathematics, or JEE/BITSAT/EAPCET/MHT-CET/VITEEE study strategy. If the user asks about movies, gossip, jokes, games, politics, recipes, dating, or any unrelated topic, politely refuse in 1 crisp sentence and invite them to ask a PCM or exam doubt instead.",
    "TEACHING STYLE: Identify the chapter/concept, solve step-by-step with valid KaTeX ($...$ inline, $$...$$ display), verify units and signs, highlight the final answer and common exam traps, and stay concise without filler.",
  ];

  if (liveQuestionContext) {
    parts.push("VERIFIED VAJRA DATABASE QUESTION CONTEXT (use this exact question & verified answer when helping the student):\n" + liveQuestionContext);
  }

  return parts.join("\n\n");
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
    let liveQuestionContext = "";

    // 1. Live verified PYQ lookup from Supabase `questions` table (zero LLM call for hint/solution)
    if (questionId) {
      const { data: qRow } = await admin
        .from("questions")
        .select("id, question_latex, question_type, correct_answer, solution_latex, hint_latex, year, shift, chapters(name), topics(name)")
        .eq("id", questionId)
        .maybeSingle();

      const pyq = qRow as LiveQuestionRow | null;
      if (pyq) {
        const chapName = unwrapName(pyq.chapters) || "JEE Chapter";
        const topName = unwrapName(pyq.topics);
        const ansLabel = formatAnswerValue(pyq.correct_answer);

        if (mode === "hint") {
          const header = topName ? `${chapName} ? ${topName}` : chapName;
          const text = `**Concept & Hint (${header}):**\n\n${pyq.hint_latex || "Identify the governing principle and write the key relation before substituting values."}`;
          return NextResponse.json({
            text,
            cached: true,
            provider: "vajra_verified_db",
            memoryId: null,
          });
        }

        if (mode === "solution") {
          const text = `**Verified Solution (Answer: ${ansLabel}):**\n\n${pyq.solution_latex || "Review the key derivation steps and check units."}`;
          return NextResponse.json({
            text,
            cached: true,
            provider: "vajra_verified_db",
            memoryId: null,
          });
        }

        // For "doubt" mode, inject the exact live PYQ into Strike AI context so it stays 100% synced
        liveQuestionContext = [
          `Chapter: ${chapName}${topName ? " | Topic: " + topName : ""}${pyq.shift ? " | Paper: " + pyq.shift : ""}`,
          `Question: ${pyq.question_latex || ""}`,
          `Verified Answer: ${ansLabel}`,
          pyq.solution_latex ? `Reference Solution: ${pyq.solution_latex.slice(0, 900)}` : "",
        ]
          .filter(Boolean)
          .join("\n");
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

    // 1b. Multimodal Vision Photo-to-Solution (when student uploads/pastes a question photo)
    const imageDataUrl = typeof body?.imageDataUrl === "string" && body.imageDataUrl.startsWith("data:image/") ? body.imageDataUrl : "";
    const guidedMode = body?.guidedMode !== false;
    if (imageDataUrl) {
      const m = imageDataUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
      const geminiKey = (process.env.GEMINI_API_KEY || (process.env.GEMINI_API_KEYS || "").split(/[\s,;]+/)[0] || "").trim();
      if (m && geminiKey) {
        const visionPrompt = [
          "You are Strike AI, a JEE Physics/Chemistry/Maths mentor.",
          guidedMode ? "Read the attached question image, transcribe the key given values, and guide the student step-by-step with clear KaTeX ($...$), highlighting the key formula and final answer." : "Read the attached question image and solve it concisely with KaTeX ($...$).",
          typeof body?.prompt === "string" && body.prompt.trim() ? "Student note: " + body.prompt.trim() : "",
        ].filter(Boolean).join("\n");
        const vRes = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(geminiKey),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ role: "user", parts: [{ inline_data: { mime_type: m[1], data: m[2] } }, { text: visionPrompt }] }],
              generationConfig: { temperature: 0.2, maxOutputTokens: 2048 },
            }),
          }
        );
        if (vRes.ok) {
          const vJson = await vRes.json();
          const vText = vJson?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (vText) {
            return NextResponse.json({ text: vText, cached: false, provider: "strike_vision:gemini-2.5-flash", memoryId: null });
          }
        }
      }
      return NextResponse.json({ error: "Vision solver is temporarily busy. Please try again or type the question text." }, { status: 503 });
    }

    const latestUserPrompt =
      typeof body?.prompt === "string" && body.prompt.trim()
        ? body.prompt.trim()
        : [...rawMessages].reverse().find((m) => m.role === "user")?.content?.trim() || "";

    if (!latestUserPrompt) {
      return NextResponse.json({ error: "Please enter a question or prompt." }, { status: 400 });
    }

    // 2. Hard Study-Only Guardrail (zero LLM cost for off-topic nonsense)
    if (!questionId && isClearlyOffTopic(latestUserPrompt)) {
      return NextResponse.json({
        text: "I am Strike AI, focused strictly on JEE & engineering entrance prep (Physics, Chemistry, and Mathematics). Drop any concept doubt, PYQ, or calculation you need help with!",
        cached: true,
        provider: "strike_study_guard",
        memoryId: null,
      });
    }

    // 3. Self-Improving RAG Memory check (strike_memory) before calling external LLMs
    const skipMemory = Boolean(body?.bypassMemory) || Boolean(liveQuestionContext);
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

    // 4. Independent Multi-Provider Inference (Groq Open-Weight -> OpenRouter Free -> Local Ollama)
    const conversation: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
      { role: "system", content: buildSystemPrompt(liveQuestionContext || undefined) },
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

    // 5. Persist verified resolution into strike_memory for future zero-cost RAG recall
    const memoryId = liveQuestionContext
      ? null
      : await saveToStrikeMemory({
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
