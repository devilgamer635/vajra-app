import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

const DEFAULT_ADMINS = ["manvithmahith@gmail.com"];

function isAdminEmail(email?: string | null): boolean {
  if (!email) return false;
  const extra = (process.env.VAJRA_ADMIN_EMAILS || "")
    .split(/[\s,;]+/)
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const allowed = new Set([...DEFAULT_ADMINS, ...extra]);
  return allowed.has(email.trim().toLowerCase());
}

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function GET(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminEmail(user.email)) {
      return NextResponse.json({ error: "Forbidden: Admin access required." }, { status: 403 });
    }

    const admin = createAdminClient();
    const qParam = (req.nextUrl.searchParams.get("q") || "").trim();

    const [
      { count: usersCount },
      { count: questionsCount },
      { count: attemptsCount },
      { count: mocksCount },
      { data: reports },
    ] = await Promise.all([
      admin.from("profiles").select("*", { count: "exact", head: true }),
      admin.from("questions").select("*", { count: "exact", head: true }),
      admin.from("question_attempts").select("*", { count: "exact", head: true }),
      admin.from("mock_sessions").select("*", { count: "exact", head: true }),
      admin
        .from("question_reports")
        .select("id, user_id, question_id, reason, details, created_at")
        .order("created_at", { ascending: false })
        .limit(50),
    ]);

    const reportedQIds = Array.from(
      new Set((reports ?? []).map((r) => r.question_id).filter(Boolean))
    );

    const reportedQuestionsMap = new Map<string, Record<string, unknown>>();
    if (reportedQIds.length > 0) {
      const { data: rqRows } = await admin
        .from("questions")
        .select("id, question_latex, solution_latex, hint_latex, correct_answer, difficulty, year, shift, question_image_url, question_type")
        .in("id", reportedQIds);
      for (const row of rqRows ?? []) {
        reportedQuestionsMap.set(row.id, row as Record<string, unknown>);
      }
    }

    let searchResults: Record<string, unknown>[] = [];
    if (qParam) {
      if (UUID_RE.test(qParam)) {
        const { data } = await admin
          .from("questions")
          .select("id, question_latex, solution_latex, hint_latex, correct_answer, difficulty, year, shift, question_image_url, question_type")
          .eq("id", qParam)
          .limit(5);
        searchResults = (data ?? []) as Record<string, unknown>[];
      } else {
        const { data } = await admin
          .from("questions")
          .select("id, question_latex, solution_latex, hint_latex, correct_answer, difficulty, year, shift, question_image_url, question_type")
          .ilike("question_latex", `%${qParam}%`)
          .order("year", { ascending: false })
          .limit(20);
        searchResults = (data ?? []) as Record<string, unknown>[];
      }
    } else {
      const { data } = await admin
        .from("questions")
        .select("id, question_latex, solution_latex, hint_latex, correct_answer, difficulty, year, shift, question_image_url, question_type")
        .order("year", { ascending: false })
        .limit(12);
      searchResults = (data ?? []) as Record<string, unknown>[];
    }

    const enrichedReports = (reports ?? []).map((r) => ({
      ...r,
      question: reportedQuestionsMap.get(r.question_id) || null,
    }));

    return NextResponse.json({
      adminEmail: user.email,
      stats: {
        usersCount: usersCount ?? 0,
        questionsCount: questionsCount ?? 0,
        attemptsCount: attemptsCount ?? 0,
        mocksCount: mocksCount ?? 0,
        openReportsCount: enrichedReports.length,
      },
      reports: enrichedReports,
      questions: searchResults,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminEmail(user.email)) {
      return NextResponse.json({ error: "Forbidden: Admin access required." }, { status: 403 });
    }

    const admin = createAdminClient();
    const body = (await req.json()) as {
      action?: string;
      reportId?: string;
      questionId?: string;
      question_latex?: string;
      solution_latex?: string;
      hint_latex?: string;
      difficulty?: string;
      year?: number;
      shift?: string | null;
      question_image_url?: string | null;
      correct_answer?: Record<string, unknown>;
    };

    if (body.action === "dismiss_report" && body.reportId) {
      const { error } = await admin.from("question_reports").delete().eq("id", body.reportId);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true });
    }

    if (body.action === "update_question" && body.questionId) {
      const updates: Record<string, unknown> = {};
      if (typeof body.question_latex === "string") updates.question_latex = body.question_latex;
      if (typeof body.solution_latex === "string") updates.solution_latex = body.solution_latex;
      if (typeof body.hint_latex === "string") updates.hint_latex = body.hint_latex;
      if (typeof body.difficulty === "string") updates.difficulty = body.difficulty;
      if (typeof body.year === "number" && body.year > 1990) updates.year = body.year;
      if (body.shift !== undefined) updates.shift = body.shift || null;
      if (body.question_image_url !== undefined) updates.question_image_url = body.question_image_url || null;
      if (body.correct_answer && typeof body.correct_answer === "object") {
        updates.correct_answer = body.correct_answer;
      }

      const { error } = await admin.from("questions").update(updates).eq("id", body.questionId);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unsupported admin action." }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
