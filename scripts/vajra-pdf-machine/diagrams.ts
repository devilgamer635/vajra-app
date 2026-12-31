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
  pdfXCenter: number;
  pdfYCenter: number;
}

export type PagePlacementsMap = Map<number, EmbeddedImagePlacement[]>;
export type QuestionImagesMap = Map<number, EmbeddedImagePlacement[]>;
export type DiagramBufferMap = Map<number, Buffer>;

export interface PdfDiagramAnalysis {
  placementsByPage: PagePlacementsMap;
  imagesByQuestionNo: QuestionImagesMap;
  isImageCardPdf: boolean;
  avgCharsPerPage: number;
  totalNonFooterImages: number;
}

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
      // fall through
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
  const analysis = await analyzePdfDiagrams(pdfDoc, pdfjsLib);
  return analysis.placementsByPage;
}

interface QuestionAnchor {
  qNo: number;
  pageNum: number;
  col: "left" | "right";
  x: number;
  y: number;
}

// Maps every non-footer diagram XObject to its exact question number across BOTH 1-column and 2-column PDFs
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function analyzePdfDiagrams(pdfDoc: any, pdfjsLib: any): Promise<PdfDiagramAnalysis> {
  const OPS = pdfjsLib.OPS;
  const placementsByPage: PagePlacementsMap = new Map();
  const imagesByQuestionNo: QuestionImagesMap = new Map();

  let totalChars = 0;
  let totalNonFooterImages = 0;
  let prevPageLastQNo = 0;
  let prevMaxQNo = 0;

  for (let p = 1; p <= pdfDoc.numPages; p++) {
    const page = await pdfDoc.getPage(p);
    const vp = page.getViewport({ scale: 1.0 });
    const pageW = vp.width;
    const pageH = vp.height;
    const midX = pageW * 0.48;

    const tc = await page.getTextContent();
    let pageCharLen = 0;
    const rawAnchors: QuestionAnchor[] = [];

    for (const rawItem of tc.items) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const it = rawItem as any;
      if (typeof it.str !== "string") continue;
      pageCharLen += it.str.length;
      if (p === 1) continue;

      const x = Number(it.transform?.[4] ?? 0);
      const y = Number(it.transform?.[5] ?? 0);
      if (y < 46) continue; // ignore page footer

      const trimmed = it.str.trim();
      // Match question anchors at left margin or right-column margin: "34.", "34. The...", "59. (continued)"
      const m = trimmed.match(/^(\d{1,3})\.(?:\s|$)/);
      if (m) {
        const qNo = Number(m[1]);
        const nearLeftMargin = x <= pageW * 0.14;
        const nearRightColMargin = x >= pageW * 0.46 && x <= pageW * 0.62;
        if ((nearLeftMargin || nearRightColMargin) && qNo >= 1 && qNo <= 250) {
          rawAnchors.push({
            qNo,
            pageNum: p,
            col: x < midX ? "left" : "right",
            x,
            y,
          });
        }
      }
    }

    totalChars += pageCharLen;
    if (p === 1) continue;

    // Filter plausible question anchors (avoid stray numbered list items like "1. Sn/HCl" inside a question)
    const leftAnchors = rawAnchors
      .filter((a) => a.col === "left")
      .sort((a, b) => b.y - a.y);
    const rightAnchors = rawAnchors
      .filter((a) => a.col === "right")
      .sort((a, b) => b.y - a.y);

    const isTwoColumn = rightAnchors.length > 0;
    const orderedPageAnchors: QuestionAnchor[] = isTwoColumn
      ? [...leftAnchors, ...rightAnchors]
      : [...leftAnchors];

    const validAnchors: QuestionAnchor[] = [];
    let runningQ = prevMaxQNo;
    for (const a of orderedPageAnchors) {
      // Accept sequential progression or "59. (continued)" repeating the previous question
      if (a.qNo === runningQ || (a.qNo > runningQ && a.qNo <= runningQ + 6) || (runningQ === 0 && a.qNo <= 5)) {
        validAnchors.push(a);
        if (a.qNo > runningQ) runningQ = a.qNo;
      }
    }
    if (runningQ > prevMaxQNo) prevMaxQNo = runningQ;

    const validLeft = validAnchors.filter((a) => a.col === "left").sort((a, b) => b.y - a.y);
    const validRight = validAnchors.filter((a) => a.col === "right").sort((a, b) => b.y - a.y);

    // Extract non-footer XObject image placements
    const opList = await page.getOperatorList();
    let ctm: Matrix6 = [1, 0, 0, 1, 0, 0];
    const stack: Matrix6[] = [];
    const pageImages: EmbeddedImagePlacement[] = [];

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
        if (!objName || objName.startsWith("g_")) continue;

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

        if (maxY < 58 || pdfW < 42 || pdfH < 28) continue;
        if (pdfW > pageW * 0.96 && pdfH > pageH * 0.92) continue;

        pageImages.push({
          pageNum: p,
          objName,
          minX,
          maxX,
          minY,
          maxY,
          pdfW,
          pdfH,
          pdfXCenter: (minX + maxX) / 2,
          pdfYCenter: (minY + maxY) / 2,
        });
      }
    }

    if (pageImages.length > 0) {
      placementsByPage.set(p, pageImages);
      totalNonFooterImages += pageImages.length;

      for (const img of pageImages) {
        const col: "left" | "right" = isTwoColumn && img.pdfXCenter >= midX ? "right" : "left";
        const colAnchors = col === "left" ? validLeft : validRight;

        // Closest question anchor ABOVE (or aligned with top of) this image in the SAME column
        let ownerQNo = 0;
        let bestAboveY = Infinity;
        for (const a of colAnchors) {
          if (a.y >= img.maxY - 22 && a.y < bestAboveY) {
            bestAboveY = a.y;
            ownerQNo = a.qNo;
          }
        }

        // If image sits above the first anchor of its column, it belongs to the preceding column's last question
        if (!ownerQNo) {
          if (col === "right" && validLeft.length > 0) {
            ownerQNo = validLeft[validLeft.length - 1].qNo;
          } else if (prevPageLastQNo > 0) {
            ownerQNo = prevPageLastQNo;
          } else if (colAnchors.length > 0) {
            ownerQNo = colAnchors[0].qNo;
          }
        }

        if (ownerQNo > 0) {
          const existing = imagesByQuestionNo.get(ownerQNo) || [];
          existing.push(img);
          imagesByQuestionNo.set(ownerQNo, existing);
        }
      }
    }

    if (validRight.length > 0) {
      prevPageLastQNo = validRight[validRight.length - 1].qNo;
    } else if (validLeft.length > 0) {
      prevPageLastQNo = validLeft[validLeft.length - 1].qNo;
    }
  }

  const avgCharsPerPage = Math.round(totalChars / Math.max(1, pdfDoc.numPages));
  const isImageCardPdf = avgCharsPerPage < 320 && totalNonFooterImages >= 40;

  return {
    placementsByPage,
    imagesByQuestionNo,
    isImageCardPdf,
    avgCharsPerPage,
    totalNonFooterImages,
  };
}

export function filterSpoilerDuplicates(images: EmbeddedImagePlacement[]): EmbeddedImagePlacement[] {
  if (images.length <= 1) return images;
  const sorted = [...images].sort((a, b) => b.maxY - a.maxY || a.minX - b.minX);
  const seen = new Set<string>();
  const kept: EmbeddedImagePlacement[] = [];
  for (const img of sorted) {
    const key = img.pageNum + ":" + img.objName;
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(img);
  }
  return kept;
}

export async function extractQuestionDiagramsDirect(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pdfDoc: any,
  imagesByQNo: QuestionImagesMap
): Promise<DiagramBufferMap> {
  const out: DiagramBufferMap = new Map();
  if (imagesByQNo.size === 0) return out;

  const pageCache = new Map<number, unknown>();

  for (const [qNo, rawPlacements] of imagesByQNo.entries()) {
    const placements = filterSpoilerDuplicates(rawPlacements);
    if (placements.length === 0) continue;

    // Group placements by page (handles questions like Q59 that continue onto the next page)
    const primaryPage = placements[placements.length - 1].pageNum;
    const samePagePlacements = placements.filter((p) => p.pageNum === primaryPage);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let page: any = pageCache.get(primaryPage);
    if (!page) {
      page = await pdfDoc.getPage(primaryPage);
      await page.getOperatorList();
      pageCache.set(primaryPage, page);
    }

    const decoded: { placement: EmbeddedImagePlacement; png: Buffer; w: number; h: number }[] = [];

    for (const pl of samePagePlacements) {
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

    if (decoded.length === 1) {
      const padded = await sharp(decoded[0].png)
        .extend({ top: 14, bottom: 14, left: 14, right: 14, background: { r: 255, g: 255, b: 255, alpha: 1 } })
        .png({ compressionLevel: 8 })
        .toBuffer();
      out.set(qNo, padded);
      continue;
    }

    // Multi-diagram question (4 options or 1 scheme + 4 options): composite cleanly on white canvas with (A)-(D) badges
    const scale = 3.0;
    const minX = Math.min(...decoded.map((d) => d.placement.minX));
    const maxX = Math.max(...decoded.map((d) => d.placement.maxX));
    const minY = Math.min(...decoded.map((d) => d.placement.minY));
    const maxY = Math.max(...decoded.map((d) => d.placement.maxY));

    const pad = 28;
    const canvasW = Math.min(2000, Math.max(320, Math.ceil((maxX - minX) * scale) + pad * 2));
    const canvasH = Math.min(2400, Math.max(220, Math.ceil((maxY - minY) * scale) + pad * 2));

    const optionBadges = new Map<number, string>();
    if (decoded.length === 4 || decoded.length === 5) {
      const startIdx = decoded.length - 4;
      const optSlice = decoded.slice(startIdx).map((d, i) => ({ d, idx: startIdx + i }));
      optSlice.sort((a, b) => b.d.placement.pdfYCenter - a.d.placement.pdfYCenter);
      // Detect whether 4 options are stacked vertically (1 col) or arranged in a 2x2 grid
      const ySpread = Math.abs(optSlice[0].d.placement.pdfYCenter - optSlice[1].d.placement.pdfYCenter);
      const ordered =
        ySpread > 35
          ? optSlice
          : [
              ...optSlice.slice(0, 2).sort((a, b) => a.d.placement.minX - b.d.placement.minX),
              ...optSlice.slice(2, 4).sort((a, b) => a.d.placement.minX - b.d.placement.minX),
            ];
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
