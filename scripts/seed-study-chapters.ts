import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();
import { createClient } from "@supabase/supabase-js";
import { FULL_SYLLABUS } from "../src/config/syllabus.config";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } }
);

const NCERT_MAP: Record<string, { part: string; url: string | null }> = {
  // Physics 11 Part 1
  "units-and-measurements": { part: "Class 11 Physics Part I (Ch. 1)", url: "https://ncert.nic.in/textbook/pdf/keph101.pdf#page=1" },
  "motion-in-a-straight-line": { part: "Class 11 Physics Part I (Ch. 2)", url: "https://ncert.nic.in/textbook/pdf/keph102.pdf#page=1" },
  "motion-in-a-plane": { part: "Class 11 Physics Part I (Ch. 3)", url: "https://ncert.nic.in/textbook/pdf/keph103.pdf#page=1" },
  "laws-of-motion": { part: "Class 11 Physics Part I (Ch. 4)", url: "https://ncert.nic.in/textbook/pdf/keph104.pdf#page=1" },
  "work-energy-and-power": { part: "Class 11 Physics Part I (Ch. 5)", url: "https://ncert.nic.in/textbook/pdf/keph105.pdf#page=1" },
  "center-of-mass-and-collisions": { part: "Class 11 Physics Part I (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/keph106.pdf#page=1" },
  "rotational-motion": { part: "Class 11 Physics Part I (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/keph106.pdf#page=1" },
  "gravitation": { part: "Class 11 Physics Part I (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/keph107.pdf#page=1" },
  // Physics 11 Part 2
  "mechanical-properties-of-solids": { part: "Class 11 Physics Part II (Ch. 8)", url: "https://ncert.nic.in/textbook/pdf/keph201.pdf#page=1" },
  "mechanical-properties-of-fluids": { part: "Class 11 Physics Part II (Ch. 9)", url: "https://ncert.nic.in/textbook/pdf/keph202.pdf#page=1" },
  "thermal-properties-of-matter": { part: "Class 11 Physics Part II (Ch. 10)", url: "https://ncert.nic.in/textbook/pdf/keph203.pdf#page=1" },
  "thermodynamics-physics": { part: "Class 11 Physics Part II (Ch. 11)", url: "https://ncert.nic.in/textbook/pdf/keph204.pdf#page=1" },
  "kinetic-theory-of-gases": { part: "Class 11 Physics Part II (Ch. 12)", url: "https://ncert.nic.in/textbook/pdf/keph205.pdf#page=1" },
  "oscillations": { part: "Class 11 Physics Part II (Ch. 13)", url: "https://ncert.nic.in/textbook/pdf/keph206.pdf#page=1" },
  "waves": { part: "Class 11 Physics Part II (Ch. 14)", url: "https://ncert.nic.in/textbook/pdf/keph207.pdf#page=1" },
  // Physics 12 Part 1
  "electric-charges-and-fields": { part: "Class 12 Physics Part I (Ch. 1)", url: "https://ncert.nic.in/textbook/pdf/leph101.pdf#page=1" },
  "electrostatic-potential-and-capacitance": { part: "Class 12 Physics Part I (Ch. 2)", url: "https://ncert.nic.in/textbook/pdf/leph102.pdf#page=1" },
  "current-electricity": { part: "Class 12 Physics Part I (Ch. 3)", url: "https://ncert.nic.in/textbook/pdf/leph103.pdf#page=1" },
  "moving-charges-and-magnetism": { part: "Class 12 Physics Part I (Ch. 4)", url: "https://ncert.nic.in/textbook/pdf/leph104.pdf#page=1" },
  "magnetism-and-matter": { part: "Class 12 Physics Part I (Ch. 5)", url: "https://ncert.nic.in/textbook/pdf/leph105.pdf#page=1" },
  "electromagnetic-induction": { part: "Class 12 Physics Part I (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/leph106.pdf#page=1" },
  "alternating-current": { part: "Class 12 Physics Part I (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/leph107.pdf#page=1" },
  "electromagnetic-waves": { part: "Class 12 Physics Part I (Ch. 8)", url: "https://ncert.nic.in/textbook/pdf/leph108.pdf#page=1" },
  // Physics 12 Part 2
  "ray-optics-and-optical-instruments": { part: "Class 12 Physics Part II (Ch. 9)", url: "https://ncert.nic.in/textbook/pdf/leph201.pdf#page=1" },
  "wave-optics": { part: "Class 12 Physics Part II (Ch. 10)", url: "https://ncert.nic.in/textbook/pdf/leph202.pdf#page=1" },
  "dual-nature-of-radiation-and-matter": { part: "Class 12 Physics Part II (Ch. 11)", url: "https://ncert.nic.in/textbook/pdf/leph203.pdf#page=1" },
  "atoms": { part: "Class 12 Physics Part II (Ch. 12)", url: "https://ncert.nic.in/textbook/pdf/leph204.pdf#page=1" },
  "nuclei": { part: "Class 12 Physics Part II (Ch. 13)", url: "https://ncert.nic.in/textbook/pdf/leph205.pdf#page=1" },
  "semiconductor-electronics": { part: "Class 12 Physics Part II (Ch. 14)", url: "https://ncert.nic.in/textbook/pdf/leph206.pdf#page=1" },

  // Chemistry 11
  "some-basic-concepts-of-chemistry": { part: "Class 11 Chemistry Part I (Ch. 1)", url: "https://ncert.nic.in/textbook/pdf/kech101.pdf#page=1" },
  "structure-of-atom": { part: "Class 11 Chemistry Part I (Ch. 2)", url: "https://ncert.nic.in/textbook/pdf/kech102.pdf#page=1" },
  "classification-of-elements-and-periodicity": { part: "Class 11 Chemistry Part I (Ch. 3)", url: "https://ncert.nic.in/textbook/pdf/kech103.pdf#page=1" },
  "chemical-bonding-and-molecular-structure": { part: "Class 11 Chemistry Part I (Ch. 4)", url: "https://ncert.nic.in/textbook/pdf/kech104.pdf#page=1" },
  "chemical-thermodynamics": { part: "Class 11 Chemistry Part I (Ch. 5)", url: "https://ncert.nic.in/textbook/pdf/kech105.pdf#page=1" },
  "equilibrium": { part: "Class 11 Chemistry Part I (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/kech106.pdf#page=1" },
  "redox-reactions": { part: "Class 11 Chemistry Part II (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/kech201.pdf#page=1" },
  "organic-chemistry-basic-principles": { part: "Class 11 Chemistry Part II (Ch. 8)", url: "https://ncert.nic.in/textbook/pdf/kech202.pdf#page=1" },
  "hydrocarbons": { part: "Class 11 Chemistry Part II (Ch. 9)", url: "https://ncert.nic.in/textbook/pdf/kech203.pdf#page=1" },
  "p-block-elements-11": { part: "Class 11 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?kech2=0-3" },
  "states-of-matter": { part: "Class 11 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?kech1=0-6" },
  "hydrogen": { part: "Class 11 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?kech2=0-3" },
  "s-block-elements": { part: "Class 11 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?kech2=0-3" },
  "environmental-chemistry": { part: "Class 11 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?kech2=0-3" },
  // Chemistry 12
  "solutions": { part: "Class 12 Chemistry Part I (Ch. 1)", url: "https://ncert.nic.in/textbook/pdf/lech101.pdf#page=1" },
  "electrochemistry": { part: "Class 12 Chemistry Part I (Ch. 2)", url: "https://ncert.nic.in/textbook/pdf/lech102.pdf#page=1" },
  "chemical-kinetics": { part: "Class 12 Chemistry Part I (Ch. 3)", url: "https://ncert.nic.in/textbook/pdf/lech103.pdf#page=1" },
  "d-and-f-block-elements": { part: "Class 12 Chemistry Part I (Ch. 4)", url: "https://ncert.nic.in/textbook/pdf/lech104.pdf#page=1" },
  "coordination-compounds": { part: "Class 12 Chemistry Part I (Ch. 5)", url: "https://ncert.nic.in/textbook/pdf/lech105.pdf#page=1" },
  "haloalkanes-and-haloarenes": { part: "Class 12 Chemistry Part II (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/lech201.pdf#page=1" },
  "alcohols-phenols-and-ethers": { part: "Class 12 Chemistry Part II (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/lech202.pdf#page=1" },
  "aldehydes-ketones-and-carboxylic-acids": { part: "Class 12 Chemistry Part II (Ch. 8)", url: "https://ncert.nic.in/textbook/pdf/lech203.pdf#page=1" },
  "amines": { part: "Class 12 Chemistry Part II (Ch. 9)", url: "https://ncert.nic.in/textbook/pdf/lech204.pdf#page=1" },
  "biomolecules": { part: "Class 12 Chemistry Part II (Ch. 10)", url: "https://ncert.nic.in/textbook/pdf/lech205.pdf#page=1" },
  "principles-related-to-practical-chemistry": { part: "Class 12 Chemistry Lab Manual", url: "https://ncert.nic.in/pdf/publication/sciencelaboratorymanuals/classXII/chemistry/lelm101.pdf#page=1" },
  "p-block-elements-12": { part: "Class 12 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?lech1=0-5" },
  "solid-state": { part: "Class 12 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?lech1=0-5" },
  "surface-chemistry": { part: "Class 12 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?lech1=0-5" },
  "metallurgy": { part: "Class 12 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?lech1=0-5" },
  "polymers-and-everyday-life": { part: "Class 12 Chemistry (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?lech2=0-5" },

  // Mathematics 11
  "sets-relations-and-functions": { part: "Class 11 Mathematics (Ch. 1 & 2)", url: "https://ncert.nic.in/textbook/pdf/kemh101.pdf#page=1" },
  "trigonometric-functions": { part: "Class 11 Mathematics (Ch. 3)", url: "https://ncert.nic.in/textbook/pdf/kemh103.pdf#page=1" },
  "complex-numbers-and-quadratic-equations": { part: "Class 11 Mathematics (Ch. 4)", url: "https://ncert.nic.in/textbook/pdf/kemh104.pdf#page=1" },
  "linear-inequalities": { part: "Class 11 Mathematics (Ch. 5)", url: "https://ncert.nic.in/textbook/pdf/kemh105.pdf#page=1" },
  "permutations-and-combinations": { part: "Class 11 Mathematics (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/kemh106.pdf#page=1" },
  "binomial-theorem": { part: "Class 11 Mathematics (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/kemh107.pdf#page=1" },
  "sequences-and-series": { part: "Class 11 Mathematics (Ch. 8)", url: "https://ncert.nic.in/textbook/pdf/kemh108.pdf#page=1" },
  "straight-lines": { part: "Class 11 Mathematics (Ch. 9)", url: "https://ncert.nic.in/textbook/pdf/kemh109.pdf#page=1" },
  "circles": { part: "Class 11 Mathematics (Ch. 10)", url: "https://ncert.nic.in/textbook/pdf/kemh110.pdf#page=1" },
  "conic-sections": { part: "Class 11 Mathematics (Ch. 10)", url: "https://ncert.nic.in/textbook/pdf/kemh110.pdf#page=1" },
  "introduction-to-3d-geometry": { part: "Class 11 Mathematics (Ch. 11)", url: "https://ncert.nic.in/textbook/pdf/kemh111.pdf#page=1" },
  "limits-and-derivatives": { part: "Class 11 Mathematics (Ch. 12)", url: "https://ncert.nic.in/textbook/pdf/kemh112.pdf#page=1" },
  "statistics": { part: "Class 11 Mathematics (Ch. 13)", url: "https://ncert.nic.in/textbook/pdf/kemh113.pdf#page=1" },
  "probability-11": { part: "Class 11 Mathematics (Ch. 14)", url: "https://ncert.nic.in/textbook/pdf/kemh114.pdf#page=1" },
  "mathematical-reasoning": { part: "Class 11 Mathematics (Rationalised / JEE Archive)", url: "https://ncert.nic.in/textbook.php?kemh1=0-14" },
  // Mathematics 12
  "relations-and-functions-12": { part: "Class 12 Mathematics Part I (Ch. 1)", url: "https://ncert.nic.in/textbook/pdf/lemh101.pdf#page=1" },
  "inverse-trigonometric-functions": { part: "Class 12 Mathematics Part I (Ch. 2)", url: "https://ncert.nic.in/textbook/pdf/lemh102.pdf#page=1" },
  "matrices": { part: "Class 12 Mathematics Part I (Ch. 3)", url: "https://ncert.nic.in/textbook/pdf/lemh103.pdf#page=1" },
  "determinants": { part: "Class 12 Mathematics Part I (Ch. 4)", url: "https://ncert.nic.in/textbook/pdf/lemh104.pdf#page=1" },
  "continuity-and-differentiability": { part: "Class 12 Mathematics Part I (Ch. 5)", url: "https://ncert.nic.in/textbook/pdf/lemh105.pdf#page=1" },
  "application-of-derivatives": { part: "Class 12 Mathematics Part I (Ch. 6)", url: "https://ncert.nic.in/textbook/pdf/lemh106.pdf#page=1" },
  "indefinite-integrals": { part: "Class 12 Mathematics Part II (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/lemh201.pdf#page=1" },
  "definite-integrals": { part: "Class 12 Mathematics Part II (Ch. 7)", url: "https://ncert.nic.in/textbook/pdf/lemh201.pdf#page=1" },
  "application-of-integrals": { part: "Class 12 Mathematics Part II (Ch. 8)", url: "https://ncert.nic.in/textbook/pdf/lemh202.pdf#page=1" },
  "differential-equations": { part: "Class 12 Mathematics Part II (Ch. 9)", url: "https://ncert.nic.in/textbook/pdf/lemh203.pdf#page=1" },
  "vector-algebra": { part: "Class 12 Mathematics Part II (Ch. 10)", url: "https://ncert.nic.in/textbook/pdf/lemh204.pdf#page=1" },
  "three-dimensional-geometry": { part: "Class 12 Mathematics Part II (Ch. 11)", url: "https://ncert.nic.in/textbook/pdf/lemh205.pdf#page=1" },
  "probability-12": { part: "Class 12 Mathematics Part II (Ch. 13)", url: "https://ncert.nic.in/textbook/pdf/lemh207.pdf#page=1" },
};

function computeRating(weightagePct: number): { star: number; tag: "High" | "Medium" | "Low" } {
  if (weightagePct >= 5.0) return { star: 5.0, tag: "High" };
  if (weightagePct >= 4.0) return { star: 4.8, tag: "High" };
  if (weightagePct >= 3.0) return { star: 4.4, tag: "Medium" };
  if (weightagePct >= 2.0) return { star: 4.0, tag: "Medium" };
  return { star: 3.5, tag: "Low" };
}

async function run() {
  const rows: any[] = [];
  for (const subject of ["physics", "chemistry", "mathematics"] as const) {
    const list = FULL_SYLLABUS[subject] as any[];
    let idx11 = 0;
    let idx12 = 0;
    for (const ch of list) {
      const cls = String(ch.class_level).includes("12") ? 12 : 11;
      const chapNum = cls === 11 ? ++idx11 : ++idx12;
      const { star, tag } = computeRating(Number(ch.weightage_pct ?? 2.5));
      const ncert = NCERT_MAP[ch.slug] ?? { part: `Class ${cls} NCERT`, url: "https://ncert.nic.in/textbook.php" };
      rows.push({
        slug: ch.slug,
        subject,
        class_level: cls,
        chapter_number: chapNum,
        title: ch.name,
        star_rating: star,
        weightage_tag: tag,
        ncert_book_part: ncert.part,
        ncert_pdf_url: ncert.url,
      });
    }
  }

  const { data, error } = await supabase
    .from("study_chapters")
    .upsert(rows, { onConflict: "slug" })
    .select("slug, subject, class_level");

  if (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
  console.log(`Seeded ${data.length} chapters into study_chapters.`);
  const topicCounts = (["physics", "chemistry", "mathematics"] as const).map((s) => {
    const arr = FULL_SYLLABUS[s] as any[];
    const totalTopics = arr.reduce((a, c) => a + (Array.isArray(c.topics) ? c.topics.length : 0), 0);
    return `${s}: ${arr.length} chapters, ${totalTopics} syllabus topics`;
  });
  console.log(topicCounts.join(" | "));
  console.log("AI keys present:", Object.keys(process.env).filter((k) => /GEMINI|GOOGLE_AI|OPENAI/i.test(k)).join(", ") || "NONE");
}

run();