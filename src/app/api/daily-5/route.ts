import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";

interface DailyQuestionOut {
  id: string;
  subject: string;
  chapter: string;
  difficulty: string;
  year: number | null;
  shift: string | null;
  question_type: string;
  question_latex: string;
  question_image_url: string | null;
  options: Array<{ key: string; text: string }>;
  correct_answer?: { value?: string; numeric?: number; values?: string[] } | null;
  solution_latex?: string | null;
  hint_latex?: string | null;
}

interface DailyBoardEntry {
  userId: string;
  name: string;
  vajraId: string;
  studentClass: string;
  score: number;
  maxScore: number;
  correct: number;
  total: number;
  timeSec: number;
  completedAt: string;
  isMe: boolean;
}

function getIstDateString(): string {
  const istMs = Date.now() + 330 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
}

function seededRandom(seedStr: string): () => number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(arr: T[], rand: () => number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function normalizeOptions(raw: unknown): Array<{ key: string; text: string }> {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((o, idx) => {
      if (o && typeof o === "object") {
        const rec = o as Record<string, unknown>;
        const key = String(rec.key || rec.label || ["A", "B", "C", "D"][idx] || idx + 1).toUpperCase();
        const text = String(rec.text || rec.value || rec.latex || "");
        return { key, text };
      }
      return { key: ["A", "B", "C", "D"][idx] || String(idx + 1), text: String(o || "") };
    })
    .filter((o) => o.text.trim().length > 0);
}

async function selectDailyFiveQuestions(istDate: string): Promise<DailyQuestionOut[]> {
  const admin = createAdminClient();
  const [{ data: subjects }, { data: chapters }] = await Promise.all([
    admin.from("subjects").select("id, name, slug"),
    admin.from("chapters").select("id, name"),
  ]);

  // Paginate all question IDs beyond 1,000 rows, pick a deterministic daily slice, then hydrate only those rows
  const allIdMeta: Array<{ id: string; subject_id: string }> = [];
  for (let from = 0; from < 25000; from += 1000) {
    const { data: chunk, error: cErr } = await admin
      .from("questions")
      .select("id, subject_id")
      .eq("question_type", "mcq")
      .order("id", { ascending: true })
      .range(from, from + 999);
    if (cErr || !chunk || chunk.length === 0) break;
    allIdMeta.push(...chunk);
    if (chunk.length < 1000) break;
  }

  const preRand = seededRandom(`VAJRA_DAILY5_POOL_${istDate}`);
  const candidateIds = deterministicShuffle(allIdMeta, preRand)
    .slice(0, 60)
    .map((r) => r.id);

  const { data: qRows } =
    candidateIds.length > 0
      ? await admin
          .from("questions")
          .select(
            "id, subject_id, chapter_id, question_type, question_latex, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift, question_image_url"
          )
          .in("id", candidateIds)
      : { data: [] };

  const subById = new Map<string, { name: string; slug: string }>();
  for (const s of subjects ?? []) {
    subById.set(s.id, { name: s.name || "PCM", slug: (s.slug || "").toLowerCase() });
  }
  const chapById = new Map<string, string>();
  for (const c of chapters ?? []) {
    chapById.set(c.id, c.name || "JEE Chapter");
  }

  const all: DailyQuestionOut[] = (qRows ?? [])
    .map((r) => {
      const opts = normalizeOptions(r.options);
      const sub = subById.get(r.subject_id) || { name: "PCM", slug: "physics" };
      return {
        id: String(r.id),
        subject: sub.name,
        chapter: chapById.get(r.chapter_id) || "JEE Chapter",
        difficulty: String(r.difficulty || "medium"),
        year: typeof r.year === "number" ? r.year : null,
        shift: r.shift ? String(r.shift) : null,
        question_type: String(r.question_type || "mcq"),
        question_latex: String(r.question_latex || ""),
        question_image_url: r.question_image_url ? String(r.question_image_url) : null,
        options: opts,
        correct_answer: (r.correct_answer as DailyQuestionOut["correct_answer"]) || null,
        solution_latex: r.solution_latex ? String(r.solution_latex) : null,
        hint_latex: r.hint_latex ? String(r.hint_latex) : null,
      };
    })
    .filter((q) => q.question_latex.trim().length > 10 && (q.options.length >= 4 || q.question_type === "numerical"));

  // Prefer crisp 4-option MCQs for fast mobile-friendly Daily 5
  const mcqPool = all.filter((q) => q.options.length >= 4);
  const pool = mcqPool.length >= 5 ? mcqPool : all;

  const rand = seededRandom(`VAJRA_DAILY5_${istDate}`);
  const phys = deterministicShuffle(
    pool.filter((q) => q.subject.toLowerCase().includes("phys")),
    rand
  );
  const chem = deterministicShuffle(
    pool.filter((q) => q.subject.toLowerCase().includes("chem")),
    rand
  );
  const math = deterministicShuffle(
    pool.filter((q) => q.subject.toLowerCase().includes("math")),
    rand
  );

  // Rotate which subject gets 1 vs 2 questions based on day number
  const dayNum = Number(istDate.replace(/-/g, "")) % 3;
  const quotas = dayNum === 0 ? [2, 2, 1] : dayNum === 1 ? [2, 1, 2] : [1, 2, 2];

  const picked: DailyQuestionOut[] = [
    ...phys.slice(0, quotas[0]),
    ...chem.slice(0, quotas[1]),
    ...math.slice(0, quotas[2]),
  ];

  // Fill any shortfall deterministically from remaining pool
  const pickedIds = new Set(picked.map((p) => p.id));
  if (picked.length < 5) {
    const extras = deterministicShuffle(
      pool.filter((q) => !pickedIds.has(q.id)),
      rand
    );
    for (const q of extras) {
      if (picked.length >= 5) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  return picked.slice(0, 5);
}

async function fetchDailyLeaderboard(istDate: string, myUserId: string): Promise<{
  entries: DailyBoardEntry[];
  mySubmission: (DailyBoardEntry & { answers?: Record<string, string> }) | null;
}> {
  const admin = createAdminClient();
  const channelId = `__meta_daily5_${istDate}`;
  const { data } = await admin
    .from("vajra_chat_messages")
    .select("sender_vajra_id, sender_name, text, created_at")
    .eq("channel_id", channelId)
    .order("created_at", { ascending: true })
    .limit(200);

  const byUser = new Map<string, DailyBoardEntry & { answers?: Record<string, string> }>();
  for (const row of data ?? []) {
    try {
      const parsed = JSON.parse(String(row.text || "{}")) as {
        score?: number;
        maxScore?: number;
        correct?: number;
        total?: number;
        timeSec?: number;
        vajraId?: string;
        studentClass?: string;
        answers?: Record<string, string>;
      };
      const uid = String(row.sender_vajra_id || "");
      if (!uid || byUser.has(uid)) continue;
      byUser.set(uid, {
        userId: uid,
        name: String(row.sender_name || "VAJRA Scholar"),
        vajraId: String(parsed.vajraId || "VJR"),
        studentClass: String(parsed.studentClass || "12th"),
        score: Number(parsed.score ?? 0),
        maxScore: Number(parsed.maxScore ?? 20),
        correct: Number(parsed.correct ?? 0),
        total: Number(parsed.total ?? 5),
        timeSec: Number(parsed.timeSec ?? 0),
        completedAt: String(row.created_at || ""),
        isMe: uid === myUserId,
        answers: parsed.answers,
      });
    } catch {}
  }

  const entries = Array.from(byUser.values()).sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.timeSec - b.timeSec;
  });

  const mySubmission = byUser.get(myUserId) || null;
  return { entries, mySubmission };
}

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const istDate = getIstDateString();
    const [questions, board] = await Promise.all([
      selectDailyFiveQuestions(istDate),
      fetchDailyLeaderboard(istDate, user.id),
    ]);

    const completed = Boolean(board.mySubmission);
    // Hide correct answers & solutions until the student submits today's Daily 5
    const safeQuestions = completed
      ? questions
      : questions.map((q) => ({
          ...q,
          correct_answer: undefined,
          solution_latex: undefined,
        }));

    return NextResponse.json({
      dateIst: istDate,
      completed,
      mySubmission: board.mySubmission,
      questions: safeQuestions,
      leaderboard: board.entries.slice(0, 50),
      rewardGems: 25,
      perfectBonusGems: 10,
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
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as {
      answers?: Record<string, string>;
      timeSec?: number;
    };
    const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
    const timeSec = Math.max(5, Math.min(3600, Math.round(Number(body.timeSec || 60))));
    const istDate = getIstDateString();

    const [questions, existingBoard] = await Promise.all([
      selectDailyFiveQuestions(istDate),
      fetchDailyLeaderboard(istDate, user.id),
    ]);

    if (existingBoard.mySubmission) {
      return NextResponse.json({
        alreadyCompleted: true,
        dateIst: istDate,
        questions,
        mySubmission: existingBoard.mySubmission,
        leaderboard: existingBoard.entries.slice(0, 50),
        gemsAwarded: 0,
      });
    }

    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const picked = (answers[q.id] || "").trim();
      if (!picked) continue;
      const ans = q.correct_answer;
      let isRight = false;
      if (q.question_type === "numerical" && typeof ans?.numeric === "number") {
        const num = Number(picked);
        if (Number.isFinite(num) && Math.abs(num - ans.numeric) <= 0.05) {
          isRight = true;
        }
      } else if (ans?.value) {
        isRight = picked.toUpperCase() === ans.value.trim().toUpperCase();
      } else if (Array.isArray(ans?.values) && ans.values.length > 0) {
        isRight = ans.values.map((v) => v.toUpperCase()).includes(picked.toUpperCase());
      }
      if (isRight) correct++;
      else wrong++;
    }

    const total = questions.length;
    const maxScore = total * 4;
    const score = correct * 4 - wrong;

    const admin = createAdminClient();
    const { data: profile } = await admin
      .from("profiles")
      .select("full_name, username, user_code, student_class")
      .eq("id", user.id)
      .maybeSingle();

    const payload = {
      score,
      maxScore,
      correct,
      total,
      timeSec,
      vajraId: profile?.user_code || "VJR-" + user.id.slice(0, 6).toUpperCase(),
      studentClass: profile?.student_class || "12th",
      answers,
    };

    try {
      await admin.from("vajra_chat_messages").insert({
        channel_id: `__meta_daily5_${istDate}`,
        sender_vajra_id: user.id,
        sender_name: profile?.full_name || profile?.username || "VAJRA Scholar",
        text: JSON.stringify(payload),
      });
    } catch {}

    // Sync Daily 5 attempts into user_stats so Home Dashboard PYQs Solved & Accuracy update live
    try {
      const attemptedNow = correct + wrong;
      if (attemptedNow > 0) {
        const { data: curSt } = await admin
          .from("user_stats")
          .select("total_attempted, total_correct")
          .eq("user_id", user.id)
          .maybeSingle();
        if (curSt) {
          await admin
            .from("user_stats")
            .update({
              total_attempted: Number(curSt.total_attempted ?? 0) + attemptedNow,
              total_correct: Number(curSt.total_correct ?? 0) + correct,
            })
            .eq("user_id", user.id);
        } else {
          await admin.from("user_stats").insert({
            user_id: user.id,
            total_attempted: attemptedNow,
            total_correct: correct,
          });
        }
      }
    } catch {}

    const baseReward = 25 + (correct === total && total > 0 ? 10 : 0);
    let gemRes = null;
    try {
      gemRes = await creditVajraGems({
        userId: user.id,
        amount: baseReward,
        reason: "daily_5_gauntlet",
        referenceId: `daily5_${istDate}`,
      });
    } catch {}

    const updatedBoard = await fetchDailyLeaderboard(istDate, user.id);

    return NextResponse.json({
      dateIst: istDate,
      completed: true,
      questions,
      mySubmission: updatedBoard.mySubmission || {
        userId: user.id,
        name: profile?.full_name || profile?.username || "You",
        vajraId: payload.vajraId,
        studentClass: payload.studentClass,
        score,
        maxScore,
        correct,
        total,
        timeSec,
        completedAt: new Date().toISOString(),
        isMe: true,
        answers,
      },
      leaderboard: updatedBoard.entries.slice(0, 50),
      gemsAwarded: gemRes?.awarded ?? 0,
      newBalance: gemRes?.newBalance ?? null,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
