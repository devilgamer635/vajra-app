// ===== [SECTION: API / tough-questions / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { makeUniqueVajraId } from "@/lib/vajra/socialStorage";

export interface ToughThought {
  id: string;
  authorName: string;
  authorVajraId: string;
  text: string;
  createdAt: string;
}

export interface ToughQuestionPost {
  id: string;
  author_name: string;
  author_vajra_id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  chapter: string;
  title: string;
  question_body: string;
  initial_thought: string;
  thoughts: ToughThought[];
  upvotes: number;
  liked_by?: string[];
  created_at: string;
}

export async function GET() {
  try {
    const admin = createAdminClient();
    const { data, error } = await admin
      .from("tough_questions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(60);

    if (error) {
      return NextResponse.json({ posts: [], dbReady: false, error: error.message });
    }
    return NextResponse.json({ posts: (data as ToughQuestionPost[]) ?? [], dbReady: true });
  } catch (err) {
    return NextResponse.json({
      posts: [],
      dbReady: false,
      error: (err as Error).message,
    });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const authorName = String(body.authorName || "Student").trim().slice(0, 60);
    const authorVajraId = String(body.authorVajraId || user.id.slice(0, 10)).trim().slice(0, 36);
    const subject = ["Physics", "Chemistry", "Mathematics"].includes(body.subject)
      ? body.subject
      : "Physics";
    const chapter = String(body.chapter || "General").trim().slice(0, 100);
    const title = String(body.title || "").trim().slice(0, 180);
    const questionBody = String(body.questionBody || "").trim().slice(0, 3000);
    const initialThought = String(body.initialThought || "").trim().slice(0, 1500);

    if (!title || !questionBody) {
      return NextResponse.json(
        { error: "Title and question statement are required." },
        { status: 400 }
      );
    }

    const admin = createAdminClient();
    const payload: Record<string, unknown> = {
      author_name: authorName,
      author_vajra_id: authorVajraId,
      subject,
      chapter,
      title,
      question_body: questionBody,
      initial_thought: initialThought,
      thoughts: [],
      upvotes: 1,
      liked_by: [user.id],
    };

    let { data, error } = await admin
      .from("tough_questions")
      .insert(payload)
      .select("*")
      .single();

    // Fallback if liked_by column hasn't been added to Supabase yet
    if (error && /liked_by/i.test(error.message)) {
      delete payload.liked_by;
      const retry = await admin.from("tough_questions").insert(payload).select("*").single();
      data = retry.data;
      error = retry.error;
    }

    if (error) {
      return NextResponse.json({ error: error.message, dbReady: false }, { status: 500 });
    }

    return NextResponse.json({ post: data, dbReady: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const id = String(body.id || "");
    const action = String(body.action || "");

    if (!id) {
      return NextResponse.json({ error: "Missing post id" }, { status: 400 });
    }

    const admin = createAdminClient();
    const { data: existing, error: fetchErr } = await admin
      .from("tough_questions")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchErr || !existing) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    if (action === "upvote") {
      const currentLikedBy: string[] = Array.isArray(existing.liked_by)
        ? existing.liked_by.map(String)
        : [];
      const alreadyLiked = currentLikedBy.includes(user.id);
      const nextLikedBy = alreadyLiked
        ? currentLikedBy.filter((uid) => uid !== user.id)
        : [...currentLikedBy, user.id];
      const nextUpvotes = Math.max(
        0,
        alreadyLiked ? Number(existing.upvotes || 1) - 1 : Number(existing.upvotes || 0) + 1
      );

      let { data: updated, error } = await admin
        .from("tough_questions")
        .update({ upvotes: nextUpvotes, liked_by: nextLikedBy })
        .eq("id", id)
        .select("*")
        .single();

      // Fallback if liked_by column doesn't exist yet
      if (error && /liked_by/i.test(error.message)) {
        const retry = await admin
          .from("tough_questions")
          .update({ upvotes: nextUpvotes })
          .eq("id", id)
          .select("*")
          .single();
        updated = retry.data;
        error = retry.error;
      }

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ post: updated, liked: !alreadyLiked });
    }

    if (action === "thought") {
      const text = String(body.text || "").trim().slice(0, 1500);
      if (!text) {
        return NextResponse.json({ error: "Thought cannot be empty" }, { status: 400 });
      }
      const nextThought: ToughThought = {
        id: "th_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        authorName: String(body.authorName || "Student").trim().slice(0, 60),
        authorVajraId: String(body.authorVajraId || "VJR-000000").trim().slice(0, 24),
        text,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      const existingThoughts = Array.isArray(existing.thoughts) ? existing.thoughts : [];
      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({ thoughts: [...existingThoughts, nextThought] })
        .eq("id", id)
        .select("*")
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ post: updated });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id") || "";
    const requesterVajraId = (searchParams.get("vajraId") || "").trim();

    if (!id) {
      return NextResponse.json({ error: "Missing post id" }, { status: 400 });
    }

    const admin = createAdminClient();
    const [{ data: existing }, { data: profile }] = await Promise.all([
      admin.from("tough_questions").select("id, author_vajra_id").eq("id", id).single(),
      admin.from("profiles").select("user_code").eq("id", user.id).maybeSingle(),
    ]);

    if (!existing) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    const serverVajraId = makeUniqueVajraId(user.id);
    const allowedIds = new Set(
      [serverVajraId, profile?.user_code, user.id.slice(0, 10), requesterVajraId]
        .filter((v): v is string => Boolean(v && v.trim()))
        .map((v) => v.trim().toUpperCase())
    );
    const isAuthor = allowedIds.has((existing.author_vajra_id || "").trim().toUpperCase());

    if (!isAuthor) {
      return NextResponse.json(
        { error: "Only the original uploader can delete this question." },
        { status: 403 }
      );
    }

    const { error } = await admin.from("tough_questions").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ deleted: true, id });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
// ===== [END SECTION] =====


