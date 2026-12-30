#!/usr/bin/env python3
"""
Virtus Tier-1 Zero-Error Hybrid PYQ Machine
- Local-first PyMuPDF (fitz) + pdfplumber text, bounding-box diagram cropping, and deterministic answer-key extraction.
- Multi-provider anti-rate-limit router: Groq (primary) -> OpenRouter Free Tier (fallback 1) -> Gemini Flash (multimodal diagram verification only).
- Deterministic validation gate against master_syllabus.json + parsed PDF answer key.
- Direct upsert into Supabase public.pyq_questions + pyq-diagrams storage bucket.

Usage:
  1. Drop JEE Main PDFs into scripts/pyq-machine/pdfs/
  2. pip install -r scripts/pyq-machine/requirements.txt
  3. python scripts/pyq-machine/pyq_machine.py --input scripts/pyq-machine/pdfs
"""

import argparse
import base64
import hashlib
import json
import os
import re
import time
from pathlib import Path
from typing import Any, Dict, List, Optional, Tuple

import fitz  # PyMuPDF
import pdfplumber
import requests
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parents[2]
SCRIPT_DIR = Path(__file__).resolve().parent
load_dotenv(ROOT_DIR / ".env.local")

SUPABASE_URL = os.getenv("NEXT_PUBLIC_SUPABASE_URL", "").rstrip("/")
SUPABASE_SERVICE_KEY = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "")
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY", "")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "") or os.getenv("GOOGLE_API_KEY", "")

MASTER_SYLLABUS_PATH = SCRIPT_DIR / "master_syllabus.json"
DIAGRAM_OUT_DIR = SCRIPT_DIR / "cropped_diagrams"
REJECTED_LOG = SCRIPT_DIR / "rejected_log.jsonl"

OPENROUTER_FREE_MODELS = [
    "qwen/qwen-2.5-72b-instruct:free",
    "deepseek/deepseek-r1:free",
    "meta-llama/llama-3.3-70b-instruct:free",
]

Q_START_RE = re.compile(r"(?m)^\s*(?:Q\.?\s*|Question\s*)?(\d{1,3})\s*[\.\):]\s+")
OPTION_RE = re.compile(r"\(([A-D1-4])\)\s*")
KEY_PAIR_RE = re.compile(r"\b(\d{1,3})\s*[\.\):\-]?\s*([A-D]|[1-4]|-?\d+(?:\.\d+)?)\b")


def load_master_syllabus() -> Tuple[Dict[str, Dict[str, Any]], Dict[str, List[Dict[str, str]]]]:
    if not MASTER_SYLLABUS_PATH.exists():
        raise FileNotFoundError(
            f"Missing {MASTER_SYLLABUS_PATH}. Run: node scripts/pyq-machine/export_syllabus.cjs"
        )
    rows = json.loads(MASTER_SYLLABUS_PATH.read_text(encoding="utf-8"))
    by_slug: Dict[str, Dict[str, Any]] = {}
    by_subject: Dict[str, List[Dict[str, str]]] = {"physics": [], "chemistry": [], "mathematics": []}
    for r in rows:
        slug = r["slug"]
        by_slug[slug] = r
        sub = r["subject"].lower()
        if sub in by_subject:
            by_subject[sub].append({"slug": slug, "title": r["title"]})
    return by_slug, by_subject


def infer_meta_from_pdf(pdf_path: Path, first_page_text: str) -> Tuple[int, str]:
    blob = f"{pdf_path.name} {first_page_text[:600]}"
    yr_m = re.search(r"\b(201\d|202\d)\b", blob)
    year = int(yr_m.group(1)) if yr_m else 2024

    date_m = re.search(
        r"\b(\d{1,2}\s*(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*)\b",
        blob,
        re.IGNORECASE,
    )
    shift_m = re.search(r"\b(Shift\s*[12]|Morning|Evening)\b", blob, re.IGNORECASE)
    parts = []
    if date_m:
        parts.append(date_m.group(1).strip().title())
    if shift_m:
        s = shift_m.group(1).strip().title()
        if "Morning" in s:
            s = "Shift 1"
        elif "Evening" in s:
            s = "Shift 2"
        parts.append(s)
    shift = " ".join(parts) if parts else "Shift 1"
    return year, shift


def normalize_answer(raw: str) -> str:
    s = raw.strip().upper()
    mapping = {"1": "A", "2": "B", "3": "C", "4": "D"}
    if s in ("A", "B", "C", "D"):
        return s
    if s in mapping and len(s) == 1:
        return s
    return s.strip()


def extract_answer_key_deterministic(pdf_path: Path) -> Dict[int, str]:
    """Deterministically extract Answer Key table from the tail pages of the PDF using pdfplumber."""
    answer_key: Dict[int, str] = {}
    with pdfplumber.open(str(pdf_path)) as pdf:
        total_pages = len(pdf.pages)
        start_idx = max(0, total_pages - 8)
        for page in pdf.pages[start_idx:]:
            text = page.extract_text() or ""
            if not re.search(r"answer\s*key|correct\s*answer|solutions", text, re.IGNORECASE):
                continue

            # 1. Structured tables first
            for table in page.extract_tables() or []:
                for row in table:
                    cells = [c.strip() for c in row if c and c.strip()]
                    for i in range(0, len(cells) - 1, 2):
                        q_m = re.fullmatch(r"Q?\.?\s*(\d{1,3})", cells[i], re.IGNORECASE)
                        if q_m:
                            qno = int(q_m.group(1))
                            ans = normalize_answer(cells[i + 1])
                            if 1 <= qno <= 120 and ans:
                                answer_key[qno] = ans

            # 2. Inline key pairs fallback (e.g. "1. (A)  2. (C)  21. 42")
            for m in re.finditer(
                r"(?:^|\s)(\d{1,3})\s*[\.\):\-]\s*\(?([A-D]|-?\d+(?:\.\d+)?)\)?(?=\s|$)",
                text,
            ):
                qno = int(m.group(1))
                val = normalize_answer(m.group(2))
                if 1 <= qno <= 120 and qno not in answer_key:
                    answer_key[qno] = val
    return answer_key


def detect_subject_for_qno(qno: int, text: str, current_subject: str) -> str:
    low = text.lower()
    if re.search(r"\bsection[\s\-:]*physics\b|\bpart[\s\-:]*[a1]\s*[:\-]?\s*physics\b", low):
        return "physics"
    if re.search(r"\bsection[\s\-:]*chemistry\b|\bpart[\s\-:]*[b2]\s*[:\-]?\s*chemistry\b", low):
        return "chemistry"
    if re.search(r"\bsection[\s\-:]*math(?:ematics)?\b|\bpart[\s\-:]*[c3]\s*[:\-]?\s*math", low):
        return "mathematics"
    if 1 <= qno <= 30:
        return current_subject or "physics"
    if 31 <= qno <= 60:
        return "chemistry"
    if 61 <= qno <= 90:
        return "mathematics"
    return current_subject or "physics"


def extract_questions_and_diagrams(pdf_path: Path, year: int, shift: str) -> List[Dict[str, Any]]:
    """Local-first PyMuPDF extraction of question text and crisp cropped bounding-box diagrams."""
    doc = fitz.open(str(pdf_path))
    DIAGRAM_OUT_DIR.mkdir(parents=True, exist_ok=True)
    extracted: List[Dict[str, Any]] = []
    current_subject = "physics"
    slug_prefix = re.sub(r"[^a-z0-9]+", "-", f"jm-{year}-{shift}-{pdf_path.stem}".lower()).strip("-")[:48]

    for page_idx, page in enumerate(doc):
        page_text = page.get_text("text") or ""
        if re.search(r"^\s*answer\s*key\b", page_text, re.IGNORECASE | re.MULTILINE):
            break

        blocks = sorted(page.get_text("blocks"), key=lambda b: (round(b[1], 1), round(b[0], 1)))
        # Locate question anchors on page
        anchors: List[Tuple[int, float, str]] = []
        for b in blocks:
            b_text = (b[4] or "").strip()
            if not b_text:
                continue
            low = b_text.lower()
            if "physics" in low and len(b_text) < 40:
                current_subject = "physics"
            elif "chemistry" in low and len(b_text) < 40:
                current_subject = "chemistry"
            elif "math" in low and len(b_text) < 40:
                current_subject = "mathematics"

            m = re.match(r"^(?:Q\.?\s*|Question\s*)?(\d{1,3})\s*[\.\):]\s+(.+)", b_text, re.DOTALL)
            if m:
                qno = int(m.group(1))
                if 1 <= qno <= 120:
                    anchors.append((qno, float(b[1]), b_text))

        if not anchors:
            continue

        # Collect image bboxes on page for crisp diagram cropping
        img_rects: List[fitz.Rect] = []
        for img_info in page.get_images(full=True):
            xref = img_info[0]
            for rect in page.get_image_rects(xref):
                if rect.width >= 36 and rect.height >= 28 and rect.height < page.rect.height * 0.65:
                    img_rects.append(rect)

        for idx, (qno, y_top, _) in enumerate(anchors):
            y_bottom = anchors[idx + 1][1] - 4 if idx + 1 < len(anchors) else page.rect.height - 24
            q_chunks = [
                (b[4] or "").strip()
                for b in blocks
                if b[1] >= y_top - 4 and b[1] < y_bottom
            ]
            raw_text = "\n".join(c for c in q_chunks if c).strip()
            if len(raw_text) < 18:
                continue

            subj = detect_subject_for_qno(qno, raw_text, current_subject)
            current_subject = subj
            uid = f"{slug_prefix}-q{qno:02d}-{hashlib.md5(raw_text[:120].encode()).hexdigest()[:6]}"

            # Check if any diagram image falls within this question's vertical band
            diagram_file: Optional[Path] = None
            matched_rects = [r for r in img_rects if r.y0 >= y_top - 8 and r.y1 <= y_bottom + 12]
            if matched_rects:
                union = matched_rects[0]
                for r in matched_rects[1:]:
                    union = union | r
                pad = 6
                clip = fitz.Rect(
                    max(0, union.x0 - pad),
                    max(0, union.y0 - pad),
                    min(page.rect.width, union.x1 + pad),
                    min(page.rect.height, union.y1 + pad),
                )
                pix = page.get_pixmap(clip=clip, dpi=220)
                diagram_file = DIAGRAM_OUT_DIR / f"{uid}.png"
                pix.save(str(diagram_file))

            extracted.append(
                {
                    "qno": qno,
                    "question_uid": uid,
                    "subject_hint": subj,
                    "raw_text": raw_text,
                    "diagram_path": str(diagram_file) if diagram_file else None,
                    "page": page_idx + 1,
                }
            )

    doc.close()
    return extracted


def build_structuring_prompt(
    item: Dict[str, Any],
    syllabus_by_subject: Dict[str, List[Dict[str, str]]],
    key_answer: Optional[str],
    retry_reason: Optional[str] = None,
) -> str:
    sub = item["subject_hint"]
    allowed_chapters = syllabus_by_subject.get(sub, [])
    chapter_list_str = "\n".join(f'- "{c["slug"]}": {c["title"]}' for c in allowed_chapters)
    key_clause = (
        f"OFFICIAL PARSED ANSWER KEY FOR THIS QUESTION: {key_answer} (YOU MUST MATCH THIS EXACT ANSWER)."
        if key_answer
        else "No external answer key row was found; solve carefully and verify your final answer."
    )
    retry_clause = f"\nPREVIOUS ATTEMPT REJECTED BECAUSE: {retry_reason}. FIX THIS STRICTLY." if retry_reason else ""

    return f"""You are a JEE Main exam structurer. Return ONLY valid JSON (no markdown fences).
Subject hint: {sub}
{key_clause}
{retry_clause}

ALLOWED CHAPTER SLUGS FOR {sub.upper()} (MUST pick exact slug from this list):
{chapter_list_str}

RAW EXTRACTED QUESTION TEXT:
\"\"\"
{item["raw_text"]}
\"\"\"

Return strict JSON object with these exact keys:
{{
  "subject": "physics" | "chemistry" | "mathematics",
  "chapter_slug": "<exact slug from allowed list>",
  "topic": "<concise subtopic name>",
  "difficulty": "easy" | "medium" | "hard",
  "question_type": "mcq" | "numerical",
  "question_latex": "<clean question text with proper KaTeX $...$ math>",
  "options": [{{"key":"A","text":"..."}}, {{"key":"B","text":"..."}}, {{"key":"C","text":"..."}}, {{"key":"D","text":"..."}}] (empty array [] if numerical),
  "correct_answer": "<A|B|C|D for mcq, or exact number string for numerical>",
  "solution_latex": "<clear step-by-step JEE solution using KaTeX $...$>"
}}"""


def parse_json_loose(raw: str) -> Dict[str, Any]:
    cleaned = raw.strip()
    cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
    cleaned = re.sub(r"\s*```$", "", cleaned)
    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start != -1 and end != -1:
        cleaned = cleaned[start : end + 1]
    return json.loads(cleaned)


def call_groq(prompt: str) -> Optional[Dict[str, Any]]:
    if not GROQ_API_KEY:
        return None
    resp = requests.post(
        "https://api.groq.com/openai/v1/chat/completions",
        headers={"Authorization": f"Bearer {GROQ_API_KEY}", "Content-Type": "application/json"},
        json={
            "model": "llama-3.3-70b-versatile",
            "temperature": 0.1,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": "Output valid JSON only."},
                {"role": "user", "content": prompt},
            ],
        },
        timeout=45,
    )
    if resp.status_code == 429:
        return None
    resp.raise_for_status()
    content = resp.json()["choices"][0]["message"]["content"]
    return parse_json_loose(content)


def call_openrouter(prompt: str) -> Optional[Dict[str, Any]]:
    if not OPENROUTER_API_KEY:
        return None
    for model in OPENROUTER_FREE_MODELS:
        try:
            resp = requests.post(
                "https://openrouter.ai/api/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {OPENROUTER_API_KEY}",
                    "Content-Type": "application/json",
                    "HTTP-Referer": "https://virtusjee.vercel.app",
                    "X-Title": "Virtus PYQ Machine",
                },
                json={
                    "model": model,
                    "temperature": 0.1,
                    "messages": [
                        {"role": "system", "content": "Output valid JSON only without markdown fences."},
                        {"role": "user", "content": prompt},
                    ],
                },
                timeout=60,
            )
            if resp.status_code in (429, 502, 503):
                continue
            resp.raise_for_status()
            content = resp.json()["choices"][0]["message"]["content"]
            return parse_json_loose(content)
        except Exception:
            continue
    return None


def call_gemini_diagram_verify(prompt: str, diagram_path: str) -> Optional[Dict[str, Any]]:
    """Fallback 2: strictly used only when a cropped diagram requires multimodal verification."""
    if not GEMINI_API_KEY or not diagram_path or not Path(diagram_path).exists():
        return None
    img_b64 = base64.b64encode(Path(diagram_path).read_bytes()).decode("ascii")
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={GEMINI_API_KEY}"
    resp = requests.post(
        url,
        json={
            "contents": [
                {
                    "parts": [
                        {"text": prompt},
                        {"inline_data": {"mime_type": "image/png", "data": img_b64}},
                    ]
                }
            ],
            "generationConfig": {"temperature": 0.1, "responseMimeType": "application/json"},
        },
        timeout=60,
    )
    if resp.status_code != 200:
        return None
    text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
    return parse_json_loose(text)


def route_ai_structuring(prompt: str, diagram_path: Optional[str]) -> Optional[Dict[str, Any]]:
    # Primary: Groq
    try:
        res = call_groq(prompt)
        if res:
            return res
    except Exception:
        pass
    # Fallback 1: OpenRouter Free Tier
    res = call_openrouter(prompt)
    if res:
        return res
    # Fallback 2: Gemini Flash strictly for diagram verification
    if diagram_path:
        try:
            return call_gemini_diagram_verify(prompt, diagram_path)
        except Exception:
            return None
    return None


def validate_record(
    structured: Dict[str, Any],
    syllabus_by_slug: Dict[str, Dict[str, Any]],
    key_answer: Optional[str],
) -> Tuple[bool, str]:
    slug = str(structured.get("chapter_slug", "")).strip()
    if slug not in syllabus_by_slug:
        return False, f"chapter_slug '{slug}' not found in master_syllabus.json"

    q_text = str(structured.get("question_latex", "")).strip()
    if len(q_text) < 12:
        return False, "question_latex is too short or empty"

    q_type = str(structured.get("question_type", "mcq")).lower()
    if q_type not in ("mcq", "numerical"):
        return False, f"Invalid question_type '{q_type}'"

    ans = normalize_answer(str(structured.get("correct_answer", "")))
    if not ans:
        return False, "Missing correct_answer"

    if key_answer:
        # Map 1/2/3/4 -> A/B/C/D for MCQ key alignment
        norm_key = key_answer
        if q_type == "mcq" and norm_key in ("1", "2", "3", "4"):
            norm_key = {"1": "A", "2": "B", "3": "C", "4": "D"}[norm_key]
        if ans != norm_key:
            return False, f"Answer '{ans}' conflicts with parsed PDF answer key '{norm_key}'"

    if q_type == "mcq":
        opts = structured.get("options")
        if not isinstance(opts, list) or len(opts) < 4:
            return False, "MCQ must have 4 options"

    return True, "OK"


def upload_diagram_to_supabase(diagram_path: str, uid: str) -> Optional[str]:
    if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
        return None
    obj_path = f"jee-main/{uid}.png"
    url = f"{SUPABASE_URL}/storage/v1/object/pyq-diagrams/{obj_path}"
    data = Path(diagram_path).read_bytes()
    resp = requests.post(
        url,
        headers={
            "Authorization": f"Bearer {SUPABASE_SERVICE_KEY}",
            "apikey": SUPABASE_SERVICE_KEY,
            "Content-Type": "image/png",
            "x-upsert": "true",
        },
        data=data,
        timeout=30,
    )
    if resp.status_code in (200, 201):
        return f"{SUPABASE_URL}/storage/v1/object/public/pyq-diagrams/{obj_path}"
    return None


def upsert_pyq_to_supabase(payload: Dict[str, Any]) -> bool:
    if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
        raise RuntimeError("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local")
    url = f"{SUPABASE_URL}/rest/v1/pyq_questions?on_conflict=question_uid"
    resp = requests.post(
        url,
        headers={
            "Authorization": f"Bearer {SUPABASE_SERVICE_KEY}",
            "apikey": SUPABASE_SERVICE_KEY,
            "Content-Type": "application/json",
            "Prefer": "resolution=merge-duplicates,return=minimal",
        },
        json=[payload],
        timeout=30,
    )
    return resp.status_code in (200, 201, 204)


def process_pdf(
    pdf_path: Path,
    syllabus_by_slug: Dict[str, Dict[str, Any]],
    syllabus_by_subject: Dict[str, List[Dict[str, str]]],
    dry_run: bool = False,
) -> Tuple[int, int]:
    doc_preview = fitz.open(str(pdf_path))
    first_text = doc_preview[0].get_text("text") if len(doc_preview) > 0 else ""
    doc_preview.close()

    year, shift = infer_meta_from_pdf(pdf_path, first_text)
    ans_key = extract_answer_key_deterministic(pdf_path)
    items = extract_questions_and_diagrams(pdf_path, year, shift)
    print(f"\n[PDF] {pdf_path.name} -> Year={year}, Shift='{shift}', KeyRows={len(ans_key)}, ExtractedQs={len(items)}")

    ok_count = 0
    fail_count = 0

    for item in items:
        key_ans = ans_key.get(item["qno"])
        retry_reason: Optional[str] = None
        validated: Optional[Dict[str, Any]] = None

        for attempt in range(1, 4):
            prompt = build_structuring_prompt(item, syllabus_by_subject, key_ans, retry_reason)
            structured = route_ai_structuring(prompt, item["diagram_path"])
            if not structured:
                retry_reason = "All AI providers returned empty/rate-limited response"
                time.sleep(2 * attempt)
                continue
            valid, msg = validate_record(structured, syllabus_by_slug, key_ans)
            if valid:
                validated = structured
                break
            retry_reason = msg
            time.sleep(0.8)

        if not validated:
            fail_count += 1
            with REJECTED_LOG.open("a", encoding="utf-8") as lf:
                lf.write(json.dumps({"pdf": pdf_path.name, "qno": item["qno"], "reason": retry_reason}) + "\n")
            print(f"  [REJECTED] Q{item['qno']}: {retry_reason}")
            continue

        ch_meta = syllabus_by_slug[validated["chapter_slug"]]
        diagram_url: Optional[str] = None
        if item["diagram_path"] and not dry_run:
            diagram_url = upload_diagram_to_supabase(item["diagram_path"], item["question_uid"])

        record = {
            "question_uid": item["question_uid"],
            "exam_slug": "jee-main",
            "year": year,
            "shift": shift,
            "subject": ch_meta["subject"],
            "chapter_slug": ch_meta["slug"],
            "chapter_title": ch_meta["title"],
            "topic": str(validated.get("topic", "General"))[:120],
            "difficulty": validated.get("difficulty", "medium")
            if validated.get("difficulty") in ("easy", "medium", "hard")
            else "medium",
            "question_type": validated["question_type"],
            "question_latex": validated["question_latex"],
            "options": validated.get("options", []) if validated["question_type"] == "mcq" else [],
            "correct_answer": normalize_answer(str(validated["correct_answer"])),
            "solution_latex": str(validated.get("solution_latex", "")),
            "diagram_url": diagram_url,
            "source_pdf": pdf_path.name,
            "verified": True,
        }

        if dry_run:
            ok_count += 1
            print(f"  [DRY-RUN OK] Q{item['qno']} -> {record['chapter_slug']} ({record['correct_answer']})")
        else:
            if upsert_pyq_to_supabase(record):
                ok_count += 1
                print(f"  [SYNCED] Q{item['qno']} -> {record['chapter_slug']} | Ans={record['correct_answer']}")
            else:
                fail_count += 1
                print(f"  [DB ERR] Q{item['qno']} failed Supabase upsert")

    return ok_count, fail_count


def main() -> None:
    parser = argparse.ArgumentParser(description="Virtus Tier-1 Hybrid PYQ Machine")
    parser.add_argument("--input", default=str(SCRIPT_DIR / "pdfs"), help="Folder containing JEE Main PDFs")
    parser.add_argument("--dry-run", action="store_true", help="Validate without pushing to Supabase")
    args = parser.parse_args()

    syllabus_by_slug, syllabus_by_subject = load_master_syllabus()
    pdf_folder = Path(args.input)
    pdfs = sorted(pdf_folder.glob("*.pdf"))
    if not pdfs:
        print(f"No PDFs found in {pdf_folder}. Drop your JEE Main PDFs there and re-run.")
        return

    total_ok, total_fail = 0, 0
    for pdf in pdfs:
        ok, fail = process_pdf(pdf, syllabus_by_slug, syllabus_by_subject, dry_run=args.dry_run)
        total_ok += ok
        total_fail += fail
    print(f"\n=== PYQ MACHINE COMPLETE === Synced: {total_ok} | Rejected: {total_fail}")


if __name__ == "__main__":
    main()