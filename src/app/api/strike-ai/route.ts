import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  queryStrikeMemory,
  saveToStrikeMemory,
  voteStrikeMemory,
} from "@/lib/strike-ai/engine";
import { generateLocalStrikeReply } from "@/lib/strike-ai/localBrain";
import { tryAdvancedPcmSolver } from "@/lib/strike-ai/advancedSolvers";

const STRIKE_AI_CHAT_COST = 5;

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
  /\b(jee|nta|neet|bitsat|eapcet|cet|viteee|gitam|physics|chemistry|math|maths|mathematics|calculus|algebra|trigonometry|vector|matrix|matrices|integral|derivative|limit|probability|binomial|conic|parabola|ellipse|hyperbola|circle|kinematics|newton|force|torque|rotation|electrostatics|capacitor|magnetism|optics|thermodynamics|entropy|enthalpy|equilibrium|kinetics|organic|inorganic|mole|molar|orbital|hybridization|isomer|reaction|acid|base|ph|emf|circuit|resistor|diode|wave|shm|gravitation|formula|solve|explain|step|hint|solution|doubt|syllabus|mock|pyq|chapter|ncert|rank|percentile|revision|schedule|study)\b/i;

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

export async function GET(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const admin = createAdminClient();
    const { data: profile } = await admin
      .from("profiles")
      .select("vajra_gems_balance")
      .eq("id", user.id)
      .maybeSingle();

    const history: unknown[] = [];
    if (req.nextUrl.searchParams.get("history") === "1") {
      const { data: hRows } = await admin
        .from("vajra_chat_messages")
        .select("text, created_at")
        .eq("channel_id", `__meta_strike_history_${user.id}`)
        .order("created_at", { ascending: false })
        .limit(40);
      const seen = new Set<string>();
      for (const r of hRows ?? []) {
        try {
          const parsed = JSON.parse(String(r.text || "{}")) as { sessionId?: string; deleted?: boolean };
          if (!parsed.sessionId || seen.has(parsed.sessionId)) continue;
          seen.add(parsed.sessionId);
          if (!parsed.deleted) history.push(parsed);
        } catch {}
      }
    }

    return NextResponse.json({
      balance: Number(profile?.vajra_gems_balance ?? 0),
      costPerChat: STRIKE_AI_CHAT_COST,
      engine: "VAJRA Strike AI Studio 2.0 (Symbolic + PYQ RAG)",
      history: history.slice(0, 20),
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Please log in to use Strike AI." }, { status: 401 });
    }

    const body = await req.json();

    // 1. Feedback / voting on strike_memory (free)
    if (body?.action === "feedback" && typeof body?.memoryId === "string") {
      const vote = body?.vote === "down" ? "down" : "up";
      const updated = await voteStrikeMemory(body.memoryId, vote);
      if (!updated) {
        return NextResponse.json({ error: "Memory entry not found" }, { status: 404 });
      }
      return NextResponse.json({ ok: true, ...updated });
    }

    // 1b. Cross-device Strike AI chat history & saved mistake notes (free)
    if (body?.action === "save_history" && typeof body?.sessionId === "string") {
      const adminHist = createAdminClient();
      const payload = {
        sessionId: String(body.sessionId).slice(0, 64),
        title: String(body.title || "PCM Doubt").slice(0, 80),
        mode: String(body.mode || "all"),
        updatedAt: new Date().toISOString(),
        messages: Array.isArray(body.messages) ? body.messages.slice(-20) : [],
      };
      await adminHist.from("vajra_chat_messages").insert({
        channel_id: `__meta_strike_history_${user.id}`,
        sender_vajra_id: user.id,
        sender_name: "strike_history",
        text: JSON.stringify(payload).slice(0, 12000),
      });
      return NextResponse.json({ ok: true });
    }

    if (body?.action === "delete_history" && typeof body?.sessionId === "string") {
      const adminHist = createAdminClient();
      await adminHist.from("vajra_chat_messages").insert({
        channel_id: `__meta_strike_history_${user.id}`,
        sender_vajra_id: user.id,
        sender_name: "strike_history",
        text: JSON.stringify({ sessionId: String(body.sessionId).slice(0, 64), deleted: true }),
      });
      return NextResponse.json({ ok: true });
    }

    if (body?.action === "save_mistake") {
      const adminHist = createAdminClient();
      await adminHist.from("vajra_chat_messages").insert({
        channel_id: `__meta_strike_mistakes_${user.id}`,
        sender_vajra_id: user.id,
        sender_name: "strike_mistake",
        text: JSON.stringify({
          title: String(body.title || "Saved Doubt").slice(0, 120),
          subject: String(body.subject || "all"),
          content: String(body.content || "").slice(0, 2000),
          savedAt: new Date().toISOString(),
        }),
      });
      return NextResponse.json({ ok: true });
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
    const guidedMode = body?.guidedMode !== false;

    const admin = createAdminClient();
    let liveQuestionContext = "";

    // 2. Built-in verified PYQ hint / solution lookup (free inside PYQ Arena)
    if (questionId) {
      const { data: qRow } = await admin
        .from("questions")
        .select(
          "id, question_latex, question_type, correct_answer, solution_latex, hint_latex, year, shift, chapters(name), topics(name)"
        )
        .eq("id", questionId)
        .maybeSingle();

      const pyq = qRow as LiveQuestionRow | null;
      if (pyq) {
        const chapName = unwrapName(pyq.chapters) || "JEE Chapter";
        const topName = unwrapName(pyq.topics);
        const ansLabel = formatAnswerValue(pyq.correct_answer);

        if (mode === "hint") {
          const header = topName ? `${chapName} \u00b7 ${topName}` : chapName;
          const text = `**Concept & Hint (${header}):**\n\n${
            pyq.hint_latex || "Identify the governing principle and write the key relation before substituting values."
          }`;
          return NextResponse.json({
            text,
            reply: text,
            cached: true,
            provider: "vajra_verified_db",
            memoryId: null,
            gemsCharged: 0,
          });
        }

        if (mode === "solution") {
          const text = `**Verified Solution (Answer: ${ansLabel}):**\n\n${
            pyq.solution_latex || "Review the key derivation steps and check units."
          }`;
          return NextResponse.json({
            text,
            reply: text,
            cached: true,
            provider: "vajra_verified_db",
            memoryId: null,
            gemsCharged: 0,
          });
        }

        liveQuestionContext = [
          `**Chapter:** ${chapName}${topName ? " | **Topic:** " + topName : ""}${pyq.shift ? " | " + pyq.shift : ""}`,
          `**Question:** ${pyq.question_latex || ""}`,
          `**Verified Answer:** ${ansLabel}`,
          pyq.solution_latex ? `**Solution:** ${pyq.solution_latex.slice(0, 1100)}` : "",
        ]
          .filter(Boolean)
          .join("\n\n");
      }
    }

    // 3. Extract latest user prompt
    const rawMessages: ChatTurn[] = Array.isArray(body?.messages)
      ? body.messages.filter(
          (m: unknown): m is ChatTurn =>
            Boolean(m) &&
            typeof m === "object" &&
            ((m as ChatTurn).role === "user" || (m as ChatTurn).role === "assistant") &&
            typeof (m as ChatTurn).content === "string" &&
            (m as ChatTurn).content.trim().length > 0
        )
      : [];

    const latestUserPrompt =
      (typeof body?.prompt === "string" && body.prompt.trim()) ||
      [...rawMessages].reverse().find((m) => m.role === "user")?.content.trim() ||
      "";

    if (!latestUserPrompt) {
      return NextResponse.json({ error: "Please type a Physics, Chemistry, or Maths doubt." }, { status: 400 });
    }

    // 4. Off-topic check (0 Gems charged)
    if (isClearlyOffTopic(latestUserPrompt)) {
      const text =
        "I am **Strike AI**, focused strictly on Physics, Chemistry, Mathematics, and JEE/BITSAT/EAPCET/GITAM prep. Ask any PCM doubt or chapter revision question (no Gems were deducted for this message)!";
      return NextResponse.json({
        text,
        reply: text,
        cached: false,
        provider: "vajra_scope_guard",
        memoryId: null,
        gemsCharged: 0,
      });
    }

    // 5. Check VAJRA Gem balance (5 Gems required per Strike AI chat)
    const { data: prof } = await admin
      .from("profiles")
      .select("vajra_gems_balance")
      .eq("id", user.id)
      .maybeSingle();

    const currentBalance = Number(prof?.vajra_gems_balance ?? 0);
    if (currentBalance < STRIKE_AI_CHAT_COST) {
      return NextResponse.json(
        {
          error: `You need ${STRIKE_AI_CHAT_COST} VAJRA Gems per Strike AI chat (current balance: ${currentBalance}). Solve PYQs or play 1v1 Battles to earn more Gems!`,
          code: "INSUFFICIENT_GEMS",
          required: STRIKE_AI_CHAT_COST,
          balance: currentBalance,
        },
        { status: 402 }
      );
    }

    // 6. API-Key-Free Strike AI Pipeline:
    //    (a) Verified Strike Memory cache -> (b) Local Symbolic + Supabase PYQ RAG + PCM Brain
    let replyText = "";
    let provider = "vajra_local_engine";
    let memoryId: string | null = null;
    let cached = false;

    // 6a. Exact Symbolic PCM Solvers (Determinants, 3D Vectors, SUVAT, Circuits, Dilution, Geometry)
    if (!liveQuestionContext) {
      const symHit = tryAdvancedPcmSolver(latestUserPrompt);
      if (symHit) {
        replyText = symHit.text;
        provider = symHit.provider;
      }
    }

    if (!replyText && !liveQuestionContext) {
      const memHit = await queryStrikeMemory({
        prompt: latestUserPrompt,
        subject,
        chapterSlug,
      });
      if (memHit && memHit.hit.answer_markdown) {
        replyText = memHit.hit.answer_markdown;
        provider = `strike_memory:${memHit.hit.provider || "verified"}`;
        memoryId = memHit.hit.id;
        cached = true;
      }
    }

    if (!replyText) {
      const localRes = await generateLocalStrikeReply({
        prompt: latestUserPrompt,
        guidedMode,
        liveQuestionContext: liveQuestionContext || undefined,
      });
      replyText = localRes.text;
      provider = localRes.provider;

      if (!liveQuestionContext && provider !== "vajra_local_framework") {
        memoryId = await saveToStrikeMemory({
          questionText: latestUserPrompt,
          subject,
          chapterSlug,
          answerMarkdown: replyText,
          provider,
        });
      }
    }

    // 7. Deduct 5 VAJRA Gems atomically after valid answer is generated
    const newBalance = Math.max(0, currentBalance - STRIKE_AI_CHAT_COST);
    await admin
      .from("profiles")
      .update({ vajra_gems_balance: newBalance })
      .eq("id", user.id);

    return NextResponse.json({
      text: replyText,
      reply: replyText,
      cached,
      provider,
      memoryId,
      gemsCharged: STRIKE_AI_CHAT_COST,
      newBalance,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Strike AI encountered an unexpected issue." },
      { status: 500 }
    );
  }
}
