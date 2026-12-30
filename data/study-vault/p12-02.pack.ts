import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "magnetism-and-matter",
    overview: "Bar magnet dipole fields, cutting & bending magnets, torque/energy, oscillation & deflection magnetometers, Gauss's law for magnetism, Earth's magnetism & apparent dip, magnetic properties of matter (dia/para/ferro), Curie's law, and hysteresis.",
    flashcards: [
      fc(
        "Bar Magnet Dipole, Cutting & Bending",
        "Bar Magnet",
        "Define magnetic dipole moment $\\vec{M}$ of a bar magnet, and state how $M$ and pole strength $m$ change on cutting or bending.",
        "$\\vec{M} = m(2\\vec{l})$ pointing from South to North ($2l_{\\text{mag}} \\approx 0.84\\,L_{\\text{geom}}$). Cut into $n$ strips ALONG length: $m' = m/n, M' = M/n$. Cut into $n$ pieces PERPENDICULAR to length: $m' = m, M' = M/n$. Bent into circular arc of angle $\\theta$ (rad): $M' = M\\frac{2\\sin(\\theta/2)}{\\theta}$.",
        [
          "Semicircular bend ($\\theta = \\pi$): $M' = \\frac{2M}{\\pi}$; bent at $90^\\circ$ at midpoint (L-shape): $M' = \\frac{M}{\\sqrt{2}}$; bent at $60^\\circ$ (V-shape): $M' = \\frac{M}{2}$.",
          "Pole strength $m$ depends ONLY on cross-sectional area ($m \\propto A$) and material magnetization — independent of magnet length!",
          "Two magnets ($M_1, M_2$) joined at angle $\\theta$ have vector resultant $M_{\\text{net}} = \\sqrt{M_1^2 + M_2^2 + 2M_1 M_2\\cos\\theta}$."
        ],
        {
          formulas: [f("Dipole Moment", "M = m(2l)"), f("Arc Bend", "M' = M\\frac{2\\sin(\\theta/2)}{\\theta}"), f("Semicircle", "M' = \\frac{2M}{\\pi}")],
          trap: "Thinking cutting a magnet perpendicular to its length halves pole strength $m$ — cross-section $A$ is unchanged, so $m$ stays identical while $M$ halves!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bar Magnet", "PYQ"]
        }
      ),
      fc(
        "Magnetic Field of a Short Bar Magnet",
        "Magnetic Dipole Field",
        "Write the axial, equatorial, and general $(r, \\theta)$ fields of a short bar magnet ($r \\gg l$).",
        "$\\vec{B}_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2\\vec{M}}{r^3}$ (parallel to $\\vec{M}$), $\\vec{B}_{\\text{eq}} = -\\frac{\\mu_0}{4\\pi}\\frac{\\vec{M}}{r^3}$ (antiparallel to $\\vec{M}$), and general $B = \\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{1 + 3\\cos^2\\theta}$ at angle $\\alpha$ to $\\vec{r}$ where $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$.",
        [
          "Exact electrostatic-to-magnetostatic map: $\\frac{1}{4\\pi\\epsilon_0} \\leftrightarrow \\frac{\\mu_0}{4\\pi}$, $\\vec{p} \\leftrightarrow \\vec{M}$, $\\vec{E} \\leftrightarrow \\vec{B}$.",
          "Exact finite-length bar magnet: $B_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2Mr}{(r^2 - l^2)^2}$ and $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{(r^2 + l^2)^{3/2}}$.",
          "At equal distance $r$, $|B_{\\text{ax}}| = 2|B_{\\text{eq}}|$."
        ],
        {
          formulas: [f("Axial & Equatorial", "B_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3},\\quad B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}"), f("General Field", "B = \\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{1 + 3\\cos^2\\theta}")],
          trap: "Assuming $\\vec{B}_{\\text{eq}}$ points in the same direction as $\\vec{M}$ — outside the magnet, equatorial $\\vec{B}$ points from N to S, OPPOSITE to $\\vec{M}$ (S to N)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dipole", "Formula"]
        }
      ),
      fc(
        "Torque, Potential Energy & Oscillation Magnetometer",
        "Dipole in Uniform B",
        "Write $\\vec{\\tau}, U, W$ for a bar magnet in uniform $\\vec{B}$ and the time period of a vibration magnetometer.",
        "$\\vec{\\tau} = \\vec{M}\\times\\vec{B}$, $U = -\\vec{M}\\cdot\\vec{B} = -MB\\cos\\theta$, $W_{\\text{ext}} = MB(\\cos\\theta_1 - \\cos\\theta_2)$. Small oscillation period in horizontal field $B_H$: $T = 2\\pi\\sqrt{\\frac{I}{MB_H}}$.",
        [
          "Sum & difference method for two magnets ($M_1 > M_2$) stacked together: like poles ($T_1$, $M_1 + M_2$) vs opposite poles ($T_2$, $M_1 - M_2$) gives $\\frac{M_1}{M_2} = \\frac{T_2^2 + T_1^2}{T_2^2 - T_1^2}$ (since $I_1 + I_2$ is the same in both!).",
          "If a magnet of period $T$ is cut into $n$ equal pieces perpendicular to its length: $I' = \\frac{I}{n^3}$ and $M' = \\frac{M}{n} \\implies T' = \\frac{T}{n}$!",
          "If cut into $n$ strips ALONG its length: $I' = \\frac{I}{n}$ and $M' = \\frac{M}{n} \\implies T' = T$ (UNCHANGED!)."
        ],
        {
          formulas: [f("Magnetometer Period", "T = 2\\pi\\sqrt{\\frac{I}{MB_H}}"), f("Sum-Diff Ratio", "\\frac{M_1}{M_2} = \\frac{T_2^2 + T_1^2}{T_2^2 - T_1^2}")],
          trap: "Using $I' = I/n^2$ instead of $I/n^3$ when cutting a rod perpendicular to length ($I = mL^2/12$ scales as $m \\cdot L^2 \\propto n^{-1} \\cdot n^{-2} = n^{-3}$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Magnetometer", "PYQ"]
        }
      ),
      fc(
        "Gauss's Law for Magnetism & Field Lines",
        "Magnetic Flux",
        "State Gauss's Law in magnetism and explain the fundamental difference between electric and magnetic field lines.",
        "$\\oint \\vec{B}\\cdot d\\vec{A} = 0$ for EVERY closed surface because isolated magnetic monopoles do not exist; magnetic field lines ALWAYS form closed continuous loops (N $\\to$ S outside a bar magnet, S $\\to$ N inside it!).",
        [
          "Total magnetic flux entering any closed surface ALWAYS equals total magnetic flux leaving it.",
          "Electrostatic field lines start on $+q$ and end on $-q$ (never closed loops), whereas magnetic field lines have no start or end.",
          "Inside a current-carrying solenoid, field lines run continuously through the core and loop back outside."
        ],
        {
          formulas: [f("Gauss's Law (Magnetism)", "\\oint \\vec{B}\\cdot d\\vec{A} = 0")],
          trap: "Drawing magnetic field lines as terminating at the South pole instead of continuing from South to North INSIDE the magnet!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Concept"]
        }
      ),
      fc(
        "Earth's Magnetic Elements (Declination & Dip)",
        "Earth's Magnetism",
        "Define magnetic declination $\\theta$, angle of dip (inclination) $\\delta$, and write the relations connecting $B, B_H, B_V$.",
        "Declination $\\theta$: horizontal angle between geographic meridian and magnetic meridian. Dip $\\delta$: angle Earth's total field $\\vec{B}$ makes with horizontal ($0^\\circ$ at magnetic equator, $90^\\circ$ at magnetic poles). $B_H = B\\cos\\delta$, $B_V = B\\sin\\delta$, $\\tan\\delta = \\frac{B_V}{B_H}$, $B = \\sqrt{B_H^2 + B_V^2}$.",
        [
          "Earth's magnetic SOUTH pole lies near the geographic NORTH pole (which is why a compass North pole points geographically north!).",
          "Dip needle stands strictly VERTICAL at magnetic poles ($B_H = 0, \\delta = 90^\\circ$) and strictly HORIZONTAL at magnetic equator ($B_V = 0, \\delta = 0^\\circ$).",
          "Isogonic lines: equal declination; Isoclinic lines: equal dip; Aclinic line: magnetic equator ($\\delta = 0^\\circ$)."
        ],
        {
          formulas: [f("Components", "B_H = B\\cos\\delta,\\quad B_V = B\\sin\\delta"), f("Dip Tangent", "\\tan\\delta = \\frac{B_V}{B_H}")],
          trap: "Saying Earth's magnetic North pole is at the geographic North pole (geographically northern magnetic pole is a magnetic SOUTH pole!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Earth Magnetism", "NCERT"]
        }
      ),
      fc(
        "Apparent Dip in Rotated Vertical Planes",
        "Earth's Magnetism",
        "Write the apparent dip $\\delta'$ in a vertical plane at angle $\\alpha$ to the magnetic meridian, and the orthogonal-planes identity.",
        "$\\tan\\delta' = \\frac{B_V}{B_H\\cos\\alpha} = \\frac{\\tan\\delta}{\\cos\\alpha}$ (always $\\delta' \\ge \\delta$!). If apparent dips in two mutually PERPENDICULAR vertical planes are $\\delta_1$ and $\\delta_2$: $\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2$.",
        [
          "In a vertical plane perpendicular to the magnetic meridian ($\\alpha = 90^\\circ$), $B_H\\cos 90^\\circ = 0$, so the dip needle stands strictly VERTICAL ($\\delta' = 90^\\circ$)!",
          "Proof of orthogonal planes: $\\cot\\delta_1 = \\cot\\delta\\cos\\alpha$ and $\\cot\\delta_2 = \\cot\\delta\\sin\\alpha \\implies \\cot^2\\delta_1 + \\cot^2\\delta_2 = \\cot^2\\delta$.",
          "True dip $\\delta$ is ALWAYS the MINIMUM value among all vertical planes."
        ],
        {
          formulas: [f("Apparent Dip", "\\tan\\delta' = \\frac{\\tan\\delta}{\\cos\\alpha}"), f("Orthogonal Planes", "\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2")],
          trap: "Writing $\\tan^2\\delta = \\tan^2\\delta_1 + \\tan^2\\delta_2$ instead of $\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Earth Magnetism", "PYQ"]
        }
      ),
      fc(
        "Tangent Law & Neutral Points",
        "Magnetometers",
        "State the Tangent Law and locate the neutral points around a horizontal bar magnet aligned N-S vs S-N.",
        "Tangent Law (for perpendicular uniform fields $B$ and $B_H$): $B = B_H\\tan\\theta$. Neutral points ($B_{\\text{magnet}} = B_H$ oppositely): North pole pointing geographic North $\\Rightarrow$ 2 neutral points on EQUATORIAL line; North pole pointing geographic South $\\Rightarrow$ 2 neutral points on AXIAL line!",
        [
          "Tangent galvanometer: $\\frac{\\mu_0 NI}{2R} = B_H\\tan\\theta \\implies I = K\\tan\\theta$ (reduction factor $K = \\frac{2RB_H}{\\mu_0 N}$); max accuracy at $\\theta = 45^\\circ$.",
          "Deflection magnetometer: Tan-A position puts magnet on axial line ($B_{\\text{ax}} = B_H\\tan\\theta$); Tan-B puts it on equatorial line ($B_{\\text{eq}} = B_H\\tan\\theta$).",
          "Quick check for neutral points: outside magnet, field runs N $\\to$ S, so to cancel Earth's northward $B_H$ on the equator, the magnet's N-to-S equatorial vector must point south (i.e. magnet N points North!)."
        ],
        {
          formulas: [f("Tangent Law", "B = B_H\\tan\\theta"), f("Neutral Point Condition", "B_{\\text{magnet}} = B_H")],
          trap: "Mixing up axial vs equatorial neutral points — magnet N pointing North puts neutral points on the EQUATORIAL line!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Magnetometer", "Concept"]
        }
      ),
      fc(
        "Magnetic Intensity (H), Magnetization (M/I) & Susceptibility",
        "Magnetic Materials",
        "Write the exact definitions, SI units, and linking equations for $\\vec{B}, \\vec{H}, \\vec{I}$ (magnetization), $\\chi$, and $\\mu_r$.",
        "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{I})$, $\\vec{I} = \\frac{\\vec{M}_{\\text{net}}}{V} = \\chi\\vec{H}$, $\\mu_r = 1 + \\chi$, and $B = \\mu_0(1 + \\chi)H = \\mu H$. Both $H$ and $I$ have SI unit $\\text{A/m}$; $\\chi$ and $\\mu_r$ are dimensionless.",
        [
          "Inside a long solenoid ($n$ turns/m, current $I_0$) with a magnetic core: $H = n I_0$ depends ONLY on FREE current (independent of core!), while $B = \\mu_0\\mu_r n I_0$ depends on the core!",
          "Bound surface magnetization current per unit length on a uniformly magnetized rod is $K_b = I$ (magnetization).",
          "In vacuum: $I = 0$, $\\chi = 0$, $\\mu_r = 1$, $B = \\mu_0 H$."
        ],
        {
          formulas: [f("Total Field", "\\vec{B} = \\mu_0(\\vec{H} + \\vec{I})"), f("Permeability Link", "\\mu_r = 1 + \\chi"), f("Solenoid H", "H = n I_0")],
          trap: "Thinking inserting an iron core changes the magnetizing field $H$ inside a constant-current solenoid — $H = nI_0$ stays UNCHANGED while $B$ multiplies by $\\mu_r$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Materials", "High-Yield"]
        }
      ),
      fc(
        "Diamagnetic, Paramagnetic & Ferromagnetic Comparison",
        "Magnetic Materials",
        "Compare $\\chi$, $\\mu_r$, field-line behavior, non-uniform field motion, and examples across Dia-, Para-, and Ferromagnets.",
        "Dia: small negative $\\chi$ ($-10^{-5}$), $0 \\le \\mu_r < 1$, expels lines, moves strong $\\to$ weak (Bi, Cu, Pb, Si, $\\text{H}_2\\text{O}, \\text{N}_2$). Para: small positive $\\chi$ ($10^{-5}$–$10^{-3}$), $\\mu_r > 1$, weakly concentrates lines, moves weak $\\to$ strong (Al, Na, Ca, $\\text{O}_2, \\text{CuCl}_2$). Ferro: $\\chi \\gg 1$ ($10^3$–$10^5$), $\\mu_r \\gg 1$, strongly concentrates lines (Fe, Co, Ni, Gd, Alnico).",
        [
          "Superconductors are PERFECT diamagnets: $\\chi = -1$, $\\mu_r = 0$, $B_{\\text{in}} = 0$ (Meissner effect — total field expulsion!).",
          "Diamagnetism is UNIVERSAL (present in every atom due to Lenz-like orbital shift), but gets masked in para/ferromagnets by permanent atomic dipoles.",
          "Suspended freely in uniform $\\vec{B}$: a diamagnetic rod aligns PERPENDICULAR to $\\vec{B}$, while para/ferromagnetic rods align PARALLEL to $\\vec{B}$."
        ],
        {
          formulas: [f("Superconductor", "\\chi = -1,\\quad \\mu_r = 0,\\quad B_{\\text{in}} = 0")],
          trap: "Assuming diamagnetic materials have permanent atomic dipoles — diamagnets have ZERO net permanent dipole moment per atom!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Materials", "NCERT"]
        }
      ),
      fc(
        "Curie's Law & Curie-Weiss Law",
        "Temperature Dependence",
        "State how susceptibility $\\chi$ varies with absolute temperature $T$ for diamagnetic, paramagnetic, and ferromagnetic materials.",
        "Diamagnetic: $\\chi$ is INDEPENDENT of $T$. Paramagnetic (Curie's Law): $\\chi = \\frac{C}{T}$ ($I = C\\frac{B_0}{T}$, valid away from saturation). Ferromagnetic: above Curie temperature $T_C$, domains break down and it turns PARAMAGNETIC obeying Curie-Weiss Law $\\chi = \\frac{C}{T - T_C}$ ($T > T_C$).",
        [
          "Notice $T$ must strictly be in KELVIN!",
          "For a paramagnet, doubling $T$ halves $\\chi$ (plot of $\\chi$ vs $1/T$ is a straight line through the origin with slope $C$).",
          "Curie temperatures: Iron $\\approx 1043\\,\\text{K}$, Cobalt $\\approx 1394\\,\\text{K}$, Nickel $\\approx 631\\,\\text{K}$."
        ],
        {
          formulas: [f("Curie's Law", "\\chi = \\frac{C}{T}"), f("Curie-Weiss (T > T_C)", "\\chi = \\frac{C}{T - T_C}")],
          trap: "Applying Curie's law $\\chi \\propto 1/T$ to diamagnetic substances (diamagnetic $\\chi$ does NOT depend on $T$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Curie Law", "PYQ"]
        }
      ),
      fc(
        "Hysteresis Loop: Soft Iron vs Steel",
        "Ferromagnetism",
        "Define retentivity, coercivity, and loop area, and state the ideal properties for transformer cores vs permanent magnets.",
        "Retentivity: residual $B$ at $H = 0$. Coercivity: reverse $H$ needed to bring $B = 0$. Loop area $= \\oint H\\,dB =$ hysteresis heat loss per unit volume per cycle. Soft iron (electromagnets/transformers): high $\\mu$, high retentivity, LOW coercivity, NARROW loop (low loss). Steel/Alnico (permanent magnets): high retentivity + HIGH coercivity.",
        [
          "Power lost in a core of volume $V$ cycled at AC frequency $f$: $P_{\\text{hyst}} = (\\text{Area of } B\\text{-}H \\text{ loop}) \\times V \\times f$.",
          "Hysteresis occurs ONLY in ferromagnetic materials (due to irreversible domain-wall motion).",
          "Soft iron actually has slightly HIGHER retentivity than steel, yet steel makes better permanent magnets because steel's HIGH COERCIVITY resists demagnetization by stray fields and mechanical shocks!"
        ],
        {
          formulas: [f("Hysteresis Power Loss", "P = (\\text{Loop Area}) \\cdot V \\cdot f")],
          trap: "Thinking steel has higher retentivity than soft iron — soft iron has higher retentivity, while steel wins for permanent magnets due to much higher COERCIVITY!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hysteresis", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Bar Magnet, Dipole Field & Magnetometers",
        [
          "Dipole moment $\\vec{M} = m(2\\vec{l})$ (S $\\to$ N); cutting along length gives $m/n, M/n$; cutting across length gives $m, M/n$; arc bend $M' = M\\frac{2\\sin(\\theta/2)}{\\theta}$.",
          "Short bar magnet: $B_{\\text{ax}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}$ (along $\\vec{M}$), $B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}$ (opposite $\\vec{M}$), general $B = \\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{1+3\\cos^2\\theta}$.",
          "$\\vec{\\tau} = \\vec{M}\\times\\vec{B}$, $U = -\\vec{M}\\cdot\\vec{B}$, oscillation period $T = 2\\pi\\sqrt{\\frac{I}{MB_H}}$; sum-diff method $\\frac{M_1}{M_2} = \\frac{T_2^2 + T_1^2}{T_2^2 - T_1^2}$.",
          "Gauss's Law in magnetism: $\\oint \\vec{B}\\cdot d\\vec{A} = 0$ (no monopoles; magnetic field lines are always closed loops)."
        ],
        {
          highYield: true,
          values: [v("Cut Perpendicular (n pieces)", "T' = T / n"), v("Cut Parallel (n strips)", "T' = T (unchanged)")],
          formulas: [f("Vibration Period", "T = 2\\pi\\sqrt{\\frac{I}{MB_H}}"), f("Arc Bend", "M' = M\\frac{2\\sin(\\theta/2)}{\\theta}")]
        }
      ),
      note(
        "Earth's Magnetism & Apparent Dip",
        [
          "Elements: declination $\\theta$, dip $\\delta$, horizontal component $B_H = B\\cos\\delta$, vertical $B_V = B\\sin\\delta$, $\\tan\\delta = B_V / B_H$.",
          "Dip is $0^\\circ$ at magnetic equator ($B_V = 0$) and $90^\\circ$ at magnetic poles ($B_H = 0$).",
          "Apparent dip in a vertical plane at angle $\\alpha$ to magnetic meridian: $\\tan\\delta' = \\frac{\\tan\\delta}{\\cos\\alpha}$ ($\\delta' = 90^\\circ$ when $\\alpha = 90^\\circ$).",
          "Two mutually perpendicular vertical planes: $\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2$.",
          "Neutral points: bar magnet N pointing North $\\Rightarrow$ 2 equatorial neutral points; N pointing South $\\Rightarrow$ 2 axial neutral points."
        ],
        {
          highYield: true,
          values: [v("Magnetic Equator", "dip = 0 deg, B_V = 0"), v("Magnetic Poles", "dip = 90 deg, B_H = 0")],
          formulas: [f("Apparent Dip", "\\tan\\delta' = \\frac{\\tan\\delta}{\\cos\\alpha}"), f("Orthogonal Planes", "\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2")]
        }
      ),
      note(
        "Magnetic Properties of Matter & Curie Laws",
        [
          "$\\vec{B} = \\mu_0(\\vec{H} + \\vec{I})$, $I = \\chi H$, $\\mu_r = 1 + \\chi$, $B = \\mu_0\\mu_r H$; solenoid $H = nI_0$ depends only on free current.",
          "Diamagnetic: small $\\chi < 0$, $\\mu_r < 1$, $T$-independent, moves strong $\\to$ weak (Bi, Cu, $\\text{H}_2\\text{O}$); superconductor has $\\chi = -1, \\mu_r = 0$ (Meissner effect).",
          "Paramagnetic: small $\\chi > 0$, $\\mu_r > 1$, Curie's law $\\chi = C/T$, moves weak $\\to$ strong (Al, Na, $\\text{O}_2$).",
          "Ferromagnetic: huge $\\chi, \\mu_r \\gg 1$ (Fe, Co, Ni, Gd); turns paramagnetic above Curie temperature $T_C$ obeying Curie-Weiss law $\\chi = \\frac{C}{T - T_C}$."
        ],
        {
          highYield: true,
          values: [v("Superconductor", "chi = -1, mu_r = 0"), v("Solenoid H", "H = n I_0 (independent of core)")],
          formulas: [f("Permeability", "\\mu_r = 1 + \\chi"), f("Curie-Weiss", "\\chi = \\frac{C}{T - T_C}")]
        }
      ),
      note(
        "Hysteresis & Core Selection",
        [
          "Retentivity = remaining $B$ at $H = 0$; Coercivity = reverse $H$ needed to bring $B = 0$.",
          "Energy dissipated per unit volume per cycle equals area of $B$-$H$ loop; power loss $= (\\text{Area})\\cdot V\\cdot f$.",
          "Transformer cores / electromagnets use soft iron: high $\\mu$, low coercivity, narrow hysteresis loop (minimal energy waste).",
          "Permanent magnets use steel / Alnico: high retentivity AND high coercivity (hard to demagnetize)."
        ],
        {
          highYield: true,
          values: [v("Soft Iron", "Low coercivity, narrow loop"), v("Permanent Magnet", "High retentivity + high coercivity")],
          formulas: [f("Hysteresis Power", "P = (\\text{Loop Area}) V f")]
        }
      )
    ],
    mindMap: [
      branch("Bar Magnet & Magnetometers", "Dipole fields, cuts & oscillations", [
        ["Cutting & Bending", "Across keeps m same; semicircle M' = 2M/pi", "M' = M\\frac{2\\sin(\\theta/2)}{\\theta}", true],
        ["Dipole Field", "Axial 2M/r^3 along M; equatorial M/r^3 opposite M", "B = \\frac{\\mu_0 M}{4\\pi r^3}\\sqrt{1+3\\cos^2\\theta}", true],
        ["Oscillation Period", "T = 2 pi sqrt(I / (M B_H)); sum-diff ratio", "T = 2\\pi\\sqrt{\\frac{I}{MB_H}}", true]
      ]),
      branch("Earth's Magnetism", "Dip, declination & apparent dip", [
        ["Components", "B_H = B cos(delta), B_V = B sin(delta)", "\\tan\\delta = \\frac{B_V}{B_H}", true],
        ["Apparent Dip", "True dip is minimum; cot^2 sum for 90 deg planes", "\\cot^2\\delta = \\cot^2\\delta_1 + \\cot^2\\delta_2", true]
      ]),
      branch("Magnetic Materials", "Dia, para, ferro & hysteresis", [
        ["B, H, I & mu_r", "B = mu_0(H + I); mu_r = 1 + chi", "\\vec{B} = \\mu_0(\\vec{H} + \\vec{I})", true],
        ["Curie & Curie-Weiss", "Dia T-free; Para C/T; Ferro C/(T-T_C) above T_C", "\\chi = \\frac{C}{T - T_C}", true],
        ["Hysteresis", "Soft iron = low coercivity; Steel = high coercivity", "P = (\\text{Area}) V f", true]
      ])
    ]
  },

  {
    slug: "electromagnetic-induction",
    overview: "Faraday's & Lenz's laws, induced charge, motional EMF, rail-rod dynamics & capacitor rails, rotating rods/discs/coils, induced electric fields, eddy currents, self/mutual inductance, LR transients, and LC oscillations.",
    flashcards: [
      fc(
        "Faraday's Law, Lenz's Law & Induced Charge",
        "Faraday & Lenz Laws",
        "State Faraday's law, Lenz's law, and the exact formula for total induced charge $\\Delta q$ when flux changes by $\\Delta\\Phi_B$.",
        "$\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$, $I = \\frac{N}{R}\\left|\\frac{d\\Phi_B}{dt}\\right|$, and total charge flown $\\Delta q = \\frac{N|\\Delta\\Phi_B|}{R}$ — COMPLETELY INDEPENDENT of how fast or slow the flux changes!",
        [
          "Lenz's law (the minus sign) states that induced current opposes the CAUSE (change in flux) producing it — a direct consequence of CONSERVATION OF ENERGY.",
          "Contrast $\\Delta q$ vs heat $H$: $\\Delta q = N|\\Delta\\Phi|/R$ is independent of time $\\Delta t$, whereas Joule heat $H = \\int I^2 R\\,dt \\propto \\frac{1}{\\Delta t}$ INCREASES when you pull a coil faster!",
          "Flux $\\Phi_B = \\int \\vec{B}\\cdot d\\vec{A} = BA\\cos\\theta$ can change via $B$, area $A$, or angle $\\theta$."
        ],
        {
          formulas: [f("Faraday's Law", "\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}"), f("Induced Charge", "\\Delta q = \\frac{N|\\Delta\\Phi_B|}{R}")],
          trap: "Saying induced charge $\\Delta q$ doubles if you pull a coil out of a magnetic field twice as fast — $\\mathcal{E}$ and $I$ double, time halves, so $\\Delta q$ stays IDENTICAL!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "Motional EMF in Translating Conductors",
        "Motional EMF",
        "Write the general motional EMF across a moving conductor of arbitrary shape and state how to find the positive terminal.",
        "$\\mathcal{E} = (\\vec{v}\\times\\vec{B})\\cdot\\vec{L}_{\\text{eff}}$ ($= Blv$ when $\\vec{v} \\perp \\vec{B} \\perp \\vec{l}$). $\\vec{L}_{\\text{eff}}$ is the straight line joining the two ends; positive charge accumulates in the direction of $\\vec{v}\\times\\vec{B}$ (higher potential end!).",
        [
          "If ANY two of $\\vec{v}, \\vec{B}, \\vec{L}_{\\text{eff}}$ are parallel, motional EMF is ZERO!",
          "For a semicircular wire of radius $R$ moving at speed $v$ perpendicular to its diameter in $\\perp B$: $\\mathcal{E} = B(2R)v$ (straight diameter $2R$, NOT $\\pi R$!).",
          "For a closed loop translating WITHOUT rotation in a UNIFORM $\\vec{B}$: net EMF around the loop is ZERO (though individual edges have equal opposing EMFs)."
        ],
        {
          formulas: [f("General Motional EMF", "\\mathcal{E} = (\\vec{v}\\times\\vec{B})\\cdot\\vec{L}_{\\text{eff}}"), f("Perpendicular Case", "\\mathcal{E} = Blv")],
          trap: "Using curved arc length instead of straight chord $\\vec{L}_{\\text{eff}}$, or flipping polarity of the equivalent battery!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Motional EMF", "High-Yield"]
        }
      ),
      fc(
        "Sliding Rod on Rails: Resistor vs Capacitor",
        "Motional EMF Dynamics",
        "A conducting rod ($m, l$) slides on smooth rails in $\\perp B$. Compare terminal speed with a resistor $R$ vs acceleration with a capacitor $C$ ($R = 0$).",
        "With resistor $R$: $I = \\frac{Blv}{R}$, magnetic braking force $F_m = \\frac{B^2 l^2 v}{R}$, mechanical power $= \\text{Joule heat} = \\frac{B^2 l^2 v^2}{R}$. Under constant pull $F$ (or vertical fall $mg$): $v_T = \\frac{FR}{B^2 l^2}$. With capacitor $C$ ($R = 0$): $q = CBlv \\implies I = CBla$, giving CONSTANT acceleration $a = \\frac{F}{m + B^2 l^2 C}$!",
        [
          "Look at that capacitor-rail result: the capacitor adds an effective extra inertia $\\Delta m = B^2 l^2 C$ with ZERO energy dissipation!",
          "Rod sliding down smooth rails inclined at $\\theta$ in a VERTICALLY UPWARD uniform $B$: perpendicular component is $B\\cos\\theta$, so $v_T = \\frac{mgR\\sin\\theta}{B^2 l^2 \\cos^2\\theta}$!",
          "If $B$ is perpendicular to the inclined plane itself, drop $\\cos^2\\theta$: $v_T = \\frac{mgR\\sin\\theta}{B^2 l^2}$."
        ],
        {
          formulas: [f("Braking Force", "F_m = \\frac{B^2 l^2 v}{R}"), f("Incline Terminal Speed (Vertical B)", "v_T = \\frac{mgR\\sin\\theta}{B^2 l^2 \\cos^2\\theta}"), f("Capacitor-Rail Accel", "a = \\frac{F}{m + B^2 l^2 C}")],
          trap: "Using $B$ instead of $B\\cos\\theta$ (giving $\\cos\\theta$ once instead of $\\cos^2\\theta$) when the magnetic field is VERTICAL on an inclined rail!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rails", "JEE Adv"]
        }
      ),
      fc(
        "Rotating Rod, Spokes & Faraday Disc",
        "Rotational Motional EMF",
        "Write the EMF across a rod rotating at $\\omega$ about one end, about an interior point, and across a spinning metal disc.",
        "Rod ($L$) pivoted at end in $\\perp B$: $\\mathcal{E} = \\frac{1}{2}B\\omega L^2 = B f (\\pi L^2)$. Pivoted at distance $a$ from one end ($b = L - a$): $\\mathcal{E}_{\\text{end-to-end}} = \\frac{1}{2}B\\omega|b^2 - a^2|$ (ZERO if pivoted at center $a = b = L/2$!). Faraday disc (center to rim): $\\mathcal{E} = \\frac{1}{2}B\\omega R^2$.",
        [
          "Adding $N$ parallel radial spokes to a bicycle wheel does NOT change the axle-to-rim EMF (still $\\frac{1}{2}B\\omega R^2$, because all spokes are identical batteries in PARALLEL!) — it only lowers internal resistance to $r/N$!",
          "Between two points at radii $r_1$ and $r_2$ on the same side of the pivot: $\\mathcal{E} = \\frac{1}{2}B\\omega(r_2^2 - r_1^2)$.",
          "Check polarity with $\\vec{v}\\times\\vec{B}$: whichever end the positive charges are pushed toward is at higher potential."
        ],
        {
          formulas: [f("Rotating Rod / Disc", "\\mathcal{E} = \\frac{1}{2}B\\omega L^2"), f("Off-Center Pivot", "\\mathcal{E}_{\\text{ends}} = \\frac{1}{2}B\\omega|b^2 - a^2|")],
          trap: "Multiplying $\\frac{1}{2}B\\omega R^2$ by the number of wheel spokes $N$ — spokes are connected in PARALLEL between center and rim!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rotational EMF", "PYQ"]
        }
      ),
      fc(
        "Rotating Coil (AC Generator)",
        "Induced EMF",
        "Write instantaneous flux, induced EMF, and peak EMF for an $N$-turn coil ($A$) spinning at $\\omega$ in uniform $B$.",
        "$\\Phi(t) = NBA\\cos(\\omega t)$, $\\mathcal{E}(t) = -\\frac{d\\Phi}{dt} = NBA\\omega\\sin(\\omega t) = \\mathcal{E}_0\\sin(\\omega t)$ with $\\mathcal{E}_0 = NBA\\omega = 2\\pi f NBA$.",
        [
          "EMF is MAXIMUM when the coil plane is PARALLEL to $\\vec{B}$ ($\\Phi = 0$, fastest flux rate!), and ZERO when the coil plane is perpendicular to $\\vec{B}$ ($\\Phi = \\Phi_{\\max}$!).",
          "Average EMF over a half-cycle (flipping $180^\\circ$ from $+NBA$ to $-NBA$): $\\mathcal{E}_{\\text{avg}} = \\frac{2NBA}{T/2} = \\frac{2}{\\pi}\\mathcal{E}_0$.",
          "Total charge flowing in a half-flip ($180^\\circ$) through resistance $R$: $\\Delta q = \\frac{2NBA}{R}$."
        ],
        {
          formulas: [f("AC Generator EMF", "\\mathcal{E} = NBA\\omega\\sin(\\omega t)"), f("Half-Flip Charge", "\\Delta q = \\frac{2NBA}{R}")],
          trap: "Thinking induced EMF is maximum when flux through the coil is maximum — EMF peaks when flux crosses ZERO!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Generator", "Formula"]
        }
      ),
      fc(
        "Induced Non-Conservative Electric Field",
        "Induced Electric Field",
        "Write the induced electric field $E_{\\text{ind}}$ inside and outside a cylindrical region ($R$) of changing magnetic field $B(t)$.",
        "$\\oint \\vec{E}_{\\text{ind}}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$. Inside ($r \\le R$): $E_{\\text{ind}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right| \\propto r$. Outside ($r > R$): $E_{\\text{ind}} = \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right| \\propto \\frac{1}{r}$ (circular closed loops tangent to circles!).",
        [
          "$\\vec{E}_{\\text{ind}}$ is NON-conservative (closed-loop work $\\ne 0$, no scalar potential $V$ can be defined!).",
          "EMF induced along a straight conducting rod AB placed as a chord inside the uniform $B(t)$ cylinder equals $\\int_A^B \\vec{E}_{\\text{ind}}\\cdot d\\vec{l} = \\left|\\frac{dB}{dt}\\right| \\times (\\text{Area of } \\triangle OAB)$!",
          "Along any radial line passing through the cylinder center $O$, $\\vec{E}_{\\text{ind}} \\perp d\\vec{r} \\implies$ ZERO induced EMF!"
        ],
        {
          formulas: [f("Inside Cylinder", "E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right|"), f("Outside Cylinder", "E_{\\text{out}} = \\frac{R^2}{2r}\\left|\\frac{dB}{dt}\\right|"), f("Chord EMF", "\\mathcal{E}_{AB} = (\\text{Area of }\\triangle OAB)\\left|\\frac{dB}{dt}\\right|")],
          trap: "Assuming $E_{\\text{ind}} = 0$ outside the cylindrical $B$-region ($r > R$) — $B = 0$ outside, yet $E_{\\text{ind}} = \\frac{R^2}{2r}|dB/dt| \\ne 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Induced E", "JEE Adv"]
        }
      ),
      fc(
        "Eddy Currents",
        "Eddy Currents",
        "What are eddy currents, how are their losses minimized, and what are their 4 key applications?",
        "Circulating currents induced inside bulk metal pieces exposed to changing magnetic flux. Minimized by slicing cores into thin insulated LAMINATIONS parallel to $\\vec{B}$ (cuts loop area and increases resistance). Uses: magnetic train brakes, induction furnaces, electric power meters, dead-beat galvanometer damping.",
        [
          "Cutting narrow radial slots in a swinging metal plate dramatically reduces eddy-current damping.",
          "Laminations must be oriented PARALLEL to the magnetic field lines so the insulating gaps block the perpendicular eddy current loops.",
          "Eddy current power loss scales approximately as $f^2 B_{\\max}^2 t^2$ (where $t$ is lamination thickness)."
        ],
        {
          formulas: [f("Loss Scaling", "P_{\\text{eddy}} \\propto f^2 B_{\\max}^2 t^2")],
          trap: "Orienting laminations perpendicular to $\\vec{B}$ instead of parallel to $\\vec{B}$!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["NCERT", "Concept"]
        }
      ),
      fc(
        "Self-Inductance & Magnetic Energy Density",
        "Self-Inductance",
        "Define self-inductance $L$, give $L$ for a long solenoid, and write inductor energy $U$ and magnetic field energy density $u_B$.",
        "$\\Phi_{\\text{total}} = LI$, $\\mathcal{E} = -L\\frac{dI}{dt}$ (unit: Henry). Long solenoid: $L = \\mu_0\\mu_r n^2 A l = \\frac{\\mu_0\\mu_r N^2 A}{l}$. Stored energy: $U = \\frac{1}{2}LI^2$; field energy density: $u_B = \\frac{B^2}{2\\mu_0}$ (in core: $\\frac{B^2}{2\\mu_0\\mu_r}$).",
        [
          "Self-inductance $L$ depends ONLY on coil geometry ($N, A, l$) and core permeability $\\mu_r$ — NEVER on current $I$!",
          "KVL sign rule walking WITH current $I$ across an inductor: potential change is $-L\\frac{dI}{dt}$ (so $V_A - V_B = +L\\frac{dI}{dt}$: if $I$ is increasing, $V_A > V_B$; if $I$ is decreasing, $V_B > V_A$!).",
          "Notice $L \\propto N^2$ for fixed solenoid length $l$ and area $A$."
        ],
        {
          formulas: [f("Solenoid L", "L = \\frac{\\mu_0\\mu_r N^2 A}{l}"), f("Stored Energy", "U = \\frac{1}{2}LI^2"), f("Energy Density", "u_B = \\frac{B^2}{2\\mu_0}")],
          trap: "Getting the potential drop sign wrong when current is DECREASING ($dI/dt < 0$ makes the exit terminal of the inductor HIGHER in potential than the entry terminal!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inductance", "High-Yield"]
        }
      ),
      fc(
        "Mutual Inductance & Coupling Coefficient",
        "Mutual Inductance",
        "Write mutual inductance $M$ for coaxial solenoids and concentric coplanar loops, plus the coupling coefficient $k$.",
        "$\\Phi_2 = M I_1$, $\\mathcal{E}_2 = -M\\frac{dI_1}{dt}$, $M_{12} = M_{21} = M$. Coaxial solenoids ($r_1 < r_2$): $M = \\mu_0\\mu_r n_1 n_2 (\\pi r_1^2) l$. Concentric coplanar loops ($r \\ll R$): $M = \\frac{\\mu_0 \\pi r^2}{2R}$. Coupling coefficient $k = \\frac{M}{\\sqrt{L_1 L_2}}$ ($0 \\le k \\le 1$).",
        [
          "ALWAYS use the cross-sectional area of the SMALLER (inner) coil in $M$ — flux only links where the two coils overlap!",
          "Tip for tough $M$ problems: by reciprocity ($M_{12} = M_{21}$), ALWAYS pass current through the BIGGER/SIMPLER coil (so $B$ is nearly uniform across the small coil)!",
          "For two perpendicular (orthogonal) coils, $M = 0$ ($k = 0$)."
        ],
        {
          formulas: [f("Coaxial Solenoids", "M = \\mu_0 n_1 n_2 (\\pi r_{\\min}^2) l"), f("Concentric Loops", "M = \\frac{\\mu_0 \\pi r^2}{2R}"), f("Coupling", "M = k\\sqrt{L_1 L_2}")],
          trap: "Using the outer solenoid's radius $r_2$ instead of the inner solenoid's radius $r_1$ inside $M$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mutual Inductance", "PYQ"]
        }
      ),
      fc(
        "Inductor Combinations (With & Without Coupling)",
        "Inductance Networks",
        "Write $L_{\\text{eq}}$ for two inductors in series and parallel, both without coupling ($M=0$) and with mutual inductance $M$.",
        "No coupling ($M = 0$): Series $L_{\\text{eq}} = L_1 + L_2$; Parallel $\\frac{1}{L_{\\text{eq}}} = \\frac{1}{L_1} + \\frac{1}{L_2}$. With coupling $M$: Series aiding $L_{\\text{eq}} = L_1 + L_2 + 2M$, Series opposing $L_{\\text{eq}} = L_1 + L_2 - 2M$; Parallel $L_{\\text{eq}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}$ ($-$ aiding, $+$ opposing).",
        [
          "Check aiding vs opposing: if currents in both coils produce magnetic fields in the SAME sense, fluxes add ($+2M$ in series); if opposite, fluxes subtract ($-2M$ in series).",
          "Total magnetic energy of two coupled inductors carrying $I_1, I_2$: $U = \\frac{1}{2}L_1 I_1^2 + \\frac{1}{2}L_2 I_2^2 \\pm M I_1 I_2$.",
          "Because $M \\le \\sqrt{L_1 L_2}$, $L_1 + L_2 - 2M \\ge (\\sqrt{L_1} - \\sqrt{L_2})^2 \\ge 0$."
        ],
        {
          formulas: [f("Coupled Series", "L_{\\text{eq}} = L_1 + L_2 \\pm 2M"), f("Coupled Parallel", "L_{\\text{eq}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}")],
          trap: "Writing $L_1 + L_2 \\pm M$ instead of $L_1 + L_2 \\pm 2M$ (each coil induces flux in the other, contributing $M$ twice!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inductance", "Formula"]
        }
      ),
      fc(
        "LR Circuit: Growth, Decay & Time Constant",
        "LR Circuits",
        "Write current growth & decay equations in an LR circuit, its time constant $\\tau$, and the $t = 0^+$ vs $t \\to \\infty$ rules.",
        "$\\tau = \\frac{L}{R}$. Growth: $I(t) = I_0(1 - e^{-t/\\tau})$ ($I_0 = \\mathcal{E}/R$), $V_L = \\mathcal{E}e^{-t/\\tau}$. Decay: $I(t) = I_0 e^{-t/\\tau}$. At $t = 0^+$ (no initial current): inductor acts as an OPEN circuit ($I_L = 0$)! At $t \\to \\infty$ (DC steady state): ideal inductor acts as a SHORT circuit ($V_L = 0$)!",
        [
          "Notice the exact duality with RC circuits: Capacitor is SHORT at $t=0^+$ and OPEN at $t\\to\\infty$; Inductor is OPEN at $t=0^+$ and SHORT at $t\\to\\infty$!",
          "An inductor CANNOT change its current instantaneously ($I(0^+) = I(0^-)$) — opening a switch in a live inductive branch creates a huge voltage spike (spark!).",
          "In a complex resistor network with one inductor $L$: $\\tau = \\frac{L}{R_{\\text{th}}}$, where $R_{\\text{th}}$ is resistance across $L$ with all ideal batteries shorted!"
        ],
        {
          formulas: [f("Growth", "I(t) = \\frac{\\mathcal{E}}{R}(1 - e^{-Rt/L})"), f("Decay", "I(t) = I_0 e^{-Rt/L}"), f("Time Constant", "\\tau = \\frac{L}{R_{\\text{th}}}")],
          trap: "Swapping the $t = 0^+$ and $t \\to \\infty$ behaviors of capacitors and inductors!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["LR Circuits", "High-Yield"]
        }
      ),
      fc(
        "LC Oscillations",
        "LC Oscillations",
        "Write the frequency, charge/current equations, peak current, and energy exchange in an ideal LC circuit.",
        "$\\frac{d^2 q}{dt^2} + \\frac{1}{LC}q = 0 \\implies \\omega = \\frac{1}{\\sqrt{LC}}$, $T = 2\\pi\\sqrt{LC}$. Starting with $q_0$ on $C$ ($I = 0$): $q(t) = q_0\\cos(\\omega t)$, $I(t) = -I_0\\sin(\\omega t)$ with $I_0 = \\omega q_0 = \\frac{q_0}{\\sqrt{LC}}$. Energy conservation: $\\frac{q^2}{2C} + \\frac{1}{2}LI^2 = \\frac{q_0^2}{2C} = \\frac{1}{2}LI_0^2$.",
        [
          "Exact SHM mechanical analogy: $q \\leftrightarrow x$, $I \\leftrightarrow v$, $L \\leftrightarrow m$ (inertia!), $1/C \\leftrightarrow k$ (stiffness!), $R \\leftrightarrow b$ (damping!).",
          "Electrical and magnetic energies become EQUAL ($U_E = U_B = E/2$) at $q = \\pm\\frac{q_0}{\\sqrt{2}}$ and $I = \\pm\\frac{I_0}{\\sqrt{2}}$, first occurring at $t = \\frac{T}{8}$!",
          "First time capacitor becomes fully discharged ($U_E = 0, U_B = \\max$): $t = \\frac{T}{4}$; fully recharged with reversed polarity: $t = \\frac{T}{2}$."
        ],
        {
          formulas: [f("Angular Frequency", "\\omega = \\frac{1}{\\sqrt{LC}}"), f("Peak Current", "I_0 = \\frac{q_0}{\\sqrt{LC}}"), f("Energy Conservation", "\\frac{q^2}{2C} + \\frac{1}{2}LI^2 = \\frac{q_0^2}{2C}")],
          trap: "Giving $t = T/4$ instead of $t = T/8$ for the first instant when $U_E = U_B$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["LC Oscillations", "PYQ"]
        }
      ),
      fc(
        "Flux Conservation in Superconducting Loops",
        "EMI Special Case",
        "What quantity stays strictly conserved inside a zero-resistance (superconducting) closed loop of self-inductance $L$?",
        "TOTAL magnetic flux $\\Phi_{\\text{total}} = \\Phi_{\\text{ext}} + L I = \\text{constant}$! Because $R = 0$, any change in external flux immediately induces current $I = -\\frac{\\Delta\\Phi_{\\text{ext}}}{L}$ to keep total flux frozen.",
        [
          "Proof: $IR = -\\frac{d\\Phi_{\\text{total}}}{dt} = 0 \\implies \\Phi_{\\text{ext}} + LI = \\text{const}$.",
          "Example: flipping a superconducting loop ($L, A$) by $180^\\circ$ in uniform $B$ (initially $I = 0, \\Phi_i = BA \\to \\Phi_{\\text{ext},f} = -BA$) induces $I = \\frac{2BA}{L}$!",
          "This explains magnetic levitation of magnets over superconducting rings."
        ],
        {
          formulas: [f("Frozen Flux", "\\Phi_{\\text{ext}} + LI = \\text{const}")],
          trap: "Using $\\mathcal{E}/R$ (which blows up to $\\infty$ when $R = 0$!) instead of conserving total flux $\\Phi_{\\text{ext}} + LI$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["JEE Adv", "Concept"]
        }
      ),
      fc(
        "Loop Entering & Leaving a Uniform Magnetic Field",
        "Motional EMF",
        "Describe induced EMF, current, and force as a rectangular loop moves at constant speed $v$ into, inside, and out of a uniform field region.",
        "Entering: flux rises $\\Rightarrow \\mathcal{E} = Blv$, opposing braking force $F = \\frac{B^2 l^2 v}{R}$. Completely INSIDE: $\\Delta\\Phi = 0 \\Rightarrow \\mathcal{E} = 0, I = 0, F = 0$. Leaving: flux drops $\\Rightarrow \\mathcal{E} = Blv$ (REVERSED current direction!), braking force STILL opposes motion ($F = \\frac{B^2 l^2 v}{R}$).",
        [
          "Wait: for a loop entering a uniform field with constant speed, current is constant during entry ($0 < x < w$), zero inside, and reversed constant during exit!",
          "For a triangular loop entering vertex-first at constant speed $v$, active width $l(t) \\propto t$, so $\\mathcal{E}(t) \\propto t$ (linear ramp!) and braking force $F(t) \\propto t^2$ (parabolic!).",
          "Notice that in BOTH entry and exit, Lenz's law ensures the magnetic force ALWAYS opposes the loop's motion!"
        ],
        {
          formulas: [f("Entry/Exit Force", "F = \\frac{B^2 l^2 v}{R}")],
          trap: "Thinking magnetic force helps pull the loop out during exit because the induced current reverses — BOTH current AND active edge flip, so force STILL opposes motion!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Faraday's Law, Lenz's Law & Induced Charge",
        [
          "Faraday-Lenz law: $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$; Lenz's law reflects conservation of energy.",
          "Induced charge $\\Delta q = \\frac{N|\\Delta\\Phi_B|}{R}$ depends ONLY on net flux change and $R$ — strictly independent of time $\\Delta t$!",
          "Joule heat $H \\propto 1/\\Delta t$ increases when flux changes faster.",
          "For a zero-resistance superconducting loop: total flux $\\Phi_{\\text{ext}} + LI$ remains strictly constant."
        ],
        {
          highYield: true,
          values: [v("Induced Charge", "Independent of speed / time"), v("Superconducting Loop", "Phi_ext + L I = constant")],
          formulas: [f("Faraday", "\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}"), f("Charge", "\\Delta q = \\frac{N|\\Delta\\Phi_B|}{R}")]
        }
      ),
      note(
        "Motional EMF, Rails & Rotating Conductors",
        [
          "Translating conductor: $\\mathcal{E} = (\\vec{v}\\times\\vec{B})\\cdot\\vec{L}_{\\text{eff}}$ (positive end toward $\\vec{v}\\times\\vec{B}$).",
          "Rail with resistor $R$: braking force $F_m = \\frac{B^2 l^2 v}{R}$; vertical $B$ on incline $\\theta$ gives $v_T = \\frac{mgR\\sin\\theta}{B^2 l^2 \\cos^2\\theta}$.",
          "Rail with capacitor $C$ ($R = 0$): constant acceleration $a = \\frac{F}{m + B^2 l^2 C}$ (zero heat loss!).",
          "Rotating rod / spoked wheel / Faraday disc ($L, \\omega$): $\\mathcal{E} = \\frac{1}{2}B\\omega L^2$ (independent of spoke count!); off-center pivot ($a, b$): $\\mathcal{E}_{\\text{ends}} = \\frac{1}{2}B\\omega|b^2 - a^2|$.",
          "AC generator coil: $\\mathcal{E} = NBA\\omega\\sin(\\omega t)$ (peaks when $\\Phi = 0$, plane parallel to $\\vec{B}$)."
        ],
        {
          highYield: true,
          values: [v("Wheel Spokes", "In parallel => EMF = (1/2) B w R^2"), v("Capacitor Rail Inertia", "m_eff = m + B^2 l^2 C")],
          formulas: [f("Rotating Rod", "\\mathcal{E} = \\frac{1}{2}B\\omega L^2"), f("Capacitor Rail", "a = \\frac{F}{m + B^2 l^2 C}")]
        }
      ),
      note(
        "Induced Electric Field & Eddy Currents",
        [
          "Changing $B(t)$ induces non-conservative circular electric field lines: $\\oint \\vec{E}_{\\text{ind}}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$.",
          "Cylindrical $B(t)$ region of radius $R$: inside $E = \\frac{r}{2}|dB/dt|$, outside $E = \\frac{R^2}{2r}|dB/dt|$ (non-zero even where $B = 0$!).",
          "Straight chord AB inside uniform $B(t)$ cylinder: $\\mathcal{E}_{AB} = (\\text{Area of }\\triangle OAB)\\cdot |dB/dt|$; zero along any radial segment.",
          "Eddy currents in bulk conductors are minimized via insulated laminations parallel to $\\vec{B}$."
        ],
        {
          highYield: true,
          values: [v("Inside Cylinder E", "(r/2) |dB/dt|"), v("Outside Cylinder E", "(R^2 / 2r) |dB/dt|")],
          formulas: [f("Induced E Loop", "\\oint \\vec{E}_{\\text{ind}}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}"), f("Chord EMF", "\\mathcal{E}_{AB} = A_{\\triangle OAB}\\left|\\frac{dB}{dt}\\right|")]
        }
      ),
      note(
        "Self & Mutual Inductance",
        [
          "Self-inductance: $\\Phi = LI$, $\\mathcal{E} = -L\\frac{dI}{dt}$, solenoid $L = \\frac{\\mu_0\\mu_r N^2 A}{l}$, energy $U = \\frac{1}{2}LI^2$, density $u_B = \\frac{B^2}{2\\mu_0}$.",
          "Mutual inductance: $\\Phi_2 = MI_1$, $M_{12} = M_{21} = k\\sqrt{L_1 L_2}$ ($k \\le 1$).",
          "Coaxial solenoids ($r_1 < r_2$): $M = \\mu_0 n_1 n_2 (\\pi r_1^2) l$; concentric coplanar loops ($r \\ll R$): $M = \\frac{\\mu_0 \\pi r^2}{2R}$.",
          "Coupled series: $L_{\\text{eq}} = L_1 + L_2 \\pm 2M$; Coupled parallel: $L_{\\text{eq}} = \\frac{L_1 L_2 - M^2}{L_1 + L_2 \\mp 2M}$."
        ],
        {
          highYield: true,
          values: [v("Solenoid L Scaling", "Proportional to N^2"), v("Area in M", "Always use smaller inner coil area")],
          formulas: [f("Solenoid L", "L = \\frac{\\mu_0 N^2 A}{l}"), f("Coupled Series", "L_{\\text{eq}} = L_1 + L_2 \\pm 2M")]
        }
      ),
      note(
        "LR Transients & LC Oscillations",
        [
          "LR circuit ($\\tau = L/R_{\\text{th}}$): growth $I = I_0(1 - e^{-t/\\tau})$, decay $I = I_0 e^{-t/\\tau}$.",
          "Inductor limits: $t = 0^+$ (unenergized) = OPEN circuit; $t \\to \\infty$ (DC steady state) = SHORT circuit ($V_L = 0$); current through $L$ is always continuous.",
          "LC oscillations: $\\omega = \\frac{1}{\\sqrt{LC}}$, $T = 2\\pi\\sqrt{LC}$, $I_0 = \\frac{q_0}{\\sqrt{LC}}$, $\\frac{q^2}{2C} + \\frac{1}{2}LI^2 = \\text{const}$.",
          "Equal electrical and magnetic energies ($U_E = U_B$) first occur at $t = T/8$ ($q = q_0/\\sqrt{2}$)."
        ],
        {
          highYield: true,
          values: [v("Inductor t=0+ / t->inf", "Open / Short (opposite to C!)"), v("First U_E = U_B", "t = T/8")],
          formulas: [f("LR Growth", "I(t) = \\frac{\\mathcal{E}}{R}(1 - e^{-Rt/L})"), f("LC Frequency", "\\omega = \\frac{1}{\\sqrt{LC}}")]
        }
      )
    ],
    mindMap: [
      branch("Faraday & Motional EMF", "Flux change, rails & rotation", [
        ["Faraday & Charge", "Delta q = N |Delta Phi| / R (time-independent!)", "\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}", true],
        ["Translating & Rails", "Use L_eff; capacitor rail a = F / (m + B^2 l^2 C)", "\\mathcal{E} = (\\vec{v}\\times\\vec{B})\\cdot\\vec{L}_{\\text{eff}}", true],
        ["Rotating Rod & Disc", "(1/2) B w L^2; spokes are in parallel", "\\mathcal{E} = \\frac{1}{2}B\\omega L^2", true]
      ]),
      branch("Induced E & Eddy Currents", "Non-conservative loops & laminations", [
        ["Cylindrical B(t)", "Inside (r/2)|dB/dt|, outside (R^2/2r)|dB/dt|", "E_{\\text{in}} = \\frac{r}{2}\\left|\\frac{dB}{dt}\\right|", true],
        ["Eddy Currents", "Cut by laminations parallel to B", "P_{\\text{eddy}} \\propto f^2 B^2 t^2", false]
      ]),
      branch("Inductance", "Self, mutual & coupled networks", [
        ["Self L & Energy", "Solenoid mu_0 N^2 A / l; u_B = B^2 / (2 mu_0)", "U = \\frac{1}{2}LI^2", true],
        ["Mutual M & Coupling", "Uses inner coil area; M = k sqrt(L1 L2)", "L_{\\text{eq}} = L_1 + L_2 \\pm 2M", true]
      ]),
      branch("LR & LC Circuits", "Transients & electromagnetic oscillations", [
        ["LR Transients", "tau = L/R_th; t=0+ open, t->inf short", "I = I_0(1 - e^{-t/\\tau})", true],
        ["LC Oscillations", "w = 1/sqrt(LC); U_E = U_B first at T/8", "\\omega = \\frac{1}{\\sqrt{LC}}", true]
      ])
    ]
  },

  {
    slug: "alternating-current",
    overview: "RMS & average AC values, pure R/L/C phasors, RL/RC/LCR impedance & phase, series resonance, bandwidth & Q-factor, AC power, power factor, wattless current, choke coil, parallel resonance, and transformers.",
    flashcards: [
      fc(
        "Average & RMS Values of AC Waveforms",
        "RMS & Average Values",
        "State average and RMS values for sinusoidal AC, DC + AC combinations, and general orthogonal harmonics.",
        "Pure sine ($I_0\\sin\\omega t$): full-cycle avg $= 0$, half-cycle avg $= \\frac{2I_0}{\\pi} \\approx 0.637 I_0$, $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707 I_0$. For $I = I_0 + I_1\\sin\\omega t + I_2\\cos\\omega t$: $I_{\\text{rms}} = \\sqrt{I_0^2 + \\frac{I_1^2 + I_2^2}{2}}$.",
        [
          "For mixed frequencies $I = I_1\\sin(\\omega t) + I_2\\sin(2\\omega t)$: orthogonal harmonics STILL satisfy $I_{\\text{rms}} = \\sqrt{\\frac{I_1^2 + I_2^2}{2}}$!",
          "Half-wave rectified sine wave ($I_0\\sin\\omega t$ for half-cycle, $0$ for other half): $I_{\\text{avg}} = \\frac{I_0}{\\pi}$, $I_{\\text{rms}} = \\frac{I_0}{2}$!",
          "Square wave ($\\pm I_0$): $I_{\\text{rms}} = I_0$; Triangular/sawtooth wave (peak $I_0$): $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{3}}$. Hot-wire AC meters always read RMS ($220\\,\\text{V}$ mains $\\implies V_0 = 220\\sqrt{2} \\approx 311\\,\\text{V}$!)."
        ],
        {
          formulas: [f("Sine RMS & Half-Avg", "I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}},\\quad I_{\\text{avg,half}} = \\frac{2I_0}{\\pi}"), f("DC + AC RMS", "I_{\\text{rms}} = \\sqrt{I_0^2 + \\frac{I_1^2 + I_2^2}{2}}")],
          trap: "Computing RMS of $I = I_0 + I_1\\sin\\omega t$ as $I_0 + I_1/\\sqrt{2}$ instead of $\\sqrt{I_0^2 + I_1^2/2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["RMS", "High-Yield"]
        }
      ),
      fc(
        "Pure R, Pure L & Pure C Elements",
        "Basic AC Elements",
        "Compare reactance, phase relationship between $V$ and $I$, and DC/high-frequency behavior for pure $R$, $L$, and $C$.",
        "Pure $R$: $V, I$ IN PHASE ($\\phi = 0$), independent of $f$. Pure $L$: $X_L = \\omega L = 2\\pi f L$, $V$ LEADS $I$ by $\\frac{\\pi}{2}$ (passes DC $X_L=0$, blocks high $f$). Pure $C$: $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi f C}$, $I$ LEADS $V$ by $\\frac{\\pi}{2}$ (blocks DC $X_C=\\infty$, passes high $f$).",
        [
          "Memory mnemonic: **CIVIL** — in **C**, **I** leads **V**; in **L**, **V** leads **I**!",
          "Because $X_L \\propto f$ and $X_C \\propto 1/f$, doubling AC frequency doubles $X_L$ and halves $X_C$.",
          "Pure $L$ and pure $C$ consume ZERO average power over a full cycle (energy shuttles back and forth between source and field)."
        ],
        {
          formulas: [f("Reactances", "X_L = \\omega L,\\quad X_C = \\frac{1}{\\omega C}"), f("Peak Currents", "I_0 = \\frac{V_0}{X_L},\\quad I_0 = \\frac{V_0}{X_C}")],
          trap: "Forgetting that $220\\,\\text{V}$ DC through a pure inductor gives huge current limited only by wire resistance ($X_L = 0$ at $f = 0$), whereas a capacitor completely blocks DC!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Phasors"]
        }
      ),
      fc(
        "Series RL & Series RC Circuits",
        "AC Circuits",
        "Write impedance $Z$, phase angle $\\phi$, and voltage relation for series RL and series RC circuits.",
        "Series RL: $Z = \\sqrt{R^2 + X_L^2}$, $\\tan\\phi = \\frac{X_L}{R}$ ($V$ leads $I$), $V = \\sqrt{V_R^2 + V_L^2}$. Series RC: $Z = \\sqrt{R^2 + X_C^2}$, $\\tan\\phi = \\frac{X_C}{R}$ ($I$ leads $V$), $V = \\sqrt{V_R^2 + V_C^2}$.",
        [
          "AC voltmeter across $R$ ($V_R$) and across $L$ ($V_L$) NEVER add arithmetically to source voltage $V$ — they add as perpendicular phasors: $V_R + V_L > V$!",
          "A real inductor coil with internal resistance $r$ and inductance $L$ behaves as a series $r$-$L$ circuit ($Z = \\sqrt{r^2 + \\omega^2 L^2}$): find $r$ from a DC test ($r = V_{\\text{DC}}/I_{\\text{DC}}$), then find $L$ from an AC test!",
          "Inserting a soft-iron rod into a series bulb-inductor AC circuit increases $L \\implies X_L \\uparrow \\implies Z \\uparrow \\implies$ bulb gets DIMMER!"
        ],
        {
          formulas: [f("RL Impedance", "Z = \\sqrt{R^2 + (\\omega L)^2},\\; V = \\sqrt{V_R^2 + V_L^2}"), f("RC Impedance", "Z = \\sqrt{R^2 + (1/\\omega C)^2},\\; V = \\sqrt{V_R^2 + V_C^2}")],
          trap: "Writing $V_L = V_{\\text{source}} - V_R$ instead of $V_L = \\sqrt{V_{\\text{source}}^2 - V_R^2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Phasors", "Trap"]
        }
      ),
      fc(
        "Series LCR Circuit: Impedance & Voltages",
        "Series LCR",
        "Write impedance $Z$, phase $\\phi$, and total source voltage $V$ for a series LCR circuit.",
        "$Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $\\tan\\phi = \\frac{X_L - X_C}{R}$, $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$, and $I = \\frac{V}{Z}$.",
        [
          "Inductive regime ($X_L > X_C$, $\\omega > \\omega_0$): $V$ leads $I$ ($\\phi > 0$). Capacitive regime ($X_C > X_L$, $\\omega < \\omega_0$): $I$ leads $V$ ($\\phi < 0$).",
          "$V_L$ and $V_C$ are ALWAYS $180^\\circ$ out of phase, so an AC voltmeter connected across BOTH $L$ and $C$ together reads $|V_L - V_C|$ (reads ZERO at resonance even when $V_L = V_C = 500\\,\\text{V}$!).",
          "Individual voltages $V_L$ and $V_C$ CAN exceed the applied source voltage $V$!"
        ],
        {
          formulas: [f("LCR Impedance", "Z = \\sqrt{R^2 + (X_L - X_C)^2}"), f("Source Voltage", "V = \\sqrt{V_R^2 + (V_L - V_C)^2}"), f("Phase Angle", "\\tan\\phi = \\frac{X_L - X_C}{R}")],
          trap: "Thinking $V_L$ or $V_C$ can never exceed the source voltage $V$ — at resonance, $V_L = V_C = Q \\cdot V$ can be $10\\times$ larger than $V$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["LCR", "High-Yield"]
        }
      ),
      fc(
        "Series LCR Resonance",
        "Resonance",
        "State all exact conditions and properties of a series LCR circuit at resonance.",
        "$X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$, $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$. At resonance: $Z_{\\min} = R$, $I_{\\max} = \\frac{V}{R}$, phase $\\phi = 0$, power factor $\\cos\\phi = 1$, $V_L = V_C$ ($V_{LC} = 0$), and $V_R = V_{\\text{source}}$.",
        [
          "Resonant frequency $\\omega_0 = \\frac{1}{\\sqrt{LC}}$ is COMPLETELY INDEPENDENT of resistance $R$!",
          "Changing $R$ changes ONLY the peak height ($I_{\\max} = V/R$) and sharpness of the resonance curve — NOT the peak frequency $\\omega_0$.",
          "Series LCR is an ACCEPTOR circuit (used in radio tuners to select one carrier frequency $f_0$)."
        ],
        {
          formulas: [f("Resonant Frequency", "f_0 = \\frac{1}{2\\pi\\sqrt{LC}}"), f("Resonance Values", "Z_{\\min} = R,\\quad I_{\\max} = \\frac{V}{R},\\quad \\cos\\phi = 1")],
          trap: "Thinking changing resistance $R$ shifts the resonant frequency $f_0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Resonance", "Core"]
        }
      ),
      fc(
        "Half-Power Bandwidth & Quality Factor (Q)",
        "Resonance & Q-Factor",
        "Define half-power frequencies $\\omega_1, \\omega_2$, bandwidth $\\Delta\\omega$, and Quality Factor $Q$ of a series LCR circuit.",
        "At half-power points ($P = \\frac{1}{2}P_{\\max}$, $I = \\frac{I_{\\max}}{\\sqrt{2}}$, $Z = \\sqrt{2}R$, $\\phi = \\pm 45^\\circ$): bandwidth $\\Delta\\omega = \\omega_2 - \\omega_1 = \\frac{R}{L}$ ($\\Delta f = \\frac{R}{2\\pi L}$) and $\\omega_0 = \\sqrt{\\omega_1 \\omega_2}$. Quality factor $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 CR} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.",
        [
          "Physical meaning of $Q$: voltage magnification at resonance! At $\\omega = \\omega_0$, $V_L = V_C = Q \\cdot V_{\\text{source}}$.",
          "Higher $Q$ (smaller $R$, larger $L/C$) means NARROWER bandwidth and SHARPER tuning selectivity!",
          "For narrow resonance ($Q \\gg 1$): $\\omega_1 \\approx \\omega_0 - \\frac{R}{2L}$ and $\\omega_2 \\approx \\omega_0 + \\frac{R}{2L}$."
        ],
        {
          formulas: [f("Bandwidth", "\\Delta\\omega = \\omega_2 - \\omega_1 = \\frac{R}{L}"), f("Quality Factor", "Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}"), f("Geometric Mean", "\\omega_0 = \\sqrt{\\omega_1\\omega_2}")],
          trap: "Writing $\\Delta\\omega = \\frac{R}{2L}$ instead of $\\frac{R}{L}$ ($\\frac{R}{2L}$ is only the HALF-bandwidth on one side of $\\omega_0$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Q-Factor", "PYQ"]
        }
      ),
      fc(
        "AC Power, Power Factor & Wattless Current",
        "AC Power",
        "Write average AC power $P_{\\text{avg}}$, power factor $\\cos\\phi$, and active vs wattless current components.",
        "$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi = I_{\\text{rms}}^2 R = \\frac{V_{\\text{rms}}^2 R}{Z^2}$, where power factor $\\cos\\phi = \\frac{R}{Z}$. Active (in-phase) current $= I_{\\text{rms}}\\cos\\phi$; Wattless (quadrature) current $= I_{\\text{rms}}\\sin\\phi$.",
        [
          "Instantaneous power $p(t) = v(t)i(t)$ oscillates at TWICE the AC frequency ($2f$) around $P_{\\text{avg}}$!",
          "Power factor ranges from $0$ (pure $L$ or pure $C$, completely wattless!) to $1$ (pure $R$ or LCR at resonance).",
          "Wait: NEVER write $P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R}$ for an LCR circuit — that misses $Z^2$! Either use $I_{\\text{rms}}^2 R$ or $\\frac{V_{\\text{rms}}^2 R}{Z^2}$!"
        ],
        {
          formulas: [f("Average Power", "P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi = I_{\\text{rms}}^2 R"), f("Power Factor", "\\cos\\phi = \\frac{R}{Z}"), f("Wattless Current", "I_{\\text{wattless}} = I_{\\text{rms}}\\sin\\phi")],
          trap: "Using $P = V_{\\text{rms}}^2 / R$ with source voltage $V_{\\text{rms}}$ in an RL/RC/LCR circuit (only valid if you use $V_R^2 / R$, NOT $V_{\\text{source}}^2 / R$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Power", "Trap"]
        }
      ),
      fc(
        "Choke Coil Principle",
        "AC Applications",
        "Why is a choke coil (high $L$, tiny $r$) preferred over a resistor to limit AC current in fluorescent tube lights?",
        "A choke coil adds large inductive reactance $X_L = \\omega L$ to increase impedance $Z = \\sqrt{r^2 + \\omega^2 L^2}$ and drop current, while keeping power factor $\\cos\\phi = \\frac{r}{Z} \\approx 0$ so almost ZERO heat ($I^2 r$) is wasted!",
        [
          "A choke coil CANNOT limit DC current effectively because $X_L = 0$ at $f = 0$ (only a resistor works for DC).",
          "Choke coils use laminated soft-iron cores to boost $L$ while minimizing eddy-current and hysteresis losses.",
          "An ideal choke ($r = 0$) consumes strictly zero average power."
        ],
        {
          formulas: [f("Choke Power Factor", "\\cos\\phi = \\frac{r}{\\sqrt{r^2 + \\omega^2 L^2}} \\ll 1")],
          trap: "Saying a choke coil works on both AC and DC — on DC ($\\omega = 0$), $X_L = 0$, so it acts like a near-short!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Application"]
        }
      ),
      fc(
        "LCR Element Removal Symmetry Trick",
        "LCR Shortcuts",
        "In a series LCR circuit, removing ONLY $L$ causes current to lead $V$ by $\\phi_1$, and removing ONLY $C$ causes current to lag $V$ by $\\phi_2$. What if $\\phi_1 = \\phi_2$?",
        "Removing $L$ leaves RC ($\\tan\\phi_1 = \\frac{X_C}{R}$); removing $C$ leaves RL ($\\tan\\phi_2 = \\frac{X_L}{R}$). If $\\phi_1 = \\phi_2$, then $X_L = X_C$ immediately — the original LCR circuit is ALREADY AT RESONANCE ($Z = R, \\cos\\phi = 1$)!",
        [
          "General relation even when $\\phi_1 \\ne \\phi_2$: original phase satisfies $\\tan\\phi = \\tan\\phi_2 - \\tan\\phi_1$!",
          "This exact setup is one of the most frequently repeated JEE Main numerical questions.",
          "Also: if adding a capacitor $C$ in series with an RL coil maximizes current (or brings $V$ and $I$ into phase), then $X_C = X_L$."
        ],
        {
          formulas: [f("Removal Identity", "\\tan\\phi = \\tan\\phi_2 - \\tan\\phi_1"), f("Equal Phases", "\\phi_1 = \\phi_2 \\implies X_L = X_C \\;(\\text{Resonance!})")],
          trap: "Forgetting to check $\\tan\\phi_1 = X_C/R$ and $\\tan\\phi_2 = X_L/R$ directly (saves 3 minutes of algebra!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Parallel LCR & Tank Circuit Resonance",
        "Parallel AC Circuits",
        "How do currents add in a parallel R-L-C circuit, and how does parallel LC resonance differ from series LCR resonance?",
        "All branches share the SAME source voltage $V$: $I_R = V/R$ (in phase), $I_L = V/X_L$ (lags $90^\\circ$), $I_C = V/X_C$ (leads $90^\\circ$), so total current $I = \\sqrt{I_R^2 + (I_C - I_L)^2}$ and $\\frac{1}{Z} = \\sqrt{\\frac{1}{R^2} + \\left(\\frac{1}{X_C} - \\frac{1}{X_L}\\right)^2}$. At $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, $I_L = I_C$ cancel, giving MINIMUM line current $I_{\\min} = V/R$ and MAXIMUM impedance $Z_{\\max} = R$!",
        [
          "For an ideal parallel LC tank ($R = \\infty$): at $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, $Z \\to \\infty$ and line current $I \\to 0$ (REJECTOR / anti-resonant circuit!).",
          "Contrast: Series LCR at $\\omega_0 \\Rightarrow Z_{\\min}, I_{\\max}$; Parallel LC at $\\omega_0 \\Rightarrow Z_{\\max}, I_{\\min}$!",
          "For a real coil ($r, L$) in parallel with $C$: parallel resonance occurs at $\\omega_r = \\sqrt{\\frac{1}{LC} - \\frac{r^2}{L^2}}$ with dynamic resistance $Z_{\\max} = \\frac{L}{Cr}$."
        ],
        {
          formulas: [f("Parallel LCR Current", "I = \\sqrt{I_R^2 + (I_C - I_L)^2}"), f("Real Tank Z_max", "Z_{\\max} = \\frac{L}{Cr}")],
          trap: "Assuming parallel LC resonance maximizes line current like series LCR — parallel LC resonance MINIMIZES line current!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Parallel AC", "JEE Adv"]
        }
      ),
      fc(
        "Transformers: Equations, Efficiency & Losses",
        "Transformers",
        "Write ideal & real transformer relations, impedance reflection, efficiency, and the 4 loss mechanisms.",
        "Works ONLY on AC (mutual induction). Ideal ($\\eta = 100\\%$): $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k$ (step-up $k > 1$, step-down $k < 1$); frequency $f$ NEVER changes! Real: $\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} = \\frac{V_s I_s}{V_p I_p}$. Four losses: Copper ($I^2 R$), Eddy currents (laminated core), Hysteresis (soft iron core), Flux leakage (coaxial/shell core).",
        [
          "Reflected load resistance seen by the primary side: $R_p = R_{\\text{load}}\\left(\\frac{N_p}{N_s}\\right)^2$ (important for maximum power matching!).",
          "A transformer NEVER amplifies power ($P_{\\text{out}} \\le P_{\\text{in}}$) — stepping up voltage steps DOWN current proportionally.",
          "Connecting a transformer primary to a DC battery causes ZERO secondary EMF (constant flux) and can burn out the low-resistance primary winding!"
        ],
        {
          formulas: [f("Turns Ratio", "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}"), f("Efficiency", "\\eta = \\frac{V_s I_s}{V_p I_p}"), f("Reflected Load", "R_p = \\left(\\frac{N_p}{N_s}\\right)^2 R_L")],
          trap: "Saying a step-up transformer increases AC frequency or output power, or putting $I_s/I_p = N_s/N_p$ instead of $I_p/I_s = N_s/N_p$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Transformer", "High-Yield"]
        }
      ),
      fc(
        "High-Voltage Long-Distance Power Transmission",
        "Transformers & Power",
        "Why is electric power $P$ transmitted over long cables (resistance $R_c$) at ultra-high voltage $V$?",
        "Line current is $I = \\frac{P}{V}$, so cable Joule heating loss is $P_{\\text{loss}} = I^2 R_c = \\frac{P^2 R_c}{V^2} \\propto \\frac{1}{V^2}$ — increasing transmission voltage $10\\times$ slashes transmission heat loss by $100\\times$!",
        [
          "Power factor also matters: $I = \\frac{P}{V\\cos\\phi} \\implies P_{\\text{loss}} = \\frac{P^2 R_c}{V^2\\cos^2\\phi}$ (industrial grids add capacitor banks to keep $\\cos\\phi \\approx 1$!).",
          "Voltage drop along the transmission line is $\\Delta V = I R_c = \\frac{P R_c}{V}$.",
          "This is the primary reason power grids use AC (easy voltage step-up/down with transformers)."
        ],
        {
          formulas: [f("Line Loss", "P_{\\text{loss}} = \\frac{P^2 R_c}{V^2\\cos^2\\phi}")],
          trap: "Writing $P_{\\text{loss}} = V^2 / R_c$ (that uses total transmission voltage $V$ instead of the small voltage DROP $\\Delta V = I R_c$ across the cable!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Power", "NCERT"]
        }
      ),
      fc(
        "AC Frequency Effect on Bulb Brightness",
        "AC Circuits",
        "A light bulb is wired in series with (a) an inductor $L$ or (b) a capacitor $C$ across a variable-frequency AC source ($V_{\\text{rms}}$ fixed). What happens as $f$ increases?",
        "(a) With inductor $L$: $X_L = 2\\pi f L \\uparrow \\implies Z \\uparrow \\implies I \\downarrow \\implies$ bulb gets DIMMER. (b) With capacitor $C$: $X_C = \\frac{1}{2\\pi f C} \\downarrow \\implies Z \\downarrow \\implies I \\uparrow \\implies$ bulb gets BRIGHTER!",
        [
          "If a dielectric slab ($K > 1$) is inserted into the series capacitor: $C \\uparrow \\implies X_C \\downarrow \\implies$ bulb gets BRIGHTER!",
          "If the capacitor plate separation $d$ is increased: $C \\downarrow \\implies X_C \\uparrow \\implies$ bulb gets DIMMER!",
          "In a series LCR + bulb circuit, brightness peaks sharply right at $f = f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$."
        ],
        {
          formulas: [f("Bulb Power", "P_{\\text{bulb}} = I_{\\text{rms}}^2 R_{\\text{bulb}} = \\frac{V_{\\text{rms}}^2 R_{\\text{bulb}}}{R_{\\text{bulb}}^2 + X^2}")],
          trap: "Forgetting that inserting a dielectric into a series capacitor DECREASES reactance $X_C$ (making the bulb brighter, opposite to inserting an iron core into an inductor!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "PYQ"]
        }
      ),
      fc(
        "Phase Angle & Peak-to-RMS Time Shift",
        "AC Waveforms",
        "For $I(t) = I_0\\sin(2\\pi f t)$, find the shortest time taken to go from (a) $0 \\to I_0$, (b) $I_0 \\to I_{\\text{rms}}$, and (c) $0 \\to I_{\\text{rms}}$.",
        "(a) $0 \\to I_0$: $\\frac{T}{4} = \\frac{1}{4f}$ ($90^\\circ$). (b) $I_0 \\to I_0/\\sqrt{2}$: $\\frac{T}{8} = \\frac{1}{8f}$ ($45^\\circ$). (c) $0 \\to I_0/\\sqrt{2}$: $\\frac{T}{8} = \\frac{1}{8f}$ ($45^\\circ$).",
        [
          "For $50\\,\\text{Hz}$ Indian mains ($T = 20\\,\\text{ms}$): $0 \\to I_0$ takes $5\\,\\text{ms}$; $I_0 \\to I_{\\text{rms}}$ takes $2.5\\,\\text{ms}$; current reverses direction $100$ times per second ($2f$ zeros/s!).",
          "General phase-to-time conversion: $\\Delta t = \\frac{\\Delta\\phi}{\\omega} = \\frac{\\Delta\\phi}{2\\pi f}$.",
          "Voltage and current with phase difference $\\phi$ peak separated by time lag $\\Delta t = \\frac{\\phi}{\\omega}$."
        ],
        {
          formulas: [f("Time Lag", "\\Delta t = \\frac{\\Delta\\phi}{2\\pi f}"), f("Peak to RMS", "t_{I_0 \\to I_{\\text{rms}}} = \\frac{T}{8} = \\frac{1}{8f}")],
          trap: "Saying $50\\,\\text{Hz}$ AC becomes zero 50 times a second — it crosses zero TWICE per cycle ($100$ times/s)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Waveforms", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "RMS, Average Values & Pure Elements",
        [
          "Sinusoidal AC: full-cycle avg $= 0$, half-cycle avg $= \\frac{2I_0}{\\pi}$, $I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}$; AC meters measure RMS ($220\\,\\text{V}$ mains $\\Rightarrow V_0 = 311\\,\\text{V}$).",
          "General orthogonal sum $I = I_0 + I_1\\sin\\omega t + I_2\\cos\\omega t$: $I_{\\text{rms}} = \\sqrt{I_0^2 + \\frac{I_1^2 + I_2^2}{2}}$.",
          "Half-wave rectified sine: $I_{\\text{avg}} = I_0/\\pi, I_{\\text{rms}} = I_0/2$; Triangular wave: $I_{\\text{rms}} = I_0/\\sqrt{3}$.",
          "CIVIL mnemonic: pure $C$ ($X_C = 1/\\omega C$, $I$ leads $V$ by $90^\\circ$, blocks DC); pure $L$ ($X_L = \\omega L$, $V$ leads $I$ by $90^\\circ$, passes DC); pure $R$ ($\\phi = 0$)."
        ],
        {
          highYield: true,
          values: [v("50 Hz Peak to RMS", "T/8 = 2.5 ms"), v("50 Hz Zeros per sec", "100 times/s")],
          formulas: [f("Combined RMS", "I_{\\text{rms}} = \\sqrt{I_0^2 + \\frac{I_1^2 + I_2^2}{2}}"), f("Reactances", "X_L = \\omega L,\\quad X_C = \\frac{1}{\\omega C}")]
        }
      ),
      note(
        "Series RL, RC & LCR Circuits",
        [
          "Series LCR: $Z = \\sqrt{R^2 + (X_L - X_C)^2}$, $\\tan\\phi = \\frac{X_L - X_C}{R}$, $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$.",
          "Voltages across $L$ and $C$ are $180^\\circ$ opposite ($V_{LC} = |V_L - V_C|$) and can individually exceed $V_{\\text{source}}$.",
          "Element removal shortcut: removing $L$ gives $\\tan\\phi_1 = X_C/R$, removing $C$ gives $\\tan\\phi_2 = X_L/R$; if $\\phi_1 = \\phi_2$, circuit is AT RESONANCE!",
          "Parallel LCR: $I = \\sqrt{I_R^2 + (I_C - I_L)^2}$; at $\\omega_0 = 1/\\sqrt{LC}$, parallel LC tank has $Z_{\\max}$ and $I_{\\min}$ (rejector)."
        ],
        {
          highYield: true,
          values: [v("Inductive (X_L > X_C)", "V leads I"), v("Capacitive (X_C > X_L)", "I leads V")],
          formulas: [f("Impedance", "Z = \\sqrt{R^2 + (X_L - X_C)^2}"), f("Phasor Voltage", "V = \\sqrt{V_R^2 + (V_L - V_C)^2}")]
        }
      ),
      note(
        "Resonance, Bandwidth & Quality Factor",
        [
          "Series resonance: $X_L = X_C \\implies \\omega_0 = \\frac{1}{\\sqrt{LC}}$, $f_0 = \\frac{1}{2\\pi\\sqrt{LC}}$ (independent of $R$!).",
          "At resonance: $Z_{\\min} = R$, $I_{\\max} = V/R$, $\\phi = 0$, $\\cos\\phi = 1$, $V_L = V_C = QV$, $V_R = V$.",
          "Half-power points ($P = P_{\\max}/2, I = I_{\\max}/\\sqrt{2}, Z = \\sqrt{2}R, \\phi = \\pm 45^\\circ$): bandwidth $\\Delta\\omega = \\omega_2 - \\omega_1 = \\frac{R}{L}$, $\\omega_0 = \\sqrt{\\omega_1\\omega_2}$.",
          "Quality factor $Q = \\frac{\\omega_0}{\\Delta\\omega} = \\frac{\\omega_0 L}{R} = \\frac{1}{\\omega_0 CR} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$ (higher $Q \\Rightarrow$ sharper tuning!)."
        ],
        {
          highYield: true,
          values: [v("Half-Power Phase", "+/- 45 deg (Z = sqrt(2) R)"), v("Resonant V_L & V_C", "Q * V_source")],
          formulas: [f("Bandwidth", "\\Delta\\omega = \\frac{R}{L}"), f("Q-Factor", "Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}")]
        }
      ),
      note(
        "AC Power, Wattless Current & Choke Coil",
        [
          "Average power: $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi = I_{\\text{rms}}^2 R = \\frac{V_{\\text{rms}}^2 R}{Z^2}$ (never $V_{\\text{source}}^2 / R$!).",
          "Power factor $\\cos\\phi = R/Z$; active current $= I_{\\text{rms}}\\cos\\phi$; wattless current $= I_{\\text{rms}}\\sin\\phi$.",
          "Pure $L$ and pure $C$ dissipate zero average power; choke coil (high $L$, tiny $r$) limits AC current with near-zero power waste."
        ],
        {
          highYield: true,
          values: [v("Instantaneous Power Freq", "2f"), v("Pure L / C Power Factor", "0 (fully wattless)")],
          formulas: [f("AC Power", "P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi"), f("Wattless", "I_{\\text{wl}} = I_{\\text{rms}}\\sin\\phi")]
        }
      ),
      note(
        "Transformers & High-Voltage Transmission",
        [
          "AC only (mutual induction); frequency unchanged; ideal $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}$; real efficiency $\\eta = \\frac{V_s I_s}{V_p I_p}$.",
          "Reflected primary impedance: $R_p = (N_p/N_s)^2 R_L$.",
          "Four losses: copper ($I^2 R$, thick wires), eddy currents (laminated core), hysteresis (soft iron), flux leakage (shell/coaxial winding).",
          "Long-distance cable heat loss: $P_{\\text{loss}} = I^2 R_c = \\frac{P^2 R_c}{V^2\\cos^2\\phi} \\propto \\frac{1}{V^2}$."
        ],
        {
          highYield: true,
          values: [v("DC on Transformer", "Zero secondary EMF (burns primary!)"), v("Transmission Loss", "Proportional to 1 / V^2")],
          formulas: [f("Transformer", "\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}"), f("Cable Loss", "P_{\\text{loss}} = \\frac{P^2 R_c}{V^2\\cos^2\\phi}")]
        }
      )
    ],
    mindMap: [
      branch("Waveforms & Elements", "RMS, half-avg & pure R/L/C", [
        ["RMS & Avg", "Sine I0/sqrt(2), half-avg 2I0/pi; DC+AC root-sum-sq", "I_{\\text{rms}} = \\sqrt{I_0^2 + \\frac{I_1^2}{2}}", true],
        ["Pure R, L, C", "CIVIL rule; X_L = wL, X_C = 1/(wC)", "X_L = \\omega L,\\; X_C = \\frac{1}{\\omega C}", true]
      ]),
      branch("LCR & Resonance", "Impedance, Q-factor & parallel tank", [
        ["Series LCR", "Phasor V = sqrt(V_R^2 + (V_L - V_C)^2)", "Z = \\sqrt{R^2 + (X_L - X_C)^2}", true],
        ["Resonance & Q", "w0 = 1/sqrt(LC), d_w = R/L, V_L = Q V", "Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}", true],
        ["Parallel LC", "Rejector: Z_max and I_min at w0", "I = \\sqrt{I_R^2 + (I_C - I_L)^2}", false]
      ]),
      branch("Power & Transformers", "Power factor, choke & grid lines", [
        ["AC Power", "P = V I cos(phi) = I^2 R; wattless = I sin(phi)", "P = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi", true],
        ["Transformers", "AC only; Vs/Vp = Ns/Np = Ip/Is; 4 core losses", "P_{\\text{loss}} = \\frac{P^2 R_c}{V^2\\cos^2\\phi}", true]
      ])
    ]
  },

  {
    slug: "electromagnetic-waves",
    overview: "Displacement current & Ampere-Maxwell law, Maxwell's 4 equations, EM wave speed/transversality/phase, energy density & Poynting vector, radiation momentum & pressure, and full EM spectrum (wavelengths, sources & uses).",
    flashcards: [
      fc(
        "Displacement Current & Ampere-Maxwell Law",
        "Displacement Current",
        "Define Maxwell's displacement current $I_d$, write the Ampere-Maxwell law, and find $I_d$ inside a charging capacitor.",
        "$I_d = \\epsilon_0\\frac{d\\Phi_E}{dt}$ (in a dielectric $K$: $I_d = K\\epsilon_0\\frac{d\\Phi_E}{dt}$). Ampere-Maxwell Law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\epsilon_0\\frac{d\\Phi_E}{dt}\\right)$. Inside a parallel-plate capacitor gap: $I_d = \\epsilon_0 A\\frac{dE}{dt} = C\\frac{dV}{dt} = I_c$!",
        [
          "Conduction current $I_c$ flows in wires ($I_d = 0$); displacement current $I_d$ flows across the capacitor gap ($I_c = 0$), so $I_c + I_d$ is continuous everywhere!",
          "Displacement current produces a REAL magnetic field inside the capacitor gap: for circular plates of radius $R$, inside ($r \\le R$) $B = \\frac{\\mu_0 I_d r}{2\\pi R^2} \\propto r$, outside ($r > R$) $B = \\frac{\\mu_0 I_d}{2\\pi r}$!",
          "Displacement current is NOT actual charge motion — it is the time-varying electric flux term that symmetrizes Maxwell's equations."
        ],
        {
          formulas: [f("Displacement Current", "I_d = \\epsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}"), f("Ampere-Maxwell", "\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\epsilon_0\\frac{d\\Phi_E}{dt}\\right)"), f("Gap Magnetic Field", "B_{\\text{in}} = \\frac{\\mu_0 I_d r}{2\\pi R^2}")],
          trap: "Saying $B = 0$ inside the air gap of a charging capacitor because no electrons cross the gap — $I_d = I_c$ creates the EXACT same magnetic field as a thick wire!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "High-Yield"]
        }
      ),
      fc(
        "Maxwell's Four Equations & Origin of EM Waves",
        "Maxwell's Equations",
        "List Maxwell's 4 equations and state what type of charge motion radiates electromagnetic waves.",
        "1) $\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q}{\\epsilon_0}$, 2) $\\oint \\vec{B}\\cdot d\\vec{A} = 0$, 3) $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}$, 4) $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + \\epsilon_0\\frac{d\\Phi_E}{dt})$. ONLY ACCELERATING charges radiate EM waves!",
        [
          "Stationary charge $\\to$ static $\\vec{E}$ only (no wave). Uniform-velocity charge $\\to$ steady $\\vec{E}$ and $\\vec{B}$ (no radiation!). Accelerating/oscillating charge $\\to$ radiates EM waves at the oscillation frequency!",
          "EM waves are self-sustaining (changing $\\vec{E}$ generates $\\vec{B}$, changing $\\vec{B}$ generates $\\vec{E}$) and need NO material medium.",
          "An LC oscillator circuit radiates EM waves at $f = \\frac{1}{2\\pi\\sqrt{LC}}$."
        ],
        {
          formulas: [f("Faraday-Maxwell", "\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi_B}{dt}")],
          trap: "Saying a charge moving at constant high speed radiates electromagnetic waves — uniform velocity produces ZERO radiation!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Maxwell", "NCERT"]
        }
      ),
      fc(
        "Speed of EM Waves in Vacuum & Media",
        "Properties of EM Waves",
        "Write the speed of an EM wave in vacuum and in a medium ($\\mu_r, \\epsilon_r$), and give the exact refractive index $n$.",
        "$c = \\frac{1}{\\sqrt{\\mu_0\\epsilon_0}} = 3\\times 10^8\\,\\text{m/s}$; in a medium $v = \\frac{1}{\\sqrt{\\mu\\epsilon}} = \\frac{c}{\\sqrt{\\mu_r\\epsilon_r}}$; refractive index $n = \\frac{c}{v} = \\sqrt{\\mu_r\\epsilon_r}$ (for non-magnetic media $\\mu_r \\approx 1 \\implies n = \\sqrt{\\epsilon_r} = \\sqrt{K}$).",
        [
          "In vacuum, ALL EM waves (radio to gamma rays) travel at the EXACT same speed $c$!",
          "When entering a medium of refractive index $n$: frequency $f$ stays UNCHANGED, while speed $v = c/n$ and wavelength $\\lambda = \\lambda_0/n$ BOTH decrease by factor $n$.",
          "Free-space wave impedance: $Z_0 = \\sqrt{\\frac{\\mu_0}{\\epsilon_0}} = \\frac{E_0}{H_0} \\approx 377\\,\\Omega$."
        ],
        {
          formulas: [f("Vacuum Speed", "c = \\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}"), f("Medium Speed", "v = \\frac{c}{\\sqrt{\\mu_r\\epsilon_r}}"), f("Refractive Index", "n = \\sqrt{\\mu_r\\epsilon_r}")],
          trap: "Forgetting the square root in $n = \\sqrt{\\mu_r\\epsilon_r}$ (writing $n = \\mu_r\\epsilon_r$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "Core"]
        }
      ),
      fc(
        "Transverse Nature, Phase & Direction Rule",
        "Properties of EM Waves",
        "State the exact vector, phase, and magnitude relationships between $\\vec{E}$, $\\vec{B}$, and propagation direction $\\hat{k}$.",
        "Strictly transverse: $\\vec{E} \\perp \\vec{B} \\perp \\hat{k}$, with propagation along $\\hat{k} = \\hat{E}\\times\\hat{B}$ (and $\\vec{B} = \\frac{1}{c}(\\hat{k}\\times\\vec{E})$). $\\vec{E}$ and $\\vec{B}$ oscillate strictly IN PHASE ($\\Delta\\phi = 0$, peak & zero simultaneously!) with $\\frac{E}{B} = \\frac{E_0}{B_0} = \\frac{E_{\\text{rms}}}{B_{\\text{rms}}} = c$ (or $v$ in medium).",
        [
          "Quick check: if $\\vec{E} = E_0\\sin(kz - \\omega t)\\,\\hat{i}$ (propagating along $+\\hat{k}$), then $\\hat{E}\\times\\hat{B} = \\hat{k} \\implies \\hat{i}\\times\\hat{j} = \\hat{k} \\implies \\vec{B} = \\frac{E_0}{c}\\sin(kz - \\omega t)\\,\\hat{j}$!",
          "Watch the wave argument sign carefully: $(kz + \\omega t)$ propagates along $-\\hat{k}$ (NOT $+\\hat{k}$!), which flips the sign of $\\vec{B}$!",
          "Because EM waves are uncharged, they are NEVER deflected by static electric or magnetic fields."
        ],
        {
          formulas: [f("Direction Rule", "\\hat{k} = \\hat{E} \\times \\hat{B}"), f("Field Ratio", "\\frac{E_0}{B_0} = c = \\frac{\\omega}{k}"), f("Vector B", "\\vec{B} = \\frac{1}{c}(\\hat{k}\\times\\vec{E})")],
          trap: "Thinking $\\vec{E}$ and $\\vec{B}$ are $90^\\circ$ out of phase in a traveling EM wave — they are $90^\\circ$ apart in SPACE, but $0^\\circ$ (strictly IN PHASE) in TIME!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "Energy Density, Equipartition & Intensity",
        "Energy & Poynting Vector",
        "Write electric, magnetic, and total average energy densities, plus wave intensity $I$ and Poynting vector $\\vec{S}$.",
        "Instantaneously $u_E = \\frac{1}{2}\\epsilon_0 E^2 = u_B = \\frac{B^2}{2\\mu_0}$ (strictly EQUAL $50\\%$–$50\\%$ split!). Average densities: $\\langle u_E \\rangle = \\langle u_B \\rangle = \\frac{1}{4}\\epsilon_0 E_0^2$, total $\\langle u \\rangle = \\frac{1}{2}\\epsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\epsilon_0 E_{\\text{rms}}^2 = \\frac{B_{\\text{rms}}^2}{\\mu_0}$. Intensity: $I = c\\langle u \\rangle = \\frac{1}{2}\\epsilon_0 c E_0^2 = \\frac{E_0 B_0}{2\\mu_0}$. Poynting vector: $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$.",
        [
          "Check the factor of $1/2$ vs $1$: total $\\langle u \\rangle$ uses $\\frac{1}{2}\\epsilon_0 E_0^2$ with PEAK $E_0$, or $\\epsilon_0 E_{\\text{rms}}^2$ (NO $1/2$!) with RMS $E_{\\text{rms}}$!",
          "For a point isotropic source of power $P$ at distance $r$: $I = \\frac{P}{4\\pi r^2} = \\frac{1}{2}\\epsilon_0 c E_0^2 \\implies E_0 = \\sqrt{\\frac{P}{2\\pi\\epsilon_0 c r^2}}$.",
          "Poynting vector $\\vec{S}$ gives instantaneous energy flow per unit area per unit time ($\\text{W/m}^2$) in the propagation direction."
        ],
        {
          formulas: [f("Average Total Density", "\\langle u \\rangle = \\frac{1}{2}\\epsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\epsilon_0 E_{\\text{rms}}^2"), f("Intensity", "I = \\frac{1}{2}\\epsilon_0 c E_0^2 = \\frac{E_0 B_0}{2\\mu_0}"), f("Poynting Vector", "\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})")],
          trap: "Writing $\\langle u \\rangle = \\frac{1}{4}\\epsilon_0 E_0^2$ (that is ONLY the electric half $\\langle u_E \\rangle$; total average density is $\\frac{1}{2}\\epsilon_0 E_0^2$!) or forgetting $1/2$ when converting $E_{\\text{rms}}$ vs $E_0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Energy", "High-Yield"]
        }
      ),
      fc(
        "Radiation Momentum & Radiation Pressure",
        "Momentum & Pressure",
        "Write momentum $p$, force $F$, and radiation pressure $P_{\\text{rad}}$ for complete absorption, complete reflection, partial reflection ($R$), and oblique incidence ($\\theta$).",
        "Momentum of energy $U$: $p = \\frac{U}{c}$. Normal incidence: Absorbing ($R = 0$) $P_{\\text{rad}} = \\frac{I}{c}, F = \\frac{IA}{c}$; Reflecting ($R = 1$) $P_{\\text{rad}} = \\frac{2I}{c}, F = \\frac{2IA}{c}$; Partial reflectivity $R$: $P_{\\text{rad}} = \\frac{(1 + R)I}{c}$. Oblique incidence at angle $\\theta$ to normal: $P_{\\text{rad}} = \\frac{(1 + R)I\\cos^2\\theta}{c}$!",
        [
          "Why oblique incidence has $\\cos^2\\theta$ (NOT $\\cos\\theta$!): one $\\cos\\theta$ comes from projected beam cross-section ($A\\cos\\theta$), and the second $\\cos\\theta$ comes from the normal component of momentum transfer!",
          "For a parallel beam of intensity $I$ hitting a perfectly absorbing sphere of radius $r$: effective cross-section is $\\pi r^2 \\implies F = \\frac{I(\\pi r^2)}{c}$ (remarkably, a perfectly REFLECTING sphere ALSO experiences the exact same force $F = \\frac{I(\\pi r^2)}{c}$!).",
          "Note $R$ here is reflectivity ($0 \\le R \\le 1$), with absorptivity $a = 1 - R$."
        ],
        {
          formulas: [f("Absorbing vs Reflecting", "P_{\\text{abs}} = \\frac{I}{c},\\quad P_{\\text{ref}} = \\frac{2I}{c}"), f("General Oblique Pressure", "P_{\\text{rad}} = \\frac{(1 + R)I\\cos^2\\theta}{c}")],
          trap: "Using $\\cos\\theta$ instead of $\\cos^2\\theta$ for radiation pressure at oblique incidence, or forgetting the factor of $2$ for a mirror!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radiation Pressure", "PYQ"]
        }
      ),
      fc(
        "EM Spectrum Order & Wavelength Ranges",
        "EM Spectrum",
        "List the 7 regions of the EM spectrum in order of DECREASING wavelength (INCREASING frequency & photon energy) with approximate NCERT boundaries.",
        "Radio ($> 0.1\\,\\text{m}$) $\\to$ Microwave ($0.1\\,\\text{m}$ to $1\\,\\text{mm}$) $\\to$ Infrared ($1\\,\\text{mm}$ to $700\\,\\text{nm}$) $\\to$ Visible ($700\\,\\text{nm}$ Red to $400\\,\\text{nm}$ Violet) $\\to$ UV ($400\\,\\text{nm}$ to $1\\,\\text{nm}$) $\\to$ X-rays ($1\\,\\text{nm}$ to $10^{-3}\\,\\text{nm}$) $\\to$ Gamma rays ($< 10^{-3}\\,\\text{nm}$).",
        [
          "Memory mnemonic (long $\\lambda \\to$ short $\\lambda$): **R**ich **M**en **I**n **V**egas **U**se **X**pensive **G**adgets.",
          "Photon energy $E = hf = \\frac{hc}{\\lambda}$ increases monotonically from Radio (lowest) to Gamma (highest).",
          "X-rays and Gamma rays overlap slightly in wavelength — they are strictly distinguished by their ORIGIN (atomic electrons for X-rays, atomic nucleus for Gamma rays!)."
        ],
        {
          formulas: [f("Visible Window", "\\lambda_{\\text{vis}} \\in [400\\,\\text{nm},\\; 700\\,\\text{nm}]")],
          trap: "Reversing visible ends — RED has the LONGER wavelength ($\\sim 700\\,\\text{nm}$, next to Infrared) and VIOLET has the SHORTER wavelength ($\\sim 400\\,\\text{nm}$, next to UV)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectrum", "NCERT"]
        }
      ),
      fc(
        "EM Spectrum: Radio, Microwave & Infrared",
        "EM Spectrum",
        "Give the production mechanism, detection, and main NCERT uses of Radio waves, Microwaves, and Infrared waves.",
        "Radio: accelerated electrons in aerials/LC circuits (AM $530$–$1710\\,\\text{kHz}$, FM $88$–$108\\,\\text{MHz}$, TV, cellular). Microwaves: Klystron / Magnetron / Gunn diodes (RADAR, aircraft navigation, microwave ovens matching water rotational resonance $\\sim 2.45\\,\\text{GHz}$). Infrared: hot bodies & molecular vibrations (greenhouse effect, TV remotes, thermal imaging, physiotherapy).",
        [
          "Infrared waves are called 'heat waves' because water, $\\text{CO}_2$, and $\\text{NH}_3$ molecules readily absorb IR and increase thermal motion (greenhouse warming!).",
          "Microwaves are chosen for RADAR because their short mm–cm wavelengths form narrow directional beams without excessive diffraction.",
          "AM radio waves bounce off the ionosphere (sky waves), whereas FM/TV/satellite signals penetrate it."
        ],
        {
          formulas: [f("Microwave Oven Freq", "f \\approx 2.45\\,\\text{GHz}")],
          trap: "Confusing Klystron/Magnetron (microwave sources) with Coolidge tube (X-ray source) in NCERT match-the-following questions!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectrum", "PYQ"]
        }
      ),
      fc(
        "EM Spectrum: UV, X-Rays & Gamma Rays",
        "EM Spectrum",
        "Give the production mechanism and key NCERT applications of UV rays, X-rays, and Gamma rays.",
        "UV: inner-shell transitions in very hot bodies, welding arcs, mercury vapor lamps (absorbed by ozone layer & ordinary glass; LASIK eye surgery, water sterilization, burglar alarms). X-rays: fast electrons decelerated at heavy metal target (Coolidge tube — medical radiography, crystal structure/diffraction). Gamma: radioactive nuclear decay (cancer radiotherapy, food sterilization).",
        [
          "Welders wear special glass goggles because ordinary glass strongly absorbs harmful UV radiation!",
          "UV radiation causes melanin tanning and ozone formation in the stratosphere.",
          "Match-the-following favorite: LASIK $\\to$ UV; RADAR $\\to$ Microwaves; Greenhouse $\\to$ Infrared; Cancer therapy $\\to$ Gamma / X-rays."
        ],
        {
          formulas: [f("Photon Energy", "E = hf = \\frac{hc}{\\lambda}")],
          trap: "Mixing up LASIK eye surgery (uses short-pulse UV lasers!) with Infrared or X-rays in NCERT JEE Main MCQs!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectrum", "NCERT"]
        }
      ),
      fc(
        "Optical Vector & Force on a Charge by EM Wave",
        "Properties of EM Waves",
        "Why is $\\vec{E}$ (not $\\vec{B}$) called the 'light vector', and what is the ratio of magnetic to electric force on a charge moving at speed $v$?",
        "$\\frac{F_m}{F_e} = \\frac{qvB}{qE} = \\frac{v}{c} \\ll 1$ for non-relativistic electrons in atoms! Thus optical effects (vision, photoemission, polarization) are overwhelmingly driven by $\\vec{E}$, even though $\\vec{E}$ and $\\vec{B}$ carry EQUAL energy densities ($u_E = u_B$)!",
        [
          "Crucial subtle distinction: $u_E = u_B$ (EQUAL energy!), yet $F_m = \\frac{v}{c} F_e \\ll F_e$ (electric force dominates!).",
          "Even though $F_m$ is tiny, $q(\\vec{v}\\times\\vec{B})$ on oscillating electrons points strictly along $\\hat{k}$ and is the exact microscopic origin of RADIATION PRESSURE!",
          "The plane of polarization is defined by the oscillation direction of the $\\vec{E}$ vector."
        ],
        {
          formulas: [f("Force Ratio", "\\frac{F_m}{F_e} = \\frac{v}{c}"), f("Energy Equality", "u_E = u_B")],
          trap: "Assuming $u_E \\gg u_B$ just because $E_0 = c B_0$ numerically — numerically $E_0$ is $3\\times 10^8\\times$ bigger in SI units, yet $\\frac{1}{2}\\epsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$ identically!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "Trap"]
        }
      ),
      fc(
        "Extracting Wave Parameters from an EM Equation",
        "Problem Solving",
        "Given $\\vec{E} = E_0\\sin(kx + \\omega t)\\,\\hat{j}$ (or a tilted wave vector $\\vec{k}\\cdot\\vec{r} - \\omega t$), how do you read off $\\lambda, f, v, \\hat{k}$, and $\\vec{B}$?",
        "From $\\vec{k}\\cdot\\vec{r} - \\omega t$: propagation unit vector is $\\hat{k} = \\frac{\\vec{k}}{|\\vec{k}|}$, $\\lambda = \\frac{2\\pi}{|\\vec{k}|}$, $f = \\frac{\\omega}{2\\pi}$, speed $v = \\frac{\\omega}{|\\vec{k}|}$, and $\\vec{B} = \\frac{1}{v}(\\hat{k}\\times\\vec{E})$. For $\\sin(kx + \\omega t)$, propagation is $-\\hat{i}$, so $\\hat{B} = (-\\hat{i})\\times\\hat{j} = -\\hat{k}$!",
        [
          "Always verify transversality: $\\vec{k}\\cdot\\vec{E} = 0$, $\\vec{k}\\cdot\\vec{B} = 0$, and $\\vec{E}\\cdot\\vec{B} = 0$.",
          "If $v = \\frac{\\omega}{|\\vec{k}|} < c$, the wave is inside a medium of refractive index $n = \\frac{c}{v}$ — use $B_0 = \\frac{E_0}{v}$ (NOT $\\frac{E_0}{c}$!)!",
          "Watch units of $k$ and $\\omega$ carefully (e.g. $x$ in cm or $\\omega$ containing $\\pi$)."
        ],
        {
          formulas: [f("Wave Vector", "|\\vec{k}| = \\frac{2\\pi}{\\lambda},\\quad v = \\frac{\\omega}{|\\vec{k}|}"), f("Medium B Amplitude", "B_0 = \\frac{E_0}{v} = \\frac{n E_0}{c}")],
          trap: "Using $B_0 = E_0 / c$ instead of $B_0 = E_0 / v$ when $\\omega/k < c$ indicates the wave is traveling inside a dielectric medium!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["PYQ", "Trap"]
        }
      )
    ],
    notes: [
      note(
        "Displacement Current & Maxwell's Equations",
        [
          "Displacement current $I_d = \\epsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}$; inside a charging capacitor gap, $I_d = I_c$ and creates magnetic field $B_{\\text{in}} = \\frac{\\mu_0 I_d r}{2\\pi R^2}$.",
          "Ampere-Maxwell law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + \\epsilon_0\\frac{d\\Phi_E}{dt})$.",
          "EM waves are radiated ONLY by accelerating/oscillating charges (stationary or constant-velocity charges do NOT radiate).",
          "Speed: $c = \\frac{1}{\\sqrt{\\mu_0\\epsilon_0}} = 3\\times 10^8\\,\\text{m/s}$; in medium $v = \\frac{c}{\\sqrt{\\mu_r\\epsilon_r}}$ ($n = \\sqrt{\\mu_r\\epsilon_r}$)."
        ],
        {
          highYield: true,
          values: [v("Capacitor Gap", "I_d = I_c, B_in ~ r"), v("Medium Refractive Index", "n = sqrt(mu_r * eps_r)")],
          formulas: [f("Displacement Current", "I_d = \\epsilon_0\\frac{d\\Phi_E}{dt}"), f("Speed", "c = \\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}")]
        }
      ),
      note(
        "Transverse Wave Properties & Vector Extraction",
        [
          "$\\vec{E} \\perp \\vec{B} \\perp \\hat{k}$; propagation $\\hat{k} = \\hat{E}\\times\\hat{B}$; $\\vec{B} = \\frac{1}{v}(\\hat{k}\\times\\vec{E})$.",
          "$\\vec{E}$ and $\\vec{B}$ oscillate strictly IN PHASE ($\\Delta\\phi = 0$) with $E_0 / B_0 = v$ ($= c$ in vacuum).",
          "General plane wave $\\vec{k}\\cdot\\vec{r} - \\omega t$: $\\lambda = 2\\pi/|\\vec{k}|$, $f = \\omega/(2\\pi)$, $v = \\omega/|\\vec{k}|$.",
          "Optical effects are driven by $\\vec{E}$ because $F_m / F_e = v/c \\ll 1$, even though $u_E = u_B$."
        ],
        {
          highYield: true,
          values: [v("Phase Diff (E vs B)", "0 (in phase!)"), v("E / B in Medium", "v = c / n")],
          formulas: [f("Direction", "\\hat{k} = \\hat{E}\\times\\hat{B}"), f("Vector B", "\\vec{B} = \\frac{1}{v}(\\hat{k}\\times\\vec{E})")]
        }
      ),
      note(
        "Energy Density, Intensity & Radiation Pressure",
        [
          "Equal energy split: $u_E = u_B$ instantaneously; total average density $\\langle u \\rangle = \\frac{1}{2}\\epsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0} = \\epsilon_0 E_{\\text{rms}}^2$.",
          "Poynting vector $\\vec{S} = \\frac{1}{\\mu_0}(\\vec{E}\\times\\vec{B})$; Intensity $I = c\\langle u \\rangle = \\frac{1}{2}\\epsilon_0 c E_0^2 = \\frac{E_0 B_0}{2\\mu_0}$.",
          "Momentum $p = U/c$; radiation pressure at normal incidence: absorbing $I/c$, reflecting $2I/c$, partial reflectivity $R$: $\\frac{(1+R)I}{c}$.",
          "Oblique incidence at angle $\\theta$ to normal: $P_{\\text{rad}} = \\frac{(1+R)I\\cos^2\\theta}{c}$."
        ],
        {
          highYield: true,
          values: [v("Energy Split", "50% Electric, 50% Magnetic"), v("Oblique Pressure Factor", "cos^2(theta)")],
          formulas: [f("Intensity", "I = \\frac{1}{2}\\epsilon_0 c E_0^2 = \\frac{E_0 B_0}{2\\mu_0}"), f("Radiation Pressure", "P_{\\text{rad}} = \\frac{(1+R)I\\cos^2\\theta}{c}")]
        }
      ),
      note(
        "Electromagnetic Spectrum (Sources & Uses)",
        [
          "Increasing frequency: Radio ($>0.1\\,\\text{m}$) $\\to$ Microwave ($0.1\\,\\text{m}$–$1\\,\\text{mm}$) $\\to$ IR ($1\\,\\text{mm}$–$700\\,\\text{nm}$) $\\to$ Visible ($700$–$400\\,\\text{nm}$) $\\to$ UV ($400$–$1\\,\\text{nm}$) $\\to$ X-rays ($1$–$10^{-3}\\,\\text{nm}$) $\\to$ Gamma ($<10^{-3}\\,\\text{nm}$).",
          "Microwaves (Klystron/Magnetron): RADAR, microwave ovens ($2.45\\,\\text{GHz}$ water resonance).",
          "Infrared (hot bodies): greenhouse effect, remote switches, thermal night-vision.",
          "UV (arcs/hot bodies, blocked by glass & ozone): LASIK eye surgery, water sterilization.",
          "X-rays (Coolidge tube/inner electrons): medical imaging, crystallography; Gamma (nuclear decay): cancer therapy."
        ],
        {
          highYield: true,
          values: [v("Visible Range", "400 nm (Violet) to 700 nm (Red)"), v("LASIK / RADAR", "UV / Microwaves")],
          formulas: [f("Photon Energy", "E = hf = \\frac{hc}{\\lambda}")]
        }
      )
    ],
    mindMap: [
      branch("Maxwell & Displacement I", "Equations & wave speed", [
        ["Displacement Current", "I_d = eps_0 dPhi_E/dt = I_c in capacitor gap", "I_d = \\epsilon_0\\frac{d\\Phi_E}{dt}", true],
        ["Speed & Index", "Only accelerating charges radiate; n = sqrt(mu_r eps_r)", "c = \\frac{1}{\\sqrt{\\mu_0\\epsilon_0}}", true]
      ]),
      branch("Wave Structure", "Transverse, in-phase & vector rules", [
        ["Direction & Phase", "E perp B perp k; IN PHASE; E0/B0 = v", "\\hat{k} = \\hat{E}\\times\\hat{B}", true],
        ["Light Vector", "F_m/F_e = v/c << 1 yet u_E = u_B", "\\vec{B} = \\frac{1}{v}(\\hat{k}\\times\\vec{E})", false]
      ]),
      branch("Energy & Pressure", "Poynting vector & radiation force", [
        ["Energy & Intensity", "<u> = (1/2) eps_0 E0^2 = eps_0 E_rms^2", "I = \\frac{1}{2}\\epsilon_0 c E_0^2", true],
        ["Radiation Pressure", "Absorb I/c, reflect 2I/c, oblique cos^2(theta)", "P_{\\text{rad}} = \\frac{(1+R)I\\cos^2\\theta}{c}", true]
      ]),
      branch("EM Spectrum", "7 bands, sources & NCERT uses", [
        ["Order & Ranges", "Radio -> Micro -> IR -> Vis (700-400nm) -> UV -> X -> Gamma", "E = \\frac{hc}{\\lambda}", true],
        ["Key Applications", "RADAR (Micro), Greenhouse (IR), LASIK (UV), Nuclear (Gamma)", "", true]
      ])
    ]
  }
];

export default PACK;