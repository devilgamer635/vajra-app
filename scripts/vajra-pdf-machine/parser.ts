import fs from "fs";
import path from "path";
import { detectPageDiagrams, type PageDiagramBox } from "./diagrams";
import { formatAndValidateLatex, normalizeUnicodeSymbols } from "./math-cleaner";
import type { SubjectSlug } from "./classifier";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nativeImport = new Function("m", "return import(m)") as (m: string) => Promise<any>;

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
  katexRepaired: number;
  katexFallbacks: number;
}

export interface ParsedPaperResult {
  examName: string;
  year: number;
  monthName: string;
  examDate: string | null;
  shift: string;
  questions: ParsedQuestion[];
  warnings: string[];
  totalKatexRepaired: number;
  totalKatexFallbacks: number;
}

interface PositionedLine {
  pageNum: number;
  y: number;
  text: string;
}

const MONTH_INFO: Record<string, { num: string; short: string; full: string }> = {
  jan: { num: "01", short: "Jan", full: "January" },
  january: { num: "01", short: "Jan", full: "January" },
  feb: { num: "02", short: "Feb", full: "February" },
  february: { num: "02", short: "Feb", full: "February" },
  mar: { num: "03", short: "Mar", full: "March" },
  march: { num: "03", short: "Mar", full: "March" },
  apr: { num: "04", short: "Apr", full: "April" },
  april: { num: "04", short: "Apr", full: "April" },
  may: { num: "05", short: "May", full: "May" },
  jun: { num: "06", short: "Jun", full: "June" },
  june: { num: "06", short: "Jun", full: "June" },
  jul: { num: "07", short: "Jul", full: "July" },
  july: { num: "07", short: "Jul", full: "July" },
  aug: { num: "08", short: "Aug", full: "August" },
  august: { num: "08", short: "Aug", full: "August" },
  sep: { num: "09", short: "Sep", full: "September" },
  sept: { num: "09", short: "Sep", full: "September" },
  september: { num: "09", short: "Sep", full: "September" },
  oct: { num: "10", short: "Oct", full: "October" },
  october: { num: "10", short: "Oct", full: "October" },
  nov: { num: "11", short: "Nov", full: "November" },
  november: { num: "11", short: "Nov", full: "November" },
  dec: { num: "12", short: "Dec", full: "December" },
  december: { num: "12", short: "Dec", full: "December" },
};

// Priority 1: Authoritative filename format <yyyy>-<dd>-<mon>-<shift>.pdf (e.g. 2026-21-jan-s1.pdf)
// Priority 2: Fallback to Page 1 text header extraction
function extractMetadata(page1Text: string, filename: string, examFolderSlug: string): {
  examName: string;
  year: number;
  monthName: string;
  examDate: string | null;
  shift: string;
} {
  const base = filename.replace(/\.pdf$/i, "").trim();
  const examNameMap: Record<string, string> = {
    "jee-main": "JEE Main",
    "jee-advanced": "JEE Advanced",
    bitsat: "BITSAT",
    "tg-eapcet": "TG EAPCET",
    "mht-cet": "MHT CET",
    viteee: "VITEEE",
  };
  const examName = examNameMap[examFolderSlug] || "Engineering Entrance";

  // Match strict user convention: 2026-21-jan-s1 or 2026-21-jan-shift1 or 2026-21-jan-p1
  const strict = base.match(/^(\d{4})[-_](\d{1,2})[-_]([A-Za-z]{3,9})(?:[-_](?:s|shift|p|paper)?(\d+))?$/i);
  if (strict) {
    const year = Number(strict[1]);
    const dayNum = Number(strict[2]);
    const dayPadded = String(dayNum).padStart(2, "0");
    const mInfo = MONTH_INFO[strict[3].toLowerCase()];
    const shiftNum = strict[4] ? strict[4] : "1";

    if (mInfo && dayNum >= 1 && dayNum <= 31) {
      const examDate = year + "-" + mInfo.num + "-" + dayPadded;
      // Matches live VAJRA PYQ shift style: "Jan 21 Shift 1"
      const shift = mInfo.short + " " + dayNum + " Shift " + shiftNum;
      return { examName, year, monthName: mInfo.full, examDate, shift };
    }
  }

  // Fallback to page 1 + filename text scan
  const combined = page1Text + " " + base.replace(/[-_]/g, " ");
  const yearMatch = combined.match(/\b(20\d{2})\b/);
  const year = yearMatch ? Number(yearMatch[1]) : new Date().getFullYear();

  let dayNum: number | null = null;
  let mInfo: { num: string; short: string; full: string } | null = null;

  const dm1 = combined.match(/\b(\d{1,2})\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/i);
  const dm2 = combined.match(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\s+(\d{1,2})\b/i);

  if (dm1) {
    dayNum = Number(dm1[1]);
    mInfo = MONTH_INFO[dm1[2].toLowerCase()] || null;
  } else if (dm2) {
    mInfo = MONTH_INFO[dm2[1].toLowerCase()] || null;
    dayNum = Number(dm2[2]);
  }

  const examDate = dayNum && mInfo ? year + "-" + mInfo.num + "-" + String(dayNum).padStart(2, "0") : null;
  const shiftMatch = combined.match(/(?:Shift|S)\s*([12]|I{1,2})\b/i);
  const shiftNum = shiftMatch
    ? shiftMatch[1].toUpperCase() === "II"
      ? "2"
      : shiftMatch[1].toUpperCase() === "I"
      ? "1"
      : shiftMatch[1]
    : "1";

  const shift = dayNum && mInfo
    ? mInfo.short + " " + dayNum + " Shift " + shiftNum
    : "Paper " + year + " Shift " + shiftNum;

  return { examName, year, monthName: mInfo ? mInfo.full : "Unknown", examDate, shift };
}

function isFooterOrNoiseLine(line: string): boolean {
  const t = line.trim();
  if (!t) return true;
  if (/^Page\s+\d+\s+of\s+\d+$/i.test(t)) return true;
  if (/^collegedunia$/i.test(t)) return true;
  if (/^JEE\s+(?:Main|Advanced)\s+20\d{2}$/i.test(t)) return true;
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
  const tail = concIdx !== -1 ? solution.slice(concIdx) : solution.slice(-380);
  const beforeTip = tail.split(/Quick\s+Tip/i)[0];

  const patterns = [
    /numerical\s+(?:entry|value|answer)\s+is\s*\+?([+-]?\d+(?:\.\d+)?)/i,
    /\\boxed\{\s*([+-]?\d+(?:\.\d+)?)/i,
    /nearest[- ]integer(?:\s+value)?[^0-9+-]{0,35}is\s*\+?([+-]?\d+(?:\.\d+)?)/i,
    /=\s*\+?([+-]?\d+(?:\.\d+)?)\s*(?:[a-zA-Z%/.-]{0,12})?(?:\s*$|\.|,|\s+Hence|\s+The\s+numerical)/i,
    /\bis\s*\+?([+-]?\d+(?:\.\d+)?)\s*(?:[a-zA-Z%/.-]{0,12})?(?:\.|,|\s|$)/i,
  ];

  for (const rx of patterns) {
    const m = beforeTip.match(rx);
    if (m && Number.isFinite(Number(m[1]))) return Number(m[1]);
  }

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

export async function parseSolvedPdf(pdfPath: string, examFolderSlug: string): Promise<ParsedPaperResult> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

  const meta = extractMetadata(page1Text, path.basename(pdfPath), examFolderSlug);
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
  let totalKatexRepaired = 0;
  let totalKatexFallbacks = 0;

  for (const blk of blocks) {
    const fullText = normalizeUnicodeSymbols(blk.lines.map((l) => l.text).join("\n"));

    let mainAndSol = fullText;
    let rawHint = "";
    const tipIdx = fullText.search(/Quick\s+Tip\s+to\s+Solve\s*:/i);
    if (tipIdx !== -1) {
      rawHint = fullText.slice(tipIdx).replace(/^Quick\s+Tip\s+to\s+Solve\s*:/i, "").trim();
      mainAndSol = fullText.slice(0, tipIdx);
    }

    const solIdx = mainAndSol.search(/\bSolution\s*:/i);
    const beforeSol = solIdx !== -1 ? mainAndSol.slice(0, solIdx) : mainAndSol;
    const rawSolution =
      solIdx !== -1
        ? mainAndSol.slice(solIdx).replace(/^Solution\s*:/i, "").trim()
        : "";

    const ansLineMatch = beforeSol.match(/Correct\s+Answer\s*:\s*([^\n]+)/i);
    const beforeAns = ansLineMatch ? beforeSol.slice(0, ansLineMatch.index) : beforeSol;

    let questionType: "mcq" | "numerical" = blk.type;
    const options: ParsedOption[] = [];
    let rawStem = beforeAns;
    let correctAnswer: { value?: string; numeric?: number; tolerance?: number } = {};
    let qRepaired = 0;
    let qFallbacks = 0;

    // Match (A), (B), (C), (D) including occasional missing right-paren like "(D " at line start
    const optRegex = /\(\s*([ABCD])(?:\s*\)|(?=\s|$))/g;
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
        rawStem = beforeAns.slice(0, foundPos[0].start);
        for (let i = 0; i < 4; i++) {
          const sliceEnd = i < 3 ? foundPos[i + 1].start : beforeAns.length;
          const optVal = formatAndValidateLatex(beforeAns.slice(foundPos[i].end, sliceEnd), false);
          qRepaired += optVal.repairedCount;
          qFallbacks += optVal.failedExpressions.length;
          options.push({
            key: foundPos[i].key,
            text: optVal.text || "Option (" + foundPos[i].key + ") - see figure",
          });
        }
      } else {
        for (const k of keyOrder) {
          options.push({ key: k, text: "Option (" + k + ") - refer to diagram" });
        }
      }

      const ansLetter =
        ansLineMatch?.[1]?.match(/\(\s*([ABCD])\s*\)/)?.[1] ??
        rawSolution.match(/correct\s+option\s+(?:is|in\s+the\s+printed\s+order\s+is)\s*\(\s*([ABCD])\s*\)/i)?.[1] ??
        rawSolution.match(/option\s*\(\s*([ABCD])\s*\)/i)?.[1];

      if (ansLetter) {
        correctAnswer = { value: ansLetter.toUpperCase() };
      } else {
        warnings.push("Q" + blk.qNo + ": Missing MCQ correct answer key");
      }
    } else {
      questionType = "numerical";
      const numVal = extractNumericalAnswer(beforeSol, rawSolution);
      if (numVal !== null && Number.isFinite(numVal)) {
        correctAnswer = { numeric: numVal, tolerance: 0.01 };
      } else {
        warnings.push("Q" + blk.qNo + ": Could not extract numerical answer");
      }
    }

    const stemVal = formatAndValidateLatex(rawStem, false);
    const solVal = formatAndValidateLatex(rawSolution || "See step-by-step concept solution.", true);
    const hintVal = formatAndValidateLatex(
      rawHint || "Break the problem down using the core formula and verify units.",
      false
    );

    qRepaired += stemVal.repairedCount + solVal.repairedCount + hintVal.repairedCount;
    qFallbacks +=
      stemVal.failedExpressions.length +
      solVal.failedExpressions.length +
      hintVal.failedExpressions.length;
    totalKatexRepaired += qRepaired;
    totalKatexFallbacks += qFallbacks;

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

    if (stemVal.text.length < 10) {
      warnings.push("Q" + blk.qNo + ': Stem too short ("' + stemVal.text + '")');
      continue;
    }

    questions.push({
      qNo: blk.qNo,
      subject: blk.subject,
      question_type: questionType,
      question_latex: stemVal.text,
      options,
      correct_answer: correctAnswer,
      solution_latex: solVal.text,
      hint_latex: hintVal.text,
      difficulty: estimateDifficulty(stemVal.text, solVal.text, questionType),
      pageNum: blk.startPage,
      diagramBox: matchedDiagram,
      katexRepaired: qRepaired,
      katexFallbacks: qFallbacks,
    });
  }

  return {
    examName: meta.examName,
    year: meta.year,
    monthName: meta.monthName,
    examDate: meta.examDate,
    shift: meta.shift,
    questions,
    warnings,
    totalKatexRepaired,
    totalKatexFallbacks,
  };
}
