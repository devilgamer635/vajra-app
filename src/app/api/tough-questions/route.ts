// ===== [SECTION: API / tough-questions / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { makeUniqueVajraId } from "@/lib/vajra/socialStorage";

export type ThoughtKind = "solution" | "hint" | "comment";

export interface ToughThought {
  id: string;
  authorName: string;
  authorVajraId: string;
  text: string;
  kind?: ThoughtKind;
  upvotes?: number;
  likedBy?: string[];
  viewerLiked?: boolean;
  isAccepted?: boolean;
  createdAt: string;
  createdAtIso?: string;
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
  viewer_liked?: boolean;
  is_solved?: boolean;
  created_at: string;
}

type RawPostRow = {
  id: string;
  author_name: string;
  author_vajra_id: string;
  subject: string;
  chapter: string;
  title: string;
  question_body: string;
  initial_thought: string | null;
  thoughts: unknown;
  upvotes: number | null;
  liked_by?: unknown;
  created_at: string;
};

function sanitizeThought(raw: unknown, viewerId: string | null): ToughThought | null {
  if (!raw || typeof raw !== "object") return null;
  const t = raw as Record<string, unknown>;
  const likedList = Array.isArray(t.likedBy) ? t.likedBy.map(String) : [];
  const upvotes =
    typeof t.upvotes === "number" && Number.isFinite(t.upvotes)
      ? Math.max(0, t.upvotes)
      : likedList.length;
  const rawKind = String(t.kind || "comment");
  const kind: ThoughtKind =
    rawKind === "solution" || rawKind === "hint" ? rawKind : "comment";

  return {
    id: String(t.id || "th_legacy"),
    authorName: String(t.authorName || "Student"),
    authorVajraId: String(t.authorVajraId || ""),
    text: String(t.text || ""),
    kind,
    upvotes,
    viewerLiked: viewerId ? likedList.includes(viewerId) : false,
    isAccepted: Boolean(t.isAccepted),
    createdAt: String(t.createdAt || ""),
    createdAtIso: typeof t.createdAtIso === "string" ? t.createdAtIso : undefined,
  };
}

function sanitizePost(row: RawPostRow, viewerId: string | null): ToughQuestionPost {
  const likedList = Array.isArray(row.liked_by) ? row.liked_by.map(String) : [];
  const rawThoughts = Array.isArray(row.thoughts) ? row.thoughts : [];
  const thoughts = rawThoughts
    .map((item) => sanitizeThought(item, viewerId))
    .filter((item): item is ToughThought => item !== null);
  const subject: ToughQuestionPost["subject"] =
    row.subject === "Chemistry" || row.subject === "Mathematics"
      ? row.subject
      : "Physics";

  return {
    id: row.id,
    author_name: row.author_name || "Student",
    author_vajra_id: row.author_vajra_id || "",
    subject,
    chapter: row.chapter || "General",
    title: row.title || "",
    question_body: row.question_body || "",
    initial_thought: row.initial_thought || "",
    thoughts,
    upvotes: Math.max(0, Number(row.upvotes || 0)),
    viewer_liked: viewerId ? likedList.includes(viewerId) : false,
    is_solved: thoughts.some((t) => Boolean(t.isAccepted)),
    created_at: row.created_at,
  };
}

function getAllowedAuthorIds(userId: string, userCode?: string | null): Set<string> {
  return new Set(
    [makeUniqueVajraId(userId), userCode ?? "", userId.slice(0, 10)]
      .map((v) => v.trim().toUpperCase())
      .filter(Boolean)
  );
}

function isAuthorMatch(authorCode: string | null | undefined, allowed: Set<string>): boolean {
  const normalized = (authorCode || "").trim().toUpperCase();
  return Boolean(normalized && allowed.has(normalized));
}

function getRawThoughts(existing: unknown): Array<Record<string, unknown>> {
  if (!Array.isArray(existing)) return [];
  return existing.filter((item): item is Record<string, unknown> =>
    Boolean(item && typeof item === "object")
  );
}

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const admin = createAdminClient();
    const [{ data, error }, profileRes] = await Promise.all([
      admin
        .from("tough_questions")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(100),
      user
        ? admin
            .from("profiles")
            .select("user_code, full_name, username")
            .eq("id", user.id)
            .maybeSingle()
        : Promise.resolve({ data: null }),
    ]);

    if (error) {
      return NextResponse.json({
        posts: [],
        viewer: null,
        dbReady: false,
        error: error.message,
      });
    }

    const viewer = user
      ? {
          id: user.id,
          code: (profileRes.data?.user_code || makeUniqueVajraId(user.id)).trim(),
          name: profileRes.data?.full_name || profileRes.data?.username || null,
        }
      : null;

    const posts = ((data ?? []) as RawPostRow[]).map((row) =>
      sanitizePost(row, user?.id ?? null)
    );

    return NextResponse.json({ posts, viewer, dbReady: true });
  } catch (err) {
    return NextResponse.json({
      posts: [],
      viewer: null,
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
      return NextResponse.json({ error: "Please sign in to post a question." }, { status: 401 });
    }

    const body = await req.json();
    const admin = createAdminClient();
    const { data: profile } = await admin
      .from("profiles")
      .select("user_code, full_name, username")
      .eq("id", user.id)
      .maybeSingle();

    const authorName = String(
      body.authorName || profile?.full_name || profile?.username || "Student"
    )
      .trim()
      .slice(0, 60);
    const authorVajraId = (profile?.user_code || makeUniqueVajraId(user.id)).trim().slice(0, 36);
    const subject: ToughQuestionPost["subject"] =
      body.subject === "Chemistry" || body.subject === "Mathematics"
        ? body.subject
        : "Physics";
    const chapter = String(body.chapter || "Mixed Concept").trim().slice(0, 100);
    const title = String(body.title || "").trim().slice(0, 180);
    const questionBody = String(body.questionBody || "").trim().slice(0, 3500);
    const initialThought = String(body.initialThought || "").trim().slice(0, 1500);

    if (!title || !questionBody) {
      return NextResponse.json(
        { error: "Title and question statement are required." },
        { status: 400 }
      );
    }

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

    if (error && /liked_by/i.test(error.message)) {
      delete payload.liked_by;
      const retry = await admin.from("tough_questions").insert(payload).select("*").single();
      data = retry.data;
      error = retry.error;
    }

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Could not publish post.", dbReady: false },
        { status: 500 }
      );
    }

    return NextResponse.json({
      post: sanitizePost(data as RawPostRow, user.id),
      dbReady: true,
    });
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
      return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
    }

    const body = await req.json();
    const id = String(body.id || "").trim();
    const action = String(body.action || "").trim();

    if (!id) {
      return NextResponse.json({ error: "Missing post id." }, { status: 400 });
    }

    const admin = createAdminClient();
    const [{ data: existing, error: fetchErr }, { data: profile }] = await Promise.all([
      admin.from("tough_questions").select("*").eq("id", id).single(),
      admin.from("profiles").select("user_code, full_name, username").eq("id", user.id).maybeSingle(),
    ]);

    if (fetchErr || !existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const row = existing as RawPostRow;
    const allowedIds = getAllowedAuthorIds(user.id, profile?.user_code);
    const isPostAuthor = isAuthorMatch(row.author_vajra_id, allowedIds);
    const serverAuthorCode = (profile?.user_code || makeUniqueVajraId(user.id)).trim().slice(0, 36);

    if (action === "upvote") {
      const currentLikedBy = Array.isArray(row.liked_by) ? row.liked_by.map(String) : [];
      const alreadyLiked = currentLikedBy.includes(user.id);
      const nextLikedBy = alreadyLiked
        ? currentLikedBy.filter((uid) => uid !== user.id)
        : [...currentLikedBy, user.id];
      const nextUpvotes = Math.max(
        0,
        alreadyLiked ? Number(row.upvotes || 1) - 1 : Number(row.upvotes || 0) + 1
      );

      let updateRes = await admin
        .from("tough_questions")
        .update({ upvotes: nextUpvotes, liked_by: nextLikedBy })
        .eq("id", id)
        .select("*")
        .single();

      if (updateRes.error && /liked_by/i.test(updateRes.error.message)) {
        updateRes = await admin
          .from("tough_questions")
          .update({ upvotes: nextUpvotes })
          .eq("id", id)
          .select("*")
          .single();
      }

      if (updateRes.error || !updateRes.data) {
        return NextResponse.json(
          { error: updateRes.error?.message || "Failed to update upvote." },
          { status: 500 }
        );
      }

      return NextResponse.json({
        post: sanitizePost(updateRes.data as RawPostRow, user.id),
        liked: !alreadyLiked,
      });
    }

    if (action === "thought") {
      const text = String(body.text || "").trim().slice(0, 2000);
      if (!text) {
        return NextResponse.json({ error: "Reply cannot be empty." }, { status: 400 });
      }
      const rawKind = String(body.kind || "comment");
      const kind: ThoughtKind =
        rawKind === "solution" || rawKind === "hint" ? rawKind : "comment";
      const authorName = String(
        body.authorName || profile?.full_name || profile?.username || "Student"
      )
        .trim()
        .slice(0, 60);

      const nextThought: Record<string, unknown> = {
        id: "th_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        authorName,
        authorVajraId: serverAuthorCode,
        text,
        kind,
        upvotes: 0,
        likedBy: [],
        isAccepted: false,
        createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        createdAtIso: new Date().toISOString(),
      };

      const existingThoughts = getRawThoughts(row.thoughts);
      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({ thoughts: [...existingThoughts, nextThought] })
        .eq("id", id)
        .select("*")
        .single();

      if (error || !updated) {
        return NextResponse.json(
          { error: error?.message || "Failed to post reply." },
          { status: 500 }
        );
      }
      return NextResponse.json({
        post: sanitizePost(updated as RawPostRow, user.id),
      });
    }

    if (action === "upvote_thought") {
      const thoughtId = String(body.thoughtId || "").trim();
      if (!thoughtId) {
        return NextResponse.json({ error: "Missing thoughtId." }, { status: 400 });
      }

      let found = false;
      const nextThoughts = getRawThoughts(row.thoughts).map((t) => {
        if (String(t.id) !== thoughtId) return t;
        found = true;
        const likedBy = Array.isArray(t.likedBy) ? t.likedBy.map(String) : [];
        const already = likedBy.includes(user.id);
        const updatedLikedBy = already
          ? likedBy.filter((uid) => uid !== user.id)
          : [...likedBy, user.id];
        return {
          ...t,
          likedBy: updatedLikedBy,
          upvotes: updatedLikedBy.length,
        };
      });

      if (!found) {
        return NextResponse.json({ error: "Reply not found." }, { status: 404 });
      }

      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({ thoughts: nextThoughts })
        .eq("id", id)
        .select("*")
        .single();

      if (error || !updated) {
        return NextResponse.json(
          { error: error?.message || "Failed to update reply upvote." },
          { status: 500 }
        );
      }
      return NextResponse.json({
        post: sanitizePost(updated as RawPostRow, user.id),
      });
    }

    if (action === "accept_thought") {
      if (!isPostAuthor) {
        return NextResponse.json(
          { error: "Only the question author can mark an accepted solution." },
          { status: 403 }
        );
      }
      const thoughtId = String(body.thoughtId || "").trim();
      const rawThoughts = getRawThoughts(row.thoughts);
      const target = rawThoughts.find((t) => String(t.id) === thoughtId);
      if (!target) {
        return NextResponse.json({ error: "Reply not found." }, { status: 404 });
      }
      const shouldAccept = !Boolean(target.isAccepted);
      const nextThoughts = rawThoughts.map((t) => ({
        ...t,
        isAccepted: String(t.id) === thoughtId ? shouldAccept : false,
      }));

      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({ thoughts: nextThoughts })
        .eq("id", id)
        .select("*")
        .single();

      if (error || !updated) {
        return NextResponse.json(
          { error: error?.message || "Failed to mark solution." },
          { status: 500 }
        );
      }
      return NextResponse.json({
        post: sanitizePost(updated as RawPostRow, user.id),
      });
    }

    if (action === "delete_thought") {
      const thoughtId = String(body.thoughtId || "").trim();
      const rawThoughts = getRawThoughts(row.thoughts);
      const target = rawThoughts.find((t) => String(t.id) === thoughtId);
      if (!target) {
        return NextResponse.json({ error: "Reply not found." }, { status: 404 });
      }
      const isThoughtAuthor = isAuthorMatch(String(target.authorVajraId || ""), allowedIds);
      if (!isPostAuthor && !isThoughtAuthor) {
        return NextResponse.json(
          { error: "You can only delete your own reply (or replies on your question)." },
          { status: 403 }
        );
      }
      const nextThoughts = rawThoughts.filter((t) => String(t.id) !== thoughtId);
      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({ thoughts: nextThoughts })
        .eq("id", id)
        .select("*")
        .single();

      if (error || !updated) {
        return NextResponse.json(
          { error: error?.message || "Failed to delete reply." },
          { status: 500 }
        );
      }
      return NextResponse.json({
        post: sanitizePost(updated as RawPostRow, user.id),
      });
    }

    if (action === "edit_post") {
      if (!isPostAuthor) {
        return NextResponse.json(
          { error: "Only the original uploader can edit this question." },
          { status: 403 }
        );
      }
      const subject: ToughQuestionPost["subject"] =
        body.subject === "Chemistry" || body.subject === "Mathematics"
          ? body.subject
          : "Physics";
      const chapter = String(body.chapter || "Mixed Concept").trim().slice(0, 100);
      const title = String(body.title || "").trim().slice(0, 180);
      const questionBody = String(body.questionBody || "").trim().slice(0, 3500);
      const initialThought = String(body.initialThought || "").trim().slice(0, 1500);

      if (!title || !questionBody) {
        return NextResponse.json(
          { error: "Title and question statement cannot be empty." },
          { status: 400 }
        );
      }

      const { data: updated, error } = await admin
        .from("tough_questions")
        .update({
          subject,
          chapter,
          title,
          question_body: questionBody,
          initial_thought: initialThought,
        })
        .eq("id", id)
        .select("*")
        .single();

      if (error || !updated) {
        return NextResponse.json(
          { error: error?.message || "Failed to update question." },
          { status: 500 }
        );
      }
      return NextResponse.json({
        post: sanitizePost(updated as RawPostRow, user.id),
      });
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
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
      return NextResponse.json({ error: "Please sign in first." }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id") || "";

    if (!id) {
      return NextResponse.json({ error: "Missing post id." }, { status: 400 });
    }

    const admin = createAdminClient();
    const [{ data: existing }, { data: profile }] = await Promise.all([
      admin.from("tough_questions").select("id, author_vajra_id").eq("id", id).single(),
      admin.from("profiles").select("user_code").eq("id", user.id).maybeSingle(),
    ]);

    if (!existing) {
      return NextResponse.json({ error: "Post not found." }, { status: 404 });
    }

    const allowedIds = getAllowedAuthorIds(user.id, profile?.user_code);
    if (!isAuthorMatch(existing.author_vajra_id, allowedIds)) {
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