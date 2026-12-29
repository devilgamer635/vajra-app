import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const srcArg = process.argv[2] || "public/images/logo-transparent.png";
const srcPath = path.resolve(process.cwd(), srcArg);
if (!fs.existsSync(srcPath)) {
  console.error(`Source image not found: ${srcPath}`);
  process.exit(1);
}

const { data, info } = await sharp(srcPath)
  .rotate()
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width: w, height: h, channels } = info;
const px = Buffer.from(data);

const getIdx = (x, y) => (y * w + x) * channels;
const corners = [
  [0, 0],
  [w - 1, 0],
  [0, h - 1],
  [w - 1, h - 1],
].map(([x, y]) => {
  const i = getIdx(x, y);
  return [px[i], px[i + 1], px[i + 2], px[i + 3]];
});

const alreadyTransparent = corners.every((c) => c[3] < 20);

if (!alreadyTransparent) {
  const bgR = Math.floor(corners.reduce((s, c) => s + c[0], 0) / 4);
  const bgG = Math.floor(corners.reduce((s, c) => s + c[1], 0) / 4);
  const bgB = Math.floor(corners.reduce((s, c) => s + c[2], 0) / 4);
  const tolHard = 34;
  const tolSoft = 64;

  const dist = (i) => {
    const dr = px[i] - bgR;
    const dg = px[i + 1] - bgG;
    const db = px[i + 2] - bgB;
    return Math.sqrt(dr * dr + dg * dg + db * db);
  };

  // Flood-fill from outer border so matching colors inside the logo stay intact
  const visited = new Uint8Array(w * h);
  const queue = new Int32Array(w * h);
  let head = 0;
  let tail = 0;

  const enqueue = (x, y) => {
    const pos = y * w + x;
    if (visited[pos]) return;
    if (dist(pos * channels) <= tolSoft) {
      visited[pos] = 1;
      queue[tail++] = pos;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueue(x, 0);
    enqueue(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    enqueue(0, y);
    enqueue(w - 1, y);
  }

  while (head < tail) {
    const pos = queue[head++];
    const cx = pos % w;
    const cy = Math.floor(pos / w);
    const i = pos * channels;
    const d = dist(i);

    if (d <= tolHard) {
      px[i + 3] = 0;
      if (cx > 0) enqueue(cx - 1, cy);
      if (cx < w - 1) enqueue(cx + 1, cy);
      if (cy > 0) enqueue(cx, cy - 1);
      if (cy < h - 1) enqueue(cx, cy + 1);
    } else {
      const a = px[i + 3];
      const newA = Math.round((a * (d - tolHard)) / (tolSoft - tolHard));
      px[i + 3] = Math.min(a, Math.max(0, newA));
    }
  }
  console.log(`Removed background from ${srcArg} (sampled RGB=(${bgR},${bgG},${bgB}))`);
} else {
  console.log(`${srcArg} already has a transparent background — exporting directly`);
}

// Trim excess transparent padding and center on a square canvas (~4% margin per side)
let minX = w, minY = h, maxX = -1, maxY = -1;
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    if (px[(y * w + x) * channels + 3] > 8) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
}

if (maxX < minX || maxY < minY) {
  console.error("Image appears completely transparent after processing; aborting.");
  process.exit(1);
}

const cw = maxX - minX + 1;
const ch = maxY - minY + 1;
const trimmedBuf = await sharp(px, { raw: { width: w, height: h, channels } })
  .extract({ left: minX, top: minY, width: cw, height: ch })
  .png()
  .toBuffer();

const side = Math.ceil(Math.max(cw, ch) * 1.08);
const squareBuf = await sharp({
  create: {
    width: side,
    height: side,
    channels: 4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
  .composite([{ input: trimmedBuf, gravity: "center" }])
  .png()
  .toBuffer();

// Pack PNG frames directly into a standard multi-size RGBA .ico container
function buildIco(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);

  let offset = 6 + 16 * entries.length;
  const dir = entries.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });

  return Buffer.concat([header, ...dir, ...entries.map((e) => e.buf)]);
}

const resizePng = (size) =>
  sharp(squareBuf)
    .resize(size, size, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

const icoSizes = [16, 32, 48, 64];
const icoEntries = [];
for (const size of icoSizes) {
  icoEntries.push({ size, buf: await resizePng(size) });
}

fs.mkdirSync("src/app", { recursive: true });
fs.mkdirSync("public", { recursive: true });

fs.writeFileSync("src/app/favicon.ico", buildIco(icoEntries));
fs.writeFileSync("src/app/icon.png", await resizePng(512));

for (const size of [16, 32, 48]) {
  const entry = icoEntries.find((e) => e.size === size);
  fs.writeFileSync(`public/favicon-${size}x${size}.png`, entry.buf);
}

console.log("Exported transparent src/app/favicon.ico (16/32/48/64), src/app/icon.png (512), and public/favicon-{16,32,48}x*.png");