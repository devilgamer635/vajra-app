// ===== [SECTION: LIB / AI / providerPool] =====
import { GoogleGenAI } from "@google/genai";

export interface AiGenerateOptions {
  prompt: string;
  systemInstruction?: string;
  jsonMode?: boolean;
  useGoogleSearch?: boolean;
  maxTokens?: number;
}

function getGeminiKeys(): string[] {
  const multi = (process.env.GEMINI_API_KEYS || "")
    .split(/[\s,]+/)
    .map((k) => k.trim())
    .filter(Boolean);
  const single = (process.env.GEMINI_API_KEY || "").trim();
  const all = single ? [...multi, single] : multi;
  return Array.from(new Set(all));
}

function shuffleKeys<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function callGemini(key: string, opts: AiGenerateOptions): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: key });
  const config: Record<string, unknown> = {};
  if (opts.systemInstruction) config.systemInstruction = opts.systemInstruction;
  if (opts.jsonMode) config.responseMimeType = "application/json";
  if (opts.useGoogleSearch) config.tools = [{ googleSearch: {} }];

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: opts.prompt,
    config,
  });

  const text = (response.text || "").trim();
  if (!text) throw new Error("Empty Gemini response");
  return text;
}

async function callOpenAiCompatible(params: {
  endpoint: string;
  apiKey: string;
  model: string;
  opts: AiGenerateOptions;
  extraHeaders?: Record<string, string>;
}): Promise<string> {
  const messages: { role: string; content: string }[] = [];
  if (params.opts.systemInstruction) {
    messages.push({ role: "system", content: params.opts.systemInstruction });
  }
  messages.push({ role: "user", content: params.opts.prompt });

  const body: Record<string, unknown> = {
    model: params.model,
    messages,
    temperature: 0.45,
    max_tokens: params.opts.maxTokens ?? 4096,
  };
  if (params.opts.jsonMode) {
    body.response_format = { type: "json_object" };
  }

  const res = await fetch(params.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${params.apiKey}`,
      ...(params.extraHeaders ?? {}),
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`Provider HTTP ${res.status}`);
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const text = (data.choices?.[0]?.message?.content || "").trim();
  if (!text) throw new Error("Empty fallback provider response");
  return text;
}

export async function generateWithFailover(opts: AiGenerateOptions): Promise<string> {
  const errors: string[] = [];

  // 1. Try rotated Gemini API keys first
  const geminiKeys = shuffleKeys(getGeminiKeys());
  for (const key of geminiKeys) {
    try {
      return await callGemini(key, opts);
    } catch (err) {
      errors.push(`Gemini: ${(err as Error).message}`);
    }
  }

  // 2. Automatic Failover #1: Groq (Ultra-fast Llama 3.3 70B)
  const groqKey = (process.env.GROQ_API_KEY || "").trim();
  if (groqKey) {
    try {
      return await callOpenAiCompatible({
        endpoint: "https://api.groq.com/openai/v1/chat/completions",
        apiKey: groqKey,
        model: "llama-3.3-70b-versatile",
        opts: { ...opts, jsonMode: false },
      });
    } catch (err) {
      errors.push(`Groq: ${(err as Error).message}`);
    }
  }

  // 3. Automatic Failover #2: OpenRouter (Multi-model free/auto pool)
  const openRouterKey = (process.env.OPENROUTER_API_KEY || "").trim();
  if (openRouterKey) {
    try {
      return await callOpenAiCompatible({
        endpoint: "https://openrouter.ai/api/v1/chat/completions",
        apiKey: openRouterKey,
        model: "google/gemini-2.0-flash-exp:free",
        opts: { ...opts, jsonMode: false },
        extraHeaders: {
          "HTTP-Referer": "https://virtusjee.vercel.app",
          "X-Title": "VIRTUS JEE",
        },
      });
    } catch (err) {
      errors.push(`OpenRouter: ${(err as Error).message}`);
    }
  }

  throw new Error(
    errors.length > 0
      ? `All AI providers busy (${errors[0]})`
      : "No AI API keys configured (GEMINI_API_KEYS, GROQ_API_KEY, or OPENROUTER_API_KEY)."
  );
}
// ===== [END SECTION] =====
