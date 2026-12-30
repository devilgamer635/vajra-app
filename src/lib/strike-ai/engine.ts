import { createAdminClient } from "@/lib/supabase/admin";

export interface StrikeMemoryHit {
  id: string;
  question_text: string;
  subject: string | null;
  chapter_slug: string | null;
  answer_markdown: string;
  provider: string;
  upvotes: number;
  downvotes: number;
  verified: boolean;
}

const OPENROUTER_MODELS = [
  "qwen/qwen-2.5-72b-instruct:free",
  "deepseek/deepseek-r1:free",
  "meta-llama/llama-3.3-70b-instruct:free",
  "mistralai/mistral-small-3.1-24b-instruct:free",
];

export function normalizeQueryText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[`$*#_~]/g, " ")
    .replace(/[^a-z0-9\s=+-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenOverlapScore(a: string, b: string): number {
  const tokA = new Set(normalizeQueryText(a).split(" ").filter((w) => w.length > 2));
  const tokB = new Set(normalizeQueryText(b).split(" ").filter((w) => w.length > 2));
  if (tokA.size === 0 || tokB.size === 0) return 0;
  let inter = 0;
  for (const w of tokA) {
    if (tokB.has(w)) inter++;
  }
  const union = new Set([...tokA, ...tokB]).size;
  return union > 0 ? inter / union : 0;
}

export async function queryStrikeMemory(params: {
  prompt: string;
  subject?: string | null;
  chapterSlug?: string | null;
}): Promise<{ hit: StrikeMemoryHit; score: number } | null> {
  try {
    const admin = createAdminClient();
    const cleaned = params.prompt.trim();
    if (cleaned.length < 8) return null;

    const keywords = normalizeQueryText(cleaned)
      .split(" ")
      .filter((w) => w.length >= 3)
      .slice(0, 6);
    if (keywords.length === 0) return null;

    const orClause = keywords.map((k) => `question_text.ilike.%${k}%`).join(",");
    let q = admin
      .from("strike_memory")
      .select("id, question_text, subject, chapter_slug, answer_markdown, provider, upvotes, downvotes, verified")
      .or(orClause)
      .order("verified", { ascending: false })
      .order("upvotes", { ascending: false })
      .limit(12);

    if (params.subject) {
      q = q.eq("subject", params.subject);
    }

    const { data, error } = await q;
    if (error || !data || data.length === 0) return null;

    let best: { hit: StrikeMemoryHit; score: number } | null = null;
    for (const row of data as StrikeMemoryHit[]) {
      if (row.downvotes > row.upvotes + 2 && !row.verified) continue;
      const baseSim = tokenOverlapScore(cleaned, row.question_text);
      const chapterBoost =
        params.chapterSlug && row.chapter_slug === params.chapterSlug ? 0.12 : 0;
      const netVotes = row.upvotes - row.downvotes;
      const voteBoost = row.verified ? 0.15 : Math.min(0.12, Math.max(-0.1, netVotes * 0.02));
      const score = baseSim + chapterBoost + voteBoost;
      if (!best || score > best.score) {
        best = { hit: row, score };
      }
    }

    if (best && best.score >= 0.48) {
      return best;
    }
    return null;
  } catch {
    return null;
  }
}

export async function saveToStrikeMemory(params: {
  questionText: string;
  subject?: string | null;
  chapterSlug?: string | null;
  answerMarkdown: string;
  provider: string;
}): Promise<string | null> {
  try {
    const admin = createAdminClient();
    const normalized = normalizeQueryText(params.questionText);
    if (!normalized || params.answerMarkdown.trim().length < 25) return null;

    const { data, error } = await admin
      .from("strike_memory")
      .insert({
        question_normalized: normalized.slice(0, 600),
        question_text: params.questionText.trim().slice(0, 1200),
        subject: params.subject ?? null,
        chapter_slug: params.chapterSlug ?? null,
        answer_markdown: params.answerMarkdown.trim(),
        provider: params.provider,
        upvotes: 1,
        downvotes: 0,
        verified: false,
      })
      .select("id")
      .single();

    if (error) return null;
    return data?.id ? String(data.id) : null;
  } catch {
    return null;
  }
}

export async function voteStrikeMemory(
  memoryId: string,
  vote: "up" | "down"
): Promise<{ upvotes: number; downvotes: number; verified: boolean } | null> {
  try {
    const admin = createAdminClient();
    const { data: cur } = await admin
      .from("strike_memory")
      .select("upvotes, downvotes, verified")
      .eq("id", memoryId)
      .single();
    if (!cur) return null;

    const upvotes = Number(cur.upvotes ?? 0) + (vote === "up" ? 1 : 0);
    const downvotes = Number(cur.downvotes ?? 0) + (vote === "down" ? 1 : 0);
    const verified = Boolean(cur.verified) || upvotes >= 2;

    const { data: updated } = await admin
      .from("strike_memory")
      .update({
        upvotes,
        downvotes,
        verified,
        updated_at: new Date().toISOString(),
      })
      .eq("id", memoryId)
      .select("upvotes, downvotes, verified")
      .single();

    if (!updated) return null;
    return {
      upvotes: Number(updated.upvotes),
      downvotes: Number(updated.downvotes),
      verified: Boolean(updated.verified),
    };
  } catch {
    return null;
  }
}

interface MessageTurn {
  role: "system" | "user" | "assistant";
  content: string;
}

export async function generateIndependentStrikeReply(
  messages: MessageTurn[]
): Promise<{ text: string; provider: string } | null> {
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const openRouterKey = process.env.OPENROUTER_API_KEY?.trim();
  const ollamaUrl = (process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434").replace(/\/$/, "");
  const ollamaModel = process.env.OLLAMA_MODEL || "llama3.1:8b";

  // 1. Primary: Groq (llama-3.3-70b-versatile)
  if (groqKey) {
    try {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          temperature: 0.3,
          max_tokens: 1800,
          messages,
        }),
        signal: AbortSignal.timeout(25_000),
      });
      if (res.ok) {
        const json = await res.json();
        const text = json?.choices?.[0]?.message?.content?.trim();
        if (text) return { text, provider: "groq:llama-3.3-70b-versatile" };
      }
    } catch {
      // failover to OpenRouter
    }
  }

  // 2. Fallback 1: OpenRouter Free Tier models
  if (openRouterKey) {
    for (const model of OPENROUTER_MODELS) {
      try {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${openRouterKey}`,
            "Content-Type": "application/json",
            "HTTP-Referer": "https://virtusjee.vercel.app",
            "X-Title": "Virtus Strike AI",
          },
          body: JSON.stringify({
            model,
            temperature: 0.3,
            max_tokens: 1800,
            messages,
          }),
          signal: AbortSignal.timeout(30_000),
        });
        if (res.ok) {
          const json = await res.json();
          const text = json?.choices?.[0]?.message?.content?.trim();
          if (text) return { text, provider: `openrouter:${model}` };
        }
      } catch {
        continue;
      }
    }
  }

  // 3. Fallback 2: Local Ollama (if running on machine)
  try {
    const res = await fetch(`${ollamaUrl}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: ollamaModel,
        stream: false,
        messages,
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (res.ok) {
      const json = await res.json();
      const text = json?.message?.content?.trim();
      if (text) return { text, provider: `ollama:${ollamaModel}` };
    }
  } catch {
    // no local ollama running
  }

  return null;
}