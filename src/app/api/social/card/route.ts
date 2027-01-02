import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

interface CardVoteRow {
  cardId: string;
  kind: "poll" | "pyq";
  optionIdx?: number;
  pickedKey?: string;
  isCorrect?: boolean;
}

export async function GET(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const mode = req.nextUrl.searchParams.get("mode") || "votes";

    // Mode 1: Search live uploaded PYQs to drop into Connect Chat
    if (mode === "searchPyq") {
      const q = (req.nextUrl.searchParams.get("q") || "").trim();
      const subjectFilter = (req.nextUrl.searchParams.get("subject") || "all").trim().toLowerCase();

      const [{ data: subjects }, { data: chapters }] = await Promise.all([
        admin.from("subjects").select("id, name, slug"),
        admin.from("chapters").select("id, name"),
      ]);

      const subById = new Map((subjects ?? []).map((s) => [s.id, s]));
      const chapById = new Map((chapters ?? []).map((c) => [c.id, c.name]));

      let query = admin
        .from("questions")
        .select(
          "id, subject_id, chapter_id, question_type, question_latex, options, correct_answer, solution_latex, year, shift, difficulty"
        )
        .eq("question_type", "mcq")
        .limit(40);

      if (q.length >= 2) {
        query = query.ilike("question_latex", `%${q}%`);
      }

      if (subjectFilter !== "all") {
        const matchingSubIds = (subjects ?? [])
          .filter((s) => String(s.slug || s.name || "").toLowerCase().includes(subjectFilter.slice(0, 4)))
          .map((s) => s.id);
        if (matchingSubIds.length > 0) {
          query = query.in("subject_id", matchingSubIds);
        }
      }

      const { data: rows } = await query;

      const items = (rows ?? [])
        .map((r) => {
          const rawOpts = Array.isArray(r.options) ? r.options : [];
          const options = rawOpts
            .map((o, i) => {
              if (o && typeof o === "object") {
                const rec = o as Record<string, unknown>;
                return {
                  key: String(rec.key || ["A", "B", "C", "D"][i] || i + 1).toUpperCase(),
                  text: String(rec.text || rec.value || ""),
                };
              }
              return { key: ["A", "B", "C", "D"][i] || String(i + 1), text: String(o || "") };
            })
            .filter((o) => o.text.trim().length > 0)
            .slice(0, 4);

          const ansObj = r.correct_answer as { value?: string; numeric?: number } | null;
          const sub = subById.get(r.subject_id);
          return {
            questionId: String(r.id),
            subject: sub?.name || "PCM",
            chapter: chapById.get(r.chapter_id) || "JEE Chapter",
            shift: r.shift ? String(r.shift) : r.year ? `PYQ ${r.year}` : "VAJRA PYQ",
            questionLatex: String(r.question_latex || "").slice(0, 520),
            options,
            correctKey: String(ansObj?.value || "A").toUpperCase(),
            solutionLatex: String(r.solution_latex || "Check the governing formula and verify signs.").slice(0, 700),
          };
        })
        .filter((it) => it.options.length === 4 && it.questionLatex.length > 12);

      // Light shuffle when browsing without query so users see fresh PYQs
      if (q.length < 2) {
        for (let i = items.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const tmp = items[i];
          items[i] = items[j];
          items[j] = tmp;
        }
      }

      return NextResponse.json({ items: items.slice(0, 12) });
    }

    // Mode 2: Fetch aggregated live poll votes & PYQ card attempts for a chat channel
    const channelId = (req.nextUrl.searchParams.get("channelId") || "").trim();
    if (!channelId) return NextResponse.json({ votes: {} });

    const { data: rows } = await admin
      .from("vajra_chat_messages")
      .select("sender_vajra_id, text, created_at")
      .eq("channel_id", `__meta_cardvote_${channelId}`)
      .order("created_at", { ascending: true })
      .limit(500);

    // Keep latest vote per (cardId, userId)
    const latestByCardUser = new Map<string, CardVoteRow & { userId: string }>();
    for (const row of rows ?? []) {
      const uid = String(row.sender_vajra_id || "");
      if (!uid) continue;
      try {
        const p = JSON.parse(String(row.text || "{}")) as CardVoteRow;
        if (!p.cardId) continue;
        latestByCardUser.set(`${p.cardId}__${uid}`, { ...p, userId: uid });
      } catch {}
    }

    const summary: Record<
      string,
      {
        pollCounts?: Record<number, number>;
        totalVotes?: number;
        myPollOption?: number | null;
        pyqTotal?: number;
        pyqCorrect?: number;
        myPyqKey?: string | null;
      }
    > = {};

    for (const v of latestByCardUser.values()) {
      const cur = summary[v.cardId] ?? {
        pollCounts: {},
        totalVotes: 0,
        myPollOption: null,
        pyqTotal: 0,
        pyqCorrect: 0,
        myPyqKey: null,
      };
      if (v.kind === "poll" && typeof v.optionIdx === "number") {
        cur.pollCounts = cur.pollCounts ?? {};
        cur.pollCounts[v.optionIdx] = (cur.pollCounts[v.optionIdx] || 0) + 1;
        cur.totalVotes = (cur.totalVotes || 0) + 1;
        if (v.userId === user.id) cur.myPollOption = v.optionIdx;
      } else if (v.kind === "pyq" && v.pickedKey) {
        cur.pyqTotal = (cur.pyqTotal || 0) + 1;
        if (v.isCorrect) cur.pyqCorrect = (cur.pyqCorrect || 0) + 1;
        if (v.userId === user.id) cur.myPyqKey = v.pickedKey;
      }
      summary[v.cardId] = cur;
    }

    return NextResponse.json({ votes: summary });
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
      channelId?: string;
      cardId?: string;
      kind?: "poll" | "pyq";
      optionIdx?: number;
      pickedKey?: string;
      isCorrect?: boolean;
    };

    const channelId = String(body.channelId || "").trim();
    const cardId = String(body.cardId || "").trim();
    if (!channelId || !cardId) {
      return NextResponse.json({ error: "Missing channelId or cardId" }, { status: 400 });
    }

    const payload: CardVoteRow = {
      cardId,
      kind: body.kind === "pyq" ? "pyq" : "poll",
      optionIdx: typeof body.optionIdx === "number" ? body.optionIdx : undefined,
      pickedKey: typeof body.pickedKey === "string" ? body.pickedKey.toUpperCase() : undefined,
      isCorrect: Boolean(body.isCorrect),
    };

    const admin = createAdminClient();
    await admin.from("vajra_chat_messages").insert({
      channel_id: `__meta_cardvote_${channelId}`,
      sender_vajra_id: user.id,
      sender_name: "vote",
      text: JSON.stringify(payload),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
