import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import katex from "katex";
import { createClient } from "@supabase/supabase-js";
import type { ChapterVaultPack } from "../data/study-vault/types";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

const args = process.argv.slice(2);
const packArg = args.find((a) => a.startsWith("--pack="))?.slice(7) || null;
const dryRun = args.includes("--dry-run");

function assertKatexInline(str: string, ctx: string) {
  const re = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(str)) !== null) {
    const expr = (m[1] ?? m[2] ?? "").trim();
    if (!expr) continue;
    try {
      katex.renderToString(expr, { throwOnError: true, strict: "ignore" });
    } catch (e: any) {
      throw new Error(`KaTeX error in ${ctx}: "${expr}" -> ${e.message}`);
    }
  }
}

function assertKatexFormula(expr: string, ctx: string) {
  const clean = expr.replace(/^\$+|\$+$/g, "").trim();
  try {
    katex.renderToString(clean, { throwOnError: true, strict: "ignore" });
  } catch (e: any) {
    throw new Error(`Formula KaTeX error in ${ctx}: "${clean}" -> ${e.message}`);
  }
  return clean;
}

async function run() {
  const vaultDir = path.join(process.cwd(), "data", "study-vault");
  const files = fs
    .readdirSync(vaultDir)
    .filter((f) => f.endsWith(".pack.ts"))
    .filter((f) => !packArg || f.replace(".pack.ts", "") === packArg)
    .sort();

  if (files.length === 0) {
    console.error("No .pack.ts files found matching filter:", packArg ?? "ALL");
    process.exit(1);
  }

  const { data: chapters, error } = await supabase
    .from("study_chapters")
    .select("id, slug, subject, class_level, title");

  if (error || !chapters) {
    console.error("Failed loading study_chapters:", error?.message);
    process.exit(1);
  }

  const bySlug = new Map(chapters.map((c: any) => [c.slug, c]));
  let totalCh = 0;
  let totalFc = 0;
  let totalGold = 0;
  let totalSn = 0;
  let totalNodes = 0;

  for (const file of files) {
    const mod = await import(pathToFileURL(path.join(vaultDir, file)).href);
    const packs: ChapterVaultPack[] = mod.default || mod.PACK || [];
    for (const pack of packs) {
      const ch = bySlug.get(pack.slug);
      if (!ch) throw new Error(`Unknown chapter slug "${pack.slug}" in ${file}`);
      if (pack.flashcards.length < 11) {
        throw new Error(`Chapter "${pack.slug}" has only ${pack.flashcards.length} cards (min 11).`);
      }

      const fcRows = pack.flashcards.map((c, idx) => {
        const ctx = `${pack.slug}:fc:${idx + 1}`;
        assertKatexInline(c.front, ctx);
        assertKatexInline(c.back, ctx);
        if (c.trap) assertKatexInline(c.trap, ctx);
        c.keyPoints.forEach((kp) => assertKatexInline(kp, ctx));
        const formulas = (c.formulas || []).map((fm) => ({
          label: fm.label,
          latex: assertKatexFormula(fm.latex, ctx),
        }));
        return {
          chapter_id: ch.id,
          card_key: `${pack.slug}:fc:${String(idx + 1).padStart(2, "0")}`,
          card_order: idx + 1,
          heading: c.heading,
          topic: c.topic,
          front_content: c.front,
          back_content: c.back,
          formulas,
          key_points: c.keyPoints,
          common_trap: c.trap ?? null,
          is_important: Boolean(c.important),
          is_repeated: Boolean(c.repeated),
          star_rating: c.stars ?? (c.important ? 5 : 4),
          tags: c.tags ?? [],
        };
      });

      const snRows = pack.notes.map((n, idx) => {
        const ctx = `${pack.slug}:sn:${idx + 1}`;
        n.lines.forEach((l) => assertKatexInline(l, ctx));
        (n.values || []).forEach((vl) => assertKatexInline(vl.value, ctx));
        const formulas = (n.formulas || []).map((fm) => ({
          label: fm.label,
          latex: assertKatexFormula(fm.latex, ctx),
        }));
        return {
          chapter_id: ch.id,
          topic_key: `${pack.slug}:sn:${String(idx + 1).padStart(2, "0")}`,
          topic_order: idx + 1,
          topic_title: n.title,
          lines: n.lines,
          important_values: n.values ?? [],
          formulas,
          is_high_yield: Boolean(n.highYield),
        };
      });

      const nodes: any[] = [
        {
          id: "root",
          label: ch.title,
          type: "root",
          parentId: null,
          detail: pack.overview,
          highlight: true,
        },
      ];
      const edges: Array<{ from: string; to: string }> = [];

      pack.mindMap.forEach((b, bi) => {
        const bId = `b${bi + 1}`;
        assertKatexInline(b.detail, `${pack.slug}:mm:${bId}`);
        nodes.push({
          id: bId,
          label: b.label,
          type: "branch",
          parentId: "root",
          detail: b.detail,
          highlight: Boolean(b.highlight),
        });
        edges.push({ from: "root", to: bId });

        b.leaves.forEach((lf, li) => {
          const lId = `b${bi + 1}_l${li + 1}`;
          assertKatexInline(lf.detail, `${pack.slug}:mm:${lId}`);
          const formula = lf.formula ? assertKatexFormula(lf.formula, `${pack.slug}:mm:${lId}`) : undefined;
          nodes.push({
            id: lId,
            label: lf.label,
            type: "leaf",
            parentId: bId,
            detail: lf.detail,
            highlight: Boolean(lf.highlight),
            ...(formula ? { formula } : {}),
          });
          edges.push({ from: bId, to: lId });
        });
      });

      if (!dryRun) {
        const { error: d1 } = await supabase.from("flashcards").delete().eq("chapter_id", ch.id);
        if (d1) throw new Error(d1.message);
        const { error: i1 } = await supabase.from("flashcards").insert(fcRows);
        if (i1) throw new Error(`flashcards ${pack.slug}: ${i1.message}`);

        const { error: d2 } = await supabase.from("short_notes_topics").delete().eq("chapter_id", ch.id);
        if (d2) throw new Error(d2.message);
        const { error: i2 } = await supabase.from("short_notes_topics").insert(snRows);
        if (i2) throw new Error(`short_notes ${pack.slug}: ${i2.message}`);

        const { error: u3 } = await supabase.from("mind_maps").upsert(
          {
            chapter_id: ch.id,
            title: ch.title,
            nodes,
            edges,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "chapter_id" }
        );
        if (u3) throw new Error(`mind_maps ${pack.slug}: ${u3.message}`);
      }

      const gold = fcRows.filter((x) => x.is_important).length;
      totalCh++;
      totalFc += fcRows.length;
      totalGold += gold;
      totalSn += snRows.length;
      totalNodes += nodes.length;
      console.log(`OK [${ch.subject}/${pack.slug}] fc:${fcRows.length} (gold:${gold}) | sn:${snRows.length} | mm:${nodes.length} nodes`);
    }
  }

  console.log(`\n=== SUMMARY (${dryRun ? "DRY RUN" : "SEEDED"}) === Chapters: ${totalCh} | Flashcards: ${totalFc} (Gold: ${totalGold}) | Note Topics: ${totalSn} | MindMap Nodes: ${totalNodes}`);
}

run().catch((e) => {
  console.error("SEED ERROR:", e.message || e);
  process.exit(1);
});