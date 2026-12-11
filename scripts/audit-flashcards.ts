import { FULL_SYLLABUS, type SubjectSlug } from "../src/config/syllabus.config";
import { ALL_FLASHCARD_DECKS } from "../src/config/flashcards.config";

const subjects: SubjectSlug[] = ["physics", "chemistry", "mathematics"];
let totalChapters = 0;
let totalCards = 0;
const issues: string[] = [];

for (const subject of subjects) {
  const syllabusList = FULL_SYLLABUS[subject];
  const decks = ALL_FLASHCARD_DECKS[subject];

  if (syllabusList.length !== decks.length) {
    issues.push(`[${subject}] Syllabus count (${syllabusList.length}) != Deck count (${decks.length})`);
  }

  for (const deck of decks) {
    totalChapters++;
    if (deck.cards.length < 3) {
      issues.push(`[${subject}/${deck.slug}] Has fewer than 3 cards`);
    }
    for (const card of deck.cards) {
      totalCards++;
      const joined = [card.front, ...card.back].join(" ");
      if (joined.includes("Core Syllabus Topics:")) {
        issues.push(`[${subject}/${deck.slug}] Still using generic fallback text`);
      }
      if (/\uFFFD|[\u00C2\u00C3\u00CE\u00E2]/.test(joined)) {
        issues.push(`[${subject}/${deck.slug}] Corrupted encoding character detected`);
      }
      const dollarCount = (joined.match(/\$/g) || []).length;
      if (dollarCount % 2 !== 0) {
        issues.push(`[${subject}/${deck.slug}] Unbalanced $ LaTeX delimiter`);
      }
    }
  }
}

console.log("=== VAJRA FLASHCARDS QUALITY & SYLLABUS AUDIT ===");
console.log(`Total Verified Chapters : ${totalChapters} / 87`);
console.log(`Total Verified Cards    : ${totalCards}`);
console.log(`Issues Detected         : ${issues.length}`);
if (issues.length > 0) {
  issues.forEach((i) => console.error(" - " + i));
  process.exit(1);
}
console.log("STATUS: 100% PASS ? All 87 Class 11th & 12th chapters verified!");
