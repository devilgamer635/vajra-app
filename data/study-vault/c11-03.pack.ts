import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "organic-chemistry-basic-principles",
    overview: "IUPAC nomenclature & DU, structural/geometrical/optical isomerism, inductive/resonance/hyperconjugation/SIR effects, aromaticity, reaction intermediates, acidity & basicity orders, purification, and Lassaigne/Dumas/Kjeldahl/Carius analysis.",
    flashcards: [
      fc(
        "IUPAC Priority Order & Degree of Unsaturation (DU)",
        "IUPAC Nomenclature",
        "State the principal functional-group priority order and the exact formula for Degree of Unsaturation (IHD).",
        "Priority: $-\\text{COOH} > -\\text{SO}_3\\text{H} > -\\text{COOR} > -\\text{COCl} > -\\text{CONH}_2 > -\\text{CN} > -\\text{CHO} > >\\text{C=O} > -\\text{OH} > -\\text{SH} > -\\text{NH}_2 > \\text{C=C} > \\text{C}\\equiv\\text{C} > (-\\text{OR}, -\\text{X}, -\\text{NO}_2 \\text{ always prefixes!})$. $DU = C + 1 - \\frac{H + X - N}{2}$ (oxygen & sulfur do NOT enter DU!).",
        [
          "Each ring $= 1\\,DU$, each double bond $= 1\\,DU$, each triple bond $= 2\\,DU$, benzene ring $= 4\\,DU$.",
          "When $\\text{C=C}$ and $\\text{C}\\equiv\\text{C}$ are at symmetric end positions, **double bond gets the lower locant** (alphabetical: *ene* before *yne*)!",
          "If $3$ or more identical $-\\text{COOH}, -\\text{CHO}, -\\text{CN}$ groups attach directly to a carbon chain, exclude their carbons from the parent chain and use suffixes *-tricarboxylic acid*, *-tricarbaldehyde*, *-tricarbonitrile*!"
        ],
        {
          formulas: [f("Degree of Unsaturation", "DU = C + 1 - \\frac{H + X - N}{2}")],
          trap: "Giving $-\\text{NO}_2$, $-\\text{OR}$, or halogens a suffix priority, or counting oxygen atoms in the $DU$ formula!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["IUPAC", "Formula"]
        }
      ),
      fc(
        "Structural Isomerism & Keto-Enol Tautomerism",
        "Structural Isomerism",
        "List the 6 structural isomer types and state the condition & stability rules for Keto-Enol Tautomerism.",
        "Types: Chain, Position, Functional, Metamerism (different alkyl chains on divalent $-\\text{O}-, -\\text{S}-, -\\text{NH}-, -\\text{CO}-$), Ring-Chain, and Tautomerism. Keto-enol tautomerism requires an **acidic $\\alpha$-H** on an $sp^3$ carbon adjacent to $\\text{C=O}$ (or $\\gamma$-H in conjugated enones).",
        [
          "Bridgehead $\\alpha$-H in small bicyclic ketones (like camphor) CANNOT enolize due to **Bredt's rule** (strained bridgehead double bond!).",
          "Enol content order: **Phenol ($\\approx 100\\%$, aromatic!) $>$ Acetylacetone ($\\sim 76\\%$, intramolecular H-bond + conjugation!) $>$ Ethyl acetoacetate ($\\sim 8\\%$) $>$ Acetone ($\\sim 0.0001\\%$)**.",
          "In non-polar solvents (hexane), acetylacetone has HIGHER enol $\\%$ than in polar protic water (water disrupts intramolecular H-bonding!)."
        ],
        {
          formulas: [f("Enol Content Order", "\\text{Phenol} > \\text{1,3-Diketone} > \\beta\\text{-Ketoester} > \\text{Simple Ketone}")],
          trap: "Calling resonance contributors tautomers — tautomers are REAL, interconvertible constitutional isomers involving actual atom ($\\text{H}^+$) migration!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Isomerism", "High-Yield"]
        }
      ),
      fc(
        "Geometrical Isomerism (Cis-Trans, E-Z & Cumulenes)",
        "Stereoisomerism",
        "State the conditions for Geometrical Isomerism (GI), CIP $E/Z$ priority rules, and GI in cumulenes, oximes & cycloalkanes.",
        "GI requires: (1) Restricted rotation ($\\text{C=C}, \\text{C=N}, \\text{N=N}$, or ring) AND (2) two DIFFERENT groups on each terminal atom ($a \\ne b$ and $c \\ne d$). CIP rules: higher **atomic number $Z$** wins (isotopes: $\\text{T} > \\text{D} > \\text{H}$; multiple bonds count as duplicate bonded atoms). Same side = **$Z$ (Zusammen)**; opposite side = **$E$ (Entgegen)**.",
        [
          "Cumulenes ($\\text{abC=(C=)}_n\\text{Ccd}$): **ODD** number of consecutive $\\pi$-bonds (e.g. $1, 3$ double bonds) $\\implies$ planar ends $\\implies$ shows **Geometrical Isomerism**; **EVEN** number (e.g. allenes, $2$ double bonds) $\\implies$ perpendicular ends $\\implies$ shows **Optical Isomerism** (if $a\\ne b, c\\ne d$)!",
          "Cycloalkenes show cis-trans GI about the ring double bond ONLY for ring size **$\\ge 8$ carbons** (cyclooctene is the smallest stable trans-cycloalkene!).",
          "Trans-alkenes generally have HIGHER melting point (better crystal packing) and LOWER boiling point/dipole moment than symmetrical cis-alkenes."
        ],
        {
          formulas: [f("Cumulene Rule", "\\text{Odd }\\pi\\text{: GI},\\quad \\text{Even }\\pi\\text{ (Allene): OI}")],
          trap: "Equating *cis* with *Z* always — when substituent priorities differ from carbon chain groups, a *cis* isomer can be *E* and *trans* can be *Z*!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Stereochemistry", "Trap"]
        }
      ),
      fc(
        "Optical Isomerism, Meso Compounds & Stereoisomer Count",
        "Stereoisomerism",
        "Distinguish enantiomers, diastereomers, and meso compounds, and write exact stereoisomer count formulas for $n$ chiral centers.",
        "Enantiomers: non-superimposable mirror images (equal $|\\alpha|$ opposite signs, identical MP/BP). Diastereomers: non-mirror stereoisomers (different MP/BP/solubility!). Meso: has $\\ge 2$ chiral centers yet is **optically INACTIVE** (internally compensated) due to a Plane of Symmetry (POS) or Center of Symmetry (COS)!",
        [
          "Total stereoisomers with $n$ stereocenters: **Unsymmetrical molecule**: $2^n$ (all optically active). **Symmetrical, even $n$**: active $a = 2^{n-1}$, meso $m = 2^{(n/2)-1}$, total $= a + m$ (e.g. tartaric acid $n=2 \\Rightarrow 2$ active + $1$ meso $= 3$). **Symmetrical, odd $n$**: active $a = 2^{n-1} - 2^{(n-1)/2}$, meso $m = 2^{(n-1)/2}$, total $= 2^{n-1}$!",
          "Watch out: a molecule with ZERO chiral carbons can STILL be optically active (e.g. unsymmetrical **allenes**, **spiro** compounds, and ortho-substituted **biphenyls** via atropisomerism!).",
          "Amine inversion (umbrella flip): simple chiral amines $\\text{NR}_1\\text{R}_2\\text{R}_3$ rapidly invert at room $T$ and CANNOT be resolved (quaternary ammonium salts $\\text{NR}_1\\text{R}_2\\text{R}_3\\text{R}_4^+$ CAN be resolved!)."
        ],
        {
          formulas: [f("Symmetrical Even n", "a = 2^{n-1},\\quad m = 2^{\\frac{n}{2} - 1}"), f("Specific Rotation", "[\\alpha] = \\frac{\\alpha_{\\text{obs}}}{l\\,(\\text{dm}) \\times c\\,(\\text{g/mL})}")],
          trap: "Saying a compound MUST have a chiral carbon to be optically active, or saying chiral tertiary amines like $\\text{N(Me)(Et)(Pr)}$ are resolvable at room temperature!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Optical", "High-Yield"]
        }
      ),
      fc(
        "Inductive Effect ($-I$ & $+I$) Orders",
        "Electronic Effects",
        "State the key features and exact strength orders of $-I$ (electron-withdrawing) and $+I$ (electron-donating) groups.",
        "Permanent polarization through **$\\sigma$-bonds** only; weakens rapidly with distance (negligible past C-3/C-4). **$-I$ order**: $-\\text{NF}_3^+ > -\\text{NR}_3^+ > -\\text{SR}_2^+ > -\\text{NH}_3^+ > -\\text{NO}_2 > -\\text{SO}_3\\text{H} > -\\text{CN} > -\\text{CHO} > -\\text{COOH} > -\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I} > -\\text{OR} > -\\text{OH} > -\\text{C}\\equiv\\text{CH} > -\\text{NH}_2 > -\\text{C}_6\\text{H}_5 > -\\text{CH=CH}_2 > -\\text{H}$. **$+I$ order**: $-\\text{O}^- > -\\text{COO}^- > 3^\\circ > 2^\\circ > 1^\\circ > -\\text{CH}_3 > -\\text{T} > -\\text{D} > -\\text{H}$.",
        [
          "Isotope $+I$ order: **$-\\text{CT}_3 > -\\text{CD}_3 > -\\text{CH}_3$** (heavier C–D/C–T bonds have lower zero-point energy and shorter average length, donating electron density slightly better!).",
          "Remember $-I$ stabilizes carbanions and boosts acidity, while $+I$ stabilizes carbocations and boosts basicity.",
          "Whenever Resonance ($M$) and Inductive ($I$) compete, Resonance wins — EXCEPT in **halogens** ($-I > +M$ for ring reactivity, yet $+M$ controls o/p-direction!)."
        ],
        {
          formulas: [f("+I Alkyl & Isotopes", "3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3 > \\text{T} > \\text{D} > \\text{H}")],
          trap: "Putting $-\\text{OH}$ above halogens in $-I$ order — halogens ($\\text{F} > \\text{Cl} > \\text{Br} > \\text{I}$) have a stronger $-I$ effect than $-\\text{OR} > -\\text{OH}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["GOC", "Order"]
        }
      ),
      fc(
        "Resonance, Stability Rules & SIR Effect",
        "Electronic Effects",
        "Rank the 5 rules for stability of resonating structures, list $+M/-M$ orders, and explain Steric Inhibition of Resonance (SIR).",
        "Resonance stability priority: (1) Complete octet on ALL atoms (beats charge!), (2) More covalent $\\pi$-bonds, (3) Neutral > charge-separated, (4) Negative charge on MORE electronegative atom & positive on LESS EN atom, (5) Opposite charges closer / like charges farther. **$+M$ order**: $-\\text{O}^- > -\\text{NH}_2 > -\\text{NHR} > -\\text{NR}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{OCOR} > -\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I}$. **$-M$ order**: $-\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COOH} > -\\text{COOR} > -\\text{CONH}_2$.",
        [
          "Equivalent resonating structures (like $\\text{RCOO}^-$ with two equal C–O bonds) give MUCH higher resonance stabilization than non-equivalent ones (like phenoxide $\\text{PhO}^-$)!",
          "**SIR Effect**: Bulky ortho groups twist a planar group ($-\\text{NO}_2, -\\text{COOH}, -\\text{NMe}_2$) OUT of the benzene plane, killing its resonance! Classic proof: 4-nitro-3,5-dimethylphenol is LESS acidic than 4-nitrophenol (ortho methyls twist $-\\text{NO}_2$ out of plane, blocking $-M$!), whereas 2,6-dimethyl-N,N-dimethylaniline is MORE basic than N,N-dimethylaniline (twisting $-\\text{NMe}_2$ stops lone-pair delocalization into the ring!).",
          "Mesomeric effect operates strictly at **ortho & para** positions (ZERO at meta!), and does NOT decay with conjugated chain length."
        ],
        {
          formulas: [f("Halogen +M Order", "-\\text{F} > -\\text{Cl} > -\\text{Br} > -\\text{I}\\;(2p\\text{-}2p\\text{ best})")],
          trap: "Preferring a neutral structure with an INCOMPLETE octet over a charged structure where every atom has a COMPLETE octet (complete octet ALWAYS wins, e.g. $\\text{R-C}\\equiv\\text{O}^+$ acylium ion!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Resonance", "High-Yield"]
        }
      ),
      fc(
        "Hyperconjugation & Alkene Stability",
        "Electronic Effects",
        "Define hyperconjugation (no-bond resonance) and state how $\\alpha$-H count governs alkene stability, heat of hydrogenation, and C–C bond length.",
        "$\\sigma(\\text{C-H}) \\to p\\text{ (vacant)}$ or $\\sigma(\\text{C-H}) \\to \\pi^*$ delocalization! More **$\\alpha$-hydrogens** $\\implies$ MORE hyperconjugating structures $\\implies$ MORE stable alkene, carbocation, or free radical!",
        [
          "Alkene stability order: Tetrasubstituted ($12\\,\\alpha\\text{-H}$) $>$ Trisubstituted ($9$) $>$ Trans-disub ($6$) $>$ Cis-disub ($6$, steric clash!) $>$ Terminal disub ($6$) $>$ Monosub ($3$) $>$ Ethene ($0$).",
          "**Heat of Hydrogenation ($|\\Delta H_{\\text{hydro}}|$)** per $\\pi$-bond is **INVERSELY proportional to alkene stability** (less stable alkene releases MORE heat on hydrogenation!).",
          "Hyperconjugation weakens/lengthens the $\\text{C=C}$ bond slightly and shortens the adjacent $\\text{C-C}$ single bond; in reverse hyperconjugation ($-\\text{CF}_3$), $\\sigma^*$ of C–F withdraws electrons."
        ],
        {
          formulas: [f("Stability vs HoH", "\\text{More }\\alpha\\text{-H} \\implies \\text{Higher Stability} \\implies \\text{Lower }|\\Delta H_{\\text{hydro}}|")],
          trap: "Assuming a more stable alkene has a HIGHER heat of hydrogenation — higher stability means LOWER potential energy, so LESS heat is released!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hyperconjugation", "PYQ"]
        }
      ),
      fc(
        "Aromaticity, Anti-Aromaticity & Non-Aromaticity",
        "Aromaticity",
        "State Huckel's criteria distinguishing Aromatic, Anti-Aromatic, and Non-Aromatic rings, plus classic charged & heterocyclic examples.",
        "Cyclic + Planar + Complete ring conjugation: **$(4n + 2)\\,\\pi\\,e^-$** ($2, 6, 10, 14\\dots$) = **Aromatic** (super stable!); **$4n\\,\\pi\\,e^-$** ($4, 8, 12\\dots$) = **Anti-aromatic** (extremely unstable!). Missing planarity or cyclic conjugation = **Non-aromatic**. Stability: **Aromatic $>$ Non-aromatic $>$ Anti-aromatic**!",
        [
          "Classic Aromatic ions/rings ($2\\,\\pi$ or $6\\,\\pi$): Cyclopropenyl cation ($2\\,\\pi$), Cyclopentadienyl anion ($6\\,\\pi$, makes cyclopentadiene $pK_a \\approx 16$ surprisingly acidic!), Tropylium cation $\\text{C}_7\\text{H}_7^+$ ($6\\,\\pi$), Pyrrole/Furan/Thiophene ($6\\,\\pi$, 1 lone pair inside ring!), Pyridine ($6\\,\\pi$, lone pair is $sp^2$ OUTSIDE ring!), Azulene ($10\\,\\pi$, polar!).",
          "Classic Anti-aromatic ($4\\,\\pi$): Cyclobutadiene, Cyclopentadienyl cation, Cyclopropenyl anion.",
          "Classic **Non-aromatic** trap: **Cyclooctatetraene (COT, $8\\,\\pi$)** escapes anti-aromaticity by puckering into a **tub shape** (non-planar!), making it NON-aromatic! Also **[10]-annulene** is non-planar due to internal H-H steric clash!"
        ],
        {
          formulas: [f("Huckel Rule", "\\text{Aromatic}: (4n+2)\\pi\\,e^-,\\quad \\text{Anti-aromatic}: 4n\\pi\\,e^-")],
          trap: "Calling Cyclooctatetraene (COT) anti-aromatic — because it adopts a non-planar TUB conformation, COT is **NON-aromatic**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Aromaticity", "High-Yield"]
        }
      ),
      fc(
        "Reaction Intermediates: Carbocations, Carbanions & Radicals",
        "Reaction Intermediates",
        "Compare hybridization, geometry, magnetism, and special stability orders of carbocations, carbanions, free radicals, and carbenes.",
        "**Carbocation ($6\\,e^-, sp^2$, trigonal planar, diamagnetic)**: stability $(\\text{c-Pr})_3\\text{C}^+ > \\text{Ph}_3\\text{C}^+ > \\text{tropylium} > (\\text{c-Pr})_2\\text{CH}^+ > \\text{Ph}_2\\text{CH}^+ > \\text{c-Pr-CH}_2^+ > 3^\\circ > \\text{PhCH}_2^+ \\approx \\text{allyl} > 2^\\circ > 1^\\circ > \\text{CH}_3^+$! **Carbanion ($8\\,e^-, sp^3$, pyramidal, diamagnetic)**: $\\text{CH}_3^- > 1^\\circ > 2^\\circ > 3^\\circ$ (stabilized by $-M, -I$, aromaticity). **Free radical ($7\\,e^-, sp^2$, planar, paramagnetic)**: $\\text{Ph}_3\\text{C}^\\bullet > \\text{allyl/benzyl} > 3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3^\\bullet$.",
        [
          "Cyclopropylmethyl (**dancing resonance**) stabilization makes $(\\text{c-Pr})_3\\text{C}^+$ MORE stable than $\\text{Ph}_3\\text{C}^+$!",
          "Carbocation rearrangements (1,2-hydride shift, 1,2-alkyl shift, ring expansion $4\\to 5$ or $5\\to 6$): ALWAYS occur if they form a strictly MORE stable carbocation (migratory aptitude: $\\text{H} > \\text{Ph} > 3^\\circ > 2^\\circ > 1^\\circ > \\text{Me}$).",
          "Carbenes ($\\text{:CR}_2$, $6\\,e^-$ neutral): **Singlet** ($sp^2$, bent, paired in one orbital + 1 empty $p$, diamagnetic); **Triplet** ($sp$, linear/wider, 2 unpaired $e^-$, paramagnetic, generally MORE stable for $\\text{:CH}_2$ — EXCEPT $\\text{:CF}_2, \\text{:CCl}_2$ where singlet wins via back-bonding!)."
        ],
        {
          formulas: [f("Dancing Resonance", "(\\text{c-Pr})_3\\text{C}^+ > \\text{Ph}_3\\text{C}^+ > \\text{Ph}_2\\text{CH}^+ > 3^\\circ")],
          trap: "Putting $\\text{PhCH}_2^+$ above $3^\\circ$ tert-butyl carbocation (or forgetting that bridgehead carbocations like 1-norbornyl are super unstable because they cannot flatten to $sp^2$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Intermediates", "PYQ"]
        }
      ),
      fc(
        "Acidity Order: Carboxylic Acids, Phenols & Ortho Effect",
        "Acidity & Basicity",
        "Rank the acidity of organic functional groups and explain the famous Ortho Effect in substituted benzoic acids.",
        "General acidity order: **$-\\text{SO}_3\\text{H} > \\text{Picric acid} > \\text{HCOOH} > \\text{PhCOOH} > \\text{RCOOH} > \\text{H}_2\\text{CO}_3 > \\text{Phenol} > \\text{H}_2\\text{O} > \\text{ROH} > \\text{RC}\\equiv\\text{CH} > \\text{NH}_3 > \\text{RH}$**. **Ortho Effect**: almost EVERY ortho-substituted benzoic acid (whether $-\\text{NO}_2, -\\text{Cl}, -\\text{OH},$ OR even $+I$ $-\\text{CH}_3$!) is **STRONGER than benzoic acid** itself (steric twisting prevents ring $+M$ donation to $-\\text{COOH}$ and stabilizes the carboxylate anion!)!",
        [
          "CRITICAL $\\text{NaHCO}_3$ effervescence test: ONLY acids stronger than $\\text{H}_2\\text{CO}_3$ ($pK_a \\approx 6.35$) liberate $\\text{CO}_2$ with $\\text{NaHCO}_3$ — YES for $-\\text{SO}_3\\text{H}, -\\text{COOH},$ picric acid, squaric acid; **NO for plain phenol** ($pK_a = 10$)!",
          "Nitrophenols acidity: **p-nitrophenol ($pK_a 7.15$) $>$ o-nitrophenol ($7.23$, intramolecular H-bond holds H!) $>$ m-nitrophenol ($8.4$) $>$ phenol ($10$)**.",
          "Methylbenzoic (toluic) acids: **ortho $>$ benzoic $>$ meta $>$ para**! Hydroxybenzoic acids: **salicylic (o-OH, massive H-bond stabilization of anion!) $\\gg$ m-OH $>$ benzoic $>$ p-OH**! Alcohols: $\\text{H}_2\\text{O} > \\text{CH}_3\\text{OH}$? WAIT: **$\\text{CH}_3\\text{OH}$ ($pK_a 15.5$) $>$ $\\text{H}_2\\text{O}$ ($15.7$) $>$ $\\text{EtOH}$ ($16$) $>$ $2^\\circ$ $>$ $3^\\circ$**!"
        ],
        {
          formulas: [f("NaHCO3 Test Cutoff", "\\text{Acid stronger than }\\text{H}_2\\text{CO}_3\\;(pK_a < 6.35)"), f("Water vs Alcohols", "\\text{CH}_3\\text{OH} > \\text{H}_2\\text{O} > \\text{C}_2\\text{H}_5\\text{OH} > 2^\\circ > 3^\\circ")],
          trap: "Putting $\\text{H}_2\\text{O}$ above $\\text{CH}_3\\text{OH}$ in acidity, or saying o-toluic acid is weaker than benzoic acid (ortho effect makes o-toluic STRONGER than benzoic acid!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Acidity", "High-Yield"]
        }
      ),
      fc(
        "Basicity Order of Amines (Gas vs Aqueous) & SIP Effect",
        "Acidity & Basicity",
        "Give the EXACT basicity orders of aliphatic amines in gas phase vs aqueous solution (Me & Et), plus substituted anilines.",
        "**Gas phase** ($+I$ only): $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$. **Aqueous solution** (balance of $+I$, solvation H-bonding, and steric hindrance): **Methyl ($\\text{R} = \\text{Me}$): $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$** ($213$); **Ethyl ($\\text{R} = \\text{Et}$): $2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$** ($231$)! **Aliphatic amines $>$ $\\text{NH}_3$ $>$ Anilines** (aniline lone pair delocalizes into benzene ring!).",
        [
          "Strongest neutral organic base: **Guanidine** ($\\text{HN=C(NH}_2)_2$, conjugate acid has 3 equivalent resonating structures!) $>$ Amidines $>$ Aliphatic amines.",
          "Heterocyclic amine basicity: **Piperidine ($sp^3$, localized) $>$ Pyridine ($sp^2$, localized outside ring) $\\gg$ Pyrrole (lone pair tied up in $6\\,\\pi$ aromatic sextet!)**.",
          "**SIP Effect (Steric Inhibition of Protonation)**: In substituted anilines (toluidines), **o-toluidine is WEAKER than aniline** ($p > m > \\text{aniline} > o$) because ortho $-\\text{CH}_3$ blocks solvation of the bulky $-\\text{NH}_3^+$ conjugate acid!"
        ],
        {
          formulas: [f("Aqueous Methyl Amines", "\\text{Me}_2\\text{NH} > \\text{MeNH}_2 > \\text{Me}_3\\text{N} > \\text{NH}_3\\;(213)"), f("Aqueous Ethyl Amines", "\\text{Et}_2\\text{NH} > \\text{Et}_3\\text{N} > \\text{EtNH}_2 > \\text{NH}_3\\;(231)")],
          trap: "Using the same aqueous order for both methyl and ethyl amines — remember **213 for Methyl**, **231 for Ethyl**, and **321 in Gas phase**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Basicity", "PYQ"]
        }
      ),
      fc(
        "Purification Methods & Chromatography ($R_f$)",
        "Purification Techniques",
        "Match each purification method to its exact NCERT separation example and write the chromatography $R_f$ formula.",
        "1) **Sublimation**: camphor, naphthalene, benzoic acid, iodine. 2) **Simple distillation** ($\\Delta BP > 25^\\circ\\text{C}$): chloroform ($334\\,\\text{K}$) + aniline ($457\\,\\text{K}$). 3) **Fractional distillation** (close BPs): crude petroleum fractions. 4) **Distillation under reduced pressure**: thermally unstable high-BP liquids — **glycerol from spent-lye**! 5) **Steam distillation**: steam-volatile & water-immiscible — **aniline-water** & **o-nitrophenol from p-nitrophenol**!",
        [
          "**Chromatography**: Adsorption (column, TLC — stationary solid $\\text{Al}_2\\text{O}_3$/silica gel) vs Partition (paper chromatography — stationary liquid water trapped in paper!).",
          "Retardation factor: $R_f = \\frac{\\text{Distance moved by substance}}{\\text{Distance moved by solvent front}}$ ($0 \\le R_f \\le 1$; less strongly adsorbed component travels FARTHER $\\Rightarrow$ higher $R_f$!).",
          "Differential extraction uses an immiscible organic solvent in a separating funnel."
        ],
        {
          formulas: [f("Retardation Factor", "R_f = \\frac{d_{\\text{solute}}}{d_{\\text{solvent front}}}")],
          trap: "Confusing Paper Chromatography (PARTITION chromatography!) with TLC / Column Chromatography (ADSORPTION chromatography!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Purification", "NCERT"]
        }
      ),
      fc(
        "Lassaigne's Qualitative Tests (N, S, Halogens)",
        "Qualitative Analysis",
        "State the exact colored products and formulas in Lassaigne's sodium fusion extract tests for N, S, N+S together, and Halogens.",
        "Fusion with Na converts covalent N, S, X into ionic $\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaX}$. 1) **Nitrogen**: $+\\text{FeSO}_4/\\text{Fe}^{3+}$ $\\to$ **Prussian blue $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$** (fails for hydrazine $\\text{N}_2\\text{H}_4$, diazonium salts — no C or loses $\\text{N}_2$!). 2) **Sulfur**: $+\\text{Na}_2[\\text{Fe(CN)}_5\\text{NO}]$ $\\to$ **violet $\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$**; $+\\text{Pb(OAc)}_2 \\to$ black $\\text{PbS}$. 3) **N + S together**: $+\\text{Fe}^{3+}$ $\\to$ **blood-red $[\\text{Fe(SCN)}]^{2+}$** (excess Na breaks $\\text{NaSCN} \\to \\text{NaCN} + \\text{Na}_2\\text{S}$!). 4) **Halogens**: boil with conc. $\\text{HNO}_3$ first (expels $\\text{HCN}, \\text{H}_2\\text{S}$!), then $+\\text{AgNO}_3 \\to$ white $\\text{AgCl}$ (sol. $\\text{NH}_4\\text{OH}$), pale yellow $\\text{AgBr}$ (sparingly sol.), yellow $\\text{AgI}$ (insol.).",
        [
          "Oxidation state of Fe in Prussian blue $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$: outer Fe is **$+3$**, inner complexed Fe is **$+2$**; in violet $[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$, Fe is **$+2$**!",
          "Phosphorus test: fuse with $\\text{Na}_2\\text{O}_2$, boil with $\\text{HNO}_3$, add ammonium molybdate $\\to$ canary yellow precipitate of ammonium phosphomolybdate $((\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3)$!",
          "Beilstein copper-wire test for halogens gives false positives with urea/thiourea (not definitive!)."
        ],
        {
          formulas: [f("Prussian Blue", "\\text{Fe}_4[\\text{Fe(CN)}_6]_3"), f("Blood Red (N+S)", "[\\text{Fe(SCN)}]^{2+}"), f("Violet S Complex", "[\\text{Fe(CN)}_5\\text{NOS}]^{4-}")],
          trap: "Forgetting to boil Lassaigne's extract with conc. $\\text{HNO}_3$ before adding $\\text{AgNO}_3$ (otherwise $\\text{AgCN}$ and $\\text{Ag}_2\\text{S}$ precipitate falsely!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lassaigne", "High-Yield"]
        }
      ),
      fc(
        "Quantitative Analysis: Liebig, Dumas, Kjeldahl & Carius",
        "Quantitative Analysis",
        "Write the exact percentage formulas for Liebig (C, H), Kjeldahl (N), Dumas (N), and Carius (X, S, P), plus where Kjeldahl FAILS.",
        "Liebig: $\\%\\text{C} = \\frac{12}{44}\\frac{m_{\\text{CO}_2}}{m}\\times 100$, $\\%\\text{H} = \\frac{2}{18}\\frac{m_{\\text{H}_2\\text{O}}}{m}\\times 100$. Kjeldahl ($V$ mL of $M$ molar $\\text{H}_2\\text{SO}_4$ neutralized by $\\text{NH}_3$): $\\%\\text{N} = \\frac{1.4 \\times N_{\\text{acid}} \\times V_{\\text{mL}}}{m} = \\frac{2.8 \\times M_{\\text{H}_2\\text{SO}_4} \\times V_{\\text{mL}}}{m}$! Dumas: $\\%\\text{N} = \\frac{28}{22400}\\frac{V_{\\text{N}_2\\text{ (STP)}}}{m}\\times 100$. Carius: $\\%\\text{S} = \\frac{32}{233}\\frac{m_{\\text{BaSO}_4}}{m}\\times 100$; $\\%\\text{Cl} = \\frac{35.5}{143.5}\\frac{m_{\\text{AgCl}}}{m}\\times 100$.",
        [
          "**KJELDAHL FAILURE TRAP (asked almost every year!)**: Kjeldahl's method CANNOT estimate nitrogen in **(1) Nitro compounds ($-\\text{NO}_2$)**, **(2) Azo compounds ($-\\text{N=N}-$)**, or **(3) Nitrogen inside a ring (pyridine, quinoline)** — because these do NOT convert quantitatively to $(\\text{NH}_4)_2\\text{SO}_4$!",
          "Dumas's method works for ALL nitrogenous organic compounds (even nitro, azo, and pyridine!).",
          "Carius phosphorus estimation (as $\\text{Mg}_2\\text{P}_2\\text{O}_7$, $M = 222$): $\\%\\text{P} = \\frac{62}{222}\\frac{m_{\\text{Mg}_2\\text{P}_2\\text{O}_7}}{m}\\times 100$."
        ],
        {
          formulas: [f("Kjeldahl N%", "\\%\\text{N} = \\frac{1.4 \\times \\text{mEq}(\\text{acid used})}{m_{\\text{sample}}}"), f("Carius S%", "\\%\\text{S} = \\frac{32}{233}\\frac{m_{\\text{BaSO}_4}}{m}\\times 100")],
          trap: "Using $1.4 \\times M \\times V / m$ instead of $1.4 \\times (2M) \\times V / m$ when Molarity $M$ of dibasic $\\text{H}_2\\text{SO}_4$ is given!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Quantitative", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "IUPAC Nomenclature & Isomerism",
        [
          "Functional priority: $-\\text{COOH} > -\\text{SO}_3\\text{H} > -\\text{COOR} > -\\text{COCl} > -\\text{CONH}_2 > -\\text{CN} > -\\text{CHO} > >\\text{C=O} > -\\text{OH} > -\\text{SH} > -\\text{NH}_2 > \\text{C=C} > \\text{C}\\equiv\\text{C}$ ($-\\text{OR}, -\\text{X}, -\\text{NO}_2$ always prefixes).",
          "Degree of Unsaturation: $DU = C + 1 - \\frac{H + X - N}{2}$ (benzene $= 4$).",
          "Keto-enol tautomerism needs acidic $\\alpha$-H (not Bredt bridgehead); enol $\\%$: phenol ($100\\%$) $>$ acetylacetone ($76\\%$) $>$ $\\beta$-ketoester $>$ acetone.",
          "Cumulenes: odd $\\pi$-bonds $\\Rightarrow$ GI; even $\\pi$-bonds (allenes) $\\Rightarrow$ OI (optically active without chiral carbon!).",
          "Stereoisomers ($n$ centers): unsymmetrical $2^n$; symmetrical even $a = 2^{n-1}, m = 2^{n/2 - 1}$; symmetrical odd $a = 2^{n-1} - 2^{(n-1)/2}, m = 2^{(n-1)/2}$."
        ],
        {
          highYield: true,
          values: [v("Smallest Trans-Cycloalkene", "Cyclooctene (8 C)"), v("Meso Compound", "Has chiral centers + POS/COS => inactive")],
          formulas: [f("DU", "DU = C + 1 - \\frac{H + X - N}{2}"), f("Specific Rotation", "[\\alpha] = \\frac{\\alpha}{l\\cdot c}")]
        }
      ),
      note(
        "Electronic Effects, Aromaticity & Intermediates",
        [
          "$-I$: $-\\text{NF}_3^+ > -\\text{NR}_3^+ > -\\text{NO}_2 > -\\text{CN} > -\\text{CHO} > -\\text{COOH} > \\text{F} > \\text{Cl} > \\text{Br} > \\text{I} > -\\text{OR} > -\\text{OH}$; $+I$: $-\\text{O}^- > -\\text{COO}^- > 3^\\circ > 2^\\circ > 1^\\circ > \\text{Me} > \\text{T} > \\text{D} > \\text{H}$.",
          "Resonance stability: complete octet $>$ more bonds $>$ neutral $>$ negative on higher EN; SIR twists bulky ortho groups out of plane, killing resonance.",
          "Hyperconjugation: more $\\alpha$-H $\\Rightarrow$ higher alkene/carbocation/radical stability $\\Rightarrow$ LOWER $|\\Delta H_{\\text{hydrogenation}}|$.",
          "Huckel rule (cyclic, planar, conjugated): $(4n+2)\\pi$ aromatic ($\\text{C}_3\\text{H}_3^+, \\text{C}_5\\text{H}_5^-, \\text{C}_7\\text{H}_7^+$, pyrrole/furan/thiophene/pyridine); $4n\\pi$ anti-aromatic; COT ($8\\pi$, tub-shaped) is NON-aromatic!",
          "Carbocations ($sp^2$): $(\\text{c-Pr})_3\\text{C}^+ > \\text{Ph}_3\\text{C}^+ > 3^\\circ > \\text{benzyl} \\approx \\text{allyl} > 2^\\circ > 1^\\circ > \\text{Me}^+$ (rearrange via 1,2-H/Me shift & ring expansion)."
        ],
        {
          highYield: true,
          values: [v("COT (8 pi e-)", "Non-aromatic (tub shape!)"), v("Dancing Resonance", "(c-Pr)3C+ beats Ph3C+")],
          formulas: [f("Huckel", "(4n + 2)\\pi\\text{ Aromatic vs }4n\\pi\\text{ Anti-aromatic}")]
        }
      ),
      note(
        "Acidity & Basicity Orders (All Exceptions)",
        [
          "Acidity: $-\\text{SO}_3\\text{H} > \\text{Picric} > \\text{HCOOH} > \\text{PhCOOH} > \\text{RCOOH} > \\text{H}_2\\text{CO}_3 > \\text{Phenol} > \\text{MeOH} > \\text{H}_2\\text{O} > \\text{EtOH} > \\text{RC}\\equiv\\text{CH}$.",
          "Only acids stronger than $\\text{H}_2\\text{CO}_3$ give $\\text{CO}_2$ with $\\text{NaHCO}_3$ (plain phenol does NOT!).",
          "Ortho effect makes nearly every ortho-substituted benzoic acid (including o-toluic!) stronger than benzoic acid; p-nitrophenol $>$ o-nitrophenol (intra H-bond).",
          "Amines basicity: Gas $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$; Aqueous Methyl **$2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ (213)**; Aqueous Ethyl **$2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ (231)**.",
          "Heterocycles: Piperidine $>$ Pyridine $\\gg$ Pyrrole; Toluidines: $p > m > \\text{aniline} > o$ (SIP effect!)."
        ],
        {
          highYield: true,
          values: [v("Aqueous Me / Et Amines", "213 (Me) vs 231 (Et)"), v("Strongest Neutral Organic Base", "Guanidine")],
          formulas: [f("Nitrophenol Acidity", "p\\text{-NO}_2 > o\\text{-NO}_2 > m\\text{-NO}_2 > \\text{Phenol}")]
        }
      ),
      note(
        "Purification, Qualitative & Quantitative Analysis",
        [
          "Reduced-pressure distillation: glycerol from spent-lye. Steam distillation: aniline-water & o-/p-nitrophenol. Paper chromatography = partition; TLC/column = adsorption ($R_f = d_{\\text{solute}}/d_{\\text{solvent}}$).",
          "Lassaigne's tests: N $\\to$ Prussian blue $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$; S $\\to$ violet $[\\text{Fe(CN)}_5\\text{NOS}]^{4-}$; N+S $\\to$ blood-red $[\\text{Fe(SCN)}]^{2+}$; Halogens $\\to$ boil with $\\text{HNO}_3$ then $\\text{AgNO}_3$.",
          "Kjeldahl $\\%\\text{N} = \\frac{1.4\\times N\\times V}{m}$ FAILS for **nitro, azo, and ring-nitrogen (pyridine)** compounds; Dumas works for all!",
          "Carius: $\\%\\text{S} = \\frac{32}{233}\\frac{m_{\\text{BaSO}_4}}{m}\\times 100$; $\\%\\text{Cl} = \\frac{35.5}{143.5}\\frac{m_{\\text{AgCl}}}{m}\\times 100$."
        ],
        {
          highYield: true,
          values: [v("Kjeldahl Fails For", "Nitro, Azo & Pyridine-ring N"), v("Glycerol / Aniline", "Reduced-P / Steam distillation")],
          formulas: [f("Kjeldahl", "\\%\\text{N} = \\frac{1.4 \\times N \\times V_{\\text{mL}}}{m}")]
        }
      )
    ],
    mindMap: [
      branch("IUPAC & Isomerism", "Priority, DU, GI & OI", [
        ["IUPAC & DU", "COOH top; DU = C + 1 - (H + X - N)/2", "DU = C + 1 - \\frac{H+X-N}{2}", true],
        ["Tautomerism & GI", "Enol needs alpha-H; cumulenes odd pi = GI, even pi = OI", "", true],
        ["Optical Isomerism", "Meso = chiral + POS/COS; sym even a = 2^(n-1)", "a = 2^{n-1},\\; m = 2^{\\frac{n}{2}-1}", true]
      ]),
      branch("Electronic Effects & Aromaticity", "I, M, H, SIR & Huckel", [
        ["I, M & H Effects", "Octet wins resonance; more alpha-H => lower |HoH|", "", true],
        ["Aromaticity", "(4n+2) pi aromatic; COT (8 pi) tub non-aromatic", "(4n + 2)\\pi\\,e^-", true],
        ["Intermediates", "(c-Pr)3C+ > Ph3C+ > 3 deg; rearrangements", "", true]
      ]),
      branch("Acidity & Basicity", "Ortho effect, 213/231 & SIP", [
        ["Acidity", "Ortho effect boosts PhCOOH; MeOH > H2O; NaHCO3 > H2CO3", "", true],
        ["Basicity", "Aq Me = 213, Aq Et = 231, Gas = 321; Pyridine >> Pyrrole", "", true]
      ]),
      branch("Purification & Analysis", "Distillation, Lassaigne & Kjeldahl", [
        ["Purification", "Glycerol reduced-P; aniline steam; paper = partition", "R_f = \\frac{d_s}{d_f}", true],
        ["Lassaigne & Kjeldahl", "Prussian blue, blood-red Fe(SCN)2+; Kjeldahl fails nitro/azo/ring", "\\%\\text{N} = \\frac{1.4 N V}{m}", true]
      ])
    ]
  },

  {
    slug: "hydrocarbons",
    overview: "Alkanes (Wurtz, Corey-House, Kolbe, decarboxylation, radical halogenation, butane conformations), Alkenes (E2/E1, Lindlar/Birch, Markovnikov, Kharasch peroxide, 3 hydrations, bromonium anti-addition, ozonolysis), Alkynes (acidity, Kucherov, cyclization), and Benzene EAS + directing effects.",
    flashcards: [
      fc(
        "Alkanes Preparation: Wurtz, Corey-House, Kolbe & Decarboxylation",
        "Alkanes",
        "Compare Wurtz, Corey-House, Kolbe electrolysis, and Soda-lime decarboxylation (products, scope, and failure cases).",
        "1) **Wurtz** ($2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R-R}$): best for symmetrical even-C alkanes (cannot make $\\text{CH}_4$; **$3^\\circ$ RX fails**, giving alkene via elimination!). 2) **Corey-House** ($\\text{R}_2\\text{CuLi} + \\text{R}'\\text{X} \\to \\text{R-R}'$): makes UNSYMMETRICAL & odd-C alkanes cleanly ($\\text{R}'\\text{X}$ should be $1^\\circ$/Me). 3) **Kolbe electrolysis** ($2\\text{RCOO}^- \\to \\text{R-R} + 2\\text{CO}_2$ at **anode**, $\\text{H}_2 + 2\\text{OH}^-$ at **cathode**): pH RISES; cannot make $\\text{CH}_4$! 4) **Soda-lime** ($\\text{RCOONa} + \\text{NaOH/CaO}, \\Delta \\to \\text{R-H} + \\text{Na}_2\\text{CO}_3$): loses 1 C via carbanion intermediate!",
        [
          "Rate of soda-lime decarboxylation $\\propto$ stability of carbanion $\\text{R}^-$ ($\\beta$-keto acids like $\\text{CH}_3\\text{COCH}_2\\text{COOH}$ decarboxylate easily on gentle heating ALONE without soda-lime via 6-membered cyclic TS!).",
          "Clemmensen ($\\text{Zn-Hg/conc. HCl}$, acidic) and Wolff-Kishner ($\\text{NH}_2\\text{NH}_2/\\text{KOH}$, basic) reduce $\\text{C=O} \\to \\text{CH}_2$.",
          "Kolbe electrolysis of potassium succinate gives **ethene** ($\\text{CH}_2\\text{=CH}_2$), and potassium fumarate/maleate gives **ethyne** ($\\text{C}_2\\text{H}_2$)!"
        ],
        {
          formulas: [f("Wurtz", "2\\text{R-X} + 2\\text{Na} \\xrightarrow{\\text{dry ether}} \\text{R-R} + 2\\text{NaX}"), f("Decarboxylation", "\\text{RCOONa} + \\text{NaOH} \\xrightarrow{\\text{CaO},\\,\\Delta} \\text{R-H} + \\text{Na}_2\\text{CO}_3")],
          trap: "Using Wurtz reaction on tert-butyl bromide expecting 2,2,3,3-tetramethylbutane — $3^\\circ$ halides undergo disproportionation/elimination to give isobutene + isobutane!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alkanes", "High-Yield"]
        }
      ),
      fc(
        "Alkane Free-Radical Halogenation & Controlled Oxidation",
        "Alkanes",
        "Compare reactivity vs selectivity of $\\text{F}_2, \\text{Cl}_2, \\text{Br}_2, \\text{I}_2$ in radical halogenation and list the 3 NCERT controlled oxidations.",
        "Reactivity: $\\text{F}_2$ (explosive) $> \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$ (reversible — needs oxidant $\\text{HIO}_3$ or $\\text{HNO}_3$ to destroy $\\text{HI}$!). **Selectivity** ($1^\\circ : 2^\\circ : 3^\\circ$ H-abstraction): $\\text{Cl}_2$ is **$1 : 3.8 : 5$** (unselective!), whereas $\\text{Br}_2$ is **$1 : 82 : 1600$** (nearly $100\\%$ selective at $3^\\circ$ / benzylic / allylic H!).",
        [
          "Product $\\%$ formula in chlorination: $\\%\\text{Product}_i = \\frac{(\\text{no. of H}_i)\\times(\\text{relative rate}_i)}{\\sum (\\text{no. of H}_j)\\times(\\text{relative rate}_j)}\\times 100$.",
          "Controlled oxidation of $\\text{CH}_4$ (NCERT!): (1) $\\text{Cu tube}, 523\\,\\text{K}, 100\\,\\text{atm} \\to \\mathbf{\\text{CH}_3\\text{OH}}$; (2) $\\text{Mo}_2\\text{O}_3, \\Delta \\to \\mathbf{\\text{HCHO}}$; (3) $(\\text{CH}_3\\text{COO})_2\\text{Mn}, \\Delta$ on $\\text{C}_2\\text{H}_6 \\to \\mathbf{\\text{CH}_3\\text{COOH}}$; (4) $\\text{KMnO}_4$ oxidizes $3^\\circ$ alkanes like isobutane to **$3^\\circ$ alcohol**!",
          "Aromatization: n-hexane $\\xrightarrow{\\text{Cr}_2\\text{O}_3/\\text{V}_2\\text{O}_5/\\text{Mo}_2\\text{O}_3,\\; 773\\,\\text{K},\\; 10\\text{-}20\\,\\text{atm}}$ **benzene** (n-heptane $\\to$ toluene)."
        ],
        {
          formulas: [f("Selectivity Cl2 vs Br2", "\\text{Cl}_2\\;(1:3.8:5)\\quad \\text{vs}\\quad \\text{Br}_2\\;(1:82:1600)")],
          trap: "Assuming chlorination of 2-methylpropane gives mainly $3^\\circ$ chloride — because there are NINE $1^\\circ$ H vs ONE $3^\\circ$ H ($9\\times 1 = 9 > 1\\times 5 = 5$), **$1^\\circ$ isobutyl chloride ($64\\%$) is the MAJOR product** with $\\text{Cl}_2$, whereas $\\text{Br}_2$ gives $>99\\%$ $3^\\circ$ bromide!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Halogenation", "Trap"]
        }
      ),
      fc(
        "Conformations of Ethane & n-Butane (Gauche Effect)",
        "Conformations",
        "Rank the 4 Newman conformations of n-butane by stability and state when Gauche becomes MORE stable than Anti!",
        "n-Butane stability: **Anti ($180^\\circ$) $>$ Gauche ($60^\\circ$, $+3.8\\,\\text{kJ/mol}$) $>$ Partially Eclipsed ($120^\\circ$) $>$ Fully Eclipsed ($0^\\circ$, $+19\\,\\text{kJ/mol}$)**. Ethane rotational barrier (torsional strain) $= 12.5\\,\\text{kJ/mol}$. **Gauche > Anti Exception**: **Ethylene glycol ($\\text{HO-CH}_2\\text{CH}_2\\text{-OH}$)** and 2-fluoroethanol prefer **GAUCHE** due to intramolecular H-bonding (and 1,2-difluoroethane via hyperconjugative gauche effect)!",
        [
          "Only Anti ($180^\\circ$) has $\\mu = 0$ for 1,2-dichloroethane; its actual observed dipole moment is non-zero because a small fraction exists in the polar Gauche form.",
          "Cyclohexane conformations: **Chair** (angle & torsional strain free, most stable!) $>$ **Twist-boat** $>$ **Boat** (flagpole H-H repulsion!) $>$ **Half-chair** (least stable!).",
          "Bulky substituents on cyclohexane (especially tert-butyl) strongly prefer **EQUATORIAL** positions to avoid 1,3-diaxial steric clashes."
        ],
        {
          formulas: [f("n-Butane Stability", "\\text{Anti}\\,(180^\\circ) > \\text{Gauche}\\,(60^\\circ) > \\text{Part. Ecl.}\\,(120^\\circ) > \\text{Full Ecl.}\\,(0^\\circ)")],
          trap: "Saying Anti is ALWAYS more stable than Gauche for every 1,2-disubstituted ethane — ethylene glycol and 2-chloroethanol are MORE stable in **Gauche** due to intramolecular H-bonding!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conformations", "PYQ"]
        }
      ),
      fc(
        "Alkenes Preparation: E2 (Saytzeff vs Hofmann), E1 & Lindlar/Birch",
        "Alkenes Preparation",
        "Compare Saytzeff vs Hofmann elimination, alcohol dehydration, and partial alkyne reductions (Lindlar vs Birch).",
        "**E2** (alc. $\\text{KOH}$, concerted ANTI-periplanar): normally gives **Saytzeff** (more substituted, more stable alkene); switches to **Hofmann** (less substituted terminal alkene!) with bulky base ($t\\text{-BuO}^-$), poor leaving group ($-\\text{F}$), or bulky $-\\text{NR}_3^+ / -\\text{SR}_2^+$! **Acid dehydration of alcohols (E1)**: rate $3^\\circ > 2^\\circ > 1^\\circ$, forms carbocation $\\Rightarrow$ **rearrangements occur**! **Alkyne partial reduction**: $\\text{H}_2 + \\text{Pd/C}$ poisoned with $\\text{BaSO}_4$/quinoline (**Lindlar**) $\\to$ **CIS-alkene**; **$\text{Na/liq. NH}_3$ (Birch)** $\\to$ **TRANS-alkene**!",
        [
          "Remember $\\text{Na/liq. NH}_3$ does NOT reduce terminal alkynes cleanly (forms sodium acetylide instead!).",
          "Dehalogenation of vicinal dihalides with $\\text{Zn}$ dust/alcohol or $\\text{NaI}$/acetone is stereospecifically **ANTI-elimination** (meso-2,3-dibromobutane $\\to$ trans-2-butene; dl $\\to$ cis-2-butene!).",
          "Dehydration of 3,3-dimethylbutan-2-ol with $\\text{H}_2\\text{SO}_4$ undergoes 1,2-methyl shift to yield **2,3-dimethylbut-2-ene** as major product!"
        ],
        {
          formulas: [f("Cis vs Trans Alkene", "\\text{Alkyne} \\xrightarrow{\\text{Lindlar}} \\text{cis},\\quad \\text{Alkyne} \\xrightarrow{\\text{Na/liq. NH}_3} \\text{trans}")],
          trap: "Using Saytzeff product for 2-fluorobutane + alc. $\\text{KOH}$ (poor leaving group $\\text{F}$ gives **Hofmann** 1-butene!) or forgetting carbocation rearrangement in acid dehydration of alcohols!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alkenes", "High-Yield"]
        }
      ),
      fc(
        "Markovnikov Addition vs Kharasch Peroxide Effect",
        "Alkene Reactions",
        "Compare ionic Markovnikov addition of $\\text{HX}$ with the free-radical Kharasch peroxide effect — and state WHICH $\\text{HX}$ shows it!",
        "Ionic ($\\text{HX}$, no peroxide): proceeds via **more stable carbocation** ($\\text{H}^+$ goes to C with more H; **rearrangements occur**!). **Kharasch Peroxide Effect ($\\text{ROOR}$)**: proceeds via **more stable carbon free radical** ($\\text{Br}^\\bullet$ adds first to less substituted C $\\Rightarrow$ **anti-Markovnikov**, NO rearrangement!). Works **STRICTLY FOR $\\text{HBr}$ ONLY** — NEVER for $\\text{HCl}, \\text{HF},$ or $\\text{HI}$!",
        [
          "Why peroxide effect FAILS for $\\text{HCl}$ and $\\text{HI}$: in $\\text{HCl}$, H-abstraction step (breaking strong H–Cl bond) is endothermic; in $\\text{HI}$, $\\text{I}^\\bullet$ addition to $\\text{C=C}$ is endothermic — ONLY $\\text{HBr}$ has BOTH propagation steps exothermic!",
          "Watch **3,3,3-trifluoropropene** ($\\text{CF}_3\\text{-CH=CH}_2$) + $\\text{HBr}$ (ionic, NO peroxide!): because strong $-I$ of $\\text{CF}_3$ destabilizes the adjacent cation, it gives **anti-Markovnikov** $\\text{CF}_3\\text{CH}_2\\text{CH}_2\\text{Br}$ even WITHOUT peroxide!",
          "Reactivity of alkenes toward $\\text{HX}$ follows carbocation stability: $( \\text{CH}_3 )_2\\text{C=CH}_2 > \\text{CH}_3\\text{CH=CH}_2 > \\text{CH}_2\\text{=CH}_2$."
        ],
        {
          formulas: [f("Peroxide Rule", "\\text{Alkene} + \\text{HBr} \\xrightarrow{\\text{ROOR}} \\text{Anti-Markovnikov (HBr ONLY!)}")],
          trap: "Applying the anti-Markovnikov peroxide effect to $\\text{HCl} + \\text{ROOR}$ or $\\text{HI} + \\text{ROOR}$ — both STILL give normal Markovnikov products!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alkenes", "Trap"]
        }
      ),
      fc(
        "Three Alkene Hydration Methods Compared",
        "Alkene Reactions",
        "Compare Acid-Catalyzed Hydration, Oxymercuration-Demercuration (OMDM), and Hydroboration-Oxidation (HBO) on orientation, stereochemistry, and rearrangement.",
        "1) **$\\text{H}_2\\text{O}/\\text{H}^+$**: Markovnikov, **rearrangement YES**, non-stereospecific. 2) **OMDM ($\\text{Hg(OAc)}_2/\\text{H}_2\\text{O}$ then $\\text{NaBH}_4$)**: **Markovnikov**, **NO rearrangement** (cyclic mercurinium ion!), anti-addition. 3) **HBO ($\\text{BH}_3\\cdot\\text{THF}$ then $\\text{H}_2\\text{O}_2/\\text{OH}^-$)**: **Anti-Markovnikov**, **NO rearrangement**, **SYN-addition**!",
        [
          "Classic test case: **3,3-dimethylbut-1-ene**: $\\text{H}_3\\text{O}^+ \\to$ rearranged $3^\\circ$ alcohol (2,3-dimethylbutan-2-ol); **OMDM** $\\to$ unrearranged $2^\\circ$ alcohol (3,3-dimethylbutan-2-ol); **HBO** $\\to$ $1^\\circ$ alcohol (3,3-dimethylbutan-1-ol)!",
          "In HBO, **H comes from $\\text{BH}_3$** and **OH comes from $\\text{H}_2\\text{O}_2$** (useful in $\\text{BD}_3 / \\text{H}_2\\text{O}_2$ isotope-labeling questions!).",
          "In OMDM with alcohol $\\text{ROH}$ instead of $\\text{H}_2\\text{O}$ (alkoxymercuration), it synthesizes Markovnikov **ethers** without rearrangement!"
        ],
        {
          formulas: [f("3 Hydrations", "\\text{H}_3\\text{O}^+\\;(\\text{M, rearr.}),\\; \\text{OMDM}\\;(\\text{M, no rearr.}),\\; \\text{HBO}\\;(\\text{Anti-M, syn})")],
          trap: "Rearranging the carbon skeleton during Oxymercuration-Demercuration — OMDM NEVER rearranges because the cyclic mercurinium ion prevents free carbocation formation!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hydration", "High-Yield"]
        }
      ),
      fc(
        "Stereochemistry of Alkene Additions (CAR / TAM / CSM)",
        "Alkene Stereochemistry",
        "State the stereochemical outcome of $\\text{Br}_2/\\text{CCl}_4$ (anti), $\\text{OsO}_4$/cold $\\text{KMnO}_4$ (syn), and $\\text{H}_2$/Pt (syn) on cis- vs trans-2-butene.",
        "Mnemonic: **CAR** (**C**is + **A**nti $\\to$ **R**acemic $dl$), **TAM** (**T**rans + **A**nti $\\to$ **M**eso), **CSM** (**C**is + **S**yn $\\to$ **M**eso), **TSR** (**T**rans + **S**yn $\\to$ **R**acemic $dl$)! **ANTI additions**: $\\text{X}_2/\\text{CCl}_4$ (cyclic halonium ion), $\\text{X}_2/\\text{H}_2\\text{O}$, peracid + $\\text{H}_3\\text{O}^+$. **SYN additions**: $\\text{H}_2/\\text{Pd}$, cold dil. $\\text{KMnO}_4$ (Baeyer's), $\\text{OsO}_4/\\text{NaHSO}_3$, $\\text{BH}_3/\\text{H}_2\\text{O}_2$.",
        [
          "Check $\\text{Br}_2/\\text{CCl}_4$ on **cis-2-butene**: Cis + Anti = **Racemic (dl)** mixture of 2,3-dibromobutane! On **trans-2-butene**: Trans + Anti = **Meso**-2,3-dibromobutane!",
          "Check **cold dil. alk. $\\text{KMnO}_4$** (Baeyer's test — purple decolorizes to brown $\\text{MnO}_2$!) on **cis-2-butene**: Cis + Syn = **Meso** butane-2,3-diol!",
          "**NBS** ($N$-bromosuccinimide) + $h\\nu$ / peroxide performs **allylic/benzylic radical bromination** (leaves the double bond intact!)."
        ],
        {
          formulas: [f("Stereo Mnemonic", "\\text{CAR / TAM (Anti)},\\quad \\text{CSM / TSR (Syn)}")],
          trap: "Giving meso product for cis-2-butene + $\\text{Br}_2/\\text{CCl}_4$ — halogenation is strictly ANTI, so cis gives **racemic**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Stereochemistry", "PYQ"]
        }
      ),
      fc(
        "Ozonolysis (Reductive vs Oxidative) & Hot $\\text{KMnO}_4$",
        "Alkene Cleavage",
        "State the exact products of Reductive Ozonolysis, Oxidative Ozonolysis, and Hot Acidic $\\text{KMnO}_4$ cleavage of alkenes.",
        "**Reductive Ozonolysis** ($\\text{O}_3$, then $\\text{Zn/H}_2\\text{O}$ or $\\text{Me}_2\\text{S}$): simply snap $\\text{C=C}$ and cap both ends with $=\\text{O}$ ($\\text{R}_2\\text{C=} \\to$ ketone, $\\text{RCH=} \\to$ aldehyde, $\\text{CH}_2\\text{=} \\to \\text{HCHO}$!). **Oxidative Ozonolysis** ($\\text{O}_3$, then $\\text{H}_2\\text{O}_2$ or $\\text{H}_2\\text{O}$ alone) & **Hot acidic $\\text{KMnO}_4$**: aldehydes oxidize further to carboxylic acids ($\\text{RCH=} \\to \\text{RCOOH}$), while terminal $=\\text{CH}_2$ oxidizes to **$\\text{CO}_2 + \\text{H}_2\\text{O}$** ($\\text{HCOOH}$ in mild $\\text{H}_2\\text{O}_2$ vs $\\text{CO}_2$ in hot $\\text{KMnO}_4$)!",
        [
          "Reverse ozonolysis trick: to rebuild the parent alkene from reductive ozonolysis products, erase the two $=\\text{O}$ atoms and weld the two carbonyl carbons back together with a $\\text{C=C}$ bond!",
          "Reductive ozonolysis of **benzene** gives $3\\,\\text{mol}$ of **glyoxal** ($\\text{OHC-CHO}$); of **o-xylene** gives glyoxal ($3$) + methylglyoxal ($2$) + diacetyl ($1$) in **$3 : 2 : 1$** ratio (proving Kekule resonance!)!",
          "Alkynes on reductive ozonolysis give **1,2-dicarbonyls** ($\\text{R-CO-CO-R}'$), while oxidative ozonolysis / hot $\\text{KMnO}_4$ cleaves them completely to **carboxylic acids** (terminal $\\equiv\\text{CH} \\to \\text{CO}_2$)!"
        ],
        {
          formulas: [f("Reductive Ozonolysis", "\\text{R}_2\\text{C=CHR}' \\xrightarrow{\\text{O}_3,\\;\\text{Zn/H}_2\\text{O}} \\text{R}_2\\text{C=O} + \\text{O=CHR}'")],
          trap: "Giving $\\text{HCHO}$ instead of $\\text{CO}_2 + \\text{H}_2\\text{O}$ when a terminal alkene ($\\text{R-CH=CH}_2$) is cleaved with hot acidic $\\text{KMnO}_4$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ozonolysis", "High-Yield"]
        }
      ),
      fc(
        "Alkynes: Preparation & Terminal Alkyne Acidity Tests",
        "Alkynes",
        "Write key alkyne preparations and the 2 diagnostic precipitate tests distinguishing terminal alkynes from internal alkynes & alkenes.",
        "Prep: $\\text{CaC}_2 + 2\\text{H}_2\\text{O} \\to \\text{HC}\\equiv\\text{CH} + \\text{Ca(OH)}_2$; vicinal/geminal dihalides $\\xrightarrow{\\text{alc. KOH, then NaNH}_2}$ alkyne. Because $sp$-carbon ($50\\%\\,s$) is strongly electronegative, **terminal alkynes ($\\text{RC}\\equiv\\text{CH}$, $pK_a \\approx 25$)** are acidic: (1) $+\\text{Ag(NH}_3)_2^+$ (Tollens') $\\to$ **WHITE ppt** ($\\text{RC}\\equiv\\text{CAg}$); (2) $+\\text{Cu(NH}_3)_2^+$ (ammoniacal $\\text{Cu}_2\\text{Cl}_2$) $\\to$ **RED ppt** ($\\text{RC}\\equiv\\text{CCu}$)!",
        [
          "Acidity order: $\\text{H}_2\\text{O} > \\text{ROH} > \\text{HC}\\equiv\\text{CH} > \\text{RC}\\equiv\\text{CH} > \\text{NH}_3 > \\text{CH}_2\\text{=CH}_2 > \\text{CH}_4$! Therefore $\\text{NaNH}_2$ deprotonates terminal alkynes, whereas aqueous $\\text{NaOH}$ does NOT!",
          "Watch **internal alkyne isomerization**: heating 1-alkyne with alc. $\\text{KOH}$ shifts triple bond INWARD (to more stable internal 2-alkyne), whereas heating internal 2-alkyne with **$\\text{NaNH}_2$** followed by $\\text{H}_2\\text{O}$ shifts it OUTWARD to **1-alkyne** (driven by stable terminal acetylide salt formation!)!",
          "Internal alkynes (like 2-butyne) give **NO precipitate** with Tollens' or ammoniacal $\\text{Cu}_2\\text{Cl}_2$."
        ],
        {
          formulas: [f("Terminal Alkyne Tests", "\\text{Ag(NH}_3)_2^+\\to\\text{White ppt},\\quad \\text{Cu(NH}_3)_2^+\\to\\text{Red ppt}")],
          trap: "Assuming aqueous $\\text{NaOH}$ can deprotonate ethyne or saying 2-butyne gives a red precipitate with ammoniacal $\\text{Cu}_2\\text{Cl}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alkynes", "PYQ"]
        }
      ),
      fc(
        "Alkyne Reactions: Kucherov Hydration & Cyclic Trimerization",
        "Alkynes",
        "Write the products of Kucherov hydration ($\\text{Hg}^{2+}/\\text{H}_2\\text{SO}_4$), hydroboration-oxidation, and red-hot iron tube polymerization of alkynes.",
        "**Kucherov hydration** ($\\text{HgSO}_4/\\text{dil. H}_2\\text{SO}_4, 333\\,\\text{K}$, Markovnikov + tautomerism): **ethyne $\\to$ ethanal ($\\text{CH}_3\\text{CHO}$)**; **ALL higher alkynes $\\to$ ketones** (e.g. propyne $\\to$ acetone!). **Hydroboration-oxidation** of terminal alkyne ($\\text{R}_2\\text{BH}, \\text{H}_2\\text{O}_2/\\text{OH}^-$): gives **ALDEHYDE** ($\\text{RCH}_2\\text{CHO}$, anti-Markovnikov)! **Cyclic polymerization** (red-hot Fe tube, $873\\,\\text{K}$): $3\\,\\text{C}_2\\text{H}_2 \\to$ **Benzene**; $3\\,\\text{CH}_3\\text{C}\\equiv\\text{CH} \\to$ **Mesitylene** (1,3,5-trimethylbenzene)!",
        [
          "Adding 2 eq $\\text{HX}$ to a terminal alkyne gives a **geminal dihalide** ($\\text{RCX}_2\\text{CH}_3$); with $\\text{HBr}/\\text{ROOR}$ (1 eq) gives anti-Markovnikov vinyl bromide.",
          "Dimerization of ethyne with $\\text{Cu}_2\\text{Cl}_2/\\text{NH}_4\\text{Cl}$ gives vinylacetylene ($\\text{CH}_2\\text{=CH-C}\\equiv\\text{CH}$), which adds $\\text{HCl}$ to give **chloroprene** (neoprene monomer!).",
          "Reactivity toward electrophilic addition: **Alkenes are MORE reactive than Alkynes** (vinyl cation intermediate in alkynes is much less stable than alkyl carbocation!) — EXCEPT in nucleophilic addition where alkynes are more reactive."
        ],
        {
          formulas: [f("Kucherov", "\\text{RC}\\equiv\\text{CH} \\xrightarrow{\\text{Hg}^{2+}/\\text{H}^+} \\text{RCOCH}_3"), f("Trimerization", "3\\,\\text{CH}_3\\text{C}\\equiv\\text{CH} \\xrightarrow{\\text{Fe},\\,873\\,\\text{K}} \\text{Mesitylene}")],
          trap: "Predicting an aldehyde from Kucherov hydration of propyne — ONLY ethyne gives an aldehyde; every other terminal alkyne gives a methyl **ketone**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alkynes", "High-Yield"]
        }
      ),
      fc(
        "Benzene: Electrophilic Aromatic Substitution (EAS) & 5 Core Reactions",
        "Aromatic Hydrocarbons",
        "State the EAS mechanism (RDS & isotope effect) and list the exact active electrophiles for all 5 NCERT EAS reactions.",
        "Mechanism: (Step 1, **RDS**) Electrophile $\\text{E}^+$ attacks benzene $\\to$ resonance-stabilized non-aromatic **arenium ($\\sigma$-complex / Wheland) carbocation**; (Step 2, fast) base removes $\\text{H}^+$ restoring aromaticity! Electrophiles: 1) **Nitration** ($\\text{conc. HNO}_3 + \\text{H}_2\\text{SO}_4$): **$\\text{NO}_2^+$**; 2) **Halogenation** ($\\text{X}_2/\\text{FeX}_3$): **$\\text{X}^+$**; 3) **Sulfonation** (fuming $\\text{H}_2\\text{SO}_4$): **neutral $\\text{SO}_3$** (REVERSIBLE!); 4) **FC Alkylation** ($\\text{RX}/\\text{AlCl}_3$): **$\\text{R}^+$**; 5) **FC Acylation** ($\\text{RCOCl}/\\text{AlCl}_3$): **$\\text{R-C}\\equiv\\text{O}^+$**.",
        [
          "Kinetic Isotope Effect ($k_{\\text{H}}/k_{\\text{D}}$): Nitration & Halogenation show **NO primary KIE** ($k_{\\text{H}}/k_{\\text{D}} \\approx 1$, C–H breaks in fast Step 2!), whereas **Sulfonation DOES show KIE** ($k_{\\text{H}}/k_{\\text{D}} > 1$, reversible Step 1 makes C–H breaking rate-influencing!).",
          "Benzene + excess $\\text{Cl}_2$ + UV light ($500\\,\\text{K}$, NO Lewis acid!) undergoes **free-radical addition** to give **BHC / Gammaxene / Lindane** ($\\text{C}_6\\text{H}_6\\text{Cl}_6$, hexachlorocyclohexane) — whereas with $\\text{AlCl}_3$ (dark, cold) it gives **hexachlorobenzene** ($\\text{C}_6\\text{Cl}_6$)!",
          "In $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4$, **$\\text{HNO}_3$ acts as a BASE** (accepts proton from stronger $\\text{H}_2\\text{SO}_4$)!"
        ],
        {
          formulas: [f("Active Electrophiles", "\\text{NO}_2^+,\\; \\text{Cl}^+,\\; \\text{SO}_3\\;(\\text{neutral}),\\; \\text{R}^+,\\; \\text{RCO}^+")],
          trap: "Saying $\\text{HSO}_3^+$ is the main sulfonation electrophile (NCERT highlights neutral $\\text{SO}_3$!) or mixing up Gammaxene ($\\text{C}_6\\text{H}_6\\text{Cl}_6$, UV addition) with $\\text{C}_6\\text{Cl}_6$ ($\text{AlCl}_3$ substitution)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Benzene", "High-Yield"]
        }
      ),
      fc(
        "Friedel-Crafts Limitations & Rearrangements",
        "Aromatic Hydrocarbons",
        "List the 3 major limitations of Friedel-Crafts Alkylation and explain why FC Acylation solves two of them.",
        "FC Alkylation problems: (1) **Carbocation rearrangement** (e.g. benzene + n-propyl chloride/$\\text{AlCl}_3$ gives **isopropylbenzene / cumene** as MAJOR product, NOT n-propylbenzene!); (2) **Polyalkylation** (alkyl group activates the ring further!); (3) **FAILS** on strongly deactivated rings ($-\\text{NO}_2, -\\text{CN}, -\\text{CHO}, -\\text{COOH}, -\\text{SO}_3\\text{H}$) AND **FAILS on aniline** ($-\\text{NH}_2$ complexes with Lewis acid $\\text{AlCl}_3$ to form strongly deactivating $-\\text{NH}_2^+\\text{AlCl}_3^-$!)!",
        [
          "To make **n-propylbenzene** cleanly: perform **FC Acylation** ($\\text{CH}_3\\text{CH}_2\\text{COCl}/\\text{AlCl}_3 \\to$ propiophenone, **NO rearrangement & NO polyacylation** because $-\\text{COR}$ deactivates the ring!), followed by **Clemmensen / Wolff-Kishner reduction**!",
          "Vinyl halides ($\\text{CH}_2\\text{=CHCl}$) and aryl halides ($\\text{PhCl}$) CANNOT be used as alkylating agents in FC alkylation (partial double-bond character prevents C–Cl cleavage!).",
          "Nitrobenzene is so unreactive in Friedel-Crafts reactions that it is actually used as a **SOLVENT** for FC reactions!"
        ],
        {
          formulas: [f("Clean n-Alkyl Route", "\\text{PhH} \\xrightarrow{\\text{RCOCl/AlCl}_3} \\text{PhCOR} \\xrightarrow{\\text{Zn-Hg/HCl}} \\text{PhCH}_2\\text{R}")],
          trap: "Predicting n-propylbenzene from benzene + 1-chloropropane + $\\text{AlCl}_3$ — 1,2-hydride shift gives **cumene (isopropylbenzene)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Friedel-Crafts", "PYQ"]
        }
      ),
      fc(
        "Directing Effects, Reactivity & Birch Reduction of Benzene",
        "Aromatic Hydrocarbons",
        "Classify substituents into the 3 EAS categories and state the product of Birch reduction on substituted benzenes.",
        "1) **Activating & o,p-directing**: $-\\text{O}^- > -\\text{NR}_2 > -\\text{NH}_2 > -\\text{OH} > -\\text{OR} > -\\text{NHCOR} > -\\text{R}$ ($+M$ or $+H$ boosts ring density at o,p). 2) **DEACTIVATING yet o,p-directing**: **Halogens ($-\\text{F}, -\\text{Cl}, -\\text{Br}, -\\text{I}$)** ($-I$ lowers rate below benzene, $+M$ directs incoming $\\text{E}^+$ to o,p!). 3) **Deactivating & meta-directing**: $-\\text{NR}_3^+ > -\\text{NO}_2 > -\\text{CN} > -\\text{SO}_3\\text{H} > -\\text{CHO} > -\\text{COR} > -\\text{COOH}$.",
        [
          "When two groups compete on a benzene ring, the **STRONGER ACTIVATING group** ALWAYS dictates orientation!",
          "**Birch Reduction** ($\\text{Na/liq. NH}_3 + \\text{EtOH}$): reduces benzene to unconjugated **1,4-cyclohexadiene**. With an **EDG** ($-\\text{OMe}, -\\text{Me}$), double bonds STAY ON the EDG carbon; with an **EWG** ($-\\text{COOH}$), double bonds STAY AWAY from the EWG carbon!",
          "Side-chain oxidation: hot $\\text{KMnO}_4$ oxidizes ANY alkylbenzene carrying at least **ONE benzylic H** cleanly to **benzoic acid ($\\text{PhCOOH}$)** — tert-butylbenzene (0 benzylic H!) is NOT oxidized!"
        ],
        {
          formulas: [f("Benzylic Oxidation", "\\text{Ph-CHR}_2 \\xrightarrow{\\text{KMnO}_4,\\,\\Delta} \\text{Ph-COOH}\\;(\\text{fails for }\\text{Ph-CMe}_3)")],
          trap: "Classifying $-\\text{Cl}$ as an activating group because it is o,p-directing, or thinking $\\text{Ph-C(CH}_3)_3$ oxidizes to benzoic acid with $\\text{KMnO}_4$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Directing Effects", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Alkanes: Synthesis, Halogenation & Conformations",
        [
          "Wurtz ($2\\text{RX} + 2\\text{Na}$): symmetrical even-C ($3^\\circ$ RX gives elimination!). Corey-House ($\\text{R}_2\\text{CuLi} + \\text{R}'\\text{X}$): unsymmetrical/odd-C. Kolbe electrolysis: $\\text{R-R} + \\text{CO}_2$ at anode, $\\text{H}_2 + \\text{OH}^-$ at cathode (pH rises). Soda-lime: loses 1 C via carbanion.",
          "Radical halogenation selectivity ($1^\\circ:2^\\circ:3^\\circ$): $\\text{Cl}_2$ ($1:3.8:5$, statistically weighted!) vs $\\text{Br}_2$ ($1:82:1600$, super selective for $3^\\circ$/allylic/benzylic!). $\\text{I}_2$ needs $\\text{HIO}_3/\\text{HNO}_3$.",
          "Controlled oxidation of $\\text{CH}_4$: $\\text{Cu}/523\\,\\text{K} \\to \\text{CH}_3\\text{OH}$; $\\text{Mo}_2\\text{O}_3 \\to \\text{HCHO}$; aromatization of hexane ($\\text{Cr}_2\\text{O}_3/\\text{Al}_2\\text{O}_3, 773\\,\\text{K}$) $\\to$ benzene.",
          "n-Butane stability: Anti ($180^\\circ$) $>$ Gauche ($60^\\circ$) $>$ Part. Ecl. ($120^\\circ$) $>$ Full Ecl. ($0^\\circ$); ethylene glycol prefers **Gauche** (intra H-bond!)."
        ],
        {
          highYield: true,
          values: [v("Br2 vs Cl2 Selectivity", "Br2 1:82:1600 vs Cl2 1:3.8:5"), v("Gauche > Anti", "Ethylene glycol (H-bond)")],
          formulas: [f("Wurtz", "2\\text{RX} + 2\\text{Na} \\xrightarrow{\\text{ether}} \\text{R-R} + 2\\text{NaX}")]
        }
      ),
      note(
        "Alkenes: Elimination, Additions, Stereo & Ozonolysis",
        [
          "E2 gives Saytzeff (switches to Hofmann with $t\\text{-BuO}^-$, $-\\text{F}$, $-\\text{NR}_3^+$); E1 alcohol dehydration rearranges; Lindlar $\\to$ cis-alkene, Birch ($\\text{Na/liq. NH}_3$) $\\to$ trans-alkene.",
          "Kharasch peroxide effect (anti-Markovnikov radical) works **STRICTLY for $\\text{HBr}$ ONLY** (NOT HCl or HI!).",
          "3 Hydrations: $\\text{H}_3\\text{O}^+$ (M + rearrangement), OMDM (M, NO rearrangement, anti), HBO (Anti-M, NO rearrangement, syn).",
          "Stereochemistry: **CAR** (Cis + Anti $\\to$ Racemic), **TAM** (Trans + Anti $\\to$ Meso), **CSM** (Cis + Syn $\\to$ Meso). Anti: $\\text{X}_2/\\text{CCl}_4$; Syn: $\\text{H}_2/\\text{Pd}$, cold $\\text{KMnO}_4$, $\\text{OsO}_4$, HBO.",
          "Reductive ozonolysis ($\\text{O}_3, \\text{Zn/H}_2\\text{O}$) gives aldehydes/ketones; hot acidic $\\text{KMnO}_4$ turns $=\\text{CH}_2 \\to \\text{CO}_2$ and $\\text{RCH}= \\to \\text{RCOOH}$."
        ],
        {
          highYield: true,
          values: [v("Peroxide Effect", "HBr ONLY"), v("Stereo Mnemonic", "CAR/TAM (Anti) & CSM/TSR (Syn)")],
          formulas: [f("HBO", "\\text{Alkene} \\xrightarrow{1.\\,\\text{BH}_3\\; 2.\\,\\text{H}_2\\text{O}_2/\\text{OH}^-} \\text{Anti-M, Syn Alcohol}")]
        }
      ),
      note(
        "Alkynes: Acidity, Hydration & Polymerization",
        [
          "Terminal alkynes ($sp$ C) give **white ppt** with Tollens' ($\\text{Ag(NH}_3)_2^+$) and **red ppt** with ammoniacal $\\text{Cu}_2\\text{Cl}_2$ (internal alkynes give NO ppt).",
          "Acidity: $\\text{H}_2\\text{O} > \\text{ROH} > \\text{RC}\\equiv\\text{CH} > \\text{NH}_3$ (deprotonated by $\\text{NaNH}_2$, NOT $\\text{NaOH}$!).",
          "Kucherov hydration ($\\text{Hg}^{2+}/\\text{H}_2\\text{SO}_4$): ethyne $\\to$ ethanal; all other alkynes $\\to$ ketones; HBO of terminal alkyne $\\to$ aldehyde.",
          "Red-hot Fe tube ($873\\,\\text{K}$): $3\\,\\text{C}_2\\text{H}_2 \\to$ benzene; $3\\,$propyne $\\to$ mesitylene."
        ],
        {
          highYield: true,
          values: [v("Ethyne vs Higher Alkyne + Hg2+/H+", "Ethanal vs Ketones"), v("Red Hot Fe + Propyne", "Mesitylene")],
          formulas: [f("Kucherov", "\\text{RC}\\equiv\\text{CH} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Hg}^{2+}/\\text{H}^+} \\text{RCOCH}_3")]
        }
      ),
      note(
        "Benzene & Electrophilic Aromatic Substitution (EAS)",
        [
          "EAS goes via arenium $\\sigma$-complex (RDS = electrophile attack; sulfonation is reversible and shows KIE!). Electrophiles: $\\text{NO}_2^+, \\text{X}^+, \\text{SO}_3$ (neutral), $\\text{R}^+, \\text{RCO}^+$.",
          "FC Alkylation rearranges (n-PrCl $\\to$ cumene!), polyalkylates, and FAILS on strongly deactivated rings ($-\\text{NO}_2$) and aniline ($-\\text{NH}_2$ complexes $\\text{AlCl}_3$!). FC Acylation avoids rearrangement & polyacylation.",
          "Directing rules: EDG $\\to$ activating o,p; **Halogens $\\to$ DEACTIVATING o,p** ($-I > +M$ rate, $+M$ orientation); EWG $\\to$ deactivating meta.",
          "Hot $\\text{KMnO}_4$ oxidizes any alkylbenzene with $\\ge 1$ benzylic H to $\\text{PhCOOH}$ (fails on tert-butylbenzene!); Birch reduction gives 1,4-cyclohexadiene."
        ],
        {
          highYield: true,
          values: [v("Halogens on Benzene", "Deactivating yet o,p-directing"), v("Benzene + Cl2 / UV", "BHC / Gammaxene (C6H6Cl6)")],
          formulas: [f("Nitration", "\\text{HNO}_3 + 2\\text{H}_2\\text{SO}_4 \\rightarrow \\text{NO}_2^+ + \\text{H}_3\\text{O}^+ + 2\\text{HSO}_4^-")]
        }
      )
    ],
    mindMap: [
      branch("Alkanes", "Synthesis, halogenation & conformations", [
        ["Preparations", "Wurtz (even, no 3 deg), Corey-House (unsym), Kolbe, Soda-lime", "", true],
        ["Halogenation & Butane", "Br2 super selective (1:82:1600); Anti > Gauche (except glycol)", "", true]
      ]),
      branch("Alkenes", "Elimination, hydration, stereo & ozonolysis", [
        ["Prep & Peroxide", "Lindlar cis, Birch trans; Kharasch = HBr ONLY", "", true],
        ["Hydrations & Stereo", "H3O+ rearranges, OMDM/HBO don't; CAR/TAM & CSM/TSR", "", true],
        ["Ozonolysis", "Zn/H2O -> aldehydes/ketones; hot KMnO4 -> acids/CO2", "", true]
      ]),
      branch("Alkynes", "Acidity, hydration & cyclization", [
        ["Terminal Acidity", "White ppt Tollens', red ppt Cu(NH3)2+", "", true],
        ["Kucherov & Trimer", "Ethyne->ethanal, others->ketones; 3 C2H2 -> benzene", "", true]
      ]),
      branch("Benzene & EAS", "Electrophiles, Friedel-Crafts & directing", [
        ["EAS & FC Limits", "NO2+, SO3, RCO+; FC rearranges & fails on PhNO2/PhNH2", "", true],
        ["Directing & Oxidation", "Halogens deactivating o,p; KMnO4 needs benzylic H", "", true]
      ])
    ]
  },

  {
    slug: "states-of-matter",
    overview: "Gas laws & graphical traps, Dalton's law & aqueous tension, Graham's law of diffusion/effusion, compressibility factor Z, van der Waals equation & Boyle/critical/inversion temperatures, liquefaction of gases, Andrews isotherms, and liquid vapour pressure/Clausius-Clapeyron.",
    flashcards: [
      fc(
        "Gas Laws & Isobar/Isochore Graph Slope Traps",
        "Ideal Gas Laws",
        "State Boyle's, Charles's, and Gay-Lussac's laws, and how to compare $T_1$ vs $T_2$ or $P_1$ vs $P_2$ from straight-line slopes.",
        "Boyle ($T, n$ const): $PV = k$ (hyperbola; $P$ vs $1/V$ linear with slope $nRT$). Charles ($P, n$ const): $V \\propto T$ ($V_t = V_0(1 + t/273.15)$, intercepts $-273.15^\\circ\\text{C}$!). Gay-Lussac ($V, n$ const): $P \\propto T$. On **$V$-$T$ isobars**, slope $= \\frac{nR}{P} \\propto \\frac{1}{P}$ (STEEPER line = LOWER pressure!). On **$P$-$T$ isochores**, slope $= \\frac{nR}{V} \\propto \\frac{1}{V}$ (STEEPER line = SMALLER volume!).",
        [
          "On a $P$-$V$ isotherm, the hyperbola sitting FARTHER from the origin has the **HIGHER temperature** ($PV = nRT$ is larger!).",
          "Values of gas constant $R$: $8.314\\,\\text{J/(mol}\\cdot\\text{K)} = 0.0821\\,\\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)} = 0.08314\\,\\text{L}\\cdot\\text{bar/(mol}\\cdot\\text{K)} \\approx 2\\,\\text{cal/(mol}\\cdot\\text{K)}$.",
          "Combined gas law (fixed mass): $\\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2}$ (open vessel heated at constant $P, V$: $n_1 T_1 = n_2 T_2$!)."
        ],
        {
          formulas: [f("Open Vessel Heating", "n_1 T_1 = n_2 T_2\\;(\\text{const }P, V)"), f("Isobar Slope", "\\text{Slope}_{V\\text{-}T} = \\frac{nR}{P} \\propto \\frac{1}{P}")],
          trap: "Reading a steeper isobar on a $V$-$T$ graph as HIGHER pressure — since $V = (nR/P)T$, a steeper slope strictly means **LOWER pressure**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gas Laws", "Graphs"]
        }
      ),
      fc(
        "Dalton's Law of Partial Pressures & Aqueous Tension",
        "Gas Mixtures",
        "Write Dalton's law for non-reacting gases, mole-fraction link, and dry gas pressure collected over water.",
        "$P_{\\text{total}} = \\sum P_i$ with $P_i = X_i P_{\\text{total}}$ (valid ONLY for **non-reacting** gases — fails for $\\text{NH}_3 + \\text{HCl}$ or $\\text{NO} + \\text{O}_2$!). Over water: **$P_{\\text{dry gas}} = P_{\\text{moist total}} - P_{\\text{aqueous tension}}$** (aqueous tension depends ONLY on temperature!).",
        [
          "When compressing a moist gas at constant temperature $T$ (e.g. halving volume $V \\to V/2$): **DO NOT double $P_{\\text{moist}}$ directly!** Subtract aqueous tension $p_{\\text{aq}}$ first, double $P_{\\text{dry}}$, then add $p_{\\text{aq}}$ back: $P_2 = 2(P_1 - p_{\\text{aq}}) + p_{\\text{aq}}$!",
          "Because water vapour condenses when compressed beyond saturation, $p_{\\text{aq}}$ stays CONSTANT at fixed $T$.",
          "Amagat's law of partial volumes: $V_{\\text{total}} = \\sum V_i$ at constant $T, P$."
        ],
        {
          formulas: [f("Partial Pressure", "P_i = X_i P_{\\text{total}}"), f("Moist Gas Compression", "P_2 = \\frac{V_1}{V_2}(P_1 - p_{\\text{aq}}) + p_{\\text{aq}}")],
          trap: "Doubling the total moist gas pressure when halving volume — aqueous tension stays CONSTANT at constant $T$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dalton", "Trap"]
        }
      ),
      fc(
        "Graham's Law of Diffusion & Effusion",
        "Graham's Law",
        "Write all 4 forms of Graham's law (at equal $P$ and unequal $P$) plus the enrichment ratio after $n$ effusion steps.",
        "Rate of effusion $r \\propto \\frac{P A}{\\sqrt{M T}}$. At same $T, P$: $\\frac{r_1}{r_2} = \\frac{V_1 / t_1}{V_2 / t_2} = \\frac{n_1 / t_1}{n_2 / t_2} = \\frac{l_1 / t_1}{l_2 / t_2} = \\sqrt{\\frac{M_2}{M_1}} = \\sqrt{\\frac{d_2}{d_1}}$. At DIFFERENT pressures $P_1, P_2$ (same $T$): **$\\frac{r_1}{r_2} = \\frac{P_1}{P_2}\\sqrt{\\frac{M_2}{M_1}}$**!",
        [
          "WARNING ON MASS RATE ($w/t$): Graham's law applies to **MOLE/VOLUME** rate ($n/t$)! Mass rate ratio is $\\frac{w_1/t_1}{w_2/t_2} = \\frac{n_1 M_1 / t_1}{n_2 M_2 / t_2} = \\sqrt{\\frac{M_1}{M_2}}$ (INVERTED — heavier gas effuses MORE GRAMS per second if molar rate scales as $1/\\sqrt{M}$!)!",
          "For a gas mixture ($n_1, n_2$) effusing through a pinhole: initial effused mole ratio $= \\frac{n_1}{n_2}\\sqrt{\\frac{M_2}{M_1}}$; after $k$ successive enrichment stages: $\\left(\\frac{n_1'}{n_2'}\\right)_k = \\frac{n_1}{n_2}\\left(\\sqrt{\\frac{M_2}{M_1}}\\right)^k$!",
          "Meeting-point tube ($\text{NH}_3$ $M=17$ at one end, $\\text{HCl}$ $M=36.5$ at other end of length $L$): white $\\text{NH}_4\\text{Cl}$ ring forms closer to heavier $\\text{HCl}$ ($\frac{x_{\\text{NH}_3}}{L - x_{\\text{NH}_3}} = \\sqrt{\\frac{36.5}{17}} \\approx 1.465$)."
        ],
        {
          formulas: [f("General Graham's Law", "\\frac{r_1}{r_2} = \\frac{P_1}{P_2}\\sqrt{\\frac{M_2}{M_1}}"), f("Mass Effusion Rate", "\\frac{w_1/t_1}{w_2/t_2} = \\sqrt{\\frac{M_1}{M_2}}"), f("k-Stage Enrichment", "\\left(\\frac{n_1'}{n_2'}\\right)_k = \\frac{n_1}{n_2}\\left(\\frac{M_2}{M_1}\\right)^{k/2}")],
          trap: "Using $\\sqrt{M_2/M_1}$ when the question asks for **MASS** diffused per second instead of **MOLES/VOLUME** diffused per second!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graham Law", "High-Yield"]
        }
      ),
      fc(
        "Compressibility Factor ($Z$) & Real Gas Curves",
        "Real Gases",
        "Define compressibility factor $Z$, interpret $Z < 1$ vs $Z > 1$, and explain the $Z$ vs $P$ curves of $\\text{H}_2, \\text{He}, \\text{CH}_4, \\text{CO}_2$.",
        "$Z = \\frac{PV}{nRT} = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}}$ ($Z = 1$ for ideal gas at all $P, T$). **$Z < 1$**: attractive forces dominate ($V_{\\text{real}} < V_{\\text{ideal}}$, MORE compressible than ideal, e.g. $\\text{CO}_2, \\text{CH}_4$ at moderate $P$!). **$Z > 1$**: repulsive/finite-size forces dominate ($V_{\\text{real}} > V_{\\text{ideal}}$, LESS compressible, ALL gases at very high $P$, and **$\\text{H}_2, \\text{He}$ at ALL pressures at $298\\,\\text{K}$**!).",
        [
          "At $P \\to 0$, EVERY real gas approaches $Z = 1$ (ideal behavior).",
          "At room temperature ($298\\,\\text{K}$), $\\text{H}_2$ and $\\text{He}$ are ALREADY above their Boyle temperatures ($T_B(\\text{H}_2) \\approx 110\\,\\text{K}, T_B(\\text{He}) \\approx 23\\,\\text{K}$), so their $Z$ vs $P$ curves show NO dip below $1$ — they rise linearly right from $Z = 1$!",
          "Deeper initial dip below $Z = 1$ indicates stronger intermolecular attractions (larger $a$, e.g. $\\text{CO}_2$ dips deeper than $\\text{CH}_4 > \\text{N}_2$)."
        ],
        {
          formulas: [f("Compressibility Factor", "Z = \\frac{PV}{nRT} = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}}")],
          trap: "Saying $Z < 1$ means repulsive forces dominate — $Z < 1$ means $V_{\\text{real}} < V_{\\text{ideal}}$ (molecules pull each other closer $\\Rightarrow$ **ATTRACTIVE forces dominate**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Real Gases", "High-Yield"]
        }
      ),
      fc(
        "van der Waals Equation: Meaning & Units of $a$ and $b$",
        "Real Gases",
        "Write the van der Waals equation, physical meaning & units of $a$ and $b$, and the exact $b = 4 V_{\\text{mol}}$ relation.",
        "$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$. Pressure correction $+\\frac{an^2}{V^2}$ accounts for **intermolecular attraction** ($a$ unit: $\\text{atm}\\cdot\\text{L}^2\\text{mol}^{-2}$; larger $a \\implies$ easier liquefaction!). Volume correction $-nb$ accounts for **excluded molecular volume** ($b = 4 N_A \\cdot \\frac{4}{3}\\pi r^3$, unit: $\\text{L}\\cdot\\text{mol}^{-1}$, $4\\times$ actual volume of $1\\,\\text{mol}$ spheres!).",
        [
          "Both $a$ and $b$ are independent of $P, V, T$ (characteristic constants of the gas).",
          "Typical $a$ order (polarity & size): $\\text{H}_2\\text{O} > \\text{NH}_3 > \\text{SO}_2 > \\text{Cl}_2 > \\text{CO}_2 > \\text{CH}_4 > \\text{O}_2 > \\text{N}_2 > \\text{H}_2 > \\text{He}$!",
          "Because $P_{\\text{ideal}} = P_{\\text{obs}} + \\frac{an^2}{V^2}$, intermolecular attraction makes observed real pressure LOWER than ideal pressure."
        ],
        {
          formulas: [f("van der Waals", "\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT"), f("Co-Volume b", "b = 4\\,N_A\\left(\\frac{4}{3}\\pi r^3\\right)")],
          trap: "Writing $P - \\frac{an^2}{V^2}$ instead of $P + \\frac{an^2}{V^2}$ (remember $P_{\\text{obs}}$ is smaller, so you ADD $\\frac{an^2}{V^2}$ to recover $P_{\\text{ideal}}$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["van der Waals", "Formula"]
        }
      ),
      fc(
        "van der Waals Limits: Low $P$, High $P$ & Virial Form",
        "Real Gases",
        "Derive the simplified $Z$ equations at low pressure, high pressure, and the 2nd virial coefficient $B(T)$.",
        "**Low/Moderate $P$** (neglect $b$ vs huge $V_m$): **$Z = 1 - \\frac{a}{V_m RT} < 1$**. **High $P$** (neglect $a/V_m^2$ vs huge $P$): **$Z = 1 + \\frac{Pb}{RT} > 1$** (straight line with positive slope $+\\frac{b}{RT}$!). **Virial expansion**: $Z = 1 + \\left(b - \\frac{a}{RT}\\right)\\frac{1}{V_m} + \\frac{b^2}{V_m^2} + \\dots$, so $2^{\\text{nd}}$ virial coefficient $B = b - \\frac{a}{RT}$!",
        [
          "At **Boyle Temperature $T_B$**, the 2nd virial coefficient vanishes ($B = b - \\frac{a}{RT_B} = 0 \\implies \\mathbf{T_B = \\frac{a}{Rb}}$), so $\\left(\\frac{\\partial Z}{\\partial P}\\right)_{P\\to 0} = 0$ and the real gas obeys Boyle's law over the widest low-$P$ range!",
          "Slope of $Z$ vs $P$ at high pressure directly gives $b = \\text{slope} \\times RT$ (for $\\text{H}_2$ and $\\text{He}$, $a \\approx 0 \\implies Z = 1 + \\frac{Pb}{RT}$ across all pressures!).",
          "Note: at $T < T_B$, initial slope of $Z$ vs $P$ is NEGATIVE (dips below $1$); at $T > T_B$, initial slope is POSITIVE (stays above $1$!)."
        ],
        {
          formulas: [f("Low P vs High P", "Z_{\\text{low }P} = 1 - \\frac{a}{V_m RT},\\quad Z_{\\text{high }P} = 1 + \\frac{Pb}{RT}"), f("2nd Virial & T_B", "B = b - \\frac{a}{RT},\\quad T_B = \\frac{a}{Rb}")],
          trap: "Using $Z = 1 + \\frac{Pb}{RT}$ at low pressure for $\\text{CO}_2$ (works at low $P$ ONLY for $\\text{H}_2/\\text{He}$ where $a \\approx 0$; for $\\text{CO}_2$, low $P$ has $Z = 1 - \\frac{a}{V_m RT} < 1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Real Gases", "PYQ"]
        }
      ),
      fc(
        "Critical Constants, Liquefaction & $T_c : T_B : T_i$ Ratios",
        "Critical Phenomena",
        "Write $V_c, P_c, T_c, Z_c$, Andrews's critical condition for liquefaction, and the exact ratio $T_c : T_B : T_i$.",
        "$V_c = 3b$, $P_c = \\frac{a}{27b^2}$, $T_c = \\frac{8a}{27Rb}$, and critical compressibility **$Z_c = \\frac{P_c V_c}{RT_c} = \\frac{3}{8} = 0.375$** (universal for ALL van der Waals gases!). A gas can be liquefied by pressure alone **ONLY at or below $T_c$** ($T \\le T_c$)! Exact order: **$T_c < T_B < T_i$** with $T_c = \\frac{8}{27}T_B$ and $T_i = 2T_B = \\frac{27}{4}T_c = 6.75\\,T_c$!",
        [
          "Easier liquefaction $\\iff$ HIGHER $T_c$ $\\iff$ LARGER $a/b$ (mainly larger $a$): $\\text{NH}_3 (405\\,\\text{K}) > \\text{CO}_2 (304.1\\,\\text{K} = 30.98^\\circ\\text{C}) > \\text{O}_2 (154\\,\\text{K}) > \\text{N}_2 (126\\,\\text{K}) > \\text{H}_2 (33\\,\\text{K}) > \\text{He} (5.2\\,\\text{K})$!",
          "At the critical point $(P_c, V_c, T_c)$, liquid and vapour phases become indistinguishable (meniscus vanishes, $\\Delta H_{\\text{vap}} = 0$, surface tension $= 0$!).",
          "Above $T_c$, a substance is a **supercritical fluid** — NO amount of pressure can liquefy it!"
        ],
        {
          formulas: [f("Critical Constants", "V_c = 3b,\\; P_c = \\frac{a}{27b^2},\\; T_c = \\frac{8a}{27Rb},\\; Z_c = \\frac{3}{8}"), f("Temperature Order", "T_c\\left(\\frac{8}{27}\\right) < T_B(1) < T_i(2)")],
          trap: "Mixing up $T_B$ ($\\frac{a}{Rb}$) and $T_i$ ($\\frac{2a}{Rb}$), or thinking high pressure alone can liquefy $\\text{CO}_2$ at $40^\\circ\\text{C}$ ($> T_c = 30.98^\\circ\\text{C}$ — IMPOSSIBLE!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Critical Constants", "High-Yield"]
        }
      ),
      fc(
        "KTG Molecular Speeds & Collision Parameters (Chemistry)",
        "Kinetic Molecular Theory",
        "Write $u_{\\text{mp}}, u_{\\text{avg}}, u_{\\text{rms}}$ and state how collision frequency $Z_1$ and binary collisions $Z_{11}$ scale with $P$ and $T$.",
        "$u_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}$, $u_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}$, $u_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ ($u_{\\text{mp}} : u_{\\text{avg}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$). Single-molecule collision frequency: $Z_1 = \\sqrt{2}\\pi\\sigma^2 u_{\\text{avg}} N^*$ ($N^* = N/V$); total bimolecular collisions per unit volume per sec: **$Z_{11} = \\frac{1}{2}Z_1 N^* = \\frac{1}{\\sqrt{2}}\\pi\\sigma^2 u_{\\text{avg}} (N^*)^2$**!",
        [
          "Notice the factor of **$1/2$** in $Z_{11}$ (avoids double-counting each A–A collision pair!).",
          "Scaling at constant $V$: $N^*$ is constant $\\implies Z_1 \\propto \\sqrt{T}$, $Z_{11} \\propto \\sqrt{T}$, mean free path $\\lambda = \\frac{1}{\\sqrt{2}\\pi\\sigma^2 N^*}$ is **INDEPENDENT of $T$**!",
          "Scaling at constant $T$: $N^* \\propto P \\implies Z_1 \\propto P$, $Z_{11} \\propto P^2$, and $\\lambda \\propto \\frac{1}{P}$."
        ],
        {
          formulas: [f("Collision Frequency", "Z_1 = \\sqrt{2}\\pi\\sigma^2 u_{\\text{avg}} N^*,\\quad Z_{11} = \\frac{1}{\\sqrt{2}}\\pi\\sigma^2 u_{\\text{avg}} (N^*)^2")],
          trap: "Forgetting the factor of $\\frac{1}{2}$ in $Z_{11}$ (giving $\\sqrt{2}$ instead of $1/\\sqrt{2}$!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["KTG", "Formula"]
        }
      ),
      fc(
        "Liquid State: Vapour Pressure & Clausius-Clapeyron Equation",
        "Liquid State",
        "State what controls equilibrium vapour pressure, distinguish normal vs standard boiling point, and write the Clausius-Clapeyron equation.",
        "Equilibrium vapour pressure depends **ONLY on nature of liquid and temperature $T$** (strictly INDEPENDENT of liquid amount, surface area, or container volume as long as liquid remains!). Boiling occurs when $P_{\\text{vap}} = P_{\\text{ext}}$: **Normal BP** at $1\\,\\text{atm}$ ($100^\\circ\\text{C}$ for water); **Standard BP** at $1\\,\\text{bar}$ ($99.6^\\circ\\text{C}$ for water!). Clausius-Clapeyron: $\\log_{10}\\frac{P_2}{P_1} = \\frac{\\Delta H_{\\text{vap}}}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$.",
        [
          "At high altitudes (lower $P_{\\text{ext}}$), water boils BELOW $100^\\circ\\text{C}$ (food cooks slower); in a pressure cooker (higher $P_{\\text{ext}}$), water boils ABOVE $100^\\circ\\text{C}$!",
          "Stronger intermolecular forces (e.g. H-bonding in water vs diethyl ether) $\\implies$ LOWER vapour pressure at a given $T$ and HIGHER boiling point.",
          "Plot of $\\ln P_{\\text{vap}}$ vs $\\frac{1}{T}$ is a straight line with negative slope $-\\frac{\\Delta H_{\\text{vap}}}{R}$."
        ],
        {
          formulas: [f("Clausius-Clapeyron", "\\log_{10}\\frac{P_2}{P_1} = \\frac{\\Delta H_{\\text{vap}}}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)")],
          trap: "Thinking vapour pressure increases if you pour the liquid into a wider pan (larger surface area speeds up evaporation rate, NOT equilibrium vapour pressure!) or thinking normal BP ($1\\,\\text{atm}$) equals standard BP ($1\\,\\text{bar}$, slightly lower!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Liquid State", "NCERT"]
        }
      ),
      fc(
        "Liquid Surface Tension & Viscosity (Chemistry Perspective)",
        "Liquid State",
        "State how intermolecular forces and temperature govern surface tension ($\\gamma$) and viscosity ($\\eta$) of liquids, plus key NCERT examples.",
        "Stronger intermolecular forces (H-bonding, chain length) $\\implies$ HIGHER $\\gamma$ and HIGHER $\\eta$ (e.g. **glycerol (3 $-\\text{OH}$) $>$ ethylene glycol (2 $-\\text{OH}$) $>$ water/ethanol** in viscosity!). Raising temperature increases kinetic energy, overcoming cohesive forces $\\implies$ **BOTH surface tension AND viscosity of liquids DECREASE** with temperature!",
        [
          "Surface tension drops to **ZERO at the critical temperature $T_c$** (liquid-vapour interface disappears!).",
          "Glass is a supercooled amorphous liquid of ultra-high viscosity (old windowpanes are slightly thicker at the bottom!).",
          "Spherical shape of small raindrops and mercury beads minimizes surface area (and surface energy) for a given volume."
        ],
        {
          formulas: [f("Liquid T-Trend", "T \\uparrow \\implies \\gamma_{\\text{liq}} \\downarrow,\\quad \\eta_{\\text{liq}} \\downarrow")],
          trap: "Applying the liquid viscosity decrease rule to gases — heating DECREASES liquid viscosity but INCREASES gas viscosity!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Liquid State", "NCERT"]
        }
      ),
      fc(
        "Eudiometric Barometer & Connecting-Flask Gas Problems",
        "Gas Problem Solving",
        "Write the exact conserved quantity when connecting two bulbs at different temperatures, and the mercury-column trapped-air pressure rules.",
        "Two bulbs $(P_1, V_1, T_1)$ and $(P_2, V_2, T_2)$ connected via valve: conserve **total moles** $\\frac{P_1 V_1}{T_1} + \\frac{P_2 V_2}{T_2} = P_f\\left(\\frac{V_1}{T_1'} + \\frac{V_2}{T_2'}\\right)$. Capillary tube holding air column trapped by mercury length $h$: (1) Horizontal: $P_{\\text{air}} = P_0$; (2) Open end UP: $P_{\\text{air}} = P_0 + h$; (3) Open end DOWN: $P_{\\text{air}} = P_0 - h$ (apply $P_1 l_1 = P_2 l_2$ at constant $T$!).",
        [
          "Faulty barometer (small trapped air above Hg column of height $h$, tube length $L$ above trough): $P_{\\text{air}} = P_{\\text{true}} - h$ with volume $\\propto (L - h)$, so $(P_{\\text{true},1} - h_1)(L - h_1) = (P_{\\text{true},2} - h_2)(L - h_2)$!",
          "For a container heated openly at constant $P, V$: fraction of original air expelled $= 1 - \\frac{T_1}{T_2} = \\frac{T_2 - T_1}{T_2}$ (remember $T$ in Kelvin!).",
          "Watch unit shortcuts: when using $P$ in cm Hg and $V \\propto l$ (uniform bore tube), you never need to convert to Pascals or Litres!"
        ],
        {
          formulas: [f("Trapped Air in Tube", "P_{\\text{up}} = P_0 + h,\\quad P_{\\text{down}} = P_0 - h"), f("Open Heating Expelled", "\\text{Fraction expelled} = 1 - \\frac{T_1}{T_2}")],
          trap: "Using Celsius in $1 - T_1/T_2$ or forgetting to subtract $h$ from $L$ for the trapped air column length in a faulty barometer!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Problem Solving", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Ideal Gas Laws, Dalton's Law & Graham's Law",
        [
          "$PV = nRT$ ($R = 0.0821\\,\\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)} = 0.08314\\,\\text{L}\\cdot\\text{bar/(mol}\\cdot\\text{K)} = 8.314\\,\\text{J/(mol}\\cdot\\text{K)}$). Open vessel: $n_1 T_1 = n_2 T_2$.",
          "Graph slopes: on $V$-$T$, steeper isobar = LOWER $P$; on $P$-$T$, steeper isochore = SMALLER $V$; on $P$-$V$, outer hyperbola = HIGHER $T$.",
          "Dalton's law (non-reacting gases): $P_i = X_i P_{\\text{total}}$; over water $P_{\\text{dry}} = P_{\\text{moist}} - p_{\\text{aq}}$ ($p_{\\text{aq}}$ stays constant on isothermal compression!).",
          "Graham's law (mole/volume rate): $\\frac{r_1}{r_2} = \\frac{P_1}{P_2}\\sqrt{\\frac{M_2}{M_1}}$; mass effusion rate is INVERTED ($\\sqrt{M_1/M_2}$); $k$-stage enrichment scales by $(M_2/M_1)^{k/2}$."
        ],
        {
          highYield: true,
          values: [v("Steeper V-T Isobar", "Lower Pressure P"), v("Mass Effusion Ratio", "sqrt(M1 / M2) (inverted!)")],
          formulas: [f("Graham's Law", "\\frac{r_1}{r_2} = \\frac{P_1}{P_2}\\sqrt{\\frac{M_2}{M_1}}"), f("Moist Compression", "P_2 = \\frac{V_1}{V_2}(P_1 - p_{\\text{aq}}) + p_{\\text{aq}}")]
        }
      ),
      note(
        "Real Gases, van der Waals & Critical Phenomena",
        [
          "$Z = \\frac{PV}{nRT} = \\frac{V_{\\text{real}}}{V_{\\text{ideal}}}$: $Z < 1$ (attractive forces dominate, more compressible); $Z > 1$ (repulsive forces dominate; $\\text{H}_2, \\text{He}$ always $> 1$ at $298\\,\\text{K}$!).",
          "van der Waals: $(P + \\frac{an^2}{V^2})(V - nb) = nRT$; $a$ = attraction (liquefaction), $b = 4\\times$ molecular volume.",
          "Limits: low $P \\Rightarrow Z = 1 - \\frac{a}{V_m RT}$; high $P \\Rightarrow Z = 1 + \\frac{Pb}{RT}$; 2nd virial $B = b - \\frac{a}{RT}$.",
          "Critical constants: $V_c = 3b$, $P_c = \\frac{a}{27b^2}$, $T_c = \\frac{8a}{27Rb}$, $Z_c = \\frac{3}{8} = 0.375$.",
          "Temperature order: $T_c (\\frac{8a}{27Rb}) < T_B (\\frac{a}{Rb}) < T_i (\\frac{2a}{Rb})$; gas liquefies by pressure ONLY when $T \\le T_c$ ($\\text{CO}_2$: $30.98^\\circ\\text{C}$)."
        ],
        {
          highYield: true,
          values: [v("Universal Z_c", "3/8 = 0.375"), v("Tc : TB : Ti", "8/27 : 1 : 2")],
          formulas: [f("van der Waals", "\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT"), f("Critical Temp", "T_c = \\frac{8a}{27Rb}")]
        }
      ),
      note(
        "Liquid State: Vapour Pressure, Surface Tension & Viscosity",
        [
          "Equilibrium vapour pressure depends ONLY on liquid nature & $T$ (independent of container volume/surface area).",
          "Normal BP ($1\\,\\text{atm}$: $100^\\circ\\text{C}$ water) $>$ Standard BP ($1\\,\\text{bar}$: $99.6^\\circ\\text{C}$ water).",
          "Clausius-Clapeyron: $\\log_{10}\\frac{P_2}{P_1} = \\frac{\\Delta H_{\\text{vap}}}{2.303 R}(\\frac{1}{T_1} - \\frac{1}{T_2})$.",
          "For liquids, raising $T$ DECREASES both surface tension ($\\to 0$ at $T_c$) and viscosity; glycerol $>$ glycol $>$ ethanol in viscosity due to H-bond network."
        ],
        {
          highYield: false,
          values: [v("Normal vs Standard Water BP", "100 C (1 atm) vs 99.6 C (1 bar)"), v("Surface Tension at T_c", "0")],
          formulas: [f("Clausius-Clapeyron", "\\log_{10}\\frac{P_2}{P_1} = \\frac{\\Delta H_{\\text{vap}}}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)")]
        }
      )
    ],
    mindMap: [
      branch("Ideal Gases & Diffusion", "Gas laws, Dalton & Graham", [
        ["Laws & Graphs", "Steeper V-T = lower P; open heating n1 T1 = n2 T2", "n_1 T_1 = n_2 T_2", true],
        ["Dalton & Moisture", "Subtract constant p_aq before Boyle scaling", "P_i = X_i P_{\\text{total}}", true],
        ["Graham's Law", "Mole rate ~ P/sqrt(M); mass rate ~ sqrt(M1/M2)", "\\frac{r_1}{r_2} = \\frac{P_1}{P_2}\\sqrt{\\frac{M_2}{M_1}}", true]
      ]),
      branch("Real Gases & Critical Point", "Z, van der Waals & liquefaction", [
        ["Z & Limits", "Z < 1 attractive, Z > 1 repulsive (H2, He); B = b - a/(RT)", "Z = \\frac{PV}{nRT}", true],
        ["Critical & Boyle/JT", "Vc=3b, Pc=a/(27b^2), Tc=8a/(27Rb), Zc=3/8; Tc < TB < Ti", "T_c = \\frac{8a}{27Rb}", true]
      ]),
      branch("Liquid State", "Vapour pressure & viscosity", [
        ["Vapour Pressure", "Depends only on T & liquid; Clausius-Clapeyron", "\\log\\frac{P_2}{P_1} = \\frac{\\Delta H_{\\text{vap}}}{2.303 R}\\left(\\frac{1}{T_1}-\\frac{1}{T_2}\\right)", true],
        ["Surface Tension & Viscosity", "Both decrease with T; gamma -> 0 at T_c", "", false]
      ])
    ]
  }
];

export default PACK;