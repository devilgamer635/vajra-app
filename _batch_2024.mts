import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";

const dirs = ["data/nta-pdfs", "data/nta-pdfs-hold"];
const targets: string[] = [];

for (const d of dirs) {
  if (!fs.existsSync(d)) continue;
  for (const f of fs.readdirSync(d)) {
    if (f.startsWith("2024-") && f.endsWith(".pdf")) {
      targets.push(path.resolve(d, f));
    }
  }
}

targets.sort();
console.log(`Found ${targets.length} PDFs for 2024.`);

const failed: string[] = [];
for (let i = 0; i < targets.length; i++) {
  const filePath = targets[i];
  const fileName = path.basename(filePath);
  console.log(`\n[${i + 1}/${targets.length}] Processing ${fileName}...`);

  const res = spawnSync(
    "npx",
    [
      "tsx",
      "scripts/extract-nta-pdf.ts",
      filePath,
      "--exam",
      "jee-main",
      "--model",
      "gemini-3.5-flash-lite",
      "--replace",
    ],
    { stdio: "inherit", shell: true }
  );

  if (res.status !== 0) {
    failed.push(fileName);
  }

  if (i < targets.length - 1) {
    await new Promise((r) => setTimeout(r, 4000));
  }
}

fs.mkdirSync("data/extracted", { recursive: true });
fs.writeFileSync(
  "data/extracted/batch-2024-failed.log",
  failed.length > 0 ? failed.join("\n") + "\n" : "",
  "utf8"
);
console.log(`\n2024 Batch Done! Succeeded: ${targets.length - failed.length}/${targets.length}, Failed: ${failed.length}`);
