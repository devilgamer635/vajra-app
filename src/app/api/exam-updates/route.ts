import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export interface ExamUpdateItem {
  id: string;
  exam_tag: string;
  category: string;
  title: string;
  summary: string;
  source_name: string;
  source_url: string;
  published_at: string;
  published_label_ist: string;
  is_urgent: boolean;
  is_archived?: boolean;
}

const EXAM_FEEDS = [
  { examTag: "JEE Main", category: "Official Update", defaultSource: "NTA / Education Desk", url: "https://news.google.com/rss/search?q=(%22JEE+Main%22+OR+%22NTA+JEE%22)+(admit+card+OR+city+intimation+OR+registration+OR+answer+key+OR+result+OR+syllabus+OR+schedule)&hl=en-IN&gl=IN&ceid=IN:en" },
  { examTag: "JEE Advanced", category: "Official Update", defaultSource: "IIT / JoSAA Desk", url: "https://news.google.com/rss/search?q=(%22JEE+Advanced%22+OR+%22JoSAA%22)+(schedule+OR+registration+OR+brochure+OR+counselling+OR+seat+allotment+OR+cutoff)&hl=en-IN&gl=IN&ceid=IN:en" },
  { examTag: "BITSAT", category: "Application", defaultSource: "BITS Admission Desk", url: "https://news.google.com/rss/search?q=%22BITSAT%22+(registration+OR+brochure+OR+exam+dates+OR+slot+booking+OR+admission)&hl=en-IN&gl=IN&ceid=IN:en" },
  { examTag: "EAPCET", category: "Application", defaultSource: "State CET Portal", url: "https://news.google.com/rss/search?q=(%22TG+EAPCET%22+OR+%22TS+EAMCET%22+OR+%22AP+EAPCET%22)+(notification+OR+registration+OR+exam+date+OR+admit+card)&hl=en-IN&gl=IN&ceid=IN:en" },
  { examTag: "MHT CET", category: "Application", defaultSource: "Maharashtra CET Cell", url: "https://news.google.com/rss/search?q=%22MHT+CET%22+(registration+OR+schedule+OR+admit+card+OR+notification+OR+syllabus)&hl=en-IN&gl=IN&ceid=IN:en" },
  { examTag: "VITEEE", category: "Application", defaultSource: "VIT Admission Desk", url: "https://news.google.com/rss/search?q=%22VITEEE%22+(application+OR+slot+booking+OR+exam+dates+OR+admit+card)&hl=en-IN&gl=IN&ceid=IN:en" },
];

const NOISE_REGEX = /\b(grocery|cycled\s+\d+\s*km|rickshaw|auto\s*driver|tea\s*seller|inspiring\s*story|success\s*story|viral|meme|actor|actress|movie|cricket|ipl|horoscope|astrology|fashion)\b/i;
const EXAM_RELEVANCE_REGEX = /\b(jee|nta|bitsat|eapcet|eamcet|mht\s*cet|viteee|josaa|csab|admit\s*card|city\s*slip|intimation|registration|application|brochure|exam\s*date|schedule|answer\s*key|result|percentile|cutoff|counselling|counseling|syllabus|correction\s*window)\b/i;

function decodeHtmlEntities(input: string): string {
  if (!input) return "";
  return input
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, d) => { const n = Number(d); return Number.isFinite(n) ? String.fromCharCode(n) : ""; })
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => { const n = parseInt(h, 16); return Number.isFinite(n) ? String.fromCharCode(n) : ""; })
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " "));
}

function extractCdataOrText(raw: string): string {
  const m = raw.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i);
  return m ? m[1] : raw;
}

function formatExactIstDateTime(isoDate: string): string {
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return "Date unavailable";
  return d.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }) + " IST";
}

function detectCategory(title: string, fallback: string): string {
  const t = title.toLowerCase();
  if (t.includes("city intimation") || t.includes("city slip")) return "City Intimation";
  if (t.includes("admit card") || t.includes("hall ticket")) return "Admit Card";
  if (t.includes("answer key") || t.includes("response sheet")) return "Answer Key";
  if (t.includes("result") || t.includes("scorecard") || t.includes("percentile")) return "Result";
  if (t.includes("counselling") || t.includes("counseling") || t.includes("josaa") || t.includes("seat")) return "Counselling";
  if (t.includes("registration") || t.includes("application") || t.includes("brochure")) return "Application";
  return fallback;
}

function isUrgentHeadline(title: string, publishedAt: string): boolean {
  const ageHours = (Date.now() - new Date(publishedAt).getTime()) / (1000 * 60 * 60);
  return /\b(released|out now|live now|last date|deadline|today|urgent|extended|admit card|city intimation)\b/i.test(title) && ageHours <= 72;
}

function parseRssItems(xml: string, examTag: string, defaultCategory: string, defaultSource: string): ExamUpdateItem[] {
  const items: ExamUpdateItem[] = [];
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  for (const block of itemMatches) {
    const titleRaw = extractCdataOrText((block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").trim());
    const linkRaw = extractCdataOrText((block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] || "").trim());
    const pubDateRaw = extractCdataOrText((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] || "").trim());
    const descRaw = extractCdataOrText((block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] || "").trim());
    const sourceRaw = extractCdataOrText((block.match(/<source[^>]*>([\s\S]*?)<\/source>/i)?.[1] || "").trim());
    let title = stripTags(titleRaw);
    const sourceName = stripTags(sourceRaw) || defaultSource;
    if (sourceName && title.endsWith(" - " + sourceName)) title = title.slice(0, -(sourceName.length + 3)).trim();
    const summary = stripTags(descRaw) || title;
    if (!title || title.length < 10) continue;
    if (NOISE_REGEX.test(title) || !EXAM_RELEVANCE_REGEX.test(title + " " + summary)) continue;
    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
    const isoDate = Number.isNaN(parsedDate.getTime()) ? new Date().toISOString() : parsedDate.toISOString();
    const safeUrl = linkRaw && /^https?:\/\//i.test(linkRaw) ? linkRaw : "https://jeemain.nta.nic.in/";
    items.push({
      id: Buffer.from(examTag + "|" + title.toLowerCase().slice(0, 90)).toString("base64url").slice(0, 32),
      exam_tag: examTag,
      category: detectCategory(title, defaultCategory),
      title,
      summary,
      source_name: sourceName,
      source_url: safeUrl,
      published_at: isoDate,
      published_label_ist: formatExactIstDateTime(isoDate),
      is_urgent: isUrgentHeadline(title, isoDate),
      is_archived: false,
    });
  }
  return items;
}

async function fetchLiveFeeds(): Promise<ExamUpdateItem[]> {
  const results = await Promise.allSettled(
    EXAM_FEEDS.map(async (feed) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7000);
      try {
        const res = await fetch(feed.url, {
          signal: controller.signal,
          headers: { "User-Agent": "Mozilla/5.0 (compatible; VAJRA-Exam-Monitor/1.0)", Accept: "application/rss+xml, application/xml, text/xml" },
          cache: "no-store",
        });
        if (!res.ok) return [];
        return parseRssItems(await res.text(), feed.examTag, feed.category, feed.defaultSource);
      } catch { return []; } finally { clearTimeout(timer); }
    })
  );
  const combined: ExamUpdateItem[] = [];
  const seen = new Set<string>();
  for (const r of results) {
    if (r.status !== "fulfilled") continue;
    for (const item of r.value) {
      const key = item.exam_tag + "|" + item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 75);
      if (seen.has(key)) continue;
      seen.add(key);
      combined.push(item);
    }
  }
  combined.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
  return combined.slice(0, 48);
}

export async function GET(req: NextRequest) {
  const examFilter = (req.nextUrl.searchParams.get("exam") || "ALL").trim();
  const qFilter = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  let liveItems: ExamUpdateItem[] = [];
  let liveFeedStatus: "live" | "history_only" = "live";
  try {
    liveItems = await fetchLiveFeeds();
    if (liveItems.length === 0) liveFeedStatus = "history_only";
  } catch { liveFeedStatus = "history_only"; }

  const archivedItems: ExamUpdateItem[] = [];
  try {
    const admin = createAdminClient();
    const { data: existingRows } = await admin
      .from("exam_updates")
      .select("id, title, exam_tag, category, summary, source_name, source_url, is_urgent, published_at, created_at")
      .order("published_at", { ascending: false })
      .limit(120);
    const existingTitles = new Set(
      (existingRows || []).map((r) => String(r.title || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 75))
    );
    if (liveItems.length > 0) {
      const freshToInsert = liveItems.slice(0, 30)
        .filter((row) => !existingTitles.has(row.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 75)))
        .map((it) => ({
          exam_tag: it.exam_tag,
          category: it.category,
          title: it.title,
          summary: it.summary,
          source_name: it.source_name,
          source_url: it.source_url,
          is_urgent: it.is_urgent,
          published_at: it.published_at,
        }));
      if (freshToInsert.length > 0) await admin.from("exam_updates").insert(freshToInsert);
    }
    for (const row of existingRows || []) {
      const cleanTitle = decodeHtmlEntities(String(row.title || ""));
      const cleanSummary = decodeHtmlEntities(String(row.summary || cleanTitle));
      if (!cleanTitle || NOISE_REGEX.test(cleanTitle)) continue;
      const origIso = String(row.published_at || row.created_at || new Date().toISOString());
      archivedItems.push({
        id: String(row.id),
        exam_tag: String(row.exam_tag || "JEE Main"),
        category: String(row.category || "Official Update"),
        title: cleanTitle,
        summary: cleanSummary,
        source_name: decodeHtmlEntities(String(row.source_name || "VAJRA Archive")),
        source_url: String(row.source_url || "https://jeemain.nta.nic.in/"),
        published_at: origIso,
        published_label_ist: formatExactIstDateTime(origIso),
        is_urgent: Boolean(row.is_urgent),
        is_archived: true,
      });
    }
  } catch {}

  const mergedMap = new Map<string, ExamUpdateItem>();
  for (const item of [...liveItems, ...archivedItems]) {
    const key = item.exam_tag + "|" + item.title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 75);
    const existing = mergedMap.get(key);
    if (!existing) {
      mergedMap.set(key, item);
    } else if (new Date(item.published_at).getTime() < new Date(existing.published_at).getTime()) {
      mergedMap.set(key, { ...existing, published_at: item.published_at, published_label_ist: formatExactIstDateTime(item.published_at), is_archived: true });
    }
  }

  let items = Array.from(mergedMap.values()).sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
  if (examFilter && examFilter !== "ALL") {
    items = examFilter === "Other CETs"
      ? items.filter((i) => ["EAPCET", "MHT CET", "VITEEE"].includes(i.exam_tag))
      : items.filter((i) => i.exam_tag.toLowerCase() === examFilter.toLowerCase());
  }
  if (qFilter) {
    items = items.filter((i) => i.title.toLowerCase().includes(qFilter) || i.summary.toLowerCase().includes(qFilter) || i.exam_tag.toLowerCase().includes(qFilter) || i.category.toLowerCase().includes(qFilter));
  }
  return NextResponse.json({ items: items.slice(0, 60), liveCount: liveItems.length, historyCount: archivedItems.length, feedStatus: liveFeedStatus, syncedAtIst: formatExactIstDateTime(new Date().toISOString()) });
}
