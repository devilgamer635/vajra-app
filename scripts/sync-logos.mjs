import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const args = process.argv.slice(2);
const moveMode = args.includes("--move");
const auditOnly = args.includes("--audit-only");
const srcIdx = args.indexOf("--src");
const explicitSrc = srcIdx !== -1 ? args[srcIdx + 1] : null;

const ROUTES = [
  { file: "favicon.ico", destDir: path.join("src", "app") },
  { file: "icon.png", destDir: path.join("src", "app") },
  { file: "apple-icon.png", destDir: path.join("src", "app") },
  { file: "icon-192.png", destDir: "public" },
  { file: "icon-512.png", destDir: "public" },
  { file: "favicon-16x16.png", destDir: "public" },
  { file: "favicon-32x32.png", destDir: "public" },
  { file: "favicon-48x48.png", destDir: "public" },
  { file: "logo-transparent.png", destDir: path.join("public", "images") },
  { file: "logo-transparent-256.png", destDir: path.join("public", "images") },
];

const toPosix = (p) => p.replace(/\\/g, "/");

function detectSourceDir() {
  if (explicitSrc) return path.resolve(root, explicitSrc);
  const candidates = [
    path.join(root, "public", "images"),
    path.join(root, "images"),
  ];
  for (const dir of candidates) {
    if (fs.existsSync(dir) && ROUTES.some((r) => fs.existsSync(path.join(dir, r.file)))) {
      return dir;
    }
  }
  return candidates[0];
}

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs|json|css)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

if (!auditOnly) {
  const srcDir = detectSourceDir();
  console.log(`Source folder: ${toPosix(path.relative(root, srcDir) || ".")}`);

  const missing = ROUTES.map((r) => r.file).filter(
    (f) => !fs.existsSync(path.join(srcDir, f))
  );
  if (missing.length > 0) {
    console.error(`\nMissing ${missing.length} file(s) in ${srcDir}:`);
    for (const m of missing) console.error(`  - ${m}`);
    console.error("Upload all 10 files from app-ready-logos and re-run (or use -- --audit-only).");
    process.exit(1);
  }

  for (const { file, destDir } of ROUTES) {
    const from = path.join(srcDir, file);
    const absDestDir = path.join(root, destDir);
    const to = path.join(absDestDir, file);
    fs.mkdirSync(absDestDir, { recursive: true });

    if (path.resolve(from) === path.resolve(to)) {
      console.log(`Already in place: ${toPosix(path.join(destDir, file))}`);
      continue;
    }

    fs.copyFileSync(from, to);
    if (moveMode) {
      fs.unlinkSync(from);
      console.log(`Moved -> ${toPosix(path.join(destDir, file))}`);
    } else {
      console.log(`Copied -> ${toPosix(path.join(destDir, file))}`);
    }
  }

  // Remove dynamic icon routes that conflict with static src/app/*.png
  for (const name of [
    "icon.tsx", "icon.ts", "icon.jsx", "icon.js",
    "apple-icon.tsx", "apple-icon.ts", "apple-icon.jsx", "apple-icon.js",
  ]) {
    const full = path.join(root, "src", "app", name);
    if (fs.existsSync(full)) {
      fs.unlinkSync(full);
      console.log(`Removed conflicting dynamic route: src/app/${name} (recoverable via git checkout)`);
    }
  }

  // Warn if stale icon files sit directly in public/
  for (const stale of ["favicon.ico", "icon.png", "apple-icon.png"]) {
    const full = path.join(root, "public", stale);
    if (fs.existsSync(full)) {
      console.log(`Note: public/${stale} also exists alongside src/app/${stale} (verify it is not stale).`);
    }
  }

  // Auto-update JSON manifest files if present
  for (const rel of [
    path.join("src", "app", "manifest.webmanifest"),
    path.join("public", "manifest.webmanifest"),
  ]) {
    const full = path.join(root, rel);
    if (!fs.existsSync(full)) continue;
    try {
      const json = JSON.parse(fs.readFileSync(full, "utf8"));
      json.icons = [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ];
      fs.writeFileSync(full, JSON.stringify(json, null, 2) + "\n", "utf8");
      console.log(`Updated manifest icons in ${toPosix(rel)}`);
    } catch (err) {
      console.log(`Skipped JSON update for ${toPosix(rel)}: ${err.message}`);
    }
  }
}

console.log("\n=== CODE AUDIT ===");

for (const rel of [
  path.join("src", "app", "manifest.ts"),
  path.join("src", "app", "manifest.tsx"),
  path.join("src", "app", "manifest.js"),
  path.join("src", "components", "VajraLogo.tsx"),
  path.join("src", "components", "ui", "VajraLogo.tsx"),
]) {
  const full = path.join(root, rel);
  if (fs.existsSync(full)) {
    console.log(`\n--- ${toPosix(rel)} ---`);
    console.log(fs.readFileSync(full, "utf8"));
  }
}

console.log("\n--- Other logo/icon references in src/ ---");
const refRe = /(?:favicon|apple-icon|icon-(?:192|512)|\/logo[^"'`\s]*\.(?:png|svg|webp|jpg|jpeg)|\/icon\.png|manifest\.webmanifest|icons\s*:)/i;
const skipFiles = new Set([
  path.resolve(root, "src/components/VajraLogo.tsx"),
  path.resolve(root, "src/components/ui/VajraLogo.tsx"),
]);

for (const file of walkFiles(path.join(root, "src"))) {
  if (skipFiles.has(path.resolve(file))) continue;
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (refRe.test(line)) {
      console.log(`${toPosix(path.relative(root, file))}:${idx + 1}: ${line.trim()}`);
    }
  });
}

console.log("\n--- public/ root files ---");
const pubDir = path.join(root, "public");
if (fs.existsSync(pubDir)) {
  for (const entry of fs.readdirSync(pubDir, { withFileTypes: true })) {
    if (entry.isFile()) {
      const size = fs.statSync(path.join(pubDir, entry.name)).size;
      console.log(`  public/${entry.name} (${size} bytes)`);
    }
  }
}