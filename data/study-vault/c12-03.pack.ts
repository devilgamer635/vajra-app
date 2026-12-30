import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "aldehydes-ketones-and-carboxylic-acids",
    overview: "Aldehyde/ketone synthesis (Rosenmund, Stephen, DIBAL-H, Etard, Gattermann-Koch, Wacker), nucleophilic addition reactivity, Tollens/Fehling/iodoform tests, Aldol/Cross-Aldol/Cannizzaro, Wolff-Kishner/Clemmensen, and carboxylic acid acidity/HVZ/derivatives.",
    flashcards: [
      fc(
        "Selective Aldehyde Preparations (No Over-Oxidation!)",
        "Carbonyl Synthesis",
        "State exact reagents & key traps for Rosenmund, Stephen, DIBAL-H, Etard, and Gattermann-Koch aldehyde synthesis.",
        "1) **Rosenmund**: $\\text{RCOCl} + \\text{H}_2 \\xrightarrow{\\text{Pd/BaSO}_4,\\;\\text{S/quinoline poison}} \\text{RCHO}$ (**BaSO4 poisons Pd** to stop reduction at aldehyde; fails for $\\text{HCHO}$ since $\\text{HCOCl}$ is unstable!). 2) **Stephen**: $\\text{RCN} + \\text{SnCl}_2 + \\text{HCl}$ then $\\text{H}_3\\text{O}^+ \\to \\text{RCHO}$. 3) **DIBAL-H** ($\\text{i-Bu}_2\\text{AlH}$, $-78^\\circ\\text{C}$): reduces **esters ($\\text{RCOOR}'$) OR nitriles ($\\text{RCN}$)** cleanly to **aldehydes**! 4) **Etard**: Toluene $+ \\text{CrO}_2\\text{Cl}_2$ in $\\text{CS}_2$ $\\xrightarrow{\\text{H}_3\\text{O}^+}$ **benzaldehyde**! 5) **Gattermann-Koch**: Benzene $+ \\text{CO} + \\text{HCl} \\xrightarrow{\\text{anhyd. AlCl}_3/\\text{CuCl}}$ **benzaldehyde** (**FAILS for phenol/anisole** — needs $\\text{HCN/HCl/ZnCl}_2$ Gattermann synthesis instead!).",
        [
          "DIBAL-H with excess at room $T$ reduces esters to alcohols, so keep the **$-78^\\circ\\text{C}$** condition in mind for stopping at the aldehyde!",
          "Chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) in Etard reaction oxidizes benzylic $-\\text{CH}_3 \\to -\\text{CHO}$ without over-oxidizing to $-\\text{COOH}$.",
          "Ozonolysis of an unsymmetrical alkene followed by $\\text{Zn/H}_2\\text{O}$ or $\\text{Me}_2\\text{S}$ also gives aldehydes/ketones."
        ],
        {
          formulas: [f("Rosenmund Poison", "\\text{BaSO}_4\\;(\\text{prevents over-reduction to alcohol})"), f("Gattermann-Koch", "\\text{PhH} + \\text{CO} + \\text{HCl} \\xrightarrow{\\text{AlCl}_3/\\text{CuCl}} \\text{PhCHO}")],
          trap: "Using Gattermann-Koch ($\\text{CO + HCl/AlCl}_3$) to formylate **anisole or phenol** — it fails for anisole/phenol (use $\\text{HCN/HCl/AlCl}_3$ or Reimer-Tiemann instead)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Preparations", "High-Yield"]
        }
      ),
      fc(
        "Nucleophilic Addition Reactivity & Cyanohydrin / Bisulfite",
        "Nucleophilic Addition",
        "Rank aldehydes vs ketones in nucleophilic addition ($\\text{HCN}, \\text{NaHSO}_3, \\text{RMgX}$) and explain steric + electronic factors.",
        "Aldehydes are **MORE reactive than ketones** toward nucleophilic addition because: (1) **Steric**: aldehydes have smaller H vs two bulky R groups in ketones; (2) **Electronic**: ketones have TWO $+I/+H$ alkyl groups reducing electrophilic partial charge ($\\delta^+$) on carbonyl carbon! Reactivity: **$\\text{HCHO} > \\text{RCHO} > \\text{CH}_3\\text{COR} > \\text{R}_2\\text{CO}$** (aromatic aldehydes $\\text{PhCHO}$ are LESS reactive than aliphatic $\\text{RCHO}$ because $+M$ resonance of benzene lowers $\\delta^+$ on C!).",
        [
          "**$\\text{NaHSO}_3$ (sodium bisulfite)** forms a crystalline water-soluble addition product ONLY with **aldehydes, methyl ketones ($\\text{CH}_3\\text{COR}$), and unhindered cyclic ketones** (cyclohexanone) — sterically hindered ketones like benzophenone ($\\text{Ph}_2\\text{CO}$) do NOT react!",
          "Because $\\text{NaHSO}_3$ addition is **reversible** (regenerates pure carbonyl with dil. acid or base), it is used to **separate/purify** aldehydes & methyl ketones from non-carbonyl impurities!",
          "In $\\text{HCN}$ addition, a trace of base ($\\text{OH}^-$) is added to generate nucleophilic **$\\text{CN}^-$** (pure dry $\\text{HCN}$ alone adds very slowly)."
        ],
        {
          formulas: [f("Addition Reactivity", "\\text{HCHO} > \\text{RCHO} > \\text{PhCHO} > \\text{CH}_3\\text{COR} > \\text{Ph}_2\\text{CO}")],
          trap: "Predicting $\\text{PhCHO}$ to be MORE reactive than $\\text{CH}_3\\text{CHO}$ in nucleophilic addition — resonance donation from the phenyl ring lowers $\\delta^+$ on carbonyl C, making $\\text{PhCHO}$ LESS reactive than aliphatic aldehydes!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Addition", "High-Yield"]
        }
      ),
      fc(
        "Carbonyl Derivatives: Oximes, Hydrazones & Semicarbazones",
        "Condensation Derivatives",
        "Write the general amine derivative reaction ($>\\text{C=O} + \\text{H}_2\\text{N-Z} \\to >\\text{C=N-Z} + \\text{H}_2\\text{O}$) and the Semicarbazide $-\\text{NH}_2$ trap!",
        "Carbonyls condense with $\\text{NH}_2\\text{OH}$ (hydroxylamine $\\to$ **oxime**), $\\text{NH}_2\\text{NH}_2$ (hydrazine $\\to$ **hydrazone**), $\\text{PhNHNH}_2$ (phenylhydrazine $\\to$ **phenylhydrazone**), **2,4-DNP / Brady's reagent** (2,4-dinitrophenylhydrazine $\\to$ **orange/yellow ppt** test for ALL aldehydes & ketones!), and **semicarbazide ($\\text{H}_2\\text{N-NH-CONH}_2$)** $\\to$ **semicarbazone**! Needs mild acidic pH ($\\sim 3.5$–$4.5$) — too much acid protonates $\\text{H}_2\\text{N-Z}$ into non-nucleophilic $\\text{H}_3\\text{N}^+\\text{-Z}$, halting reaction!",
        [
          "**SEMICARBAZIDE TRAP (classic JEE question!)**: Semicarbazide ($\\text{H}_2\\text{N}^1\\text{-NH}^2\\text{-CO-NH}_2$) has TWO $-\\text{NH}_2$ ends, yet **ONLY the terminal $\\text{-NH}_2$ (N-1)** condenses with $>\\text{C=O}$! Why? The other $\\text{-NH}_2$ is conjugated with the $-\\text{C=O}$ group (amide resonance), leaving its lone pair unavailable!",
          "2,4-DNP test is a universal test for BOTH aldehydes AND ketones (whereas Tollens' and Fehling's tests distinguish aldehydes from ketones!).",
          "Beckmann rearrangement converts ketoximes ($\\text{R}_2\\text{C=NOH}$) + $\\text{H}^+$ into **N-substituted amides** ($\\text{RCONHR}$)."
        ],
        {
          formulas: [f("Derivative Condensation", ">\\text{C=O} + \\text{H}_2\\text{N-Z} \\underset{\\text{pH }\\sim 4}{\\rightleftharpoons} >\\text{C=N-Z} + \\text{H}_2\\text{O}")],
          trap: "Using too strongly acidic medium ($\\text{pH} < 2$) for $>\\text{C=O} + \\text{H}_2\\text{N-Z}$ — protonating the amine nucleophile stops attack completely!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Derivatives", "PYQ"]
        }
      ),
      fc(
        "Aldehyde vs Ketone Tests: Tollens', Fehling's & Benedict's",
        "Distinguishing Tests",
        "Compare Tollens' reagent, Fehling's solution, and Benedict's solution — including which aldehydes FAIL Fehling's test!",
        "1) **Tollens' reagent** ($[\\text{Ag(NH}_3)_2]^+$ in $\\text{OH}^-$): oxidizes **ALL aldehydes** (aliphatic AND aromatic!) to carboxylate ($\\text{RCOO}^-$) while depositing a **SILVER MIRROR** ($\\text{Ag}^0$); **ketones give NO silver mirror**! 2) **Fehling's solution** (Fehling A: aq. $\\text{CuSO}_4$ deep blue + Fehling B: alkaline **sodium potassium tartrate / Rochelle salt**): oxidizes **ALIPHATIC aldehydes ONLY** to $\\text{RCOO}^-$ with a **RED/BRICK-RED PPT of $\\text{Cu}_2\\text{O}$**; **AROMATIC aldehydes (like benzaldehyde) DO NOT give Fehling's test**! **Ketones do NOT react** (except $\\alpha$-hydroxy ketones like furoin/acetoin)!",
        [
          "Why benzaldehyde fails Fehling's test: $\\text{Cu}^{2+}$ is a weaker oxidant than $[\\text{Ag(NH}_3)_2]^+$ and cannot break the resonance-stabilized $\\text{Ph-CHO}$ bond easily.",
          "Remember **Formic acid ($\\text{HCOOH}$)** has an aldehydic $-\\text{CHO}$ group ($\\text{H-COOH}$) and therefore gives **POSITIVE Tollens' silver mirror** (and Fehling's test)!",
          "Glucose (aldose) gives positive Tollens' and Fehling's tests; Fructose (ketose) ALSO gives positive Tollens' and Fehling's tests in alkaline medium via **Lobry de Bruyn-van Ekenstein tautomerization** (ketose $\\rightleftharpoons$ enediol $\\rightleftharpoons$ aldose)!"
        ],
        {
          formulas: [f("Fehling Red Precipitate", "\\text{RCHO} + 2\\text{Cu}^{2+} + 5\\text{OH}^- \\rightarrow \\text{RCOO}^- + \\text{Cu}_2\\text{O}\\downarrow\\;(\\text{red}) + 3\\text{H}_2\\text{O}")],
          trap: "Saying benzaldehyde gives a red precipitate with Fehling's solution — **Fehling's test works ONLY for ALIPHATIC aldehydes**, NOT aromatic aldehydes like $\\text{PhCHO}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tests", "High-Yield"]
        }
      ),
      fc(
        "Haloform (Iodoform) Reaction Structural Requirement",
        "Haloform Test",
        "State the exact structural groups that give a positive **Iodoform test** (yellow $\\text{CHI}_3\\downarrow$ with $\\text{I}_2 + \\text{NaOH}$), including non-carbonyl traps!",
        "Positive iodoform test requires either: (1) **Methyl ketone ($\\text{CH}_3\\text{-C(=O)-R}$)** (including **ethanal $\\text{CH}_3\\text{CHO}$**, where $\\text{R = H}$!), OR (2) **Secondary alcohol oxidized by $\\text{I}_2/\\text{NaOH}$ to a methyl ketone** — specifically **$\\text{CH}_3\\text{-CH(OH)-R}$** (including **ETHANOL $\\text{CH}_3\\text{CH}_2\\text{OH}$**, where $\\text{R = H}$)! **Methanol ($\\text{CH}_3\\text{OH}$), propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$), and benzophenone ($\\text{Ph}_2\\text{CO}$) give NEGATIVE iodoform test!**",
        [
          "Products of $\\text{R-CO-CH}_3 + 3\\text{I}_2 + 4\\text{NaOH}$: **yellow $\\text{CHI}_3\\downarrow$** (antiseptic smell) + **$\\text{RCOONa}$** (carboxylate salt with **1 FEWER carbon**!) + $3\\text{NaI} + 3\\text{H}_2\\text{O}$.",
          "Watch **acetophenone ($\\text{PhCOCH}_3$)**: has $\\text{CH}_3\\text{-C=O}$ $\\implies$ **POSITIVE iodoform test** (gives $\\text{CHI}_3\\downarrow + \\text{PhCOONa}$)! Watch **3-pentanone ($\\text{EtCOEt}$)**: NO $\\text{CH}_3\\text{-C=O}$ $\\implies$ **NEGATIVE**!",
          "$\\text{X}_2 + \\text{NaOH}$ acts as a halogenating agent at the $\\alpha$-methyl carbon first ($\\to \\text{R-CO-CI}_3$), then cleaves the $\\text{C-C}$ bond!"
        ],
        {
          formulas: [f("Iodoform Units", "\\text{CH}_3\\text{-C(=O)-R}\\quad\\text{or}\\quad \\text{CH}_3\\text{-CH(OH)-R}")],
          trap: "Assuming propanal ($\\text{CH}_3\\text{CH}_2\\text{CHO}$) or 3-pentanone gives a positive iodoform test — neither has a $\\text{CH}_3\\text{-C=O}$ or $\\text{CH}_3\\text{-CH(OH)}$ unit!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Iodoform", "High-Yield"]
        }
      ),
      fc(
        "Aldol Condensation vs Cross-Aldol & Retro-Aldol",
        "Aldol Reaction",
        "State the $\\alpha$-H requirement for Aldol condensation, the product pattern ($\\beta$-hydroxy aldehyde $\\to$ $\\alpha,\\beta$-unsaturated carbonyl), and intramolecular cyclization.",
        "Aldehydes/ketones with at least **ONE $\\alpha$-hydrogen** in **dilute base ($\\text{NaOH}$)** form a **$\\beta$-hydroxy aldehyde (aldol)** or **$\\beta$-hydroxy ketone (ketol)**, which dehydrates on heating ($\\Delta$) to an **$\\alpha,\\beta$-unsaturated aldehyde/ketone**! **Formaldehyde ($\\text{HCHO}$), benzaldehyde ($\\text{PhCHO}$), and benzophenone ($\\text{Ph}_2\\text{CO}$) have NO $\\alpha$-H and CANNOT undergo self-aldol!**",
        [
          "Intramolecular aldol of **1,4-diketones** (e.g. hexane-2,5-dione + $\\text{OH}^-$): forms a strained **4-membered** ring or **5-membered** cyclopentenone (1,6-diketones give **6-membered** cyclohexenones — 5- and 6-membered rings are strongly favored!).",
          "Cross-aldol between $\\text{CH}_3\\text{CHO}$ (has $\\alpha$-H) and $\\text{PhCHO}$ (no $\\alpha$-H) gives **cinnamaldehyde ($\\text{Ph-CH=CH-CHO}$)** cleanly as the major cross-product (Claisen-Schmidt condensation)!",
          "Aldol reaction is reversible (retro-aldol occurs in strong base when a $\\beta$-hydroxy ketone cleaves back)."
        ],
        {
          formulas: [f("Aldol Product", "\\beta\\text{-Hydroxy carbonyl} \\xrightarrow{\\Delta} \\alpha,\\beta\\text{-Unsaturated carbonyl}")],
          trap: "Predicting self-aldol for **benzaldehyde ($\\text{PhCHO}$)** or **formaldehyde ($\\text{HCHO}$)** — neither has an $\\alpha$-hydrogen!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Aldol", "High-Yield"]
        }
      ),
      fc(
        "Cannizzaro Reaction & Cross-Cannizzaro Hydride Transfer",
        "Cannizzaro Reaction",
        "State the exact condition for Cannizzaro reaction, its disproportionation products, and which aldehyde donates hydride ($\\text{H}^-$) in Cross-Cannizzaro.",
        "Aldehydes with **NO $\\alpha$-hydrogen** in **concentrated ($50\\%$) alkali ($\\text{NaOH}/\\text{KOH}$)** undergo **self-redox (disproportionation)**: half is reduced to **alcohol ($\\text{RCH}_2\\text{OH}$)** and half is oxidized to **carboxylate salt ($\\text{RCOO}^-$)**! In **Cross-Cannizzaro** of **$\\text{HCHO} + \\text{PhCHO}$**: **$\\text{HCHO}$ is ALWAYS OXIDIZED to formate ($\\text{HCOO}^-$)** and **$\\text{PhCHO}$ is ALWAYS REDUCED to benzyl alcohol ($\\text{PhCH}_2\\text{OH}$)**!",
        [
          "Why $\\text{HCHO}$ is always oxidized in cross-Cannizzaro with $\\text{PhCHO}$: $\\text{HCHO}$ has the less sterically hindered, more electrophilic carbonyl carbon for $\\text{OH}^-$ attack, and transfers hydride ($\\text{H}^-$) to $\\text{PhCHO}$!",
          "Intramolecular Cannizzaro of **glyoxal ($\\text{OHC-CHO}$)** with conc. $\\text{NaOH}$ yields **glycolate ($\\text{HOCH}_2\\text{COO}^-$)**!",
          "Ketones do NOT undergo the classical Cannizzaro reaction."
        ],
        {
          formulas: [f("Self-Cannizzaro", "2\\,\\text{ArCHO} + \\text{OH}^- \\xrightarrow{\\text{conc.}} \\text{ArCH}_2\\text{OH} + \\text{ArCOO}^-"), f("HCHO + PhCHO", "\\text{HCHO} \\to \\text{HCOO}^-,\\quad \\text{PhCHO} \\to \\text{PhCH}_2\\text{OH}")],
          trap: "Reducing $\\text{HCHO}$ to methanol and oxidizing $\\text{PhCHO}$ to benzoate in cross-Cannizzaro — **$\\text{HCHO}$ oxidizes to formate and $\\text{PhCHO}$ reduces to benzyl alcohol**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cannizzaro", "PYQ"]
        }
      ),
      fc(
        "Clemmensen vs Wolff-Kishner Reduction & MPV / Perkin",
        "Carbonyl Reductions & Named",
        "Compare Clemmensen vs Wolff-Kishner reduction conditions and state the product of Perkin reaction and Benzoin condensation.",
        "**Clemmensen** ($\\text{Zn-Hg} / \\text{conc. HCl}$, ACIDIC): $>\\text{C=O} \\to >\\text{CH}_2$ (sensitive to acid-labile $-\\text{OH}, -\\text{OR}, \\text{C=C}$!). **Wolff-Kishner** ($\\text{NH}_2\\text{NH}_2 / \\text{KOH}$, ethylene glycol, $\\Delta$, BASIC): $>\\text{C=O} \\to >\\text{CH}_2$ (safe for acid-sensitive groups!). **Perkin reaction**: $\\text{ArCHO} + (\\text{CH}_3\\text{CO})_2\\text{O} / \\text{CH}_3\\text{COONa}, \\Delta \\to$ **$\\alpha,\\beta$-unsaturated aromatic acid (cinnamic acid from $\\text{PhCHO}$!)**. **Benzoin condensation**: $2\\,\\text{PhCHO} \\xrightarrow{\\text{CN}^-} \\text{Ph-CH(OH)-CO-Ph}$ (benzoin, $\\alpha$-hydroxy ketone)!",
        [
          "Note: **$\\text{CN}^-$** acts as a nucleophilic catalyst in Benzoin condensation (umpolung of benzaldehyde $\\alpha$-C!).",
          "Wolff-Kishner (Huang-Minlon modification uses high-boiling ethylene glycol solvent).",
          "Both Clemmensen and Wolff-Kishner reduce aldehydes and ketones to alkanes, NOT carboxylic acids or esters."
        ],
        {
          formulas: [f("Clemmensen", "\\text{Zn-Hg / conc. HCl}\\;(\\text{acidic})"), f("Wolff-Kishner", "\\text{NH}_2\\text{NH}_2 / \\text{OH}^-\\;(\\text{basic})")],
          trap: "Using Clemmensen ($\\text{conc. HCl}$) on a substrate containing an acid-sensitive tert-alcohol or epoxide when Wolff-Kishner is safer!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Reduction", "Named Reactions"]
        }
      ),
      fc(
        "Carboxylic Acid Acidity Orders & HVZ Reaction",
        "Carboxylic Acids",
        "State key carboxylic acid acidity orders (haloacids, dicarboxylic acids, formic vs acetic) and the reagent/product of HVZ reaction.",
        "Haloacids (same position, e.g. $\\alpha$): **$\\text{FCH}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{BrCH}_2\\text{COOH} > \\text{ICH}_2\\text{COOH} > \\text{CH}_3\\text{COOH}$** ($-I$ dominates!). Distance effect: **$\\alpha\\text{-Cl} > \\beta\\text{-Cl} > \\gamma\\text{-Cl}$**. **Formic acid ($\\text{HCOOH}, pK_a 3.75$) is STRONGER than acetic acid ($\\text{CH}_3\\text{COOH}, pK_a 4.76$)** ($+I$ of $-\\text{CH}_3$ destabilizes acetate!). **HVZ (Hell-Volhard-Zelinsky)**: $\\text{R-CH}_2\\text{-COOH} + \\text{X}_2\\;(\\text{Cl}_2/\\text{Br}_2) \\xrightarrow{\\text{red P},\\;\\text{then H}_2\\text{O}} \\text{R-CH(X)-COOH}$ (**$\\alpha$-halo carboxylic acid** — requires at least ONE $\\alpha$-H!).",
        [
          "Dicarboxylic acids ($1^{\\text{st}}$ dissociation): **Oxalic ($\\text{HOOC-COOH}$) $>$ Malonic ($\\text{CH}_2(\\text{COOH})_2$) $>$ Succinic $>$ Glutaric** (inductive pull of the second $-\\text{COOH}$ weakens with distance!).",
          "HVZ reaction uses **red phosphorus + $\\text{Br}_2$ or $\\text{Cl}_2$** (NOT $\\text{I}_2$ directly; $\\text{PBr}_3$ forms in situ as catalyst), selectively halogenating the **$\\alpha$-carbon**!",
          "Carboxylic acid dimerizes in non-polar solvents (benzene) via **TWO intermolecular H-bonds** (giving $M_{\\text{obs}} \\approx 2M$ in freezing-point depression!)."
        ],
        {
          formulas: [f("Haloacid Acidity", "\\text{FCH}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{BrCH}_2\\text{COOH} > \\text{ICH}_2\\text{COOH}"), f("HVZ Reaction", "\\text{RCH}_2\\text{COOH} \\xrightarrow{\\text{Br}_2,\\;\\text{red P}} \\text{RCH(Br)COOH}")],
          trap: "Assuming acetic acid is stronger than formic acid or that HVZ halogenates the $\\beta$-carbon instead of the **$\\alpha$-carbon**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carboxylic Acids", "High-Yield"]
        }
      ),
      fc(
        "Acyl Derivatives: Reactivity & Esterification / Hydrolysis",
        "Acid Derivatives",
        "Rank the 4 carboxylic acid derivatives in nucleophilic acyl substitution reactivity and write the esterification/hydrolysis rules.",
        "Reactivity order ($\\text{R-CO-L}$): **Acid chloride ($\\text{RCOCl}$, best leaving group $\\text{Cl}^-$!) $>$ Acid anhydride ($(\\text{RCO})_2\\text{O}$) $>$ Ester ($\\text{RCOOR}'$) $>$ Amide ($\\text{RCONH}_2$, resonance stabilization of $-\\text{NH}_2$ makes it least reactive!)**.",
        [
          "Fischer esterification ($\\text{RCOOH} + \\text{R}'\\text{OH} \\xrightleftharpoons{\\text{H}^+} \\text{RCOOR}' + \\text{H}_2\\text{O}$): in acidic/neutral ester hydrolysis with **$\\text{H}_2^{18}\\text{O}$**, the **$^{18}\\text{O}$ ends up in the CARBOXYLIC ACID ($\\text{R-C(=O)}^{18}\\text{OH}$)** (acyl-oxygen cleavage: $\\text{R-CO}\\vdots\\text{OR}'$)! In **base-promoted saponification** ($\\text{OH}^-$), the reaction is **IRREVERSIBLE** because $\\text{RCOO}^-$ is resonance-stabilized and unreactive toward $\\text{R}'\\text{O}^-$!",
          "Amides with **conc. $\\text{H}_2\\text{SO}_4$ or $\\text{P}_2\\text{O}_5$ ($\\Delta$)** dehydrate to **nitriles ($\\text{R-C}\\equiv\\text{N}$)**.",
          "Carboxylic acids CANNOT be reduced to aldehydes in one step by $\\text{LiAlH}_4$ or $\\text{NaBH}_4$ (they go to $1^\\circ$ alcohols or stay untouched)."
        ],
        {
          formulas: [f("Acyl Reactivity", "\\text{RCOCl} > (\\text{RCO})_2\\text{O} > \\text{RCOOR}' > \\text{RCONH}_2")],
          trap: "Saying saponification of an ester with $\\text{NaOH}$ is reversible — deprotonation to $\\text{RCOO}^-$ makes alkaline ester hydrolysis **IRREVERSIBLE**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Derivatives", "PYQ"]
        }
      ),
      fc(
        "Decarboxylation of Malonic & $\\beta$-Keto Acids",
        "Carboxylic Acids",
        "Which carboxylic acids lose $\\text{CO}_2$ easily on gentle heating alone, and what is the product of heating malonic acid?",
        "Carboxylic acids with a **carbonyl ($>\\text{C=O}$ or $-\\text{COOH}$)** at the **$\\beta$-position** (e.g. **malonic acid $\\text{CH}_2(\\text{COOH})_2$**, **acetoacetic acid $\\text{CH}_3\\text{COCH}_2\\text{COOH}$**, **$\\alpha$-cyano/nitro carboxylic acids**) decarboxylate readily on gentle heating via a **6-membered cyclic transition state**! Heating **malonic acid** gives **acetic acid ($\\text{CH}_3\\text{COOH}$) + $\\text{CO}_2$**!",
        [
          "By contrast, plain monocarboxylic acids like **acetic acid ($\\text{CH}_3\\text{COOH}$)** do NOT lose $\\text{CO}_2$ on simple heating (need strong heating with soda-lime $\\text{NaOH + CaO}$).",
          "Oxalic acid ($\\text{HOOC-COOH}$) heated with conc. $\\text{H}_2\\text{SO}_4$ gives $\\text{CO} + \\text{CO}_2 + \\text{H}_2\\text{O}$; heated alone at $\\sim 430\\,\\text{K}$ gives $\\text{HCOOH} + \\text{CO}_2$.",
          "$\\alpha$-Chloro/nitro/cyano acids also decarboxylate readily because the $\\alpha$-group stabilizes the carbanion intermediate."
        ],
        {
          formulas: [f("Malonic Acid Heating", "\\text{CH}_2(\\text{COOH})_2 \\xrightarrow{\\Delta} \\text{CH}_3\\text{COOH} + \\text{CO}_2\\uparrow")],
          trap: "Expecting plain acetic acid to decarboxylate on simple heating without soda-lime — gentle thermal decarboxylation requires a **$\\beta$-carbonyl / $\\beta$-carboxyl** group!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Decarboxylation", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Aldehydes & Ketones: Synthesis, Addition & Tests",
        [
          "Prep: Rosenmund ($\\text{RCOCl} + \\text{H}_2/\\text{Pd-BaSO}_4$); DIBAL-H ($-78^\\circ\\text{C}$, ester/nitrile $\\to$ aldehyde); Etard ($\\text{PhCH}_3 + \\text{CrO}_2\\text{Cl}_2 \\to \\text{PhCHO}$); Gattermann-Koch ($\\text{PhH} + \\text{CO/HCl/AlCl}_3/\\text{CuCl} \\to \\text{PhCHO}$, fails for $\\text{PhOH}/\\text{PhOMe}$).",
          "Nucleophilic addition: $\\text{HCHO} > \\text{RCHO} > \\text{PhCHO} > \\text{CH}_3\\text{COR} > \\text{R}_2\\text{CO}$ (steric + electronic); $\\text{NaHSO}_3$ gives crystalline adduct for aldehydes & methyl ketones.",
          "Tests: **Tollens'** gives silver mirror for **ALL aldehydes** (and $\\text{HCOOH}$); **Fehling's** gives red $\\text{Cu}_2\\text{O}$ ONLY for **ALIPHATIC aldehydes** (not $\\text{PhCHO}$!).",
          "**Iodoform test** (yellow $\\text{CHI}_3\\downarrow$): requires **$\\text{CH}_3\\text{-C(=O)-R}$** or **$\\text{CH}_3\\text{-CH(OH)-R}$** (includes ethanal & ethanol, NOT methanol or propanal!)."
        ],
        {
          highYield: true,
          values: [v("Fehling's Test Scope", "Aliphatic aldehydes ONLY (not PhCHO!)"), v("Iodoform Group", "CH3-C(=O)- or CH3-CH(OH)-")],
          formulas: [f("Addition Order", "\\text{HCHO} > \\text{RCHO} > \\text{PhCHO} > \\text{CH}_3\\text{COR} > \\text{R}_2\\text{CO}")]
        }
      ),
      note(
        "Aldol, Cannizzaro, Reductions & Carboxylic Acids",
        [
          "Aldol (dil. base, $\\ge 1\\,\\alpha\\text{-H}$): $\\beta$-hydroxy aldehyde/ketone $\\xrightarrow{\\Delta}$ $\\alpha,\\beta$-unsaturated carbonyl (no self-aldol for $\\text{HCHO}, \\text{PhCHO}$).",
          "Cannizzaro (conc. base, NO $\\alpha\\text{-H}$): disproportionation to alcohol + carboxylate; $\\text{HCHO} + \\text{PhCHO}$ gives **$\\text{HCOO}^- + \\text{PhCH}_2\\text{OH}$**.",
          "Clemmensen ($\\text{Zn-Hg/HCl}$, acidic) vs Wolff-Kishner ($\\text{NH}_2\\text{NH}_2/\\text{OH}^-$, basic): both convert $>\\text{C=O} \\to >\\text{CH}_2$.",
          "Acids: $\\text{HCOOH} > \\text{CH}_3\\text{COOH}$; haloacids $\\text{F} > \\text{Cl} > \\text{Br} > \\text{I}$ ($\\alpha > \\beta > \\gamma$); HVZ ($\\text{X}_2$/red P) gives $\\alpha$-halo acid; derivative reactivity $\\text{RCOCl} > (\\text{RCO})_2\\text{O} > \\text{RCOOR}' > \\text{RCONH}_2$."
        ],
        {
          highYield: true,
          values: [v("HCHO + PhCHO Cannizzaro", "HCHO -> HCOO-, PhCHO -> PhCH2OH"), v("Acyl Reactivity", "Acyl chloride > Anhydride > Ester > Amide")],
          formulas: [f("HVZ", "\\text{RCH}_2\\text{COOH} + \\text{Br}_2 \\xrightarrow{\\text{red P}} \\text{RCH(Br)COOH}")]
        }
      )
    ],
    mindMap: [
      branch("Aldehyde & Ketone Prep/Add", "Named preps, reactivity & tests", [
        ["Preparations", "Rosenmund, DIBAL-H (-78 C), Etard, Gattermann-Koch", "", true],
        ["Addition & Tests", "HCHO > RCHO > PhCHO > RCOR; Fehling skips PhCHO", "", true],
        ["Iodoform", "Needs CH3-C=O or CH3-CH(OH) (includes EtOH)", "", true]
      ]),
      branch("Aldol, Cannizzaro & Acids", "Condensations, reductions & derivatives", [
        ["Aldol vs Cannizzaro", "Aldol needs alpha-H; Cannizzaro no alpha-H (conc base)", "", true],
        ["Acids & Derivatives", "HCOOH > AcOH; HVZ alpha-halo; RCOCl > Ester > Amide", "", true]
      ])
    ]
  },

  {
    slug: "amines",
    overview: "Amine basicity (213 vs 231, anilines, heterocycles), preparations (Gabriel phthalimide, Hoffmann bromamide, reduction), Hinsberg test, carbylamine & HNO2 reactions, electrophilic substitution of aniline, and diazonium salt reactions & azo dyes.",
    flashcards: [
      fc(
        "Gabriel Phthalimide Synthesis & Its Scope Limit",
        "Amine Preparation",
        "Write the steps of Gabriel Phthalimide synthesis and state WHICH amines CANNOT be prepared by it (and why!).",
        "Phthalimide $+ \\text{KOH/EtOH} \\to$ potassium phthalimide $\\xrightarrow{\\text{R-X} (S_N 2)} N$-alkylphthalimide $\\xrightarrow{\\text{aq. NaOH or }\\text{N}_2\\text{H}_4\\text{ (hydrazinolysis)}} \\mathbf{1^\\circ\\text{ ALIPHATIC AMINE } (\\text{R-NH}_2)}$! **FAILS for ANILINE ($\\text{Ar-NH}_2$)** because aryl halides ($\\text{Ph-X}$) do NOT undergo $S_N 2$ with phthalimide anion!",
        [
          "Also fails for $2^\\circ$ and $3^\\circ$ amines (gives pure $1^\\circ$ amine free of $2^\\circ/3^\\circ$ over-alkylation!).",
          "Hydrazinolysis ($\\text{NH}_2\\text{NH}_2$) cleaves the phthalimide ring cleanly to give $\\text{R-NH}_2$ + phthalhydrazide.",
          "Ammonolysis of $\\text{R-X} + \\text{NH}_3$ gives a mixture of $1^\\circ, 2^\\circ, 3^\\circ$ amines and quaternary ammonium salt (excess $\\text{NH}_3$ favors $1^\\circ$)."
        ],
        {
          formulas: [f("Gabriel Scope", "\\text{Gives } 1^\\circ\\text{ Aliphatic Amine ONLY (Fails for Aniline!)}")],
          trap: "Using Gabriel phthalimide synthesis to prepare **aniline** — $\\text{Ph-Br}$ cannot undergo nucleophilic substitution on potassium phthalimide!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gabriel", "High-Yield"]
        }
      ),
      fc(
        "Hoffmann Bromamide Degradation & Reductions",
        "Amine Preparation",
        "State the reagent, carbon-loss feature, and mechanism key of Hoffmann Bromamide degradation, plus amide/nitrile reductions.",
        "$\\text{R-CONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\xrightarrow{\\Delta} \\mathbf{\\text{R-NH}_2} + \\text{Na}_2\\text{CO}_3 + 2\\text{NaBr} + 2\\text{H}_2\\text{O}$ — produces a **$1^\\circ$ amine with ONE FEWER carbon atom** than the amide! Goes via **isocyanate intermediate ($\\text{R-N=C=O}$)** with intramolecular migration (retains configuration!). By contrast, reducing an amide ($\\text{R-CONH}_2 + \\text{LiAlH}_4$) or nitrile ($\\text{R-C}\\equiv\\text{N} + \\text{H}_2/\\text{Ni}$ or $\\text{Na/EtOH}$ Mendius!) gives a **$1^\\circ$ amine with the SAME carbon count** ($\\text{R-CH}_2\\text{NH}_2$)!",
        [
          "Watch **nitriles vs isocyanides** on complete reduction ($\\text{LiAlH}_4$ or $\\text{H}_2$/Ni): **$\\text{R-C}\\equiv\\text{N} \\to 1^\\circ\\text{ amine } (\\text{R-CH}_2\\text{NH}_2)$; $\\text{R-N}\\equiv\\text{C} \\to 2^\\circ\\text{ amine } (\\text{R-NH-CH}_3)$**!",
          "Partial reduction of $\\text{R-C}\\equiv\\text{N}$ with **Stannous chloride ($\\text{SnCl}_2 + \\text{HCl}$)** then $\\text{H}_3\\text{O}^+$ is **Stephen reduction** ($\\to \\text{RCHO}$).",
          "Nitrobenzene ($\\text{PhNO}_2$) reduces to aniline via $\\text{Fe/HCl}$ (preferred industrially because $\\text{FeCl}_2$ hydrolyzes to regenerate $\\text{HCl}$!), $\\text{Sn/HCl}$, or $\\text{H}_2/\\text{Pd}$."
        ],
        {
          formulas: [f("Hoffmann Bromamide", "\\text{RCONH}_2 + \\text{Br}_2 + 4\\text{NaOH} \\rightarrow \\text{RNH}_2\\;(-1\\text{ C})"), f("Isocyanide Reduction", "\\text{R-NC} + 4[\\text{H}] \\rightarrow \\text{R-NH-CH}_3\\;(2^\\circ\\text{ amine})")],
          trap: "Thinking reduction of an alkyl isocyanide ($\\text{R-NC}$) gives a $1^\\circ$ amine — it gives a **$2^\\circ$ methylalkylamine ($\\text{R-NH-CH}_3$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hoffmann", "High-Yield"]
        }
      ),
      fc(
        "Hinsberg Reagent & Carbylamine (Isocyanide) Test",
        "Amine Tests",
        "How do $1^\\circ, 2^\\circ,$ and $3^\\circ$ amines behave with Hinsberg's reagent, and which amines give the Carbylamine test?",
        "**Hinsberg reagent** = benzenesulfonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$, or p-toluenesulfonyl chloride): **$1^\\circ$ amine** forms a sulfonamide whose N–H is acidic, **DISSOLVING in excess $\\text{KOH}$** (re-precipitates on adding HCl); **$2^\\circ$ amine** forms a sulfonamide with NO N–H, **INSOLUBLE in $\\text{KOH}$**; **$3^\\circ$ amine** has NO replaceable H, so **NO reaction**! **Carbylamine test** ($\\text{CHCl}_3 + \\text{alc. KOH}, \\Delta$ via **$\\text{:CCl}_2$**): gives **FOUL-SMELLING isocyanide ($\\text{R-NC}$)** ONLY with **$1^\\circ$ amines (BOTH aliphatic AND aromatic aniline!)** — $2^\\circ$ and $3^\\circ$ amines give NO reaction!",
        [
          "Carbylamine test is one of the sharpest diagnostic tests for ANY $1^\\circ$ amine ($\\text{R-NH}_2$ or $\\text{Ar-NH}_2$).",
          "Note that in $1^\\circ$ amine + $\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$, the sulfonamide dissolves in $\\text{KOH}$ because the strongly electron-withdrawing $-\\text{SO}_2\\text{Ph}$ group makes the remaining N–H acidic.",
          "Both reactions require care because $\\text{CHCl}_3 + \\text{KOH}$ forms toxic/foul isocyanides."
        ],
        {
          formulas: [f("Carbylamine Test", "\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-N}\\equiv\\text{C}\\;(\\text{foul}) + 3\\text{KCl} + 3\\text{H}_2\\text{O}")],
          trap: "Assuming carbylamine test works ONLY for aliphatic $1^\\circ$ amines — **aniline** (an aromatic $1^\\circ$ amine) ALSO gives a positive carbylamine test!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tests", "PYQ"]
        }
      ),
      fc(
        "Nitrous Acid ($\\text{HNO}_2 = \\text{NaNO}_2 + \\text{HCl}$) Reactions of Amines",
        "Nitrous Acid Reactions",
        "Contrast how $1^\\circ$ aliphatic, $1^\\circ$ aromatic (aniline), $2^\\circ$, and $3^\\circ$ amines react with $\\text{NaNO}_2 + \\text{HCl}$ ($0$–$5^\\circ\\text{C}$).",
        "1) **$1^\\circ$ Aliphatic ($\\text{R-NH}_2$)**: unstable diazonium decomposes immediately $\\to$ **ALCOHOL ($\\text{R-OH}$) + $\\text{N}_2\\uparrow$** (quantitative $\\text{N}_2$ gas evolution! Exception: **methylamine $\\text{CH}_3\\text{NH}_2$** gives mainly **dimethyl ether $\\text{CH}_3\\text{OCH}_3$** + $\\text{CH}_3\\text{OH}$ + $\\text{CH}_3\\text{Cl}$!). 2) **$1^\\circ$ Aromatic (Aniline, $273\\text{--}278\\,\\text{K}$)**: stable **benzenediazonium chloride ($\\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^-$)**! 3) **$2^\\circ$ Amine (aliphatic or aromatic)**: gives **YELLOW oily $N$-nitrosoamine ($\\text{R}_2\\text{N-N=O}$)**! 4) **$3^\\circ$ Aliphatic**: forms soluble ammonium nitrite salt; **$3^\\circ$ Aromatic ($N,N$-dimethylaniline)**: gives **p-nitroso-$N,N$-dimethylaniline** (ring electrophilic substitution!)!",
        [
          "Why alkyldiazonium ions ($\\text{R-N}_2^+$) are unstable while aryldiazonium ions ($\\text{Ar-N}_2^+$) are stabilized at $0$–$5^\\circ\\text{C}$: resonance delocalization of the positive charge over the aromatic benzene ring!",
          "Measuring liberated $\\text{N}_2$ volume from $\\text{R-NH}_2 + \\text{HNO}_2$ is a classic method to estimate $-\\text{NH}_2$ groups.",
          "If temperature rises above $278\\,\\text{K}$ ($> 5^\\circ\\text{C}$), $\\text{PhN}_2^+\\text{Cl}^-$ decomposes to **phenol + $\\text{N}_2$**."
        ],
        {
          formulas: [f("Aniline Diazotization", "\\text{C}_6\\text{H}_5\\text{NH}_2 + \\text{NaNO}_2 + 2\\text{HCl} \\xrightarrow{273\\text{--}278\\,\\text{K}} \\text{C}_6\\text{H}_5\\text{N}_2^+\\text{Cl}^- + \\text{NaCl} + 2\\text{H}_2\\text{O}")],
          trap: "Predicting $\\text{C}_2\\text{H}_5\\text{N}_2^+\\text{Cl}^-$ as a stable isolable salt from ethylamine + $\\text{HNO}_2$ — aliphatic diazonium salts immediately lose $\\text{N}_2$ to give **ethanol**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["HNO2", "High-Yield"]
        }
      ),
      fc(
        "Electrophilic Substitution of Aniline: Tribromination & Meta Trap",
        "Aniline Reactions",
        "Explain why aniline gives 2,4,6-tribromoaniline with $\\text{Br}_2(aq)$, and why nitration of aniline gives $\\sim 47\\%$ META-nitroaniline!",
        "**Bromination**: $-\\text{NH}_2$ is a powerful $+M$ activator $\\implies$ $\\text{Br}_2$ water (no catalyst!) gives instant **WHITE PPT of 2,4,6-tribromoaniline** (to get monobromo **p-bromoaniline**, protect $-\\text{NH}_2$ first by **acetylation** with $(\\text{CH}_3\\text{CO})_2\\text{O} \\to$ acetanilide, brominate $\\to$ para major, then hydrolyze $-\\text{NHCOCH}_3 \\to -\\text{NH}_2$!). **Nitration**: in strongly acidic $\\text{HNO}_3 + \\text{H}_2\\text{SO}_4$, aniline protonates to **anilinium ion ($-\\text{NH}_3^+$)**, which is **META-directing**, producing **$\\sim 47\\%$ meta-nitroaniline** alongside ortho ($2\\%$) and para ($51\\%$)! (To get pure **p-nitroaniline**, acetylate first!)",
        [
          "Acetylation moderates the strong $+M$ activation of $-\\text{NH}_2$ (amide resonance pulls lone pair slightly toward $\\text{C=O}$) and adds steric bulk, favoring **PARA** substitution cleanly!",
          "Aniline + **conc. $\\text{H}_2\\text{SO}_4$ ($453\\text{--}473\\,\\text{K}$)** forms **sulfanilic acid** (p-$\\text{H}_2\\text{N-C}_6\\text{H}_4\\text{-SO}_3\\text{H}$), which exists internally as a dipolar **ZWITTERION** ($^+\\text{H}_3\\text{N-C}_6\\text{H}_4\\text{-SO}_3^-$)!",
          "Because of the zwitterion structure, sulfanilic acid has a high melting point and is insoluble in ether/benzene."
        ],
        {
          formulas: [f("Aniline + Br2(aq)", "\\text{C}_6\\text{H}_5\\text{NH}_2 + 3\\text{Br}_2(aq) \\rightarrow \\text{2,4,6-Tribromoaniline}\\downarrow + 3\\text{HBr}")],
          trap: "Claiming nitration of aniline gives mainly para-nitroaniline like phenol — protonation to **$-\\text{NH}_3^+$** in strong acid yields nearly half (**$\\sim 47\\%$**) **meta-nitroaniline**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Aniline", "Trap"]
        }
      ),
      fc(
        "Diazonium Salt Reactions: Sandmeyer, Gattermann, Balz-Schiemann & Coupling",
        "Diazonium Salts",
        "Map all key transformations of $\\text{ArN}_2^+\\text{X}^-$: Sandmeyer, Gattermann, Balz-Schiemann, $\\text{H}_3\\text{PO}_2$/EtOH reduction, and Azo dyes.",
        "**Sandmeyer** ($\\text{Cu}_2\\text{Cl}_2/\\text{HCl}, \\text{Cu}_2\\text{Br}_2/\\text{HBr}, \\text{CuCN/KCN}$): replaces $-\\text{N}_2^+$ with **$-\\text{Cl}, -\\text{Br}, -\\text{CN}$** ($+1\\text{ C}$!). **Gattermann**: uses **Cu powder + HCl/HBr** (gives $-\\text{Cl}, -\\text{Br}$). **Balz-Schiemann**: $+\\text{HBF}_4 \\to$ $\\text{ArN}_2^+\\text{BF}_4^- \\xrightarrow{\\Delta}$ **Ar–F** (fluorobenzene). **KI** (no Cu needed!): **Ar–I** (iodobenzene). **$\\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O}$** OR **$\\text{CH}_3\\text{CH}_2\\text{OH}$**: replaces $-\\text{N}_2^+$ with **$-\\text{H}$** (deamination $\\to$ **benzene**!). **Coupling**: $+\\text{PhOH}$ (mild base, pH 9–10) $\\to$ **p-hydroxyazobenzene (ORANGE)**; $+\\text{PhNH}_2$ (mildly acidic, pH 4–5) $\\to$ **p-aminoazobenzene (YELLOW)**!",
        [
          "Notice the **pH difference in Azo coupling**: Phenol couples in **weakly alkaline** medium ($\\text{PhO}^-$ is the active nucleophile), whereas Aniline couples in **weakly acidic** medium (too much acid protonates aniline into non-nucleophilic $-\\text{NH}_3^+$, while too much base destroys $\\text{PhN}_2^+$)!",
          "Coupling occurs at the **PARA** position (if para is blocked, it couples at **ORTHO**!).",
          "Diazonium salts are crystalline solids only when dry, unstable/explosive when dry, and are therefore used immediately in aqueous solution."
        ],
        {
          formulas: [f("Deamination", "\\text{ArN}_2^+\\text{Cl}^- + \\text{H}_3\\text{PO}_2 + \\text{H}_2\\text{O} \\rightarrow \\text{Ar-H} + \\text{N}_2 + \\text{H}_3\\text{PO}_3 + \\text{HCl}"), f("Azo Dyes", "\\text{PhOH (pH 9--10)} \\to \\text{Orange};\\; \\text{PhNH}_2\\text{ (pH 4--5)} \\to \\text{Yellow}")],
          trap: "Using strongly acidic medium for coupling with aniline or strongly basic medium for coupling with phenol — both have narrow optimal pH windows!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diazonium", "High-Yield"]
        }
      ),
      fc(
        "Amine Basicity: Gas vs Aqueous & Anilines",
        "Amine Basicity",
        "Review amine basicity orders: gas phase, aqueous methyl vs ethyl, and substituted anilines.",
        "Gas phase: $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$. Aqueous: **Methyl $\\to 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$ ($213$)**; **Ethyl $\\to 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3$ ($231$)**. Anilines are WEAKER bases than aliphatic amines because $-\\text{NH}_2$ lone pair delocalizes into the benzene ring! Among substituted anilines: **EDG ($-\\text{CH}_3, -\\text{OCH}_3$) INCREASES basicity** (except **o-toluidine** is WEAKER than aniline due to **SIP** steric inhibition of protonation!), while **EWG ($-\\text{NO}_2, -\\text{CN}, -\\text{X}$) DECREASES basicity**!",
        [
          "p-Methoxyaniline (p-anisidine) is MORE basic than p-toluidine, which is MORE basic than aniline, which is MORE basic than p-nitroaniline!",
          "Remember $pK_b$ is INVERSELY related to basic strength ($\\text{stronger base} \\iff \\text{lower } pK_b, \\text{higher } pK_a\\text{ of conjugate acid}$).",
          "Acetanilide ($\\text{PhNHCOCH}_3$) is much less basic than aniline because its lone pair is delocalized into BOTH the carbonyl AND the benzene ring."
        ],
        {
          formulas: [f("Aqueous Orders", "\\text{Me}: 2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3;\\quad \\text{Et}: 2^\\circ > 3^\\circ > 1^\\circ > \\text{NH}_3")],
          trap: "Saying o-toluidine is stronger than aniline because $-\\text{CH}_3$ is $+I/+H$ — **SIP effect** makes o-toluidine WEAKER than aniline!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Basicity", "PYQ"]
        }
      ),
      fc(
        "Amides vs Amines: Basicity & Acylation",
        "Amides & Amines",
        "Why are amides ($\\text{RCONH}_2$) much weaker bases than amines ($\\text{RNH}_2$), and how do $1^\\circ$ and $2^\\circ$ amines behave in acylation?",
        "In amides, the nitrogen lone pair is strongly delocalized into the adjacent carbonyl ($\\text{H}_2\\text{N-C=O} \\leftrightarrow ^+\\text{H}_2\\text{N=C-O}^-$), making it unavailable for protonation (and protonating O gives a non-resonance-stabilized cation). **$1^\\circ$ and $2^\\circ$ amines undergo acylation** with $\\text{RCOCl}$ or $(\\text{RCO})_2\\text{O}$ (in pyridine/base to neutralize $\\text{HCl}$) to form **amides**, whereas **$3^\\circ$ amines do NOT acylate** (no N–H proton to lose!).",
        [
          "Acylation replaces an active N–H with an acyl group ($-\\text{COCH}_3$, acetylation), lowering basicity & activation.",
          "Amides are neutral in water (unlike amines which are basic and carboxylic acids which are acidic).",
          "Reduction of an amide ($\\text{RCONH}_2 + \\text{LiAlH}_4$) yields a $1^\\circ$ amine ($\\text{RCH}_2\\text{NH}_2$), NOT a carboxylic acid."
        ],
        {
          formulas: [f("Acylation Rule", "1^\\circ\\text{, }2^\\circ\\text{ Amines} \\to \\text{Amides};\\quad 3^\\circ\\text{ Amine} \\to \\text{No acylation}")],
          trap: "Thinking a $3^\\circ$ amine like $\\text{Et}_3\\text{N}$ forms an N,N-diethylacetamide with acetyl chloride — it lacks an N–H bond and cannot form a neutral amide!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Acylation", "NCERT"]
        }
      ),
      fc(
        "Schiff Base Formation & Aldehyde/Ketone Reaction with Amines",
        "Amine Reactions",
        "What do $1^\\circ$ amines give with aldehydes/ketones, and why do $2^\\circ$ amines give enamines instead?",
        "$1^\\circ$ amine ($\\text{RNH}_2$) + aldehyde/ketone ($\\text{H}^+$ trace) $\\to$ **imine (Schiff base, $>\\text{C=N-R}$)** + $\\text{H}_2\\text{O}$. **$2^\\circ$ amine ($\\text{R}_2\\text{NH}$)** + carbonyl with $\\alpha$-H $\\to$ **ENAMINE ($>\\text{C=C-NR}_2$)** because the resulting iminium ion lacks an N–H proton and instead loses an $\\alpha$-proton!",
        [
          "Catalytic hydrogenation ($\\text{H}_2/\\text{Pt}$ or $\\text{NaBH}_3\\text{CN}$) of a Schiff base ($>\\text{C=N-R}$) is **reductive amination**, yielding a $2^\\circ$ amine.",
          "Schiff bases are key intermediates in biological transamination reactions.",
          "$3^\\circ$ amines lack an N–H group and do not condense stably to imines or enamines."
        ],
        {
          formulas: [f("Schiff Base", ">\\text{C=O} + \\text{H}_2\\text{N-R} \\rightleftharpoons >\\text{C=N-R} + \\text{H}_2\\text{O}")],
          trap: "Predicting an imine ($>\\text{C=N-R}_2$) from a **$2^\\circ$ amine** + ketone — $2^\\circ$ amines give **enamines**!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Imine & Enamine", "PYQ"]
        }
      ),
      fc(
        "Diazonium Replacement Without Heavy-Metal Catalysts",
        "Diazonium Salts",
        "Which groups can replace $-\\text{N}_2^+$ in $\\text{ArN}_2^+\\text{Cl}^-$ simply by warming or mixing WITHOUT needing $\\text{Cu(I)}$ catalysts?",
        "**$-\\text{OH}$** (warm water $\\to$ **phenol**), **$-\\text{I}$** (aqueous **$\\text{KI}$** $\\to$ **iodobenzene**), and **$-\\text{H}$** (**$\\text{H}_3\\text{PO}_2$** or **ethanol** $\\to$ **benzene**)! By contrast, $-\\text{Cl}$, $-\\text{Br}$, and $-\\text{CN}$ use **Sandmeyer ($\\text{Cu}_2\\text{X}_2 / \\text{CuCN}$)** or **Gattermann ($\\text{Cu} / \\text{HX}$)**, and $-\\text{F}$ uses **Balz-Schiemann ($\\text{HBF}_4, \\Delta$)**.",
        [
          "Converting aniline to **iodobenzene** does NOT use Sandmeyer's $\\text{Cu}_2\\text{I}_2$ — simply shaking $\\text{ArN}_2^+\\text{Cl}^-$ with aqueous $\\text{KI}$ works directly!",
          "Converting aniline to **phenol** requires keeping temperature **above $278\\,\\text{K}$** (warm aqueous acid), whereas diazotization itself must stay at **$0\\text{--}5^\\circ\\text{C}$** ($273\\text{--}278\\,\\text{K}$).",
          "Diazonium coupling preserves the azo ($-\\text{N=N}-$) linkage and introduces a conjugated chromophore."
        ],
        {
          formulas: [f("Catalyst-Free Swaps", "\\text{ArN}_2^+\\text{Cl}^- \\xrightarrow{\\text{KI}} \\text{Ar-I};\\quad \\xrightarrow{\\text{H}_2\\text{O},\\,\\Delta} \\text{Ar-OH};\\quad \\xrightarrow{\\text{H}_3\\text{PO}_2} \\text{Ar-H}")],
          trap: "Using $\\text{Cu}_2\\text{I}_2$ for iodobenzene or $\\text{HBF}_4$ for iodobenzene — **KI alone** suffices for $\\text{Ar-I}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diazonium", "PYQ"]
        }
      ),
      fc(
        "Physical Properties of Amines: Boiling Points & Solubility",
        "Physical Properties",
        "Compare boiling points of isomeric $1^\\circ, 2^\\circ,$ and $3^\\circ$ amines, and explain why lower amines are water-soluble.",
        "For isomeric amines of similar molar mass: **$1^\\circ > 2^\\circ > 3^\\circ$** in boiling point ($3^\\circ$ amines have NO N–H bond and cannot form intermolecular H-bonds with each other!), and **alcohols $>$ amines $>$ alkanes** (O is more electronegative than N, so $\\text{O-H}\\cdots\\text{O}$ H-bonds are stronger than $\\text{N-H}\\cdots\\text{N}$!). Lower aliphatic amines ($1^\\circ, 2^\\circ, 3^\\circ$) are **soluble in water** because they form H-bonds with water molecules.",
        [
          "Higher amines (larger hydrophobic alkyl chains) become progressively less soluble in water.",
          "Freshly distilled aromatic amines like aniline are colorless, turning reddish-brown on standing due to aerial oxidation.",
          "Notice that even a **$3^\\circ$ amine** (like $\\text{Me}_3\\text{N}$) dissolves in water via **$\\text{O-H}\\cdots\\text{N}$** hydrogen bonding with water, even though it cannot self-associate via N–H H-bonding!"
        ],
        {
          formulas: [f("Boiling Point Order", "\\text{Alcohol} > 1^\\circ\\text{ Amine} > 2^\\circ\\text{ Amine} > 3^\\circ\\text{ Amine} > \\text{Alkane}")],
          trap: "Saying $3^\\circ$ amines are insoluble in water because they lack N–H bonds — the nitrogen lone pair STILL accepts H-bonds from water's $-\\text{OH}$ groups!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Physical Props", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Amine Preparations, Basicity & Tests",
        [
          "Gabriel phthalimide gives **$1^\\circ$ aliphatic amines ONLY** (fails for aniline because $\\text{Ph-X}$ resists $S_N 2$!). Hoffmann bromamide ($\\text{Br}_2 + \\text{NaOH}$) gives $1^\\circ$ amine with **$-1$ C** via isocyanate; reduction of $\\text{RCN}$ gives $1^\\circ$ amine ($\\text{RCH}_2\\text{NH}_2$), while $\\text{RNC}$ gives **$2^\\circ$ amine ($\\text{RNHCH}_3$)**.",
          "Basicity: gas $3^\\circ > 2^\\circ > 1^\\circ > \\text{NH}_3$; aq. Me **$213$**; aq. Et **$231$**; o-toluidine is WEAKER than aniline (SIP effect).",
          "Hinsberg ($\\text{PhSO}_2\\text{Cl}$): $1^\\circ$ soluble in $\\text{KOH}$, $2^\\circ$ insoluble in $\\text{KOH}$, $3^\\circ$ no reaction. Carbylamine ($\\text{CHCl}_3 + \\text{alc. KOH}$): foul $\\text{R-NC}$ for **$1^\\circ$ amines (aliphatic & aromatic)**."
        ],
        {
          highYield: true,
          values: [v("Gabriel Gives", "1 deg Aliphatic Amine ONLY"), v("Hoffmann Bromamide", "Reduces chain by 1 C")],
          formulas: [f("Carbylamine", "\\text{R-NH}_2 + \\text{CHCl}_3 + 3\\text{KOH} \\xrightarrow{\\Delta} \\text{R-NC} + 3\\text{KCl} + 3\\text{H}_2\\text{O}")]
        }
      ),
      note(
        "HNO2, Aniline EAS & Diazonium Salts",
        [
          "$\\text{NaNO}_2 + \\text{HCl}$: $1^\\circ$ aliphatic $\\to$ alcohol $+ \\text{N}_2$; $1^\\circ$ aromatic ($0\\text{--}5^\\circ\\text{C}$) $\\to$ **diazonium salt**; $2^\\circ \\to$ yellow nitrosoamine.",
          "Aniline $+ \\text{Br}_2(aq) \\to$ **2,4,6-tribromoaniline** white ppt (acetylate first for para-bromo!). Nitration of aniline in acid gives **$\\sim 47\\%$ meta-nitroaniline** via $-\\text{NH}_3^+$; sulfanilic acid forms a **zwitterion**.",
          "Diazonium swaps: Sandmeyer ($\\text{Cu}_2\\text{X}_2/\\text{CuCN}$) $\\to \\text{Cl, Br, CN}$; Balz-Schiemann ($\\text{HBF}_4,\\Delta$) $\\to \\text{F}$; $\\text{KI} \\to \\text{I}$; $\\text{H}_3\\text{PO}_2/\\text{EtOH} \\to \\text{H}$; coupling with $\\text{PhOH}$ (pH 9–10) $\\to$ orange dye, with $\\text{PhNH}_2$ (pH 4–5) $\\to$ yellow dye."
        ],
        {
          highYield: true,
          values: [v("Aniline Nitration Meta %", "~47% (due to -NH3+)"), v("Phenol / Aniline Coupling", "Orange (pH 9-10) / Yellow (pH 4-5)")],
          formulas: [f("Balz-Schiemann", "\\text{ArN}_2^+\\text{BF}_4^- \\xrightarrow{\\Delta} \\text{Ar-F} + \\text{BF}_3 + \\text{N}_2")]
        }
      )
    ],
    mindMap: [
      branch("Prep, Basicity & Tests", "Gabriel, Hoffmann, Hinsberg & carbylamine", [
        ["Preparations", "Gabriel (1 deg alkyl only); Hoffmann (-1 C); RNC -> 2 deg", "", true],
        ["Basicity & Tests", "Aq Me 213, Et 231; Hinsberg KOH solubility; 1 deg carbylamine", "", true]
      ]),
      branch("Aniline & Diazonium", "HNO2, nitration trap & azo coupling", [
        ["HNO2 & Aniline", "Alkyl -> ROH + N2; aniline nitration ~47% meta; zwitterion", "", true],
        ["Diazonium", "Sandmeyer, Balz-Schiemann (ArF), H3PO2 (->H), azo dyes", "", true]
      ])
    ]
  },

  {
    slug: "biomolecules",
    overview: "Carbohydrates (aldoses/ketoses, D/L vs d/l, anomers/mutarotation, reducing vs non-reducing sugars, starch/cellulose/glycogen), amino acids & zwitterions, protein structures & denaturation, nucleic acids (DNA vs RNA, Chargaff), enzymes, and fat/water-soluble vitamins.",
    flashcards: [
      fc(
        "Carbohydrates: Reducing vs Non-Reducing Sugars & Epimers",
        "Carbohydrates",
        "Distinguish reducing vs non-reducing sugars (including Sucrose!), and define anomers, mutarotation, and epimers.",
        "**Reducing sugars** (free hemiacetal/hemiketal $-\\text{OH}$ capable of opening to $-\\text{CHO}$ or $\\alpha$-hydroxy ketone): **ALL monosaccharides** (glucose, fructose, ribose) + **Maltose** + **Lactose**! **Non-reducing sugars**: **SUCROSE** (linked C-1 of $\\alpha$-D-glucose to C-2 of $\\beta$-D-fructose — **BOTH anomeric carbons are locked in the glycosidic bond**!) and polysaccharides (starch, cellulose, glycogen)! **Anomers**: stereoisomers differing ONLY at the **hemiacetal/anomeric C-1** (e.g. $\\alpha$-D-(+)-glucopyranose vs $\\beta$-D-(+)-glucopyranose). **Mutarotation**: spontaneous change in specific rotation ($+112^\\circ \\to +52.7^\\circ \\leftarrow +18.7^\\circ$) as $\\alpha$ and $\\beta$ equilibrate in solution via open chain!",
        [
          "**Sucrose** is **DEXTROROTATORY ($+66.5^\\circ$)**, yet on hydrolysis its equimolar mixture of D-(+)-glucose ($+52.7^\\circ$) and **D-(-)-fructose ($-92.4^\\circ$)** is **LAEVOROTATORY** — hence called **INVERT SUGAR** (inversion of sign of rotation)!",
          "**Epimers** differ at ONLY ONE chiral center (not C-1): D-glucose and D-mannose are **C-2 epimers**; D-glucose and D-galactose are **C-4 epimers**!",
          "D/L configuration is determined by the **LOWEST chiral center** (C-5 in hexoses: $-\\text{OH}$ on RIGHT in Fischer projection = **D**, LEFT = **L**) — **D does NOT mean dextro ($+$)**!"
        ],
        {
          formulas: [f("Glucose Specific Rotation", "\\alpha\\text{-D}: +112^\\circ,\\quad \\text{Equil}: +52.7^\\circ,\\quad \\beta\\text{-D}: +18.7^\\circ")],
          trap: "Calling **Sucrose** a reducing sugar or thinking **D-fructose** is dextrorotatory — sucrose is **NON-reducing**, and D-fructose is **LAEVOROTATORY ($-92.4^\\circ$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carbohydrates", "High-Yield"]
        }
      ),
      fc(
        "Polysaccharides: Starch (Amylose/Amylopectin), Cellulose & Glycogen",
        "Polysaccharides",
        "Compare Amylose, Amylopectin, Glycogen, and Cellulose on monomer units, glycosidic linkages, branching, and water solubility.",
        "All are polymers of **D-glucose**: 1) **Starch** (plant storage): **Amylose** ($15\\text{--}20\\%$, **water-soluble**, linear $\\alpha$-1,4-glycosidic chain, $200$–$1000$ units) + **Amylopectin** ($80\\text{--}85\\%$, **water-insoluble**, **branched** $\\alpha$-1,4 chains with **$\\alpha$-1,6 branch points** every $25$–$30$ residues!). 2) **Glycogen** ('animal starch', stored in liver/muscles): structure like amylopectin but **EVEN MORE heavily branched** ($\\alpha$-1,4 + $\\alpha$-1,6 every $8$–$12$ residues!). 3) **Cellulose** (plant cell walls, most abundant organic biomolecule): straight unbranched **$\\beta$-1,4-D-glucose** chains (humans lack cellulase enzyme to digest it!).",
        [
          "Iodine test: starch turns **deep BLUE** (amylose helices trap $\\text{I}_3^-$); glycogen gives reddish-brown; cellulose gives NO blue color.",
          "Why humans cannot digest cellulose: human digestive enzymes cleave **$\\alpha$-1,4** glycosidic bonds (starch/glycogen), NOT **$\\beta$-1,4** linkages!",
          "Complete hydrolysis of starch, glycogen, or cellulose yields **D-(+)-glucose**."
        ],
        {
          formulas: [f("Linkages", "\\text{Starch/Glycogen}: \\alpha\\text{-1,4 (and }\\alpha\\text{-1,6 branches)};\\quad \\text{Cellulose}: \\beta\\text{-1,4}")],
          trap: "Saying Amylose is branched or water-insoluble — **Amylose is UNBRANCHED and water-soluble**, whereas **Amylopectin is BRANCHED and water-insoluble**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polysaccharides", "NCERT"]
        }
      ),
      fc(
        "Amino Acids, Zwitterions, Isoelectric Point & Peptide Bond",
        "Amino Acids & Proteins",
        "Define $\\alpha$-amino acids, Zwitterion, Isoelectric Point (pI), and the chemical nature of a peptide linkage.",
        "Natural proteins contain **$20$ standard $\\alpha$-amino acids**; **ALL are L-amino acids** (EXCEPT **Glycine**, $\\text{H}_2\\text{NCH}_2\\text{COOH}$, which is **ACHIRAL** — no chiral carbon!). **Zwitterion**: dipolar ion ($^+\\text{H}_3\\text{N-CHR-COO}^-$) formed by internal proton transfer; at **Isoelectric Point (pI)**, net charge $= 0$, so amino acid does **NOT migrate** toward cathode or anode in electrophoresis and has **MINIMUM solubility**! **Peptide bond** ($-\\text{CO-NH}-$): **substituted amide** formed by eliminating $\\text{H}_2\\text{O}$ between $-\\text{COOH}$ and $-\\text{NH}_2$ (partial double-bond character $\\implies$ planar!).",
        [
          "Essential amino acids (body CANNOT synthesize, must come from diet — **10 / NCERT list**): **Valine, Leucine, Isoleucine, Arginine, Lysine, Methionine, Phenylalanine, Threonine, Tryptophan, Histidine** (Mnemonic: **PVT TIM HALL**!).",
          "Acidic amino acids (extra $-\\text{COOH}$): **Aspartic acid, Glutamic acid** (low pI $< 6$). Basic amino acids (extra $-\\text{NH}_2$/guanidino): **Lysine, Arginine, Histidine** (high pI $> 7$).",
          "At pH **below pI** (acidic), amino acid exists mainly as **cation** (migrates to **CATHODE**); at pH **above pI** (basic), as **anion** (migrates to **ANODE**)."
        ],
        {
          formulas: [f("Zwitterion", "^+\\text{H}_3\\text{N-CH(R)-COO}^-")],
          trap: "Saying all amino acids in proteins are optically active — **Glycine** has two H atoms on $\\alpha$-C and is **ACHIRAL**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Amino Acids", "High-Yield"]
        }
      ),
      fc(
        "Protein Structures ($1^\\circ, 2^\\circ, 3^\\circ, 4^\\circ$), Fibrous vs Globular & Denaturation",
        "Proteins",
        "Distinguish Fibrous vs Globular proteins, list the forces stabilizing $3^\\circ$ structure, and state what changes vs stays intact during Denaturation.",
        "**Fibrous** (thread-like, water-insoluble, structural: **keratin** in hair/wool/nails, **collagen** in tendons/skin, **myosin** in muscle). **Globular** (spherical folded, water-soluble, functional: **insulin**, **haemoglobin**, **albumin**, enzymes). **$3^\\circ$ stabilizing forces**: **H-bonds, disulfide bridges ($-\\text{S-S}-$), ionic/salt bridges, van der Waals, and hydrophobic interactions**. **Denaturation** (heat, pH change, heavy metals): breaks weak $2^\\circ$ & $3^\\circ$ interactions $\\to$ **uncoiling & loss of biological activity**, while **PRIMARY ($1^\\circ$) peptide sequence stays INTACT** (e.g. egg white coagulation, milk curdling)!",
        [
          "$\\alpha$-Helix ($2^\\circ$): right-handed spiral stabilized by **INTRAMOLECULAR H-bonds** between $>\\text{C=O}$ and $-\\text{NH}-$ four residues apart; $\\beta$-pleated sheet: **INTERMOLECULAR H-bonds** between chains.",
          "Quaternary ($4^\\circ$) structure exists ONLY in proteins composed of **two or more polypeptide subunits** (e.g. haemoglobin has $4$ subunits: $\\alpha_2\\beta_2$).",
          "In a few cases (like renaturation), mild denaturation can be reversible, though usually irreversible."
        ],
        {
          formulas: [f("Denaturation Rule", "2^\\circ, 3^\\circ, 4^\\circ\\text{ disrupted};\\quad 1^\\circ\\text{ peptide sequence INTACT}")],
          trap: "Saying denaturation breaks the primary ($1^\\circ$) peptide bonds of a protein — **primary sequence remains intact**; only higher-order folding & biological activity are lost!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Proteins", "NCERT"]
        }
      ),
      fc(
        "Nucleic Acids: DNA vs RNA, Nucleotides & Chargaff's Rule",
        "Nucleic Acids",
        "Contrast DNA vs RNA (sugar, bases, strands), write the N-glycosidic & phosphodiester linkages, and state Chargaff's rule.",
        "**DNA**: **2'-deoxy-D-(-)-ribose** (lacks $2'\\text{-OH}$!), bases **A, G, C, T (thymine)**, usually **double-stranded $\\alpha$-helix** ($5'\\to 3'$ antiparallel strands, **A=T by 2 H-bonds**, **G$\\equiv$C by 3 H-bonds**!). **RNA**: **D-(-)-ribose** (has $2'\\text{-OH}$!), bases **A, G, C, U (uracil)**, usually **single-stranded** (mRNA, rRNA, tRNA). **Chargaff's rule** (dsDNA): **$[\\text{A}] = [\\text{T}]$** and **$[\\text{G}] = [\\text{C}]$** (so $\\frac{[\\text{A}] + [\\text{G}]}{[\\text{T}] + [\\text{C}]} = 1$, whereas $\\frac{[\\text{A}] + [\\text{T}]}{[\\text{G}] + [\\text{C}]}$ varies by species!).",
        [
          "Nucleoside $=$ Sugar $+$ Base; **Nucleotide** $=$ Sugar $+$ Base $+$ Phosphate ($\\text{PO}_4^{3-}$)! Base attaches to **C-1'** via N-glycosidic bond; phosphate links **C-5'** of one sugar to **C-3'** of the next via **phosphodiester** bond!",
          "Why DNA is more chemically stable than RNA: lacking the reactive $2'\\text{-OH}$ makes DNA far less prone to hydrolytic cleavage.",
          "Purines (2-ring): **Adenine (A), Guanine (G)**; Pyrimidines (1-ring): **Cytosine (C), Thymine (T), Uracil (U)**."
        ],
        {
          formulas: [f("Base Pairing", "\\text{A}=\\text{T}\\;(2\\text{ H-bonds}),\\quad \\text{G}\\equiv\\text{C}\\;(3\\text{ H-bonds})"), f("Chargaff", "[\\text{A}] = [\\text{T}],\\quad [\\text{G}] = [\\text{C}]")],
          trap: "Writing $2$ H-bonds for $\\text{G}\\equiv\\text{C}$ or forgetting that **RNA uses Uracil (U)** instead of Thymine (T) and has a **$2'\\text{-OH}$** group!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Nucleic Acids", "High-Yield"]
        }
      ),
      fc(
        "Vitamins: Fat-Soluble vs Water-Soluble & Deficiency Diseases",
        "Vitamins & Enzymes",
        "Classify Vitamins A, D, E, K vs B-complex & C by solubility, and list their key NCERT deficiency diseases.",
        "**Fat-soluble (stored in liver & adipose tissue; hypervitaminosis possible!)**: **A, D, E, K** (Mnemonic: **KEDA** / **ADEK**). **Water-soluble (NOT stored — except Vitamin $\\text{B}_{12}$! Excess excreted in urine, must be supplied regularly!)**: **Vitamin B-complex & Vitamin C**. Deficiencies: **A** $\\to$ night blindness / xerophthalmia; **$\\text{B}_1$ (Thiamine)** $\\to$ **Beriberi**; **$\\text{B}_2$ (Riboflavin)** $\\to$ cheilosis / fissured lips; **$\\text{B}_6$ (Pyridoxine)** $\\to$ convulsions; **$\\text{B}_{12}$ (Cyanocobalamin)** $\\to$ **pernicious anaemia**; **C (Ascorbic acid)** $\\to$ **Scurvy** (bleeding gums); **D** $\\to$ **Rickets** (children) / **Osteomalacia** (adults); **E (Tocopherol)** $\\to$ muscular weakness / fragility of RBCs; **K** $\\to$ **increased blood clotting time** (hemorrhage)!",
        [
          "Vitamin C (ascorbic acid) is the ONLY common water-soluble vitamin NOT stored in large reserves and is lost on prolonged cooking/oxidation.",
          "Vitamin $\\text{B}_{12}$ is water-soluble YET stored in the liver and contains **Cobalt**.",
          "Enzymes are globular proteins (except ribozymes) that act as highly specific biocatalysts; **maltose $\\xrightarrow{\\text{maltase}}$ $2$ glucose**; **lactose $\\xrightarrow{\\text{lactase}}$ glucose + galactose**; **sucrose $\\xrightarrow{\\text{invertase}}$ glucose + fructose**."
        ],
        {
          formulas: [f("Fat-Soluble", "\\text{A, D, E, K}\\;(\\text{stored})"), f("Water-Soluble", "\\text{B-complex, C}\\;(\\text{excreted, except B}_{12})")],
          trap: "Saying Vitamin C is stored in the body or confusing **Beriberi ($\\text{B}_1$)** with **Scurvy (Vitamin C)** or **Rickets (Vitamin D)** with **Osteomalacia**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vitamins", "NCERT"]
        }
      ),
      fc(
        "Open-Chain Reactions of Glucose (Structure Proofs)",
        "Carbohydrates",
        "State the exact reagent and conclusion for the 5 classic reactions that establish glucose's open-chain structure.",
        "1) **HI, heat** $\\to$ **n-hexane** (all 6 C in a straight chain). 2) **$\\text{NH}_2\\text{OH}$ / $\\text{HCN}$** $\\to$ oxime / cyanohydrin (proves $>\\text{C=O}$). 3) **$\\text{Br}_2$ water** (mild oxidant) $\\to$ **gluconic acid** (proves **$-\\text{CHO}$**, not ketone!). 4) **Acetic anhydride (5 eq)** $\\to$ **glucose pentaacetate** (proves 5 $-\\text{OH}$ groups). 5) **Conc. $\\text{HNO}_3$** (strong oxidant) $\\to$ **saccharic acid** (dicarboxylic — proves one $1^\\circ$ $-\\text{OH}$!).",
        [
          "Glucose pentaacetate does NOT react with $\\text{NH}_2\\text{OH}$, proving the absence of a free $-\\text{CHO}$ group in the cyclic form!",
          "Glucose also fails Schiff's test and does not form a crystalline addition product with $\\text{NaHSO}_3$.",
          "Gluconic acid + conc. $\\text{HNO}_3$ also yields saccharic acid."
        ],
        {
          formulas: [f("HI Reduction", "\\text{Glucose} + \\text{HI} \\xrightarrow{\\Delta} \\text{CH}_3(\\text{CH}_2)_4\\text{CH}_3\\;(\\text{n-Hexane})"), f("Mild vs Strong Ox", "\\text{Br}_2/\\text{H}_2\\text{O} \\to \\text{Gluconic acid};\\quad \\text{HNO}_3 \\to \\text{Saccharic acid}")],
          trap: "Writing **saccharic acid** for glucose + $\\text{Br}_2$ water — mild $\\text{Br}_2$ water stops at **gluconic acid**; only strong conc. $\\text{HNO}_3$ oxidizes the $1^\\circ$ alcohol to saccharic acid!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Glucose", "High-Yield"]
        }
      ),
      fc(
        "Cyclic Structures: Pyranose vs Furanose & Haworth Rules",
        "Carbohydrates",
        "Compare the cyclic ring structures of D-glucose and D-fructose and define $\\alpha$ vs $\\beta$ anomeric orientation.",
        "**D-glucose** forms a 6-membered **pyranose** hemiacetal ring (C-1 carbonyl + **C-5 $-\\text{OH}$**). **D-fructose** forms a 5-membered **furanose** hemiketal ring (C-2 carbonyl + **C-5 $-\\text{OH}$**). In standard D-Haworth projections ($-\\text{CH}_2\\text{OH}$ UP): **$\\alpha$-anomer** has the anomeric $-\\text{OH}$ **DOWN** (*trans* to $-\\text{CH}_2\\text{OH}$); **$\\beta$-anomer** has it **UP** (*cis* to $-\\text{CH}_2\\text{OH}$)!",
        [
          "In aqueous solution, D-glucose exists almost entirely as cyclic pyranose ($\sim 36\\%\\,\\alpha$, $\\sim 64\\%\\,\\beta$) with less than $0.1\\%$ open-chain form.",
          "$\\beta$-D-glucopyranose is slightly more abundant than $\\alpha$-D-glucopyranose because all bulky ring substituents sit **equatorial** in the chair conformation!",
          "Free fructose in solution exists mainly as fructopyranose, whereas inside **sucrose** it is locked as **$\\beta$-D-fructofuranose**."
        ],
        {
          formulas: [f("Ring Sizes", "\\text{Glucose}: \\text{Pyranose (6-ring)};\\quad \\text{Fructose}: \\text{Furanose (5-ring)}")],
          trap: "Giving fructose a 6-membered pyranose ring inside **sucrose** — in sucrose it is a 5-membered **$\\beta$-D-fructofuranose** ring!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carbohydrates", "NCERT"]
        }
      ),
      fc(
        "Disaccharides: Sucrose, Maltose & Lactose Linkages",
        "Carbohydrates",
        "Give the exact monosaccharide units, anomeric configurations, and glycosidic linkages of Sucrose, Maltose, and Lactose.",
        "1) **Sucrose** (cane sugar, **non-reducing**): **$\\alpha$-D-glucose (C-1) + $\\beta$-D-fructose (C-2)** ($\\alpha\\text{1-}\\beta\\text{2}$ link). 2) **Maltose** (malt sugar, **reducing**): **$\\alpha$-D-glucose (C-1) + $\\alpha$-D-glucose (C-4)** ($\\alpha\\text{-1,4}$ link). 3) **Lactose** (milk sugar, **reducing**): **$\\beta$-D-galactose (C-1) + $\\beta$-D-glucose (C-4)** ($\\beta\\text{-1,4}$ link).",
        [
          "All three share molecular formula $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$ (eliminating $1\\,\\text{H}_2\\text{O}$ per glycosidic bond!).",
          "Maltose and Lactose are **reducing sugars** and exhibit **mutarotation** because one glucose unit retains a free hemiacetal C-1.",
          "Hydrolysis enzymes: Sucrose $\\to$ **invertase**; Maltose $\\to$ **maltase**; Lactose $\\to$ **lactase**."
        ],
        {
          formulas: [f("Disaccharide Links", "\\text{Sucrose}: \\alpha\\text{1-}\\beta\\text{2};\\quad \\text{Maltose}: \\alpha\\text{1-4};\\quad \\text{Lactose}: \\beta\\text{1-4}")],
          trap: "Mixing up which sugar supplies C-1 in Lactose — it is **$\\beta$-D-galactose (C-1)** linked to **$\\beta$-D-glucose (C-4)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Disaccharides", "PYQ"]
        }
      ),
      fc(
        "Chemical Tests for Proteins & Amino Acids",
        "Proteins",
        "State the reagent, positive color, and structural requirement for Biuret, Ninhydrin, Xanthoproteic, and Millon's tests.",
        "**Biuret** (alkaline $\\text{CuSO}_4$): **violet** for **$\\ge 2$ peptide bonds** (tripeptides and proteins; dipeptides & free amino acids give NEGATIVE!). **Ninhydrin**: **deep blue/purple** for $\\alpha$-amino acids (proline gives yellow!). **Xanthoproteic** (warm conc. $\\text{HNO}_3$): **yellow** for **aromatic** amino acids (Tyr, Trp, Phe). **Millon's**: **red** for phenolic $-\\text{OH}$ (**tyrosine**).",
        [
          "A dipeptide has only **1 peptide bond**, so it fails the Biuret test!",
          "Sulfur-containing amino acids: **cysteine** (thiol $-\\text{SH}$, forms disulfide $-\\text{S-S}-$ bridges) and **methionine** (thioether $-\\text{SCH}_3$).",
          "Nitroprusside test / lead acetate test detects cysteine sulfur in proteins."
        ],
        {
          formulas: [f("Biuret Minimum", "\\text{Biuret Positive} \\iff \\ge 2\\text{ peptide bonds (tripeptide+)}")],
          trap: "Predicting a positive Biuret test for a **dipeptide** or free amino acid — Biuret requires **at least 2 peptide bonds**!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Protein Tests", "PYQ"]
        }
      ),
      fc(
        "Enzymes & Hormones Classification (NCERT)",
        "Biomolecules",
        "Summarize how enzymes accelerate reactions and classify the 3 chemical types of human hormones with NCERT examples.",
        "**Enzymes**: globular proteins acting as highly specific biocatalysts by **lowering activation energy $E_a$** (e.g. maltase, invertase, zymase, pepsin; optimum $T \\approx 310\\,\\text{K}$, narrow pH). **Hormones** (intercellular chemical messengers): (1) **Steroids** — estrogen, androgen, progesterone, cortisol; (2) **Polypeptides** — **insulin** (lowers blood glucose) & **glucagon** (raises blood glucose); (3) **Amino-acid derivatives** — **epinephrine (adrenaline)** & **thyroxine** (contains **iodine**, deficiency causes goitre!).",
        [
          "Example of enzyme specificity: **maltase** hydrolyzes only $\\alpha$-1,4 maltose and will NOT touch $\\beta$-1,4 cellobiose!",
          "Some enzymes are named after the reaction class they catalyze (e.g. **oxidoreductase** for oxidation-reduction).",
          "Testosterone is the major male sex hormone; estradiol is the main female sex hormone."
        ],
        {
          formulas: [f("Invertase and Maltase", "\\text{Sucrose} \\xrightarrow{\\text{Invertase}} \\text{Glc + Fru};\\quad \\text{Maltose} \\xrightarrow{\\text{Maltase}} 2\\,\\text{Glc}")],
          trap: "Classifying **thyroxine** or **adrenaline** as steroid hormones — both are **amino-acid (tyrosine) derivatives**, NOT steroids!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Enzymes & Hormones", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Carbohydrates: Sugars, Anomers & Polysaccharides",
        [
          "Reducing sugars (all monosaccharides + maltose + lactose) vs **Non-reducing Sucrose** (C-1 of $\\alpha$-glucose linked to C-2 of $\\beta$-fructose).",
          "Sucrose is dextro ($+66.5^\\circ$) $\\to$ hydrolyzes to **invert sugar** (laevorotatory overall because D-fructose is $-92.4^\\circ$).",
          "Anomers differ at C-1 ($\\alpha$ vs $\\beta$, mutarotation); Epimers differ at one other chiral C (D-mannose = C-2 epimer, D-galactose = C-4 epimer of D-glucose).",
          "Starch: **Amylose** (linear $\\alpha$-1,4, water-soluble) + **Amylopectin** (branched $\\alpha$-1,4 & $\\alpha$-1,6, insoluble). Glycogen is more branched than amylopectin; **Cellulose** is linear **$\\beta$-1,4** (indigestible by humans)."
        ],
        {
          highYield: true,
          values: [v("Sucrose Hydrolysis", "Invert sugar (net laevorotatory)"), v("Amylose vs Amylopectin", "Linear soluble vs Branched insoluble")],
          formulas: [f("Cellulose Linkage", "\\beta\\text{-1,4-D-glucose chain}")]
        }
      ),
      note(
        "Amino Acids, Proteins, Nucleic Acids & Vitamins",
        [
          "**Glycine** is the ONLY achiral natural $\\alpha$-amino acid; at **pI** (zwitterion), net charge $= 0$ and migration $= 0$.",
          "Denaturation disrupts $2^\\circ/3^\\circ/4^\\circ$ structure & activity while leaving **$1^\\circ$ primary sequence INTACT**.",
          "DNA: 2'-deoxyribose, bases **A, G, C, T** (**A=T** 2 H-bonds, **G$\\equiv$C** 3 H-bonds), Chargaff $[\\text{A}]=[\\text{T}], [\\text{G}]=[\\text{C}]$. RNA: ribose ($2'\\text{-OH}$), bases **A, G, C, U**.",
          "Fat-soluble **A, D, E, K** (stored); Water-soluble **B, C** (excreted; $\\text{B}_1$ beriberi, $\\text{B}_{12}$ pernicious anaemia/Co, C scurvy, D rickets/osteomalacia, K blood clotting)."
        ],
        {
          highYield: true,
          values: [v("Achiral Amino Acid", "Glycine"), v("GC vs AT H-Bonds", "3 H-bonds (GC) vs 2 H-bonds (AT)")],
          formulas: [f("Chargaff's Rule", "[\\text{A}] = [\\text{T}],\\quad [\\text{G}] = [\\text{C}]")]
        }
      )
    ],
    mindMap: [
      branch("Carbohydrates", "Sugars, mutarotation & polymers", [
        ["Sugars & Anomers", "Sucrose non-reducing & invert; glucose/galactose C-4 epimers", "", true],
        ["Polysaccharides", "Starch (amylose+amylopectin), glycogen, cellulose (beta-1,4)", "", true]
      ]),
      branch("Amino Acids & Proteins", "Zwitterion, pI & denaturation", [
        ["Amino Acids", "Glycine achiral; zwitterion at pI; peptide = -CO-NH-", "", true],
        ["Proteins", "Fibrous vs globular; denaturation keeps 1 deg intact", "", true]
      ]),
      branch("Nucleic Acids & Vitamins", "DNA/RNA, Chargaff & deficiencies", [
        ["DNA vs RNA", "DNA (A,G,C,T; A=T 2HB, G=C 3HB); RNA (A,G,C,U)", "", true],
        ["Vitamins", "Fat-soluble A,D,E,K; Water-soluble B,C (B1 beriberi, C scurvy)", "", true]
      ])
    ]
  }
];

export default PACK;