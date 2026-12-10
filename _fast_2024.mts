import WebSocket from "ws";
(globalThis as unknown as { WebSocket: typeof WebSocket }).WebSocket = WebSocket;

import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { spawnSync } from "child_process";

dotenv.config({ path: ".env.local" });

const scriptPath = "scripts/extract-nta-pdf.ts";
let src = fs.readFileSync(scriptPath, "utf8");

// 1. Speed-patch extractSubject: put gemini-3.6-flash first + assign different API key per subject
const startIdx = src.indexOf("async function extractSubject(");
const endIdx = src.indexOf("async function renderNeededPages(");
if (startIdx === -1 || endIdx === -1) {
  throw new Error("Could not locate extractSubject in scripts/extract-nta-pdf.ts");
}

const fastParallelExtractSubject = `async function extractSubject(
  pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } },
  subjectSlug: SubjectSlug,
  year: number,
  shift: string,
  _modelName: string
): Promise<ExtractedQuestion[]> {
  const prompt =
    buildSubjectPrompt(subjectSlug, year, shift) +
    "\\n\\nCOMPACTNESS RULE: Omit has_image, page_number, and image_box on text-only options. Omit page_number and diagram_box when has_diagram is false. Keep solution_latex concise (2-3 steps). Return ALL questions for this subject.";

  const rawKeys = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  // Spread Physics -> Key 0, Chemistry -> Key 1, Mathematics -> Key 2 simultaneously
  const subjectOffset = subjectSlug === "physics" ? 0 : subjectSlug === "chemistry" ? 1 : 2;
  const orderedKeys = rawKeys.map((_, idx) => rawKeys[(idx + subjectOffset) % rawKeys.length]);

  const models = ["gemini-3.6-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

  let bestResult: ExtractedQuestion[] = [];
  let lastErr: unknown;

  for (let kIdx = 0; kIdx < orderedKeys.length; kIdx++) {
    const client = new GoogleGenAI({ apiKey: orderedKeys[kIdx] });

    for (const activeModel of models) {
      try {
        const isG36Plus = activeModel.startsWith("gemini-3.6") || activeModel.startsWith("gemini-3.8");
        const response = await client.models.generateContent({
          model: activeModel,
          contents: [pdfPart, prompt],
          config: {
            responseMimeType: "application/json",
            ...(isG36Plus ? {} : { temperature: 0.1 }),
            thinkingConfig: { thinkingBudget: 0 },
            maxOutputTokens: 24576,
          },
        });

        const text = response.text?.trim() ?? "[]";
        const cleaned = text.replace(/^\`\`\`json\\s*/i, "").replace(/\`\`\`$/i, "").trim();

        let parsed: unknown;
        try {
          parsed = JSON.parse(cleaned);
        } catch {
          parsed = JSON.parse(repairLatexJson(cleaned));
        }

        const list = Array.isArray(parsed) ? (parsed as ExtractedQuestion[]) : [];
        if (list.length > bestResult.length) bestResult = list;

        if (list.length >= 22) {
          console.log(\`   [\${subjectSlug.toUpperCase()} | \${activeModel}] Extracted \${list.length} Qs.\`);
          return list;
        }
      } catch (err) {
        lastErr = err;
        console.log(\`   [\${subjectSlug.toUpperCase()} | \${activeModel}] Switching endpoint...\`);
      }
    }
  }

  if (bestResult.length > 0) return bestResult;
  throw lastErr;
}

`;

src = src.slice(0, startIdx) + fastParallelExtractSubject + src.slice(endIdx);

// 2. Run Physics, Chemistry, and Mathematics in parallel instead of sequentially
src = src.replace(
  /for \(const sub of SUBJECTS\) \{[\s\S]*?const qs = await extractSubject\([\s\S]*?\}\s*\n/,
  `const parallelResults = await Promise.all(
    SUBJECTS.map(async (sub) => {
      const qs = await extractSubject(pdfPart, sub, parsed.year, parsed.shift, modelName);
      return { sub, qs };
    })
  );
  for (const { sub, qs } of parallelResults) {
    extractedBySubject[sub] = qs;
  }\n`
);

fs.writeFileSync(scriptPath, src, "utf8");
console.log("Upgraded scripts/extract-nta-pdf.ts to 3-key parallel extraction on gemini-3.6-flash.");

// 3. Skip completed shifts (>= 80 Qs for 2024) and process remaining 2024 PDFs fast
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const { data: mainExam } = await supabase.from("exams").select("id").eq("slug", "jee-main").single();
const { data: existing2024 } = await supabase
  .from("questions")
  .select("shift")
  .eq("exam_id", mainExam!.id)
  .eq("year", 2024);

const shiftCounts = new Map<string, number>();
for (const row of existing2024 ?? []) {
  if (row.shift) shiftCounts.set(row.shift, (shiftCounts.get(row.shift) ?? 0) + 1);
}

const monthMap: Record<string, string> = {
  jan: "Jan", feb: "Feb", mar: "Mar", apr: "Apr", may: "May", jun: "Jun",
  jul: "Jul", aug: "Aug", sep: "Sep", oct: "Oct", nov: "Nov", dec: "Dec",
};

function filenameToShift(file: string): string | null {
  const m = file.match(/^2024-([a-z]+)-(\d+)-s(\d+)\.pdf$/i);
  if (!m) return null;
  const mon = monthMap[m[1].toLowerCase()];
  return mon ? `${mon} ${m[2].padStart(2, "0")} Shift ${m[3]}` : null;
}

const pdfDir = path.resolve("data/nta-pdfs");
const targets = fs.readdirSync(pdfDir).filter((f) => f.startsWith("2024-") && f.endsWith(".pdf")).sort();

const failed: string[] = [];
for (let i = 0; i < targets.length; i++) {
  const file = targets[i];
  const shiftLabel = filenameToShift(file);
  const existingCount = shiftLabel ? shiftCounts.get(shiftLabel) ?? 0 : 0;

  if (existingCount >= 80) {
    console.log(`[${i + 1}/${targets.length}] SKIP ${file} (${existingCount} Qs already in DB)`);
    continue;
  }

  console.log(`\n[${i + 1}/${targets.length}] Fast-extracting ${file}...`);
  const res = spawnSync(
    "npx",
    ["tsx", "scripts/extract-nta-pdf.ts", path.join(pdfDir, file), "--exam", "jee-main", "--model", "gemini-3.6-flash", "--replace"],
    { stdio: "inherit", shell: true }
  );

  if (res.status !== 0) failed.push(file);
  if (i < targets.length - 1) await new Promise((r) => setTimeout(r, 1000));
}

fs.mkdirSync("data/extracted", { recursive: true });
fs.writeFileSync("data/extracted/batch-2024-failed.log", failed.join("\n"), "utf8");
console.log(`\n2024 Fast Upload Complete! Failed: ${failed.length}`);
