// ===== [SECTION: API / strike_ai] =====
import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { generateWithFailover } from "@/lib/ai/providerPool";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function makeCacheKey(questionId: string | null, prompt: string): string {
  const normalized = prompt.toLowerCase().replace(/\s+/g, " ").trim();
  return crypto
    .createHash("sha256")
    .update(`${questionId ?? "global"}::${normalized}`)
    .digest("hex");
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
    "You are Strike AI, a fast, sharp, and encouraging engineering entrance exam study partner inside VIRTUS (covering JEE Main, JEE Advanced, BITSAT, TG/AP EAPCET, MHT CET, VITEEE, SRMJEEE, COMEDK, KCET, WBJEE, and more).",
    "Respond naturally to the student's intent: if they greet you or ask a general study/exam-date/strategy question, reply warmly and concisely like a supportive senior mentor; if they ask a Physics, Chemistry, or Mathematics problem, identify the chapter/concept accurately, solve it step-by-step with crystal-clear logic, verify units/signs, and highlight the final answer and any exam traps.",
    "Use clean LaTeX math ($...$ inline, $$...$$ block) for equations, and keep explanations easy to read without robotic templates.",
  ].join(" ");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const questionId =
      typeof body?.questionId === "string" && body.questionId.trim()
        ? body.questionId.trim()
        : null;
    const mode =
      body?.mode === "hint" || body?.mode === "solution" || body?.mode === "doubt"
        ? (body.mode as "hint" | "solution" | "doubt")
        : "doubt";

    const supabase = getAdminSupabase();

    // 1. ZERO-API-CALL PYQ MODE: Serve stored hint/solution directly from Supabase
    if (supabase && questionId && (mode === "hint" || mode === "solution")) {
      const { data: q } = await supabase
        .from("questions")
        .select("hint_latex, solution_latex, correct_answer")
        .eq("id", questionId)
        .single();

      if (q) {
        const stored =
          mode === "hint"
            ? q.hint_latex?.trim()
            : q.solution_latex?.trim();

        if (stored && stored.length > 10) {
          return NextResponse.json({
            reply: stored,
            source: "database",
            cached: true,
          });
        }
      }
    }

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

    const latestUserMsg = cleaned[cleaned.length - 1].content.trim();
    const isCacheable = cleaned.length === 1 && latestUserMsg.length >= 12;
    const cacheKey = isCacheable ? makeCacheKey(questionId, latestUserMsg) : null;

    // 2. SHARED DOUBT CACHE: Return instantly if another student already asked this
    if (supabase && cacheKey) {
      const { data: hit } = await supabase
        .from("strike_ai_cache")
        .select("reply, hit_count")
        .eq("cache_key", cacheKey)
        .maybeSingle();

      if (hit?.reply) {
        void supabase
          .from("strike_ai_cache")
          .update({
            hit_count: (hit.hit_count ?? 1) + 1,
            last_hit_at: new Date().toISOString(),
          })
          .eq("cache_key", cacheKey);

        return NextResponse.json({
          reply: hit.reply,
          source: "cache",
          cached: true,
        });
      }
    }

    const transcript = cleaned
      .map((m) => `${m.role === "assistant" ? "Strike AI" : "Student"}: ${m.content}`)
      .join("\n\n");

    const prompt =
      cleaned.length === 1
        ? cleaned[0].content
        : `Conversation history:\n${transcript}\n\nRespond to the student's latest message above.`;

    // 3. MULTI-PROVIDER FAILOVER: Only hit external AI when not in DB/cache
    const reply = await generateWithFailover({
      systemInstruction: buildSystemPrompt(),
      prompt,
      useGoogleSearch: !questionId,
      maxTokens: 1800,
    });

    if (supabase && cacheKey && reply && reply.trim().length > 20) {
      void supabase.from("strike_ai_cache").upsert({
        cache_key: cacheKey,
        question_id: questionId,
        prompt_preview: latestUserMsg.slice(0, 200),
        reply,
        hit_count: 1,
        last_hit_at: new Date().toISOString(),
      });
    }

    return NextResponse.json({ reply, source: "ai", cached: false });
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

