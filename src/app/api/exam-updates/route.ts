import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export interface ExamAlertItem {
  id: string;
  exam: string;
  category: string;
  status: string;
  priority: "urgent" | "important" | "info";
  headline: string;
  insight: string;
  source: string;
  url: string;
  publishedAt: string; // ISO string
  updatedAt: string;   // Formatted IST date
}

const RSS_FEEDS: Array<{ examHint: string; query: string }> = [
  {
    examHint: "JEE Main",
    query: '"JEE Main" (NTA OR "city intimation" OR "admit card" OR registration OR "answer key" OR result OR schedule)',
  },
  {
    examHint: "BITSAT",
    query: '"BITSAT" ("BITS Pilani" OR application OR registration OR "slot booking" OR dates OR session)',
  },
  {
    examHint: "JEE Advanced",
    query: '"JEE Advanced" (IIT OR registration OR schedule OR brochure OR admit OR cutoff)',
  },
  {
    examHint: "State & Private CETs",
    query: '("TG EAPCET" OR "TS EAPCET" OR "AP EAPCET" OR "MHT CET" OR "VITEEE" OR "COMEDK" OR "KCET" OR "WBJEE") (registration OR notification OR dates OR admit OR result)',
  },
];

function decodeXmlEntities(str: string): string {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectExam(text: string, fallback: string): string {
  const t = text.toLowerCase();
  if (t.includes("jee main")) return "JEE Main";
  if (t.includes("jee advanced") || t.includes("jee adv")) return "JEE Advanced";
  if (t.includes("bitsat") || t.includes("bits pilani")) return "BITSAT";
  if (t.includes("tg eapcet") || t.includes("ts eapcet") || t.includes("tgeapcet")) return "TG EAPCET";
  if (t.includes("ap eapcet") || t.includes("apeapcet")) return "AP EAPCET";
  if (t.includes("mht cet") || t.includes("mht-cet")) return "MHT CET";
  if (t.includes("viteee")) return "VITEEE";
  if (t.includes("comedk")) return "COMEDK";
  if (t.includes("kcet")) return "KCET";
  if (t.includes("wbjee")) return "WBJEE";
  return fallback;
}

function classifyAlert(headline: string): { status: string; category: string; priority: "urgent" | "important" | "info" } {
  const t = headline.toLowerCase();
  if (t.includes("city intimation") || t.includes("city slip") || t.includes("exam city")) {
    return { status: "City Intimation", category: "Exam City Slip", priority: "urgent" };
  }
  if (t.includes("admit card") || t.includes("hall ticket")) {
    return { status: "Admit Card", category: "Hall Ticket", priority: "urgent" };
  }
  if (t.includes("result") || t.includes("scorecard") || t.includes("answer key") || t.includes("response sheet")) {
    return { status: "Result / Key", category: "Scores & Keys", priority: "urgent" };
  }
  if (t.includes("application") || t.includes("registration") || t.includes("apply") || t.includes("last date") || t.includes("correction window")) {
    return { status: "Application", category: "Registration", priority: "important" };
  }
  if (t.includes("counsel") || t.includes("josaa") || t.includes("csab") || t.includes("seat allotment")) {
    return { status: "Counseling", category: "Seat Allotment", priority: "important" };
  }
  if (t.includes("schedule") || t.includes("exam date") || t.includes("dates") || t.includes("shift") || t.includes("slot")) {
    return { status: "Exam Schedule", category: "Dates & Shifts", priority: "important" };
  }
  return { status: "Official Update", category: "Exam Bulletin", priority: "info" };
}

function formatDateIst(d: Date): string {
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

function hashId(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "al_" + (h >>> 0).toString(36);
}

function parseRssXml(xml: string, examHint: string): ExamAlertItem[] {
  const items: ExamAlertItem[] = [];
  const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/gi);

  for (const match of itemMatches) {
    const block = match[1];
    const titleRaw = block.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "";
    const linkRaw = block.match(/<link>([\s\S]*?)<\/link>/i)?.[1] ?? "";
    const pubDateRaw = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/i)?.[1] ?? "";
    const descRaw = block.match(/<description>([\s\S]*?)<\/description>/i)?.[1] ?? "";
    const sourceRaw = block.match(/<source[^>]*>([\s\S]*?)<\/source>/i)?.[1] ?? "";

    const fullTitle = decodeXmlEntities(titleRaw);
    if (!fullTitle || fullTitle.length < 12) continue;

    let source = decodeXmlEntities(sourceRaw);
    let headline = fullTitle;
    const dashIdx = fullTitle.lastIndexOf(" - ");
    if (dashIdx > 18) {
      if (!source) source = fullTitle.slice(dashIdx + 3).trim();
      headline = fullTitle.slice(0, dashIdx).trim();
    }

    const url = decodeXmlEntities(linkRaw);
    const parsedDate = pubDateRaw ? new Date(pubDateRaw) : new Date();
    const safeDate = Number.isFinite(parsedDate.getTime()) ? parsedDate : new Date();

    const exam = detectExam(headline, examHint);
    const meta = classifyAlert(headline);

    const descClean = decodeXmlEntities(descRaw);
    const insight =
      descClean && descClean.length > 25 && descClean.toLowerCase() !== headline.toLowerCase()
        ? descClean.slice(0, 210)
        : `Latest ${exam} ${meta.category.toLowerCase()} bulletin reported by ${source || "verified exam press"}. Open the source link to check official deadlines and instructions.`;

    items.push({
      id: hashId(headline.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 90)),
      exam,
      category: meta.category,
      status: meta.status,
      priority: meta.priority,
      headline,
      insight,
      source: source || "Exam News Desk",
      url,
      publishedAt: safeDate.toISOString(),
      updatedAt: formatDateIst(safeDate),
    });

    if (items.length >= 6) break;
  }

  return items;
}

const OFFICIAL_PORTAL_FALLBACK: ExamAlertItem[] = [
  {
    id: "portal_jeemain_nta",
    exam: "JEE Main",
    category: "Official NTA Portal",
    status: "Check Portal",
    priority: "urgent",
    headline: "NTA JEE Main Official Portal: City Intimation Slip, Admit Card & Session Notices",
    insight: "Verify live JEE Main registration dates, advance exam city intimation slip, admit card download, and final answer key directly on NTA.",
    source: "jeemain.nta.nic.in",
    url: "https://jeemain.nta.nic.in/",
    publishedAt: "2026-01-10T06:00:00.000Z",
    updatedAt: "Official Portal",
  },
  {
    id: "portal_bitsat",
    exam: "BITSAT",
    category: "Official Portal",
    status: "Application",
    priority: "important",
    headline: "BITS Admission Portal: BITSAT Session 1 & 2 Application Form & Slot Booking",
    insight: "Check live BITSAT application window, test center allotment, slot booking deadlines, and iteration cutoffs for Pilani, Goa & Hyderabad campuses.",
    source: "bitsadmission.com",
    url: "https://www.bitsadmission.com/",
    publishedAt: "2026-01-08T06:00:00.000Z",
    updatedAt: "Official Portal",
  },
  {
    id: "portal_jeeadv",
    exam: "JEE Advanced",
    category: "IIT Portal",
    status: "Schedule",
    priority: "important",
    headline: "JEE Advanced Information Brochure, Eligibility & Registration Schedule",
    insight: "Track top 2,50,000 JEE Main qualifier cutoffs, Paper 1 & 2 timings, and JoSAA counseling dates.",
    source: "jeeadv.ac.in",
    url: "https://jeeadv.ac.in/",
    publishedAt: "2026-01-05T06:00:00.000Z",
    updatedAt: "Official Portal",
  },
  {
    id: "portal_eapcet",
    exam: "TG EAPCET",
    category: "State CET Portal",
    status: "Notification",
    priority: "info",
    headline: "TG & AP EAPCET Engineering Stream Notification & Exam Dates",
    insight: "Follow official Telangana & Andhra Pradesh EAPCET engineering exam schedules, fee dates, and web options counseling.",
    source: "eapcet.tsche.ac.in",
    url: "https://eapcet.tsche.ac.in/",
    publishedAt: "2026-01-04T06:00:00.000Z",
    updatedAt: "Official Portal",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get("refresh") === "1";

  try {
    const fetchedLists = await Promise.all(
      RSS_FEEDS.map(async (feed) => {
        try {
          const url = `https://news.google.com/rss/search?q=${encodeURIComponent(feed.query)}&hl=en-IN&gl=IN&ceid=IN:en`;
          const res = await fetch(url, {
            headers: {
              "User-Agent": "Mozilla/5.0 (compatible; VIRTUS-ExamAlerts/2.0)",
              Accept: "application/rss+xml, application/xml, text/xml",
            },
            ...(forceRefresh ? { cache: "no-store" as const } : { next: { revalidate: 900 } }),
            signal: AbortSignal.timeout(7000),
          });
          if (!res.ok) return [];
          const xml = await res.text();
          return parseRssXml(xml, feed.examHint);
        } catch {
          return [];
        }
      })
    );

    const seenKeys = new Set<string>();
    const merged: ExamAlertItem[] = [];
    for (const list of fetchedLists) {
      for (const item of list) {
        const key = item.headline.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 55);
        if (!seenKeys.has(key)) {
          seenKeys.add(key);
          merged.push(item);
        }
      }
    }

    // Sort newest real publication timestamp first
    merged.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

    const finalUpdates = merged.length > 0 ? merged.slice(0, 18) : OFFICIAL_PORTAL_FALLBACK;
    const sourceType = merged.length > 0 ? "live-rss" : "official-portals";

    return NextResponse.json(
      {
        updates: finalUpdates,
        source: sourceType,
        count: finalUpdates.length,
        alertIds: finalUpdates.map((u) => u.id),
        latestPublishedAt: finalUpdates[0]?.publishedAt ?? new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": forceRefresh
            ? "no-store"
            : "public, s-maxage=900, stale-while-revalidate=1800",
        },
      }
    );
  } catch {
    return NextResponse.json({
      updates: OFFICIAL_PORTAL_FALLBACK,
      source: "official-portals",
      count: OFFICIAL_PORTAL_FALLBACK.length,
      alertIds: OFFICIAL_PORTAL_FALLBACK.map((u) => u.id),
      latestPublishedAt: OFFICIAL_PORTAL_FALLBACK[0].publishedAt,
    });
  }
}
