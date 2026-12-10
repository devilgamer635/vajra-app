// ===== [SECTION: API / tough-questions / route] =====
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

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
    const body = await req.json();
    const authorName = String(body.authorName || "Student").trim().slice(0, 60);
    const authorVajraId = String(body.authorVajraId || "VJR-000000").trim().slice(0, 24);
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
    const { data, error } = await admin
      .from("tough_questions")
      .insert({
        author_name: authorName,
        author_vajra_id: authorVajraId,
        subject,
        chapter,
        title,
        question_body: questionBody,
        initial_thought: initialThought,
        thoughts: [],
        upvotes: 1,
      })
      .select("*")
      .single();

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
      const nextUpvotes = Number(existing.upvotes || 0) + 1;
      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({ upvotes: nextUpvotes })
        .eq("id", id)
        .select("*")
        .single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ post: updated });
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
// ===== [END SECTION] =====
