import sharp, { type OverlayOptions } from "sharp";

export interface EmbeddedImagePlacement {
  pageNum: number;
  objName: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  pdfW: number;
  pdfH: number;
  pdfYCenter: number;
}

export type PagePlacementsMap = Map<number, EmbeddedImagePlacement[]>;
export type DiagramBufferMap = Map<number, Buffer>;

type Matrix6 = [number, number, number, number, number, number];

function multiplyMatrix(m1: Matrix6, m2: Matrix6): Matrix6 {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getPdfObjSafe(page: any, name: string, timeoutMs = 1500): Promise<any> {
  const store = name.startsWith("g_") ? page.commonObjs : page.objs;
  if (store.has(name)) {
    try {
      return Promise.resolve(store.get(name));
    } catch {
      // fall through to async callback
    }
  }
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), timeoutMs);
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      store.get(name, (obj: any) => {
        clearTimeout(timer);
        resolve(obj);
      });
    } catch {
      clearTimeout(timer);
      resolve(null);
    }
  });
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function detectPageImagePlacements(pdfDoc: any, pdfjsLib: any): Promise<PagePlacementsMap> {
  const OPS = pdfjsLib.OPS;
  const result: PagePlacementsMap = new Map();

  for (let p = 2; p <= pdfDoc.numPages; p++) {
    const page = await pdfDoc.getPage(p);
    const vp = page.getViewport({ scale: 1.0 });
    const pageW = vp.width;
    const pageH = vp.height;

    const opList = await page.getOperatorList();
    let ctm: Matrix6 = [1, 0, 0, 1, 0, 0];
    const stack: Matrix6[] = [];
    const list: EmbeddedImagePlacement[] = [];

    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];

      if (fn === OPS.save) {
        stack.push([...ctm] as Matrix6);
      } else if (fn === OPS.restore) {
        if (stack.length > 0) ctm = stack.pop()!;
      } else if (fn === OPS.transform && Array.isArray(args) && args.length === 6) {
        ctm = multiplyMatrix(ctm, args as Matrix6);
      } else if (fn === OPS.paintImageXObject || fn === OPS.paintJpegXObject) {
        const objName = String(args?.[0] || "");
        if (!objName || objName.startsWith("g_")) continue; // skip shared footer logos

        const corners = [
          [ctm[4], ctm[5]],
          [ctm[0] + ctm[4], ctm[1] + ctm[5]],
          [ctm[2] + ctm[4], ctm[3] + ctm[5]],
          [ctm[0] + ctm[2] + ctm[4], ctm[1] + ctm[3] + ctm[5]],
        ];
        const minX = Math.min(...corners.map((c) => c[0]));
        const maxX = Math.max(...corners.map((c) => c[0]));
        const minY = Math.min(...corners.map((c) => c[1]));
        const maxY = Math.max(...corners.map((c) => c[1]));
        const pdfW = maxX - minX;
        const pdfH = maxY - minY;

        if (maxY < 60 || pdfW < 45 || pdfH < 30) continue;
        if (pdfW > pageW * 0.96 && pdfH > pageH * 0.92) continue;

        list.push({
          pageNum: p,
          objName,
          minX,
          maxX,
          minY,
          maxY,
          pdfW,
          pdfH,
          pdfYCenter: (minY + maxY) / 2,
        });
      }
    }

    if (list.length > 0) {
      result.set(p, list);
    }
  }

  return result;
}

// Removes repeated "Correct Answer" thumbnail (lowest duplicate objName on the same question)
export function filterSpoilerDuplicates(images: EmbeddedImagePlacement[]): EmbeddedImagePlacement[] {
  if (images.length <= 1) return images;
  // Sort top-to-bottom (higher PDF y first), then left-to-right
  const sorted = [...images].sort((a, b) => b.maxY - a.maxY || a.minX - b.minX);
  const seen = new Set<string>();
  const kept: EmbeddedImagePlacement[] = [];
  for (const img of sorted) {
    if (seen.has(img.objName)) {
      // Second copy lower on the page is the "Correct Answer: (X) [img]" thumbnail -> skip so no spoiler!
      continue;
    }
    seen.add(img.objName);
    kept.push(img);
  }
  return kept;
}

// Extracts raw XObjects directly from pdfjs-dist into crisp lossless PNGs using Sharp (ZERO node-canvas)
export async function extractQuestionDiagramsDirect(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfDoc: any,
  imagesByQNo: Map<number, EmbeddedImagePlacement[]>
): Promise<DiagramBufferMap> {
  const out: DiagramBufferMap = new Map();
  if (imagesByQNo.size === 0) return out;

  // Group by pageNum to avoid loading the same page multiple times
  const pageCache = new Map<number, unknown>();

  for (const [qNo, rawPlacements] of imagesByQNo.entries()) {
    const placements = filterSpoilerDuplicates(rawPlacements);
    if (placements.length === 0) continue;

    const pageNum = placements[0].pageNum;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let page: any = pageCache.get(pageNum);
    if (!page) {
      page = await pdfDoc.getPage(pageNum);
      await page.getOperatorList(); // ensures page.objs is populated
      pageCache.set(pageNum, page);
    }

    // Decode each XObject to a PNG buffer with dimensions
    const decoded: Array<{
      placement: EmbeddedImagePlacement;
      png: Buffer;
      w: number;
      h: number;
    }> = [];

    for (const pl of placements) {
      const img = await getPdfObjSafe(page, pl.objName);
      if (!img || !img.data || !img.width || !img.height) continue;
      const channels = img.kind === 1 ? 1 : img.kind === 2 ? 3 : 4;
      const png = await sharp(Buffer.from(img.data), {
        raw: { width: img.width, height: img.height, channels },
      })
        .flatten({ background: { r: 255, g: 255, b: 255 } })
        .png({ compressionLevel: 8 })
        .toBuffer();

      decoded.push({ placement: pl, png, w: img.width, h: img.height });
    }

    if (decoded.length === 0) continue;

    // Single diagram -> add clean white padding and return directly
    if (decoded.length === 1) {
      const padded = await sharp(decoded[0].png)
        .extend({ top: 14, bottom: 14, left: 14, right: 14, background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .png({ compressionLevel: 8 })
        .toBuffer();
      out.set(qNo, padded);
      continue;
    }

    // Multi-diagram question (e.g. 4 option structures in 2x2 grid, or 1 top scheme + 4 option structures)
    // Scale proportionally to PDF layout coordinates so relative layout matches the paper cleanly
    const scale = 3.0;
    const minX = Math.min(...decoded.map((d) => d.placement.minX));
    const maxX = Math.max(...decoded.map((d) => d.placement.maxX));
    const minY = Math.min(...decoded.map((d) => d.placement.minY));
    const maxY = Math.max(...decoded.map((d) => d.placement.maxY));

    const pad = 28;
    const canvasW = Math.min(2000, Math.max(300, Math.ceil((maxX - minX) * scale) + pad * 2));
    const canvasH = Math.min(2200, Math.max(200, Math.ceil((maxY - minY) * scale) + pad * 2));

    // Identify 4 option images (either all 4, or the bottom 4 after a top reaction diagram)
    const optionBadges = new Map<number, string>();
    const optCount = decoded.length === 4 ? 4 : decoded.length === 5 ? 4 : 0;
    if (optCount === 4) {
      const startIdx = decoded.length - 4;
      const optSlice = decoded.slice(startIdx).map((d, i) => ({ d, idx: startIdx + i }));
      // Group into top row (2) and bottom row (2), sort left-to-right within each row -> (A), (B), (C), (D)
      optSlice.sort((a, b) => b.d.placement.pdfYCenter - a.d.placement.pdfYCenter);
      const topRow = optSlice.slice(0, 2).sort((a, b) => a.d.placement.minX - b.d.placement.minX);
      const botRow = optSlice.slice(2, 4).sort((a, b) => a.d.placement.minX - b.d.placement.minX);
      const ordered = [...topRow, ...botRow];
      const labels = ["(A)", "(B)", "(C)", "(D)"];
      ordered.forEach((item, i) => optionBadges.set(item.idx, labels[i]));
    }

    const composites: OverlayOptions[] = [];

    for (let idx = 0; idx < decoded.length; idx++) {
      const item = decoded[idx];
      const targetW = Math.max(40, Math.round(item.placement.pdfW * scale));
      const targetH = Math.max(30, Math.round(item.placement.pdfH * scale));
      const left = Math.max(8, Math.round((item.placement.minX - minX) * scale) + pad);
      const top = Math.max(8, Math.round((maxY - item.placement.maxY) * scale) + pad);

      const resized = await sharp(item.png)
        .resize(targetW, targetH, { fit: "inside", background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .png()
        .toBuffer();

      composites.push({ input: resized, left, top });

      const badge = optionBadges.get(idx);
      if (badge) {
        const badgeSvg = Buffer.from(
          '<svg width="44" height="24" xmlns="http://www.w3.org/2000/svg">' +
            '<rect x="0" y="0" width="44" height="24" rx="5" fill="#0f172a"/>' +
            '<text x="22" y="16" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#38bdf8" text-anchor="middle">' +
            badge +
            "</text></svg>"
        );
        composites.push({
          input: badgeSvg,
          left: Math.max(2, left - 4),
          top: Math.max(2, top - 14),
        });
      }
    }

    const composed = await sharp({
      create: {
        width: canvasW,
        height: canvasH,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      },
    })
      .composite(composites)
      .png({ compressionLevel: 8 })
      .toBuffer();

    out.set(qNo, composed);
  }

  return out;
}
