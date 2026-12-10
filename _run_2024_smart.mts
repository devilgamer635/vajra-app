import WebSocket from "ws";
(globalThis as unknown as { WebSocket: typeof WebSocket }).WebSocket = WebSocket;

import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import { spawnSync } from "child_process";

dotenv.config({ path: ".env.local" });
const apiKey = process.env.GEMINI_API_KEY?.trim();
if (!apiKey) throw new Error("GEMINI_API_KEY missing in .env.local");

const ai = new GoogleGenAI({ apiKey });

// 1. Live Health Probe across current Gemini models
const CANDIDATE_MODELS = [
  "gemini-3.6-flash",
  "gemini-3.8-flash",
  "gemini-3.1-flash-lite",
  "gemini-3-flash",
  "gemini-3.5-flash-lite",
  "gemini-2.5-flash-lite",
];

console.log("Probing available Gemini models on your API key...");
const healthyModels: string[] = [];
for (const m of CANDIDATE_MODELS) {
  try {
    const r = await ai.models.generateContent({
      model: m,
      contents: "Reply with OK",
      config: { maxOutputTokens: 8 },
    });
    if (r.text) {
      console.log(`  [ONLINE]  ${m}`);
      healthyModels.push(m);
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    const code = msg.includes("503") ? "503 Busy" : msg.includes("404") ? "404 Not Enabled" : msg.includes("429") ? "429 Quota" : "Error";
    console.log(`  [SKIP]    ${m} (${code})`);
  }
}

if (healthyModels.length === 0) {
  console.error("\nAll Gemini endpoints are temporarily saturated (503). Wait 2-3 minutes or add a backup GEMINI_API_KEY from another Google Cloud project.");
  process.exit(1);
}

console.log(`\nUsing live healthy model priority: ${healthyModels.join(" -> ")}\n`);

// 2. Patch scripts/extract-nta-pdf.ts with healthy model rotation + no deprecated temperature
const scriptPath = "scripts/extract-nta-pdf.ts";
let src = fs.readFileSync(scriptPath, "utf8");

const startIdx = src.indexOf("async function extractSubject(");
const endIdx = src.indexOf("async function renderNeededPages(");
if (startIdx === -1 || endIdx === -1) {
  throw new Error("Could not locate extractSubject in scripts/extract-nta-pdf.ts");
}

const healthyArrayLiteral = JSON.stringify(healthyModels);
const patchedExtractSubject = `async function extractSubject(
  pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } },
  subjectSlug: SubjectSlug,
  year: number,
  shift: string,
  modelName: string
): Promise<ExtractedQuestion[]> {
  const prompt =
    buildSubjectPrompt(subjectSlug, year, shift) +
    "\\n\\nCOMPACTNESS RULE: Omit has_image, page_number, and image_box on text-only options. Omit page_number and diagram_box when has_diagram is false. You MUST return ALL questions for this subject.";

  const fallbackChain = Array.from(
    new Set([...${healthyArrayLiteral}, modelName])
  );

  let bestResult: ExtractedQuestion[] = [];
  let lastErr: unknown;

  for (const activeModel of fallbackChain) {
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const useTemp = !activeModel.startsWith("gemini-3.6") && !activeModel.startsWith("gemini-3.8");
        const response = await ai.models.generateContent({
          model: activeModel,
          contents: [pdfPart, prompt],
          config: {
            responseMimeType: "application/json",
            ...(useTemp ? { temperature: 0.1 } : {}),
            maxOutputTokens: 65536,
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
          console.log(\`   [\${activeModel}] Extracted \${list.length} \${subjectSlug} questions.\`);
          return list;
        }

        console.log(\`   [\${activeModel}] Partial \${list.length} Qs for \${subjectSlug} — trying next...\`);
        await new Promise((r) => setTimeout(r, 1500));
      } catch (err) {
        lastErr = err;
        console.log(\`   [\${activeModel}] Busy/error on \${subjectSlug} (attempt \${attempt}/2) — rotating...\`);
        await new Promise((r) => setTimeout(r, 2500 * attempt));
      }
    }
  }

  if (bestResult.length > 0) return bestResult;
  throw lastErr;
}

`;

src = src.slice(0, startIdx) + patchedExtractSubject + src.slice(endIdx);
fs.writeFileSync(scriptPath, src, "utf8");

// 3. Resume uploading remaining 2024 PDFs (skipping shifts already >= 75 Qs in Supabase)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const { data: mainExam } = await supabase
  .from("exams")
  .select("id")
  .eq("slug", "jee-main")
  .single();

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
  if (!mon) return null;
  return `${mon} ${m[2].padStart(2, "0")} Shift ${m[3]}`;
}

const pdfDir = path.resolve("data/nta-pdfs");
const targets = fs
  .readdirSync(pdfDir)
  .filter((f) => f.startsWith("2024-") && f.endsWith(".pdf"))
  .sort();

const failed: string[] = [];
for (let i = 0; i < targets.length; i++) {
  const file = targets[i];
  const shiftLabel = filenameToShift(file);
  const existingCount = shiftLabel ? shiftCounts.get(shiftLabel) ?? 0 : 0;

  if (existingCount >= 75) {
    console.log(`[${i + 1}/${targets.length}] SKIP ${file} (already has ${existingCount} Qs in DB)`);
    continue;
  }

  console.log(`\n[${i + 1}/${targets.length}] Uploading ${file}...`);
  const res = spawnSync(
    "npx",
    [
      "tsx",
      "scripts/extract-nta-pdf.ts",
      path.join(pdfDir, file),
      "--exam",
      "jee-main",
      "--model",
      healthyModels[0],
      "--replace",
    ],
    { stdio: "inherit", shell: true }
  );

  if (res.status !== 0) failed.push(file);
  if (i < targets.length - 1) await new Promise((r) => setTimeout(r, 3000));
}

fs.mkdirSync("data/extracted", { recursive: true });
fs.writeFileSync("data/extracted/batch-2024-failed.log", failed.join("\n"), "utf8");
console.log(`\n2024 Upload Complete! Remaining failed: ${failed.length}`);
