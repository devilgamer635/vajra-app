"use client";

import React, { useMemo, useState } from "react";
import { BookOpenCheck, CheckCircle2, Flame, RotateCcw, XCircle } from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface NcertDrillItem {
  id: string;
  subject: "Inorganic Chemistry" | "Organic Chemistry" | "Modern Physics";
  kind: "Statement-Based" | "Assertion-Reason" | "Exception Hunter";
  chapter: string;
  prompt: string;
  options: [string, string, string, string];
  answerIndex: number;
  ncertRef: string;
  explanation: string;
}

const NCERT_DRILLS: NcertDrillItem[] = [
  { id: "nc1", subject: "Inorganic Chemistry", kind: "Exception Hunter", chapter: "d- and f-Block Elements", prompt: "Which 3d-series transition metal has a POSITIVE standard electrode potential $E^\\circ(M^{2+}/M)$?", options: ["Titanium (Ti)", "Manganese (Mn)", "Copper (Cu)", "Zinc (Zn)"], answerIndex: 2, ncertRef: "NCERT Class 12 Part I - Unit 4", explanation: "Copper has $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\text{ V}$ because its high atomization and ionization enthalpy are not balanced by its hydration enthalpy." },
  { id: "nc2", subject: "Inorganic Chemistry", kind: "Statement-Based", chapter: "Periodicity", prompt: "Statement I: Electron gain enthalpy of Cl is more negative than F. Statement II: Added electron in F enters compact 2p subshell with strong inter-electronic repulsion.", options: ["Both I & II are true, II explains I", "Both I & II are true, II does not explain I", "I is true, II is false", "Both I & II are false"], answerIndex: 0, ncertRef: "NCERT Class 11 Part I - Unit 3", explanation: "Exact NCERT line: F has a smaller 2p orbital causing significant electron-electron repulsion compared to 3p in Cl." },
  { id: "nc3", subject: "Inorganic Chemistry", kind: "Exception Hunter", chapter: "Chemical Bonding", prompt: "According to VSEPR theory in NCERT, what is the exact shape of $\\text{XeF}_4$ and the number of lone pairs on Xe?", options: ["Tetrahedral, 0 LP", "Square planar, 2 LP", "See-saw, 1 LP", "Square pyramidal, 1 LP"], answerIndex: 1, ncertRef: "NCERT Class 11 - Table 4.7", explanation: "$\\text{XeF}_4$ has 4 bond pairs + 2 lone pairs (octahedral electron geometry), placing lone pairs opposite each other to give a square planar shape." },
  { id: "nc4", subject: "Inorganic Chemistry", kind: "Assertion-Reason", chapter: "Coordination Compounds", prompt: "Assertion: $[\\text{Ni(CN)}_4]^{2-}$ is square planar and diamagnetic, whereas $[\\text{NiCl}_4]^{2-}$ is tetrahedral and paramagnetic. Reason: $\\text{CN}^-$ is a strong field ligand causing pairing of 3d electrons in $\\text{Ni}^{2+}$.", options: ["Both A & R true, R explains A", "Both A & R true, R does not explain A", "A true, R false", "A false, R true"], answerIndex: 0, ncertRef: "NCERT Class 12 - Unit 5", explanation: "$\\text{Ni}^{2+}$ is $d^8$. Strong field $\\text{CN}^-$ pairs electrons giving $dsp^2$ (square planar, 0 unpaired electrons), while weak field $\\text{Cl}^-$ gives $sp^3$ (2 unpaired electrons)." },
  { id: "nc5", subject: "Inorganic Chemistry", kind: "Exception Hunter", chapter: "d- and f-Block Elements", prompt: "Which lanthanoid ion is highlighted in NCERT as a strong oxidising agent in aqueous solution, reverting to the +3 state?", options: ["$\\text{Eu}^{2+}$", "$\\text{Yb}^{2+}$", "$\\text{Ce}^{4+}$", "$\\text{La}^{3+}$"], answerIndex: 2, ncertRef: "NCERT Class 12 - Unit 4", explanation: "$\\text{Ce}^{4+}$ has $E^\\circ(\\text{Ce}^{4+}/\\text{Ce}^{3+}) = +1.74\\text{ V}$, making it a strong oxidising agent, whereas $\\text{Eu}^{2+}$ and $\\text{Yb}^{2+}$ are strong reducing agents." },
  { id: "nc6", subject: "Inorganic Chemistry", kind: "Statement-Based", chapter: "Periodicity", prompt: "Statement I: First ionization enthalpy of Nitrogen is greater than Oxygen. Statement II: Nitrogen has a half-filled $2p^3$ configuration with extra exchange stability.", options: ["Both I & II are true", "Both I & II are false", "I is true, II is false", "I is false, II is true"], answerIndex: 0, ncertRef: "NCERT Class 11 - Unit 3", explanation: "In Oxygen ($2p^4$), two electrons share one 2p orbital, increasing repulsion and lowering $IE_1$ below Nitrogen." },
  { id: "nc7", subject: "Organic Chemistry", kind: "Statement-Based", chapter: "Aldehydes, Ketones & Carboxylic Acids", prompt: "Which reagent selectively oxidises an aldehyde to carboxylate WITHOUT affecting a $C=C$ double bond and forms a silver mirror?", options: ["$\\text{KMnO}_4 / \\text{H}^+$", "Tollens reagent $[\\text{Ag(NH}_3)_2]^+$", "Lucas reagent", "$\\text{NaBH}_4$"], answerIndex: 1, ncertRef: "NCERT Class 12 Part II - Unit 8", explanation: "Ammoniacal silver nitrate (Tollens reagent) is a mild oxidising agent selective for aldehydes." },
  { id: "nc8", subject: "Organic Chemistry", kind: "Exception Hunter", chapter: "Amines", prompt: "In AQUEOUS solution, what is the NCERT order of basic strength for methyl-substituted amines?", options: ["$3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$", "$2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$", "$2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$", "$1^\\circ > 2^\\circ > 3^\\circ > \\text{NH}_3$"], answerIndex: 1, ncertRef: "NCERT Class 12 Part II - Unit 9", explanation: "Classic JEE trap! For methyl amines in water: $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (213). For ethyl amines in water: $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (231)." },
  { id: "nc9", subject: "Organic Chemistry", kind: "Assertion-Reason", chapter: "Amines", prompt: "Assertion: Aniline does NOT undergo Friedel-Crafts alkylation or acylation. Reason: Aniline forms a salt with Lewis acid $\\text{AlCl}_3$, making nitrogen positively charged and strongly deactivating.", options: ["Both A & R true, R explains A", "Both A & R true, R does not explain A", "A true, R false", "A false, R true"], answerIndex: 0, ncertRef: "NCERT Class 12 Part II - Unit 9", explanation: "The $-\\text{NH}_2$ group complexes with $\\text{AlCl}_3$ to form $-\\text{NH}_2^+\\text{AlCl}_3^-$, strongly deactivating the benzene ring." },
  { id: "nc10", subject: "Organic Chemistry", kind: "Exception Hunter", chapter: "Biomolecules", prompt: "Which disaccharide in NCERT is a NON-REDUCING sugar because both its anomeric carbons are locked in a glycosidic bond?", options: ["Maltose", "Lactose", "Sucrose", "Cellobiose"], answerIndex: 2, ncertRef: "NCERT Class 12 Part II - Unit 10", explanation: "Sucrose links C1 of $\\alpha$-D-glucose to C2 of $\\beta$-D-fructose, leaving no free hemiacetal group." },
  { id: "nc11", subject: "Organic Chemistry", kind: "Statement-Based", chapter: "Alcohols, Phenols & Ethers", prompt: "Reaction of phenol with $\\text{CHCl}_3 + \\text{aq. NaOH}$ followed by acidification (Reimer-Tiemann reaction) introduces which group at the ortho position?", options: ["$-\\text{COOH}$", "$-\\text{CHO}$", "$-\\text{CH}_2\\text{OH}$", "$-\\text{COCH}_3$"], answerIndex: 1, ncertRef: "NCERT Class 12 Part II - Unit 7", explanation: "Reimer-Tiemann yields salicylaldehyde via $:CCl_2$ electrophile, whereas Kolbe reaction introduces $-\\text{COOH}$." },
  { id: "nc12", subject: "Organic Chemistry", kind: "Exception Hunter", chapter: "Haloalkanes & Haloarenes", prompt: "In Williamson ether synthesis of tert-butyl methyl ether, which reactants produce the ether (avoiding elimination)?", options: ["tert-Butyl bromide + $\\text{CH}_3\\text{ONa}$", "$(\\text{CH}_3)_3\\text{C-ONa} + \\text{CH}_3\\text{Br}$", "tert-Butyl alcohol + $\\text{CH}_3\\text{Br}$", "$\\text{CH}_3\\text{OH} + (\\text{CH}_3)_3\\text{C-Br}$"], answerIndex: 1, ncertRef: "NCERT Class 12 Part II - Unit 7", explanation: "The alkyl halide MUST be $1^\\circ$ ($\\text{CH}_3\\text{Br}$) and the alkoxide $3^\\circ$. Using a $3^\\circ$ halide causes E2 elimination to isobutylene." },
  { id: "nc13", subject: "Modern Physics", kind: "Statement-Based", chapter: "Dual Nature of Radiation", prompt: "In the photoelectric effect, increasing the INTENSITY of incident light (above threshold frequency) increases:", options: ["Maximum kinetic energy of photoelectrons", "Stopping potential $V_0$", "Saturation photoelectric current", "Work function of the metal"], answerIndex: 2, ncertRef: "NCERT Class 12 Part II - Ch 11", explanation: "Intensity increases photon flux, increasing saturation current; $K_{\\max}$ and $V_0$ depend strictly on frequency." },
  { id: "nc14", subject: "Modern Physics", kind: "Assertion-Reason", chapter: "Nuclei", prompt: "Assertion: Nuclear density is practically independent of mass number $A$. Reason: Nuclear radius scales as $R = R_0 A^{1/3}$, so volume is directly proportional to $A$.", options: ["Both A & R true, R explains A", "Both A & R true, R does not explain A", "A true, R false", "A false, R true"], answerIndex: 0, ncertRef: "NCERT Class 12 Part II - Ch 13", explanation: "Density $\\rho \\propto A / (A^{1/3})^3 = \\text{constant} \\approx 2.3 \\times 10^{17}\\text{ kg/m}^3$." },
  { id: "nc15", subject: "Modern Physics", kind: "Exception Hunter", chapter: "Semiconductor Electronics", prompt: "For a Zener diode operating as a voltage regulator in NCERT, which biasing mode and region are used?", options: ["Forward bias - Knee region", "Reverse bias - Breakdown region", "Zero bias - Depletion region", "Forward bias - Saturation region"], answerIndex: 1, ncertRef: "NCERT Class 12 Part II - Ch 14", explanation: "Zener diodes are heavily doped and operated in reverse breakdown where voltage remains nearly constant across current swings." },
  { id: "nc16", subject: "Modern Physics", kind: "Statement-Based", chapter: "Atoms", prompt: "In Bohr model of the Hydrogen atom, the ratio of kinetic energy $K$ to potential energy $U$ of an electron in the $n$-th orbit is:", options: ["$1 : -2$", "$-1 : 2$", "$1 : 2$", "$2 : -1$"], answerIndex: 0, ncertRef: "NCERT Class 12 Part II - Ch 12", explanation: "$K = +e^2/(8\\pi\\varepsilon_0 r)$, $U = -e^2/(4\\pi\\varepsilon_0 r)$, and Total $E = -K = U/2$. Hence $K:U = 1:-2$." },
];

export function NcertActiveRecallDrill() {
  const [subject, setSubject] = useState<string>("All");
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});

  const deck = useMemo(
    () => (subject === "All" ? NCERT_DRILLS : NCERT_DRILLS.filter((d) => d.subject === subject)),
    [subject]
  );

  const current = deck[idx] ?? deck[0];
  const userPick = current ? picked[current.id] : undefined;
  const score = useMemo(
    () => NCERT_DRILLS.filter((d) => picked[d.id] === d.answerIndex).length,
    [picked]
  );
  const attempted = Object.keys(picked).length;

  const handlePick = (optIdx: number) => {
    if (!current || userPick !== undefined) return;
    setPicked((prev) => ({ ...prev, [current.id]: optIdx }));
    playVajraChime(optIdx === current.answerIndex ? "correct" : "wrong");
  };

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/95 p-5 shadow-xl space-y-4 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div className="flex items-center gap-2">
          <BookOpenCheck className="h-5 w-5 text-emerald-400" />
          <div>
            <h2 className="font-display text-base font-bold text-white">NCERT Line-by-Line Active Recall Drills</h2>
            <p className="text-[11px] text-slate-400">Statement-Based · Assertion-Reason · High-Yield JEE Exception Hunter</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 font-mono font-bold text-emerald-300">
            Score: {score}/{attempted || NCERT_DRILLS.length}
          </span>
          {attempted > 0 && (
            <button
              type="button"
              onClick={() => {
                setPicked({});
                setIdx(0);
              }}
              className="rounded-lg border border-slate-700 bg-[#070b17] p-1.5 text-slate-300 hover:text-white"
              title="Reset drill"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["All", "Inorganic Chemistry", "Organic Chemistry", "Modern Physics"].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => {
              setSubject(s);
              setIdx(0);
            }}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              subject === s
                ? "bg-sky-500 text-slate-950"
                : "border border-slate-800 bg-[#070b17] text-slate-300 hover:text-white"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {current && (
        <div className="rounded-2xl border border-slate-800 bg-[#070b17] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-md bg-indigo-500/15 px-2 py-0.5 font-bold text-indigo-300">{current.kind}</span>
              <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-semibold text-sky-300">{current.chapter}</span>
            </div>
            <span className="font-mono text-slate-400">
              Q {idx + 1} / {deck.length} · {current.ncertRef}
            </span>
          </div>

          <div className="text-sm sm:text-base font-semibold leading-relaxed text-white">
            <KaTeXRenderer text={current.prompt} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {current.options.map((opt, oi) => {
              const answered = userPick !== undefined;
              const isCorrect = oi === current.answerIndex;
              const isChosen = oi === userPick;
              let cls = "border-slate-800 bg-[#0b1122] text-slate-200 hover:border-sky-400/50";
              if (answered && isCorrect) cls = "border-emerald-400 bg-emerald-500/15 text-emerald-200 font-semibold";
              else if (answered && isChosen && !isCorrect) cls = "border-rose-400 bg-rose-500/15 text-rose-200";
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handlePick(oi)}
                  className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm transition ${cls}`}
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-800 font-mono text-xs font-bold text-slate-200">
                    {String.fromCharCode(65 + oi)}
                  </span>
                  <span>
                    <KaTeXRenderer text={opt} />
                  </span>
                </button>
              );
            })}
          </div>

          {userPick !== undefined && (
            <div
              className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                userPick === current.answerIndex
                  ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-100"
                  : "border-amber-400/35 bg-amber-500/10 text-amber-100"
              }`}
            >
              <div className="mb-1 flex items-center gap-1.5 font-bold">
                {userPick === current.answerIndex ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <XCircle className="h-4 w-4 text-rose-400" />
                )}
                <span>{userPick === current.answerIndex ? "Spot-on NCERT Recall!" : "NCERT Exception Alert:"}</span>
              </div>
              <KaTeXRenderer text={current.explanation} />
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => setIdx((i) => (i - 1 + deck.length) % deck.length)}
              className="rounded-xl border border-slate-700 bg-[#0b1122] px-3.5 py-1.5 text-xs font-semibold text-slate-200"
            >
              &larr; Previous
            </button>
            <span className="inline-flex items-center gap-1 text-[11px] text-amber-300">
              <Flame className="h-3.5 w-3.5" /> Direct JEE Main NTA lines
            </span>
            <button
              type="button"
              onClick={() => setIdx((i) => (i + 1) % deck.length)}
              className="rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-bold text-slate-950"
            >
              Next Drill &rarr;
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
