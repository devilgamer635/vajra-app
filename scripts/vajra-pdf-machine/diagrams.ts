import sharp from "sharp";

// Native ESM import prevents tsx/CJS from rewriting ESM-only pdf-to-img into require()
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nativeImport = new Function("m", "return import(m)") as (m: string) => Promise<any>;

export interface PageDiagramBox {
  pageNum: number;
  leftFrac: number;
  topFrac: number;
  widthFrac: number;
  heightFrac: number;
  pdfYCenter: number;
}

export type PageDiagramsMap = Map<number, PageDiagramBox[]>;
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
export async function detectPageDiagrams(pdfDoc: any, pdfjsLib: any): Promise<PageDiagramsMap> {
  const OPS = pdfjsLib.OPS;
  const result: PageDiagramsMap = new Map();

  for (let p = 2; p <= pdfDoc.numPages; p++) {
    const page = await pdfDoc.getPage(p);
    const vp = page.getViewport({ scale: 1.0 });
    const pageW = vp.width;
    const pageH = vp.height;

    const opList = await page.getOperatorList();
    let ctm: Matrix6 = [1, 0, 0, 1, 0, 0];
    const stack: Matrix6[] = [];
    const boxes: PageDiagramBox[] = [];

    for (let i = 0; i < opList.fnArray.length; i++) {
      const fn = opList.fnArray[i];
      const args = opList.argsArray[i];

      if (fn === OPS.save) {
        stack.push([...ctm] as Matrix6);
      } else if (fn === OPS.restore) {
        if (stack.length > 0) ctm = stack.pop()!;
      } else if (fn === OPS.transform && Array.isArray(args) && args.length === 6) {
        ctm = multiplyMatrix(ctm, args as Matrix6);
      } else if (
        fn === OPS.paintImageXObject ||
        fn === OPS.paintInlineImageXObject ||
        fn === OPS.paintImageMaskXObject ||
        fn === OPS.paintJpegXObject
      ) {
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

        const w = maxX - minX;
        const h = maxY - minY;

        if (w < 48 || h < 34) continue;
        if (maxY < 58) continue;
        if (w > pageW * 0.96 && h > pageH * 0.92) continue;

        const leftFrac = Math.max(0, minX / pageW);
        const topFrac = Math.max(0, (pageH - maxY) / pageH);
        const widthFrac = Math.min(1 - leftFrac, w / pageW);
        const heightFrac = Math.min(1 - topFrac, h / pageH);

        boxes.push({
          pageNum: p,
          leftFrac,
          topFrac,
          widthFrac,
          heightFrac,
          pdfYCenter: (minY + maxY) / 2,
        });
      }
    }

    if (boxes.length > 0) {
      boxes.sort((a, b) => a.topFrac - b.topFrac);
      const merged: PageDiagramBox[] = [];
      for (const b of boxes) {
        const prev = merged[merged.length - 1];
        if (prev && b.topFrac <= prev.topFrac + prev.heightFrac + 0.09) {
          const newLeft = Math.min(prev.leftFrac, b.leftFrac);
          const newTop = Math.min(prev.topFrac, b.topFrac);
          const newRight = Math.max(prev.leftFrac + prev.widthFrac, b.leftFrac + b.widthFrac);
          const newBottom = Math.max(prev.topFrac + prev.heightFrac, b.topFrac + b.heightFrac);
          prev.leftFrac = newLeft;
          prev.topFrac = newTop;
          prev.widthFrac = newRight - newLeft;
          prev.heightFrac = newBottom - newTop;
          prev.pdfYCenter = (prev.pdfYCenter + b.pdfYCenter) / 2;
        } else {
          merged.push({ ...b });
        }
      }
      result.set(p, merged);
    }
  }

  return result;
}

export async function renderAndCropDiagrams(
  pdfPath: string,
  neededPages: Set<number>,
  boxByQuestionNo: Map<number, PageDiagramBox>
): Promise<DiagramBufferMap> {
  const croppedBuffers: DiagramBufferMap = new Map();
  if (neededPages.size === 0 || boxByQuestionNo.size === 0) return croppedBuffers;

  const { pdf: pdfToImg } = await nativeImport("pdf-to-img");
  const doc = await pdfToImg(pdfPath, { scale: 2.2 });
  let pageIndex = 0;

  for await (const pagePng of doc) {
    pageIndex++;
    if (!neededPages.has(pageIndex)) continue;

    const meta = await sharp(pagePng).metadata();
    const imgW = meta.width || 0;
    const imgH = meta.height || 0;
    if (imgW === 0 || imgH === 0) continue;

    for (const [qNo, box] of boxByQuestionNo.entries()) {
      if (box.pageNum !== pageIndex) continue;
      const pad = 20;
      const left = Math.max(0, Math.floor(box.leftFrac * imgW) - pad);
      const top = Math.max(0, Math.floor(box.topFrac * imgH) - pad);
      const width = Math.min(imgW - left, Math.ceil(box.widthFrac * imgW) + pad * 2);
      const height = Math.min(imgH - top, Math.ceil(box.heightFrac * imgH) + pad * 2);

      if (width < 40 || height < 30) continue;

      const cropped = await sharp(pagePng)
        .extract({ left, top, width, height })
        .png({ compressionLevel: 8 })
        .toBuffer();

      croppedBuffers.set(qNo, cropped);
    }
  }

  return croppedBuffers;
}
