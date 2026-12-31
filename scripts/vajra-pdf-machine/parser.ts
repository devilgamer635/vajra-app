import fs from "fs";
import path from "path";
import { detectPageDiagrams, type PageDiagramBox } from "./diagrams";
import type { SubjectSlug } from "./classifier";

export interface ParsedOption {
  key: "A" | "B" | "C" | "D";
  text: string;
}

export interface ParsedQuestion {
  qNo: number;
  subject: SubjectSlug;
  question_type: "mcq" | "numerical";
  question_latex: string;
  options: ParsedOption[];
  correct_answer: { value?: string; numeric?: number; tolerance?: number };
  solution_latex: string;
  hint_latex: string;
  difficulty: "easy" | "medium" | "hard";
  pageNum: number;
  diagramBox?: PageDiagramBox;
}

export interface ParsedPaperResult {
  examName: string;
  year: number;
  examDate: string | null;
  shift: string;
  questions: ParsedQuestion[];
  warnings: string[];
}

interface PositionedLine {
  pageNum: number;
  y: number;
  text: string;
}

function normalizeLookalikes(s: string): string {
  return s
    .replace(/\u0391/g, "A")
    .replace(/\u0392/g, "B")
    .replace(/\u0395/g, "E")
    .replace(/\u039C/g, "M")
    .replace(/\u039D/g, "N")
    .replace(/\u039F/g, "O")
    .replace(/\u03A1/g, "P")
    .replace(/\u03A4/g, "T")
    .replace(/\u03A7/g, "X")
    .replace(/\u2212|\u2013|\u2014/g, "-")
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u00A0/g, " ");
}

function cleanMathText(raw: string): string {
  return normalizeLookalikes(raw)
    .replace(/\[4\s*marks?\]/gi, "")
    .replace(/\s+\n/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

const MONTHS: Record<string, string> = {
  jan: "01", january: "01",
  feb: "02", february: "02",
  mar: "03", march: "03",
  apr: "04", april: "04",
  may: "05",
  jun: "06", june: "06",
  jul: "07", july: "07",
  aug: "08", august: "08",
  sep: "09", sept: "09", september: "09",
  oct: "10", october: "10",
  nov: "11", november: "11",
  dec: "12", december: "12",
};

function extractMetadata(page1Text: string, filename: string): {
  examName: string;
  year: number;
  examDate: string | null;
  shift: string;
} {
  const combined = page1Text + " " + filename.replace(/[-_]/g, " ");

  const yearMatch = combined.match(/\b(20\d{2})\b/);
  const year = yearMatch ? Number(yearMatch[1]) : new Date().getFullYear();

  let dayStr: string | null = null;
  let monthName: string | null = null;
  const dm1 = combined.match(/\b(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/i);
  const dm2 = combined.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2})\b/i);

  if (dm1) {
    dayStr = dm1[1].padStart(2, "0");
    monthName = dm1[2];
  } else if (dm2) {
    monthName = dm2[1];
    dayStr = dm2[2].padStart(2, "0");
  }

  const monthNum = monthName ? MONTHS[monthName.toLowerCase()] : null;
  const examDate = dayStr && monthNum ? year + "-" + monthNum + "-" + dayStr : null;

  const shiftMatch = combined.match(/Shift\s*([12]|I{1,2})/i);
  const shiftNum = shiftMatch
    ? shiftMatch[1].toUpperCase() === "II"
      ? "2"
      : shiftMatch[1].toUpperCase() === "I"
      ? "1"
      : shiftMatch[1]
    : null;

  const shortMonth = monthName ? monthName.slice(0, 3).replace(/^./, (c) => c.toUpperCase()) : "";
  const shift = [
    dayStr && shortMonth ? String(Number(dayStr)) + " " + shortMonth + " " + year : String(year),
    shiftNum ? "Shift " + shiftNum : "",
  ]
    .filter(Boolean)
    .join(" ");

  const examName = /JEE\s*\(?Main\)?/i.test(combined)
    ? "JEE Main"
    : /JEE\s*\(?Advanced\)?/i.test(combined)
    ? "JEE Advanced"
    : /BITSAT/i.test(combined)
    ? "BITSAT"
    : /EAPCET|EAMCET/i.test(combined)
    ? "TG EAPCET"
    : /MHT[-\s]?CET/i.test(combined)
    ? "MHT CET"
    : /VITEEE/i.test(combined)
    ? "VITEEE"
    : "Engineering Entrance";

  return { examName, year, examDate, shift };
}

function isFooterOrNoiseLine(line: string): boolean {
  const t = line.trim();
  if (!t) return true;
  if (/^Page\s+\d+\s+of\s+\d+$/i.test(t)) return true;
  if (/^collegedunia$/i.test(t)) return true;
  if (/^JEE\s+Main\s+20\d{2}$/i.test(t)) return true;
  if (/^JEE\s+Advanced\s+20\d{2}$/i.test(t)) return true;
  if (/^BITSAT\s+20\d{2}$/i.test(t)) return true;
  return false;
}

function detectSectionHeader(line: string): { subject: SubjectSlug; type: "mcq" | "numerical" } | null {
  const t = line.trim();
  const subM = t.match(/^(Mathematics|Maths|Physics|Chemistry)\s*[-:\u2013\u2014]?\s*Section\s*([AB])/i);
  if (subM) {
    const rawSub = subM[1].toLowerCase();
    const subject: SubjectSlug =
      rawSub.startsWith("math") ? "mathematics" : rawSub.startsWith("phys") ? "physics" : "chemistry";
    const isNum = /numerical|integer/i.test(t) || subM[2].toUpperCase() === "B";
    return { subject, type: isNum ? "numerical" : "mcq" };
  }
  const simpleSub = t.match(/^(Mathematics|Physics|Chemistry)\s*[-:]\s*(Multiple Choice|Numerical)/i);
  if (simpleSub) {
    const rawSub = simpleSub[1].toLowerCase();
    const subject: SubjectSlug =
      rawSub.startsWith("math") ? "mathematics" : rawSub.startsWith("phys") ? "physics" : "chemistry";
    return { subject, type: /numerical/i.test(simpleSub[2]) ? "numerical" : "mcq" };
  }
  return null;
}

function extractNumericalAnswer(block: string, solution: string): number | null {
  const m1 = block.match(/Correct\s+Answer\s*:\s*([+-]?\d+(?:\.\d+)?)/i);
  if (m1) return Number(m1[1]);

  const concIdx = solution.search(/Step\s*\d+\s*:\s*Conclusion|Conclusion\b/i);
  const tail = concIdx !== -1 ? solution.slice(concIdx) : solution.slice(-360);

  const patterns = [
    /numerical\s+(?:entry|value|answer)\s+is\s*\+?([+-]?\d+(?:\.\d+)?)/i,
    /\\boxed\{\s*([+-]?\d+(?:\.\d+)?)/i,
    /nearest[- ]integer(?:\s+value)?[^0-9+-]{0,35}is\s*\+?([+-]?\d+(?:\.\d+)?)/i,
    /=\s*\+?([+-]?\d+(?:\.\d+)?)\s*(?:[a-zA-Z%/.-]{0,12})?(?:\s*$|\.|,|\s+Hence|\s+The\s+numerical)/i,
    /\bis\s*\+?([+-]?\d+(?:\.\d+)?)\s*(?:[a-zA-Z%/.-]{0,12})?(?:\.|,|\s|$)/i,
  ];

  for (const rx of patterns) {
    const m = tail.match(rx);
    if (m && Number.isFinite(Number(m[1]))) return Number(m[1]);
  }

  const beforeTip = tail.split(/Quick\s+Tip/i)[0];
  const allNums = [...beforeTip.matchAll(/([+-]?\d+(?:\.\d+)?)/g)];
  if (allNums.length > 0) {
    const last = Number(allNums[allNums.length - 1][1]);
    if (Number.isFinite(last)) return last;
  }

  return null;
}

function estimateDifficulty(stem: string, solution: string, type: "mcq" | "numerical"): "easy" | "medium" | "hard" {
  const len = stem.length + solution.length;
  if (type === "numerical" && len > 1100) return "hard";
  if (len > 1550) return "hard";
  if (len < 780) return "easy";
  return "medium";
}

export async function parseSolvedPdf(pdfPath: string): Promise<ParsedPaperResult> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const nativeImport = new Function("m", "return import(m)") as (m: string) => Promise<any>;
  const pdfjsLib: any = await nativeImport("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const loadingTask = pdfjsLib.getDocument({ data, verbosity: 0, isEvalSupported: false });
  const pdfDoc = await loadingTask.promise;

  const diagramsByPage = await detectPageDiagrams(pdfDoc, pdfjsLib);

  const allLines: PositionedLine[] = [];
  let page1Text = "";

  for (let p = 1; p <= pdfDoc.numPages; p++) {
    const page = await pdfDoc.getPage(p);
    const vp = page.getViewport({ scale: 1.0 });
    const textContent = await page.getTextContent();

    interface Span { x: number; y: number; h: number; str: string }
    const spans: Span[] = [];
    for (const rawItem of textContent.items) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const item = rawItem as any;
      if (typeof item.str !== "string" || !item.str.trim()) continue;
      const x = Number(item.transform?.[4] ?? 0);
      const y = Number(item.transform?.[5] ?? 0);
      const h = Math.abs(Number(item.transform?.[3] ?? item.height ?? 10));
      if (p > 1 && y < 42) continue;
      spans.push({ x, y, h, str: item.str });
    }

    spans.sort((a, b) => b.y - a.y || a.x - b.x);
    const lineGroups: { baseY: number; baseH: number; items: Span[] }[] = [];

    for (const sp of spans) {
      let target = lineGroups.find((g) => Math.abs(g.baseY - sp.y) <= Math.max(4.5, g.baseH * 0.48));
      if (!target) {
        target = { baseY: sp.y, baseH: sp.h, items: [sp] };
        lineGroups.push(target);
      } else {
        target.items.push(sp);
      }
    }

    lineGroups.sort((a, b) => b.baseY - a.baseY);

    for (const grp of lineGroups) {
      grp.items.sort((a, b) => a.x - b.x);
      const medianH = grp.items.map((i) => i.h).sort((a, b) => a - b)[Math.floor(grp.items.length / 2)] || 10;
      let lineStr = "";
      let prevEndX = -1;

      for (const it of grp.items) {
        const cleanPiece = it.str;
        const dy = it.y - grp.baseY;
        const isSmall = it.h < medianH * 0.82 && cleanPiece.trim().length <= 5;
        const gap = prevEndX >= 0 ? it.x - prevEndX : 0;

        if (prevEndX >= 0 && gap > 2.2 && !lineStr.endsWith(" ") && !cleanPiece.startsWith(" ")) {
          lineStr += " ";
        }

        if (isSmall && dy > medianH * 0.22 && /[0-9a-zA-Z+-]/.test(cleanPiece)) {
          lineStr += "^{" + cleanPiece.trim() + "}";
        } else if (isSmall && dy < -medianH * 0.16 && /[0-9a-zA-Z+-]/.test(cleanPiece)) {
          lineStr += "_{" + cleanPiece.trim() + "}";
        } else {
          lineStr += cleanPiece;
        }
        prevEndX = it.x + cleanPiece.length * (it.h * 0.46);
      }

      const finalLine = lineStr.replace(/\s+/g, " ").trim();
      if (p === 1) {
        page1Text += finalLine + "\n";
      } else if (!isFooterOrNoiseLine(finalLine) && vp.height > 0) {
        allLines.push({ pageNum: p, y: grp.baseY, text: finalLine });
      }
    }
  }

  const meta = extractMetadata(page1Text, path.basename(pdfPath));
  const warnings: string[] = [];

  interface RawBlock {
    qNo: number;
    subject: SubjectSlug;
    type: "mcq" | "numerical";
    startPage: number;
    startY: number;
    endPage: number;
    lines: PositionedLine[];
  }

  const blocks: RawBlock[] = [];
  let currentSubject: SubjectSlug = "mathematics";
  let currentType: "mcq" | "numerical" = "mcq";
  let currentBlock: RawBlock | null = null;
  let lastQNo = 0;

  for (const ln of allLines) {
    const sec = detectSectionHeader(ln.text);
    if (sec) {
      currentSubject = sec.subject;
      currentType = sec.type;
      continue;
    }

    const qStart = ln.text.match(/^(\d{1,3})\.\s*(.*)$/);
    if (qStart) {
      const candidateNo = Number(qStart[1]);
      const isExpectedNext =
        candidateNo === lastQNo + 1 ||
        (candidateNo === 1 && lastQNo === 0) ||
        (candidateNo > lastQNo && candidateNo <= lastQNo + 2 && !/^(Step|Statement|Option)/i.test(qStart[2]));

      if (isExpectedNext && candidateNo >= 1 && candidateNo <= 180) {
        if (currentBlock) blocks.push(currentBlock);
        currentBlock = {
          qNo: candidateNo,
          subject: currentSubject,
          type: currentType,
          startPage: ln.pageNum,
          startY: ln.y,
          endPage: ln.pageNum,
          lines: [{ ...ln, text: qStart[2] }],
        };
        lastQNo = candidateNo;
        continue;
      }
    }

    if (currentBlock) {
      currentBlock.lines.push(ln);
      currentBlock.endPage = ln.pageNum;
    }
  }
  if (currentBlock) blocks.push(currentBlock);

  const questions: ParsedQuestion[] = [];

  for (const blk of blocks) {
    const fullText = normalizeLookalikes(blk.lines.map((l) => l.text).join("\n"));

    let mainAndSol = fullText;
    let hintLatex = "";
    const tipIdx = fullText.search(/Quick\s+Tip\s+to\s+Solve\s*:/i);
    if (tipIdx !== -1) {
      hintLatex = cleanMathText(fullText.slice(tipIdx).replace(/^Quick\s+Tip\s+to\s+Solve\s*:/i, ""));
      mainAndSol = fullText.slice(0, tipIdx);
    }

    const solIdx = mainAndSol.search(/\bSolution\s*:/i);
    const beforeSol = solIdx !== -1 ? mainAndSol.slice(0, solIdx) : mainAndSol;
    const solutionLatex =
      solIdx !== -1
        ? cleanMathText(mainAndSol.slice(solIdx).replace(/^Solution\s*:/i, ""))
        : "";

    const ansLineMatch = beforeSol.match(/Correct\s+Answer\s*:\s*([^\n]+)/i);
    const beforeAns = ansLineMatch ? beforeSol.slice(0, ansLineMatch.index) : beforeSol;

    let questionType: "mcq" | "numerical" = blk.type;
    const options: ParsedOption[] = [];
    let stemText = beforeAns;
    let correctAnswer: { value?: string; numeric?: number; tolerance?: number } = {};

    const optRegex = /\(\s*([ABCD])\s*\)/g;
    const optMatches = [...beforeAns.matchAll(optRegex)];

    if (blk.type === "mcq" || optMatches.length >= 4) {
      questionType = "mcq";
      const keyOrder: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];
      const foundPos: Array<{ key: "A" | "B" | "C" | "D"; start: number; end: number }> = [];
      let searchFrom = 0;
      for (const k of keyOrder) {
        const m = optMatches.find((om) => om[1] === k && (om.index ?? 0) >= searchFrom);
        if (m && m.index !== undefined) {
          foundPos.push({ key: k, start: m.index, end: m.index + m[0].length });
          searchFrom = m.index + m[0].length;
        }
      }

      if (foundPos.length === 4) {
        stemText = beforeAns.slice(0, foundPos[0].start);
        for (let i = 0; i < 4; i++) {
          const sliceEnd = i < 3 ? foundPos[i + 1].start : beforeAns.length;
          const optText = cleanMathText(beforeAns.slice(foundPos[i].end, sliceEnd));
          options.push({
            key: foundPos[i].key,
            text: optText || "Option (" + foundPos[i].key + ") - see figure",
          });
        }
      } else {
        for (const k of keyOrder) {
          options.push({ key: k, text: "Option (" + k + ") - refer to diagram" });
        }
      }

      const ansLetter =
        ansLineMatch?.[1]?.match(/\(\s*([ABCD])\s*\)/)?.[1] ??
        solutionLatex.match(/correct\s+option\s+(?:is|in\s+the\s+printed\s+order\s+is)\s*\(\s*([ABCD])\s*\)/i)?.[1] ??
        solutionLatex.match(/option\s*\(\s*([ABCD])\s*\)/i)?.[1];

      if (ansLetter) {
        correctAnswer = { value: ansLetter.toUpperCase() };
      } else {
        warnings.push("Q" + blk.qNo + ": Missing MCQ correct answer key");
      }
    } else {
      questionType = "numerical";
      const numVal = extractNumericalAnswer(beforeSol, solutionLatex);
      if (numVal !== null && Number.isFinite(numVal)) {
        correctAnswer = { numeric: numVal, tolerance: 0.01 };
      } else {
        warnings.push("Q" + blk.qNo + ": Could not extract numerical answer");
      }
    }

    let matchedDiagram: PageDiagramBox | undefined;
    const pageBoxes = diagramsByPage.get(blk.startPage);
    if (pageBoxes && pageBoxes.length > 0) {
      const sorted = [...pageBoxes].sort(
        (a, b) => Math.abs(a.pdfYCenter - blk.startY) - Math.abs(b.pdfYCenter - blk.startY)
      );
      if (Math.abs(sorted[0].pdfYCenter - blk.startY) < 380) {
        matchedDiagram = sorted[0];
      }
    }

    const finalStem = cleanMathText(stemText);
    if (finalStem.length < 10) {
      warnings.push("Q" + blk.qNo + ': Stem too short ("' + finalStem + '")');
      continue;
    }

    questions.push({
      qNo: blk.qNo,
      subject: blk.subject,
      question_type: questionType,
      question_latex: finalStem,
      options,
      correct_answer: correctAnswer,
      solution_latex: solutionLatex || "See step-by-step concept solution.",
      hint_latex: hintLatex || "Break the problem down using the core formula and verify units.",
      difficulty: estimateDifficulty(finalStem, solutionLatex, questionType),
      pageNum: blk.startPage,
      diagramBox: matchedDiagram,
    });
  }

  return {
    examName: meta.examName,
    year: meta.year,
    examDate: meta.examDate,
    shift: meta.shift,
    questions,
    warnings,
  };
}
