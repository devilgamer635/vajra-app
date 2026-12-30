import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "mechanical-properties-of-fluids",
    overview: "Hydrostatics, accelerating/rotating fluids, buoyancy, continuity, Bernoulli's theorem, efflux, Venturimeter, viscosity, Stokes' law, Poiseuille's flow, surface tension, excess pressure, and capillarity.",
    flashcards: [
      fc(
        "Hydrostatic Pressure & Pascal's Law",
        "Fluid Statics",
        "Write the hydrostatic pressure law, Pascal's law, and the hydraulic lift mechanical advantage.",
        "$P = P_0 + \\rho g h$ (depends only on depth $h$, NOT on vessel shape — hydrostatic paradox); Pascal's law transmits excess pressure equally everywhere: $\\frac{F_1}{A_1} = \\frac{F_2}{A_2}$ with $F_1 d_1 = F_2 d_2$.",
        [
          "Gauge pressure $= P - P_0 = \\rho g h$; Absolute pressure $= P_0 + \\rho g h$ ($1\\,\\text{atm} = 1.013 \\times 10^5\\,\\text{Pa} = 76\\,\\text{cm Hg}$).",
          "At the same horizontal level inside a SINGLE continuous static liquid, pressure is identical everywhere.",
          "Hydrostatic force on a vertical rectangular dam wall (width $b$, water depth $H$): $F = \\frac{1}{2}\\rho g H^2 b$, acting at height $\\frac{H}{3}$ from the bottom (center of pressure)."
        ],
        {
          formulas: [f("Hydrostatic Pressure", "P = P_0 + \\rho g h"), f("Dam Wall Force", "F = \\frac{1}{2}\\rho g H^2 b"), f("Hydraulic Lift", "\\frac{F_2}{F_1} = \\frac{A_2}{A_1}")],
          trap: "Placing the center of pressure on a vertical dam wall at $H/2$ instead of $H/3$ from the base (pressure increases linearly with depth!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Statics", "Formula"]
        }
      ),
      fc(
        "Accelerating & Rotating Fluids",
        "Fluid Statics",
        "Give the free-surface shape and pressure difference for a liquid under horizontal acceleration $a$, vertical acceleration $a$, and rotation $\\omega$.",
        "Horizontal $a$: free surface tilts at $\\tan\\theta = \\frac{a}{g}$, $\\Delta P = \\rho a L$ across length $L$. Vertical $a$: $P = P_0 + \\rho(g \\pm a)h$. Rotating cylinder ($\\omega$): parabolic surface $y = \\frac{\\omega^2 r^2}{2g}$ and $\\Delta P = \\frac{1}{2}\\rho\\omega^2 r^2$.",
        [
          "Equipotential (isobaric) surfaces are ALWAYS perpendicular to the effective gravity vector $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}$.",
          "For a U-tube of arm spacing $L$ accelerating horizontally at $a$: height difference between arms is $\\Delta h = \\frac{aL}{g}$.",
          "In a spinning open cylinder of radius $R$, center drops by $\\frac{\\omega^2 R^2}{4g}$ and rim rises by $\\frac{\\omega^2 R^2}{4g}$ (total difference $\\frac{\\omega^2 R^2}{2g}$) before spilling."
        ],
        {
          formulas: [f("Horizontal Tilt", "\\tan\\theta = \\frac{a}{g}"), f("Rotating Parabola", "y = \\frac{\\omega^2 r^2}{2g}"), f("Radial Pressure", "P(r) = P_c + \\frac{1}{2}\\rho\\omega^2 r^2")],
          trap: "Assuming the liquid level at the center stays fixed when a cylinder spins — it drops by half the total height difference until spilling starts!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Statics", "JEE Main"]
        }
      ),
      fc(
        "Archimedes' Principle & Floating Conditions",
        "Buoyancy",
        "Write buoyant force $F_B$, apparent weight, submerged fraction, and effect of an accelerating lift on floating depth.",
        "$F_B = \\rho_L V_{\\text{sub}} g$; apparent weight $W_{\\text{app}} = W\\left(1 - \\frac{\\rho_L}{\\rho_B}\\right)$; floating fraction $\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_B}{\\rho_L}$. In an accelerating lift ($a \\ne -g$), $F_B = \\rho_L V_{\\text{sub}}(g \\pm a)$, so submerged fraction stays UNCHANGED!",
        [
          "In free fall ($a = g$ downward): $g_{\\text{eff}} = 0 \\implies F_B = 0$ (no pressure gradient, no buoyancy!).",
          "If a body of density $\\rho_B$ floats at the interface of two immiscible liquids ($\\rho_1 < \\rho_B < \\rho_2$): fraction in denser liquid $= \\frac{\\rho_B - \\rho_1}{\\rho_2 - \\rho_1}$.",
          "Buoyant force acts vertically upward through the center of buoyancy (centroid of the displaced fluid volume)."
        ],
        {
          formulas: [f("Buoyant Force", "F_B = \\rho_L V_{\\text{sub}} g_{\\text{eff}}"), f("Floating Fraction", "\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_B}{\\rho_L}"), f("Two-Liquid Interface", "f_2 = \\frac{\\rho_B - \\rho_1}{\\rho_2 - \\rho_1}")],
          trap: "Thinking a floating block sinks deeper when the lift accelerates upward ($g_{\\text{eff}}$ cancels from both weight and buoyancy!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Buoyancy", "Trap"]
        }
      ),
      fc(
        "Ice Melting & Boat-Stone Level Rules",
        "Buoyancy Puzzles",
        "How does the liquid level change when floating ice melts (pure, with stone, in brine, in oil) or when a stone is dropped from a boat?",
        "Pure ice in water: UNCHANGED. Ice with heavy stone/lead in water: FALLS. Ice in denser saltwater: RISES. Ice in lighter oil: FALLS. Stone dropped from boat into pond: FALLS.",
        [
          "Key logic: compare volume displaced while floating ($V_1 = m/\\rho_L$) vs volume occupied after sinking/melting ($V_2 = m/\\rho_{\\text{final}}$).",
          "For a stone ($\\rho_s > \\rho_w$) in a boat, floating displaces $m/\\rho_w$ while sunken stone displaces smaller $m/\\rho_s \\implies$ level falls.",
          "For a cork/wood block ($\\rho_c < \\rho_w$) tossed from a boat into water, it still floats, so level stays UNCHANGED!"
        ],
        {
          formulas: [f("Level Comparison", "\\Delta V = V_{\\text{after}} - V_{\\text{before}} = \\frac{m}{\\rho_{\\text{final}}} - \\frac{m}{\\rho_L}")],
          trap: "Saying water level rises when pure ice melts in water, or saying saltwater level stays unchanged when fresh ice melts in brine!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Buoyancy", "PYQ"]
        }
      ),
      fc(
        "Equation of Continuity & Bernoulli's Theorem",
        "Fluid Dynamics",
        "State the continuity equation, Bernoulli's equation, and the 4 strict assumptions behind Bernoulli's theorem.",
        "$A_1 v_1 = A_2 v_2$ (mass conservation for incompressible fluid); $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$ (energy conservation per unit volume). Assumptions: steady (streamline), incompressible, non-viscous (ideal), and irrotational flow.",
        [
          "Head form: $\\frac{P}{\\rho g} + \\frac{v^2}{2g} + h = \\text{const}$ (pressure head + velocity head + elevation head).",
          "Along a horizontal streamline ($h = \\text{const}$): higher speed $\\Rightarrow$ lower static pressure (explains roof blow-off, atomizer, Magnus spin curve).",
          "Bernoulli's equation applies along a SINGLE streamline (or everywhere if flow is irrotational)."
        ],
        {
          formulas: [f("Continuity", "A_1 v_1 = A_2 v_2"), f("Bernoulli", "P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}")],
          trap: "Applying Bernoulli's equation to viscous Poiseuille pipe flow where mechanical energy is dissipated as heat!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Torricelli's Law, Range & Emptying Time",
        "Efflux",
        "For an orifice (area $a$) at depth $h$ in a tank (area $A$, total height $H$), find efflux speed $v$, range $R$, thrust $F$, and emptying time.",
        "Small hole ($a \\ll A$): $v = \\sqrt{2gh}$, range $R = 2\\sqrt{h(H - h)}$ (max $R_{\\max} = H$ at $h = H/2$), reaction thrust $F = \\rho a v^2 = 2\\rho g a h$, and time to empty from $H_1$ to $H_2$: $t = \\frac{A}{a}\\sqrt{\\frac{2}{g}}(\\sqrt{H_1} - \\sqrt{H_2})$.",
        [
          "If hole area $a$ is NOT negligible compared to $A$: $v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}$.",
          "Two holes at depths $h$ and $H - h$ produce the EXACT same horizontal range $R$.",
          "Time to empty the TOP half vs BOTTOM half of a tank: $t_{\\text{top}}/t_{\\text{bot}} = (\\sqrt{2} - 1) : 1 \\approx 0.414$ (bottom half takes longer because pressure head is smaller!)."
        ],
        {
          formulas: [f("Exact Efflux", "v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}"), f("Range", "R = 2\\sqrt{h(H - h)}"), f("Reaction Force", "F = \\rho a v^2 = 2\\rho g a h"), f("Emptying Time", "t = \\frac{A}{a}\\sqrt{\\frac{2}{g}}(\\sqrt{H_1} - \\sqrt{H_2})")],
          trap: "Writing jet reaction force as $\\rho g a h$ (hydrostatic force on a closed plug) instead of $2\\rho g a h$ (dynamic momentum efflux $\\rho a v^2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Efflux", "High-Yield"]
        }
      ),
      fc(
        "Venturimeter & Pitot Tube",
        "Fluid Dynamics Applications",
        "Write the volume flow rate $Q$ for a Venturimeter (areas $A_1, A_2$, pressure head difference $h$) and Pitot tube speed.",
        "Venturimeter: $Q = A_1 v_1 = A_1 A_2\\sqrt{\\frac{2gh}{A_1^2 - A_2^2}}$ (with manometer fluid $\\rho_m$: replace $h$ by $h\\left(\\frac{\\rho_m}{\\rho} - 1\\right)$). Pitot tube: $v = \\sqrt{2gh}$.",
        [
          "At the narrow throat ($A_2 < A_1$), speed is higher so static pressure $P_2 < P_1$ ($P_1 - P_2 = \\rho g h$).",
          "A Pitot tube measures stagnation pressure $P_{\\text{stag}} = P + \\frac{1}{2}\\rho v^2$ to read flow speed directly.",
          "Both devices rely directly on Bernoulli's theorem + continuity."
        ],
        {
          formulas: [f("Venturimeter Flow", "Q = A_1 A_2\\sqrt{\\frac{2gh}{A_1^2 - A_2^2}}"), f("Manometer Head", "h_{\\text{eff}} = h\\left(\\frac{\\rho_m}{\\rho} - 1\\right)")],
          trap: "Forgetting the $(\\rho_m/\\rho - 1)$ density factor when a mercury U-tube manometer is attached to a water Venturimeter!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Bernoulli", "Formula"]
        }
      ),
      fc(
        "Newton's Law of Viscosity & Temperature Effect",
        "Viscosity",
        "State Newton's law of viscosity, SI/CGS units of $\\eta$, and how temperature affects $\\eta$ of liquids vs gases.",
        "$F = -\\eta A\\frac{dv}{dy}$; SI unit $= \\text{Pa}\\cdot\\text{s} = \\text{N}\\cdot\\text{s/m}^2 = 10\\,\\text{poise}$ ($[\\eta] = [ML^{-1}T^{-1}]$). As $T$ increases, liquid viscosity DECREASES (weaker cohesion) while gas viscosity INCREASES ($\\eta_{\\text{gas}} \\propto \\sqrt{T}$, faster molecular momentum transfer).",
        [
          "Viscosity is fluid friction opposing relative motion between adjacent fluid layers.",
          "Pressure effect: viscosity of liquids generally increases with pressure (water is an exception at moderate pressures); viscosity of ideal gases is nearly independent of pressure.",
          "Velocity gradient $\\frac{dv}{dy}$ has dimensions $[T^{-1}]$."
        ],
        {
          formulas: [f("Viscous Drag", "F = -\\eta A\\frac{dv}{dy}"), f("Unit Conversion", "1\\,\\text{Pa}\\cdot\\text{s} = 10\\,\\text{poise}")],
          trap: "Thinking heating a gas reduces its viscosity like oil — gas viscosity INCREASES with temperature!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Viscosity", "Concept"]
        }
      ),
      fc(
        "Stokes' Law & Terminal Velocity",
        "Viscosity",
        "Write Stokes' viscous drag force, terminal velocity $v_T$ of a sphere, and scaling when $n$ identical drops coalesce.",
        "$F_v = 6\\pi\\eta r v$; $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$. If $n$ identical drops (each with $v_T$) merge into one big drop, $R = n^{1/3}r \\implies v_T' = n^{2/3}v_T$.",
        [
          "At terminal velocity: $F_v + F_B = mg$ (net acceleration $= 0$); if $\\rho < \\sigma$ (air bubble in water), $v_T$ is UPWARD.",
          "Velocity rises exponentially toward $v_T$: $v(t) = v_T(1 - e^{-t/\\tau})$, so $a$ starts at $g(1 - \\sigma/\\rho)$ and decays to $0$.",
          "Rate of viscous heat generation at terminal velocity: $P = F_v v_T = 6\\pi\\eta r v_T^2 \\propto r^5$!"
        ],
        {
          formulas: [f("Stokes' Drag", "F_v = 6\\pi\\eta r v"), f("Terminal Speed", "v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}"), f("Coalesced Drops", "v_T' = n^{2/3}v_T")],
          trap: "Forgetting the buoyancy density subtraction $(\\rho - \\sigma)$ or writing $v_T' = n^{1/3}v_T$ instead of $n^{2/3}v_T$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Viscosity", "High-Yield"]
        }
      ),
      fc(
        "Poiseuille's Law & Reynolds Number",
        "Viscous Pipe Flow",
        "State Poiseuille's flow rate, fluid resistance analogy, and Reynolds number criteria for laminar vs turbulent flow.",
        "$Q = \\frac{\\pi \\Delta P r^4}{8\\eta L} = \\frac{\\Delta P}{R_f}$ with $R_f = \\frac{8\\eta L}{\\pi r^4}$ (series $R_f = R_1 + R_2$; parallel $\\frac{1}{R_f} = \\frac{1}{R_1} + \\frac{1}{R_2}$). Reynolds number $Re = \\frac{\\rho v D}{\\eta}$: laminar $< 1000$, transitional $1000$–$2000$, turbulent $> 2000$.",
        [
          "Because $Q \\propto r^4$, halving a pipe's radius cuts flow rate by a factor of $16$!",
          "Velocity profile across a laminar pipe is parabolic: $v(r) = v_{\\max}\\left(1 - \\frac{r^2}{R^2}\\right)$, with $v_{\\text{avg}} = \\frac{v_{\\max}}{2}$.",
          "Reynolds number represents the dimensionless ratio of inertial force to viscous force."
        ],
        {
          formulas: [f("Poiseuille Flow", "Q = \\frac{\\pi \\Delta P r^4}{8\\eta L}"), f("Reynolds Number", "Re = \\frac{\\rho v D}{\\eta}")],
          trap: "Using $r^2$ instead of $r^4$ when scaling laminar pipe flow rate with radius!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Viscosity", "Formula"]
        }
      ),
      fc(
        "Surface Tension & Surface Energy",
        "Surface Tension",
        "Define surface tension $T$, relate it to surface energy, and give the work for splitting or merging liquid drops.",
        "$T = \\frac{F}{L} = \\frac{\\Delta U}{\\Delta A}$ ($\\text{N/m} = \\text{J/m}^2$). Splitting 1 drop ($R$) into $n$ identical drops ($r = R/n^{1/3}$): $W = 4\\pi R^2 T(n^{1/3} - 1)$. Merging $n$ drops into 1 releases heat causing $\\Delta T = \\frac{3T}{\\rho s}\\left(\\frac{1}{r} - \\frac{1}{R}\\right)$.",
        [
          "CRITICAL: A soap film in air has TWO free surfaces, so $F = 2TL$ and $W = 2T\\Delta A$; a liquid drop in air has ONE free surface ($W = T\\Delta A$).",
          "Work to blow a soap bubble from radius $R_1$ to $R_2$: $W = 8\\pi T(R_2^2 - R_1^2)$ (factor $8\\pi = 2 \\times 4\\pi$!).",
          "Surface tension DECREASES with rising temperature (vanishes at critical temperature $T_c$) and drops sharply with soap/detergent surfactants."
        ],
        {
          formulas: [f("Drop Split Work", "W = 4\\pi R^2 T(n^{1/3} - 1)"), f("Soap Bubble Blow Work", "W = 8\\pi T(R_2^2 - R_1^2)"), f("Coalescence Temp Rise", "\\Delta T = \\frac{3T}{\\rho s}\\left(\\frac{1}{r} - \\frac{1}{R}\\right)")],
          trap: "Using $4\\pi R^2 T$ instead of $8\\pi R^2 T$ for a soap bubble in air (missing its two surfaces!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Surface Tension", "Trap"]
        }
      ),
      fc(
        "Excess Pressure in Drops & Bubbles",
        "Surface Tension",
        "State excess pressure $\\Delta P$ inside a liquid drop, air bubble in liquid, soap bubble in air, and general curved surface.",
        "General surface (principal radii $R_1, R_2$): $\\Delta P = T\\left(\\frac{1}{R_1} + \\frac{1}{R_2}\\right)$. Liquid drop or air bubble in liquid: $\\Delta P = \\frac{2T}{R}$. Soap bubble in air: $\\Delta P = \\frac{4T}{R}$.",
        [
          "Pressure is ALWAYS greater on the CONCAVE side of a curved liquid meniscus.",
          "Inside an air bubble at depth $h$ in a liquid: $P_{\\text{in}} = P_0 + \\rho g h + \\frac{2T}{R}$ (only ONE air-liquid interface, so $\\frac{2T}{R}$, NOT $\\frac{4T}{R}$!).",
          "When two soap bubbles ($R_1 < R_2$) are connected by a tube, air flows from the SMALLER bubble (higher pressure $\\frac{4T}{R_1}$) to the LARGER bubble — the small one shrinks and the big one grows!"
        ],
        {
          formulas: [f("Drop / Air Bubble", "\\Delta P = \\frac{2T}{R}"), f("Soap Bubble", "\\Delta P = \\frac{4T}{R}"), f("Water Film Between Plates", "F = \\frac{2TA}{d}")],
          trap: "Using $\\frac{4T}{R}$ for an air bubble submerged inside water (it has only ONE surface, so $\\Delta P = \\frac{2T}{R}$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Surface Tension", "High-Yield"]
        }
      ),
      fc(
        "Coalescing & Touching Soap Bubbles",
        "Surface Tension",
        "Give the resulting radius when two soap bubbles ($R_1, R_2$) coalesce isothermally in vacuum vs air, and their common interface radius when touching.",
        "In vacuum (isothermal): $R = \\sqrt{R_1^2 + R_2^2}$. In air ($P_0$, isothermal): $P_0(R^3 - R_1^3 - R_2^3) + 4T(R^2 - R_1^2 - R_2^2) = 0$. Touching bubbles common wall curvature: $R_c = \\frac{R_1 R_2}{|R_2 - R_1|}$ (concave toward the SMALLER bubble).",
        [
          "Vacuum derivation: $n_1 + n_2 = n \\implies \\left(\\frac{4T}{R_1}\\right)R_1^3 + \\left(\\frac{4T}{R_2}\\right)R_2^3 = \\left(\\frac{4T}{R}\\right)R^3 \\implies R^2 = R_1^2 + R_2^2$.",
          "Common wall derivation: $\\frac{4T}{R_c} = \\frac{4T}{R_1} - \\frac{4T}{R_2} \\implies \\frac{1}{R_c} = \\frac{1}{R_1} - \\frac{1}{R_2}$.",
          "For two equal bubbles ($R_1 = R_2$) touching, the common interface is a FLAT plane ($R_c = \\infty$)."
        ],
        {
          formulas: [f("Vacuum Merge", "R = \\sqrt{R_1^2 + R_2^2}"), f("Common Interface", "R_c = \\frac{R_1 R_2}{|R_2 - R_1|}")],
          trap: "Using $R = (R_1^3 + R_2^3)^{1/3}$ for soap bubbles in vacuum (that holds for incompressible liquid DROPS, NOT compressible gas bubbles!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Main", "Trap"]
        }
      ),
      fc(
        "Angle of Contact & Capillarity (Jurin's Law)",
        "Capillarity",
        "Relate angle of contact $\\theta$ to wetting, write Jurin's capillary rise formula, and state what happens if the tube is too short.",
        "Adhesion $>$ Cohesion: $\\theta < 90^\\circ$ (concave meniscus, wets glass, liquid rises). Cohesion $>$ Adhesion: $\\theta > 90^\\circ$ (convex meniscus, e.g. Hg-glass $\\theta \\approx 135^\\circ$, liquid depresses). Capillary rise: $h = \\frac{2T\\cos\\theta}{\\rho g r} = \\frac{2T}{\\rho g R_m}$.",
        [
          "Insufficient tube length ($h' < h$): liquid NEVER overflows like a fountain! Instead it stops at the top and flattens its meniscus ($\\theta'$ increases, $R'$ increases) so that $h' R' = h R = \\frac{2T}{\\rho g}$.",
          "Between two parallel vertical glass plates separated by $d$: $h = \\frac{2T\\cos\\theta}{\\rho g d}$.",
          "In a tilted capillary at angle $\\alpha$ to vertical, vertical height $h$ stays SAME while wetted column length increases to $L = \\frac{h}{\\cos\\alpha}$."
        ],
        {
          formulas: [f("Jurin's Law", "h = \\frac{2T\\cos\\theta}{\\rho g r}"), f("Short Tube Rule", "h' R' = h R = \\frac{2T}{\\rho g}"), f("Tilted Tube Length", "L = \\frac{h}{\\cos\\alpha}")],
          trap: "Thinking water fountains out the top of a capillary tube shorter than $h$, or thinking vertical rise $h$ changes when the tube is tilted!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Capillarity", "PYQ"]
        }
      ),
      fc(
        "Capillary in Free Fall & Force on Wetted Plate",
        "Capillarity Applications",
        "What happens to a capillary tube in zero gravity (satellite), and what force pulls two glass plates stuck with a thin water film?",
        "In zero gravity ($g_{\\text{eff}} = 0$), liquid rises to fill the ENTIRE tube length (no overflow). For two plates of wetted area $A$ separated by film thickness $d$: pulling force $F = \\frac{2TA}{d}$ (if $\\theta = 0^\\circ$; general $\\frac{2TA\\cos\\theta}{d}$).",
        [
          "Force formula derivation: meniscus radius $R = \\frac{d}{2\\cos\\theta}$, pressure drop inside film $= \\frac{T}{R} = \\frac{2T\\cos\\theta}{d}$ (cylindrical meniscus: $R_2 = \\infty$!), so $F = \\Delta P \\cdot A = \\frac{2TA\\cos\\theta}{d}$.",
          "In a lift accelerating upward at $a$, capillary rise shrinks to $h' = \\frac{2T\\cos\\theta}{\\rho(g + a)r}$.",
          "Adding detergent lowers $T$, while soluble impurities like NaCl slightly increase $T$ of water."
        ],
        {
          formulas: [f("Two-Plate Force", "F = \\frac{2TA\\cos\\theta}{d}"), f("Lift Capillary", "h' = \\frac{2T\\cos\\theta}{\\rho(g \\pm a)r}")],
          trap: "Using $\\Delta P = \\frac{2T}{R}$ for the cylindrical meniscus between two plates instead of $\\frac{T}{R}$ (giving $4TA/d$, wrong by a factor of 2!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Capillarity", "JEE Main"]
        }
      )
    ],
    notes: [
      note(
        "Fluid Statics, Accelerating & Rotating Liquids",
        [
          "Hydrostatic pressure $P = P_0 + \\rho g h$ depends only on vertical depth $h$, not container shape.",
          "Pascal's law: hydraulic lift multiplies force by $A_2/A_1$ while conserving work ($F_1 d_1 = F_2 d_2$).",
          "Vertical dam wall (width $b$, height $H$): total force $F = \\frac{1}{2}\\rho g H^2 b$ applied at $H/3$ above the base.",
          "Horizontal acceleration $a$: free surface tilts at $\\tan\\theta = a/g$, horizontal pressure difference $= \\rho a L$, U-tube arm difference $\\Delta h = aL/g$.",
          "Rotating cylinder ($\\omega$): parabolic free surface $y = \\frac{\\omega^2 r^2}{2g}$, radial pressure $P(r) = P_c + \\frac{1}{2}\\rho\\omega^2 r^2$."
        ],
        {
          highYield: true,
          values: [v("1 atm", "1.013 x 10^5 Pa = 76 cm Hg"), v("Dam Center of Pressure", "H/3 from bottom")],
          formulas: [f("Tilt Angle", "\\tan\\theta = \\frac{a}{g}"), f("Spinning Surface", "y = \\frac{\\omega^2 r^2}{2g}")]
        }
      ),
      note(
        "Archimedes' Principle & Floating Puzzles",
        [
          "Buoyant force $F_B = \\rho_L V_{\\text{sub}} g_{\\text{eff}}$; apparent weight $W_{\\text{app}} = W(1 - \\rho_L/\\rho_B)$.",
          "Floating fraction $V_{\\text{sub}}/V = \\rho_B/\\rho_L$ is unchanged in an accelerating lift (until free fall $g_{\\text{eff}} = 0$, where $F_B = 0$).",
          "Floating at interface of two immiscible liquids ($\\rho_1 < \\rho_B < \\rho_2$): fraction in lower liquid $= \\frac{\\rho_B - \\rho_1}{\\rho_2 - \\rho_1}$.",
          "Level shifts: pure ice melting in water $\\to$ same; ice in saltwater $\\to$ rises; ice with stone $\\to$ falls; stone dropped from boat $\\to$ falls; wood dropped from boat $\\to$ same."
        ],
        {
          highYield: true,
          values: [v("Free Fall Buoyancy", "F_B = 0"), v("Pure Ice in Brine", "Level RISES on melting")],
          formulas: [f("Floating Fraction", "\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_B}{\\rho_L}"), f("Two-Liquid", "f_2 = \\frac{\\rho_B - \\rho_1}{\\rho_2 - \\rho_1}")]
        }
      ),
      note(
        "Continuity, Bernoulli, Efflux & Venturimeter",
        [
          "Continuity (incompressible): $A_1 v_1 = A_2 v_2$; Bernoulli (steady, incompressible, non-viscous, irrotational): $P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}$.",
          "Torricelli efflux: exact $v = \\sqrt{\\frac{2gh}{1 - (a/A)^2}}$ ($\\approx \\sqrt{2gh}$ for $a \\ll A$).",
          "Jet horizontal range $R = 2\\sqrt{h(H - h)}$ (max $R = H$ at $h = H/2$); dynamic reaction thrust $F = \\rho a v^2 = 2\\rho g a h$.",
          "Tank emptying time from $H_1$ to $H_2$: $t = \\frac{A}{a}\\sqrt{\\frac{2}{g}}(\\sqrt{H_1} - \\sqrt{H_2})$.",
          "Venturimeter flow rate: $Q = A_1 A_2\\sqrt{\\frac{2gh_{\\text{eff}}}{A_1^2 - A_2^2}}$ where $h_{\\text{eff}} = h(\\rho_m/\\rho - 1)$ for a manometer."
        ],
        {
          highYield: true,
          values: [v("Max Jet Range", "R_max = H at h = H/2"), v("Jet Reaction Force", "2 rho g a h (NOT rho g a h)")],
          formulas: [f("Bernoulli", "P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}"), f("Emptying Time", "t = \\frac{A}{a}\\sqrt{\\frac{2}{g}}(\\sqrt{H_1} - \\sqrt{H_2})")]
        }
      ),
      note(
        "Viscosity, Stokes' Law & Poiseuille's Flow",
        [
          "Newton's viscosity law: $F = -\\eta A\\frac{dv}{dy}$; $1\\,\\text{Pa}\\cdot\\text{s} = 10\\,\\text{poise}$.",
          "Temperature effect: heating DECREASES liquid viscosity and INCREASES gas viscosity ($\\eta_{\\text{gas}} \\propto \\sqrt{T}$).",
          "Stokes' drag on sphere: $F_v = 6\\pi\\eta r v$; terminal velocity $v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta} \\propto r^2$.",
          "Coalescing $n$ identical drops multiplies radius by $n^{1/3}$ and terminal velocity by $n^{2/3}$.",
          "Poiseuille's laminar pipe flow: $Q = \\frac{\\pi\\Delta P r^4}{8\\eta L}$ ($R_f = \\frac{8\\eta L}{\\pi r^4}$); Reynolds number $Re = \\frac{\\rho v D}{\\eta}$ ($< 1000$ laminar, $> 2000$ turbulent)."
        ],
        {
          highYield: true,
          values: [v("n Drops Merged", "v_T' = n^(2/3) * v_T"), v("Poiseuille Scaling", "Q proportional to r^4")],
          formulas: [f("Terminal Speed", "v_T = \\frac{2r^2(\\rho - \\sigma)g}{9\\eta}"), f("Poiseuille", "Q = \\frac{\\pi\\Delta P r^4}{8\\eta L}")]
        }
      ),
      note(
        "Surface Tension, Excess Pressure & Bubbles",
        [
          "Surface tension $T = F/L = \\Delta U / \\Delta A$; decreases with temperature ($0$ at $T_c$) and surfactants (soap).",
          "Liquid drop has 1 surface ($W = 4\\pi R^2 T$); soap bubble/film in air has 2 surfaces ($W = 8\\pi R^2 T$).",
          "Splitting 1 drop ($R$) into $n$ drops: $W = 4\\pi R^2 T(n^{1/3} - 1)$; merging releases heat $\\Delta T = \\frac{3T}{\\rho s}(\\frac{1}{r} - \\frac{1}{R})$.",
          "Excess pressure (always higher on concave side): drop / submerged air bubble $= \\frac{2T}{R}$; soap bubble in air $= \\frac{4T}{R}$.",
          "Isothermal bubble merge in vacuum: $R = \\sqrt{R_1^2 + R_2^2}$; touching bubbles common wall radius: $R_c = \\frac{R_1 R_2}{|R_2 - R_1|}$ (concave toward smaller bubble)."
        ],
        {
          highYield: true,
          values: [v("Air Bubble in Water", "Delta P = 2T/R (1 surface!)"), v("Connected Bubbles", "Small shrinks, big grows")],
          formulas: [f("Drop Split", "W = 4\\pi R^2 T(n^{1/3} - 1)"), f("Common Wall", "R_c = \\frac{R_1 R_2}{|R_2 - R_1|}")]
        }
      ),
      note(
        "Contact Angle & Capillary Action",
        [
          "$\\theta < 90^\\circ$ (concave meniscus, wets wall, rises); $\\theta > 90^\\circ$ (convex meniscus, e.g. mercury-glass, depresses).",
          "Jurin's Law: $h = \\frac{2T\\cos\\theta}{\\rho g r} = \\frac{2T}{\\rho g R_m}$; between parallel vertical plates spaced by $d$: $h = \\frac{2T\\cos\\theta}{\\rho g d}$.",
          "Short tube ($h' < h$): liquid stops at rim without overflowing; meniscus flattens obeying $h' R' = h R = \\text{const}$.",
          "Tilted tube at angle $\\alpha$ from vertical: vertical height $h$ is unchanged, wetted length $L = h/\\cos\\alpha$.",
          "Thin wetting film (thickness $d$, area $A$) between two glass plates pulls them together with force $F = \\frac{2TA\\cos\\theta}{d}$."
        ],
        {
          highYield: true,
          values: [v("Short Capillary", "Never overflows; h' R' = const"), v("Zero Gravity", "Fills full tube length")],
          formulas: [f("Jurin's Law", "h = \\frac{2T\\cos\\theta}{\\rho g r}"), f("Plate Pull Force", "F = \\frac{2TA\\cos\\theta}{d}")]
        }
      )
    ],
    mindMap: [
      branch("Fluid Statics", "Pressure, acceleration & buoyancy", [
        ["Hydrostatic Law", "P = P0 + rho g h; dam force at H/3 from base", "F = \\frac{1}{2}\\rho g H^2 b", true],
        ["Accel & Rotation", "tan(theta) = a/g; spinning parabola y = w^2 r^2/(2g)", "y = \\frac{\\omega^2 r^2}{2g}", true],
        ["Buoyancy", "V_sub/V = rho_B/rho_L; lift keeps fraction same", "F_B = \\rho_L V_{\\text{sub}} g_{\\text{eff}}", true]
      ]),
      branch("Fluid Dynamics", "Bernoulli, efflux & meters", [
        ["Continuity & Bernoulli", "Ideal, steady, incompressible, irrotational", "P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{const}", true],
        ["Torricelli Efflux", "Max range H at H/2; thrust = 2 rho g a h", "R = 2\\sqrt{h(H-h)}", true],
        ["Venturimeter", "Flow rate with manometer density factor", "Q = A_1 A_2\\sqrt{\\frac{2gh}{A_1^2-A_2^2}}", false]
      ]),
      branch("Viscosity", "Drag, Stokes & Poiseuille", [
        ["Temp Dependence", "Liquids decrease, gases increase (~sqrt T)", "F = -\\eta A\\frac{dv}{dy}", false],
        ["Stokes' Terminal Speed", "Scales as r^2; n merged drops -> n^(2/3) v_T", "v_T = \\frac{2r^2(\\rho-\\sigma)g}{9\\eta}", true],
        ["Poiseuille & Re", "Q ~ r^4; Re < 1000 laminar, > 2000 turbulent", "Q = \\frac{\\pi\\Delta P r^4}{8\\eta L}", true]
      ]),
      branch("Surface Tension", "Energy, excess pressure & capillarity", [
        ["Surface Energy", "Soap has 2 surfaces; split W = 4 pi R^2 T(n^(1/3)-1)", "W = 8\\pi T(R_2^2-R_1^2)", true],
        ["Excess Pressure", "Drop/air bubble 2T/R; soap bubble 4T/R", "R_c = \\frac{R_1 R_2}{|R_2-R_1|}", true],
        ["Capillarity", "Jurin's law; short tube never overflows", "h = \\frac{2T\\cos\\theta}{\\rho g r}", true]
      ])
    ]
  },

  {
    slug: "thermal-properties-of-matter",
    overview: "Thermometry, linear/areal/volume thermal expansion, bimetallic strips & pendulums, calorimetry & phase changes, Fourier conduction, lake freezing, Stefan-Boltzmann, Wien's law, and Newton's cooling.",
    flashcards: [
      fc(
        "Temperature Scales & Faulty Thermometers",
        "Thermometry",
        "Write the conversion between Celsius, Fahrenheit, and Kelvin scales, plus the faulty thermometer formula.",
        "$\\frac{C}{100} = \\frac{F - 32}{180} = \\frac{K - 273.15}{100}$ and $\\Delta C = \\Delta K = \\frac{5}{9}\\Delta F$; for any linear faulty scale: $\\frac{X - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\frac{C}{100}$.",
        [
          "Celsius and Fahrenheit readings coincide at $-40^\\circ\\text{C} = -40^\\circ\\text{F}$.",
          "Triple point of water is $273.16\\,\\text{K}$ ($0.01^\\circ\\text{C}$ at $611.657\\,\\text{Pa}$).",
          "In formulas with $\\Delta T$ (expansion, calorimetry, conduction), $1^\\circ\\text{C} = 1\\,\\text{K}$; in radiation/gas laws ($T^4, PV=nRT$), ALWAYS use Kelvin!"
        ],
        {
          formulas: [f("Scale Conversion", "\\frac{C}{5} = \\frac{F - 32}{9} = \\frac{K - 273.15}{5}"), f("Faulty Scale", "\\frac{X - \\text{LFP}}{\\text{UFP} - \\text{LFP}} = \\frac{C}{100}")],
          trap: "Using $T$ in Celsius instead of Kelvin inside Stefan's law $T^4$ or Wien's law $\\lambda_m T = b$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Thermometry", "Formula"]
        }
      ),
      fc(
        "Solid Thermal Expansion & Cavities",
        "Thermal Expansion",
        "Relate $\\alpha, \\beta, \\gamma$ for isotropic vs anisotropic solids, and state how a hole/cavity expands when heated.",
        "Isotropic: $\\beta = 2\\alpha$, $\\gamma = 3\\alpha$ ($L = L_0(1 + \\alpha\\Delta T)$). Anisotropic: $\\gamma = \\alpha_x + \\alpha_y + \\alpha_z$. A hole or cavity inside a heated solid ALWAYS EXPANDS at the exact same rate as the solid material!",
        [
          "Heating acts like photographic magnification — every linear dimension (outer diameter, inner hole diameter, gap between two marks) scales by $(1 + \\alpha\\Delta T)$.",
          "Hollow sphere and solid sphere of same outer radius and material expand in outer volume by the EXACT same amount for equal $\\Delta T$.",
          "However, for equal HEAT $Q$ supplied, the hollow sphere (smaller mass) gets a higher $\\Delta T$, so it expands MORE!"
        ],
        {
          formulas: [f("Isotropic Ratio", "\\alpha : \\beta : \\gamma = 1 : 2 : 3"), f("Anisotropic", "\\gamma = \\alpha_x + \\alpha_y + \\alpha_z")],
          trap: "Thinking a hole in a metal plate shrinks when heated because the surrounding metal expands inward!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Expansion", "Trap"]
        }
      ),
      fc(
        "Pendulum Clock, Scale Error & Bimetallic Strip",
        "Thermal Expansion Applications",
        "Write the time loss of a heated pendulum clock, true reading of a heated metal scale, and radius of curvature of a bimetallic strip.",
        "Pendulum clock: $\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta$ (hot $\\Rightarrow$ runs SLOW, loses $\\frac{1}{2}\\alpha\\Delta\\theta \\times 86400\\,\\text{s/day}$). Heated scale: $L_{\\text{true}} = L_{\\text{read}}(1 + \\alpha_{\\text{scale}}\\Delta T)$. Bimetallic strip (each thickness $d$): $R = \\frac{d}{(\\alpha_2 - \\alpha_1)\\Delta T}$.",
        [
          "When a metal scale expands in summer, its markings stretch apart, so it UNDER-READS ($L_{\\text{read}} < L_{\\text{true}}$).",
          "If BOTH rod ($\\alpha_1$) and scale ($\\alpha_2$) are heated by $\\Delta T$: $L_{\\text{read}} = L_0[1 + (\\alpha_1 - \\alpha_2)\\Delta T]$.",
          "In a heated bimetallic strip, the metal with LARGER $\\alpha$ bends onto the OUTER (convex) side."
        ],
        {
          formulas: [f("Pendulum Fractional Drift", "\\frac{\\Delta t}{t} = \\frac{1}{2}\\alpha\\Delta\\theta"), f("True Scale Reading", "L_{\\text{true}} = L_{\\text{read}}(1 + \\alpha_s\\Delta T)"), f("Bimetallic Radius", "R = \\frac{d}{(\\alpha_2 - \\alpha_1)\\Delta T}")],
          trap: "Forgetting the factor of $\\frac{1}{2}$ in pendulum clock drift ($T \\propto L^{1/2}$) or saying a heated clock runs fast!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Expansion", "PYQ"]
        }
      ),
      fc(
        "Liquid Expansion & Anomalous Water Behavior",
        "Liquid Expansion",
        "Relate real and apparent expansion coefficients of a liquid in a vessel, and explain water's anomalous expansion ($0^\\circ\\text{C}$–$4^\\circ\\text{C}$).",
        "$\\gamma_{\\text{real}} = \\gamma_{\\text{app}} + \\gamma_{\\text{vessel}} = \\gamma_{\\text{app}} + 3\\alpha_{\\text{vessel}}$; density changes as $\\rho' = \\frac{\\rho_0}{1 + \\gamma\\Delta T} \\approx \\rho_0(1 - \\gamma\\Delta T)$. Water contracts from $0^\\circ\\text{C}$ to $4^\\circ\\text{C}$, reaching MAXIMUM density ($1000\\,\\text{kg/m}^3$) and MINIMUM volume at $4^\\circ\\text{C}$.",
        [
          "For a liquid column in a glass tube, the liquid HEIGHT stays unchanged on heating if $\\gamma_{\\text{real}} = 2\\alpha_{\\text{vessel}}$ (because cross-sectional area expands as $2\\alpha$!), whereas liquid VOLUME fraction stays unchanged if $\\gamma_{\\text{real}} = 3\\alpha_{\\text{vessel}}$!",
          "For a solid submerged in a heated liquid, apparent weight increases if $\\gamma_L > \\gamma_S$ (buoyancy drops because liquid density drops faster).",
          "Water's density maximum at $4^\\circ\\text{C}$ causes ponds to freeze from the TOP down while bottom water stays at $4^\\circ\\text{C}$."
        ],
        {
          formulas: [f("Apparent Expansion", "\\gamma_{\\text{real}} = \\gamma_{\\text{app}} + 3\\alpha_{\\text{vessel}}"), f("Density Variation", "\\rho' = \\frac{\\rho_0}{1 + \\gamma\\Delta T}")],
          trap: "Using $\\gamma_L = 3\\alpha_v$ when asked for constant liquid HEIGHT in a cylindrical tube (constant height needs $\\gamma_L = 2\\alpha_v$, constant fractional fill needs $\\gamma_L = 3\\alpha_v$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Expansion", "Trap"]
        }
      ),
      fc(
        "Calorimetry & Phase-Change Mixing",
        "Calorimetry",
        "State water's exact thermal constants and the zero-mistake algorithm for ice-water or steam-water mixing problems.",
        "$c_w = 1\\,\\text{cal/(g}\\cdot^\\circ\\text{C)} = 4186\\,\\text{J/(kg}\\cdot\\text{K)}$, $c_{\\text{ice}} \\approx 0.5\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$, $L_f = 80\\,\\text{cal/g}$, $L_v = 540\\,\\text{cal/g}$. Algorithm: compute heat AVAILABLE from cooling hot body to $0^\\circ\\text{C}$ vs heat REQUIRED to melt all ice; compare BEFORE writing final $T$!",
        [
          "If $Q_{\\text{available}} < Q_{\\text{to melt all ice}}$: final temperature is STRICTLY $0^\\circ\\text{C}$ with a water-ice mixture; melted mass $= Q_{\\text{avail}}/80$.",
          "Mixing equal masses of ice at $0^\\circ\\text{C}$ and water at $T$: all ice just melts if $T = 80^\\circ\\text{C}$; if $T < 80^\\circ\\text{C}$, final $T = 0^\\circ\\text{C}$!",
          "Water equivalent of a calorimeter ($m, c$): $W = \\frac{mc}{c_w}$ (mass of water absorbing the same heat per $^\\circ\\text{C}$)."
        ],
        {
          formulas: [f("Sensible & Latent", "Q = mc\\Delta T,\\quad Q = mL"), f("Principle of Mixtures", "Q_{\\text{lost}} = Q_{\\text{gained}}")],
          trap: "Assuming all ice melts and plugging directly into $m_i L_f + m_i c_w T_f = m_w c_w(T_w - T_f)$, which yields a nonsensical negative $T_f$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Calorimetry", "High-Yield"]
        }
      ),
      fc(
        "Fourier's Law & Thermal Resistance Network",
        "Heat Conduction",
        "Write Fourier's steady-state heat current law, thermal resistance $R_{\\text{th}}$, and the electrical circuit analogy.",
        "$H = \\frac{dQ}{dt} = -kA\\frac{dT}{dx} = \\frac{T_1 - T_2}{R_{\\text{th}}}$ where $R_{\\text{th}} = \\frac{L}{kA}$; thermal conductivity $[k] = [MLT^{-3}K^{-1}]$ ($\\text{W m}^{-1}\\text{K}^{-1}$).",
        [
          "Exact Ohm's Law analogy: $\\Delta T \\leftrightarrow \\Delta V$, heat current $H \\leftrightarrow I$, thermal resistance $R_{\\text{th}} = \\frac{L}{kA} \\leftrightarrow R = \\frac{L}{\\sigma A}$.",
          "Series rods (same $H$): $R_{\\text{eq}} = R_1 + R_2$; equal $L, A \\implies k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$.",
          "Parallel rods (same $\\Delta T$): $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2}$; equal $L, A \\implies k_{\\text{eq}} = \\frac{k_1 + k_2}{2}$."
        ],
        {
          formulas: [f("Heat Current", "H = \\frac{\\Delta T}{R_{\\text{th}}},\\quad R_{\\text{th}} = \\frac{L}{kA}"), f("Junction Temp", "T_J = \\frac{\\sum T_i / R_i}{\\sum 1/R_i}")],
          trap: "Using arithmetic mean $(k_1+k_2)/2$ for rods in SERIES instead of the harmonic mean $\\frac{2k_1 k_2}{k_1 + k_2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conduction", "High-Yield"]
        }
      ),
      fc(
        "Growth of Ice on a Frozen Lake",
        "Heat Conduction",
        "Air above a lake is at $-\\theta^\\circ\\text{C}$ and water below is at $0^\\circ\\text{C}$. Find the time $t$ for ice thickness to grow from $x_1$ to $x_2$.",
        "$t = \\frac{\\rho L}{2k\\theta}(x_2^2 - x_1^2)$; starting from $x_1 = 0$, $t = \\frac{\\rho L}{2k\\theta}x^2 \\propto x^2$.",
        [
          "Derivation: latent heat released $\\rho A\\,dx\\,L = kA\\frac{\\theta}{x}\\,dt \\implies \\int x\\,dx = \\frac{k\\theta}{\\rho L}\\int dt$.",
          "Successive equal thickness increments ($0\\to d$, $d\\to 2d$, $2d\\to 3d$) take times in the odd ratio $1 : 3 : 5$!",
          "Thickness grows as $x \\propto \\sqrt{t}$ (rate of freezing slows down as the insulating ice layer thickens)."
        ],
        {
          formulas: [f("Ice Growth Time", "t = \\frac{\\rho L}{2k\\theta}(x_2^2 - x_1^2)")],
          trap: "Assuming ice thickness grows linearly with time ($t \\propto x$) instead of quadratically ($t \\propto x^2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conduction", "PYQ"]
        }
      ),
      fc(
        "Radial Conduction: Cylinder & Sphere",
        "Heat Conduction",
        "Write the thermal resistances for radial steady-state heat flow through a hollow cylinder and a hollow sphere ($r_1, r_2$).",
        "Hollow cylinder (length $L$): $R_{\\text{th}} = \\frac{\\ln(r_2/r_1)}{2\\pi k L}$. Hollow spherical shell: $R_{\\text{th}} = \\frac{r_2 - r_1}{4\\pi k r_1 r_2}$.",
        [
          "Notice the exact match with cylindrical and spherical electrical resistors (just swap $\\sigma \\to k$!).",
          "In a hollow sphere, temperature varies as $T(r) = A + \\frac{B}{r}$ (hyperbolic), NOT linearly with $r$.",
          "In a hollow cylinder, temperature varies logarithmically: $T(r) = A + B\\ln r$."
        ],
        {
          formulas: [f("Hollow Cylinder", "R_{\\text{cyl}} = \\frac{\\ln(r_2/r_1)}{2\\pi k L}"), f("Hollow Sphere", "R_{\\text{sph}} = \\frac{r_2 - r_1}{4\\pi k r_1 r_2}")],
          trap: "Using $L/(kA_{\\text{avg}})$ blindly instead of the exact logarithmic / geometric-mean radial formulas!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Conduction", "JEE Main"]
        }
      ),
      fc(
        "Kirchhoff's Law & Prevost Theory",
        "Thermal Radiation",
        "State Kirchhoff's law of radiation, the $a + r + t = 1$ identity, and Prevost's theory of heat exchange.",
        "For any incident radiation: $a + r + t = 1$. Kirchhoff's law: at any given wavelength $\\lambda$ and temperature $T$, $\\frac{e_\\lambda}{a_\\lambda} = E_\\lambda$ (blackbody emissive power), so emissivity $e = a$ ('good absorbers are good emitters').",
        [
          "Prevost theory: EVERY body at $T > 0\\,\\text{K}$ continuously emits AND absorbs radiation; thermal equilibrium is dynamic ($P_{\\text{emitted}} = P_{\\text{absorbed}}$).",
          "A perfectly black body has $a = 1, r = 0, t = 0$ and is the BEST emitter at a given temperature (e.g. a small pinhole into an isothermal cavity).",
          "A green glass plate absorbs green poorly? No — it transmits green and absorbs red; when heated red-hot in the dark, it glows RED!"
        ],
        {
          formulas: [f("Radiation Balance", "a + r + t = 1"), f("Kirchhoff's Law", "\\frac{e_\\lambda}{a_\\lambda} = E_\\lambda(T)")],
          trap: "Thinking a body at $0^\\circ\\text{C}$ stops radiating (radiation ceases only at $0\\,\\text{K} = -273.15^\\circ\\text{C}$!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Radiation", "NCERT"]
        }
      ),
      fc(
        "Stefan-Boltzmann Law & Radiative Cooling Rate",
        "Thermal Radiation",
        "Write Stefan-Boltzmann's law, net power loss in surroundings $T_0$, and the instantaneous rate of cooling $-\\frac{dT}{dt}$.",
        "$P = e\\sigma A T^4$, net power radiated $P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$ with $\\sigma = 5.67 \\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$, and cooling rate $-\\frac{dT}{dt} = \\frac{e\\sigma A}{ms}(T^4 - T_0^4)$.",
        [
          "Distinguish carefully: RATE OF HEAT LOSS ($P = e\\sigma A(T^4 - T_0^4) \\propto r^2$) vs RATE OF COOLING ($-\\frac{dT}{dt} = \\frac{e\\sigma A}{\\rho V s}(T^4 - T_0^4) \\propto \\frac{1}{r}$ for solid spheres!).",
          "For a solid sphere and a hollow sphere of SAME material, outer radius, and initial $T$: both have the SAME rate of heat loss ($\\propto A$), while the hollow sphere (smaller mass $m$) cools FASTER!",
          "Always convert temperatures $T$ and $T_0$ to KELVIN before raising to the 4th power!"
        ],
        {
          formulas: [f("Net Power", "P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)"), f("Cooling Rate", "-\\frac{dT}{dt} = \\frac{e\\sigma A}{ms}(T^4 - T_0^4)")],
          trap: "Confusing rate of HEAT loss ($dQ/dt \\propto r^2$) with rate of TEMPERATURE fall ($-dT/dt \\propto 1/r$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radiation", "High-Yield"]
        }
      ),
      fc(
        "Wien's Displacement Law & Blackbody Spectrum",
        "Thermal Radiation",
        "State Wien's Displacement Law, the value of Wien's constant $b$, and how the blackbody curve shifts with $T$.",
        "$\\lambda_m T = b \\approx 2.898 \\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$ ($\\approx 2.9 \\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$), where $\\lambda_m$ is the wavelength of MAXIMUM spectral emission.",
        [
          "As $T$ increases: $\\lambda_m$ shifts to SHORTER wavelengths (red $\\to$ yellow $\\to$ white $\\to$ blue stars), peak spectral intensity scales as $T^5$, and total area under $E_\\lambda$-$\\lambda$ curve equals $\\sigma T^4$.",
          "Important subtle note: $\\lambda_m$ is the peak wavelength, NOT the maximum emitted wavelength!",
          "Ratio shortcut: $\\frac{P_2}{P_1} = \\left(\\frac{T_2}{T_1}\\right)^4 = \\left(\\frac{\\lambda_{m1}}{\\lambda_{m2}}\\right)^4$."
        ],
        {
          formulas: [f("Wien's Law", "\\lambda_m T = b \\approx 2.898 \\times 10^{-3}\\,\\text{m}\\cdot\\text{K}"), f("Power-Wavelength Link", "P \\propto \\lambda_m^{-4}")],
          trap: "Saying a red star is hotter than a blue star (blue has shorter $\\lambda_m$, so blue stars are MUCH hotter!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radiation", "PYQ"]
        }
      ),
      fc(
        "Solar Constant & Equilibrium Planet Temperature",
        "Thermal Radiation",
        "Write the Solar Constant $S$ at distance $d$ from the Sun ($R_s, T_s$) and equilibrium temperature $T_p$ of a blackbody planet.",
        "$S = \\sigma T_s^4 \\left(\\frac{R_s}{d}\\right)^2 \\approx 1360\\,\\text{W/m}^2$. A rotating spherical blackbody planet absorbs over cross-section $\\pi R_p^2$ and emits over $4\\pi R_p^2$: $\\pi R_p^2 S = 4\\pi R_p^2 \\sigma T_p^4 \\implies T_p = T_s\\sqrt{\\frac{R_s}{2d}}$.",
        [
          "Notice the critical factor of $4$ between absorbing projected disc area ($\\pi R_p^2$) and emitting full sphere area ($4\\pi R_p^2$)!",
          "Equilibrium planet temperature $T_p$ is independent of the planet's own radius $R_p$ and uniform emissivity $e$ (cancels out since $a = e$).",
          "For a flat blackened disc facing the Sun and emitting from BOTH faces: $\\pi R^2 S = 2\\pi R^2 \\sigma T^4 \\implies T = (S/2\\sigma)^{1/4}$."
        ],
        {
          formulas: [f("Solar Constant", "S = \\sigma T_s^4\\left(\\frac{R_s}{d}\\right)^2"), f("Planet Equilibrium Temp", "T_p = T_s\\sqrt{\\frac{R_s}{2d}}")],
          trap: "Using $4\\pi R_p^2$ instead of $\\pi R_p^2$ for the area intercepting parallel sunlight!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Radiation", "JEE Adv"]
        }
      ),
      fc(
        "Newton's Law of Cooling (Exact & Average Form)",
        "Cooling",
        "Write both the differential/exponential form and the JEE average-temperature form of Newton's Law of Cooling.",
        "Valid for small excess temperature ($T - T_0 \\ll T_0$): $-\\frac{dT}{dt} = K(T - T_0)$ with $K = \\frac{4e\\sigma A T_0^3}{ms}$, exact $T(t) = T_0 + (T_i - T_0)e^{-Kt}$, and practical JEE approximation $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$.",
        [
          "Graph of $\\ln(T - T_0)$ vs $t$ is a straight line with negative slope $-K$.",
          "Cooling takes LONGER for the same $\\Delta T$ as $T$ approaches $T_0$ (e.g. $80^\\circ\\text{C}\\to 70^\\circ\\text{C}$ is faster than $70^\\circ\\text{C}\\to 60^\\circ\\text{C}$).",
          "Because $T_1 - T_2$ and $T_{\\text{avg}} - T_0$ are temperature DIFFERENCES, Celsius works directly in Newton's cooling equations!"
        ],
        {
          formulas: [f("Exact Exponential", "T(t) = T_0 + (T_i - T_0)e^{-Kt}"), f("Average Form", "\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)")],
          trap: "Using $T_1 - T_0$ instead of $\\frac{T_1 + T_2}{2} - T_0$ on the right-hand side of the average-form equation!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cooling", "High-Yield"]
        }
      ),
      fc(
        "Convection & Mode Comparison",
        "Heat Transfer",
        "Contrast conduction, convection, and radiation in terms of medium requirement, speed, and gravity dependence.",
        "Conduction: no bulk motion, needs medium, dominant in solids. Convection: bulk fluid motion (natural convection needs gravity/buoyancy; forced uses a pump/fan). Radiation: EM waves at speed $c$, needs NO medium, fastest mode.",
        [
          "Natural convection STOPS completely inside an orbiting satellite ($g_{\\text{eff}} = 0$): a candle flame becomes spherical and quickly extinguishes!",
          "Land breeze (night) and sea breeze (day) arise from water's much higher specific heat capacity compared to soil.",
          "Thermal diffusivity $D = \\frac{k}{\\rho c}$ governs transient (non-steady) heat propagation."
        ],
        {
          formulas: [f("Diffusivity", "D = \\frac{k}{\\rho c}")],
          trap: "Saying convection works in a gravity-free space station without a fan (natural convection requires buoyancy $\\rho g$!).",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["NCERT", "Concept"]
        }
      )
    ],
    notes: [
      note(
        "Thermometry & Thermal Expansion of Solids",
        [
          "Scale conversions: $\\frac{C}{5} = \\frac{F - 32}{9} = \\frac{K - 273.15}{5}$; $-40^\\circ\\text{C} = -40^\\circ\\text{F}$; triple point of water $= 273.16\\,\\text{K}$.",
          "Isotropic expansion: $\\Delta L = L_0\\alpha\\Delta T$, $\\beta = 2\\alpha$, $\\gamma = 3\\alpha$; anisotropic: $\\gamma = \\alpha_x + \\alpha_y + \\alpha_z$.",
          "Holes and cavities expand identically to solid material; hollow and solid spheres expand identically for same $\\Delta T$, but hollow expands more for same heat $Q$.",
          "Pendulum clock: $\\frac{\\Delta t}{t} = \\frac{1}{2}\\alpha\\Delta\\theta$ (loses time when heated, gains when cooled).",
          "Heated metal scale under-reads: $L_{\\text{true}} = L_{\\text{read}}(1 + \\alpha_s\\Delta T)$; bimetallic strip radius $R = \\frac{d}{(\\alpha_2 - \\alpha_1)\\Delta T}$ (larger $\\alpha$ on outer side)."
        ],
        {
          highYield: true,
          values: [v("Scale Coincidence", "-40 C = -40 F"), v("Daily Clock Drift", "(1/2) alpha delta T * 86400 s")],
          formulas: [f("Pendulum Drift", "\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta"), f("Bimetallic Strip", "R = \\frac{d}{(\\alpha_2 - \\alpha_1)\\Delta T}")]
        }
      ),
      note(
        "Liquid Expansion & Calorimetry",
        [
          "Liquid expansion: $\\gamma_{\\text{real}} = \\gamma_{\\text{app}} + 3\\alpha_{\\text{vessel}}$; density $\\rho' = \\frac{\\rho_0}{1 + \\gamma\\Delta T}$.",
          "Constant liquid height in a tube needs $\\gamma_L = 2\\alpha_v$; constant filled volume fraction needs $\\gamma_L = 3\\alpha_v$.",
          "Water has maximum density ($1000\\,\\text{kg/m}^3$) and minimum volume at $4^\\circ\\text{C}$.",
          "Key constants: $c_w = 1\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$, $c_{\\text{ice}} = 0.5\\,\\text{cal/(g}\\cdot^\\circ\\text{C)}$, $L_f = 80\\,\\text{cal/g}$, $L_v = 540\\,\\text{cal/g}$, $1\\,\\text{cal} = 4.186\\,\\text{J}$.",
          "Phase-change mixing: always check whether available heat is enough to melt all ice / condense all steam BEFORE solving for final temperature."
        ],
        {
          highYield: true,
          values: [v("Ice L_f & Steam L_v", "80 cal/g and 540 cal/g"), v("Water Max Density", "4 deg C")],
          formulas: [f("Apparent Expansion", "\\gamma_{\\text{real}} = \\gamma_{\\text{app}} + 3\\alpha_v"), f("Heat Balance", "Q_{\\text{lost}} = Q_{\\text{gained}}")]
        }
      ),
      note(
        "Conduction, Thermal Circuits & Ice Growth",
        [
          "Fourier's steady-state law: $H = \\frac{dQ}{dt} = \\frac{\\Delta T}{R_{\\text{th}}}$ with $R_{\\text{th}} = \\frac{L}{kA}$.",
          "Series ($R_1 + R_2$): equal-size $k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$; Parallel ($R_1 \\parallel R_2$): equal-size $k_{\\text{eq}} = \\frac{k_1 + k_2}{2}$.",
          "Junction temperature of multiple rods meeting at a node: $T_J = \\frac{\\sum T_i / R_i}{\\sum 1 / R_i}$.",
          "Radial resistance: hollow cylinder $R = \\frac{\\ln(r_2/r_1)}{2\\pi k L}$; hollow sphere $R = \\frac{r_2 - r_1}{4\\pi k r_1 r_2}$.",
          "Lake freezing from thickness $x_1$ to $x_2$ under air at $-\\theta^\\circ\\text{C}$: $t = \\frac{\\rho L}{2k\\theta}(x_2^2 - x_1^2)$ (equal thickness steps take $1 : 3 : 5$ times)."
        ],
        {
          highYield: true,
          values: [v("Equal-Size Series k", "2 k1 k2 / (k1 + k2)"), v("Lake Freezing Ratio", "1 : 3 : 5 for 0->d, d->2d, 2d->3d")],
          formulas: [f("Lake Freezing", "t = \\frac{\\rho L}{2k\\theta}(x_2^2 - x_1^2)"), f("Spherical Shell R", "R = \\frac{r_2 - r_1}{4\\pi k r_1 r_2}")]
        }
      ),
      note(
        "Radiation: Kirchhoff, Stefan-Boltzmann & Wien",
        [
          "Kirchhoff's law: $\\frac{e_\\lambda}{a_\\lambda} = E_\\lambda(T) \\implies e = a$ (good absorbers are good emitters); $a + r + t = 1$.",
          "Stefan-Boltzmann law: $P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)$ with $\\sigma = 5.67 \\times 10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$ ($T$ strictly in Kelvin!).",
          "Radiative cooling rate: $-\\frac{dT}{dt} = \\frac{e\\sigma A}{ms}(T^4 - T_0^4) \\propto \\frac{1}{r}$ for solid spheres of the same material.",
          "Wien's law: $\\lambda_m T = b \\approx 2.898 \\times 10^{-3}\\,\\text{m}\\cdot\\text{K}$; spectral peak $\\propto T^5$, total power $\\propto T^4 \\propto \\lambda_m^{-4}$.",
          "Solar constant $S = \\sigma T_s^4(R_s/d)^2 \\approx 1360\\,\\text{W/m}^2$; blackbody planet equilibrium $T_p = T_s\\sqrt{\\frac{R_s}{2d}}$."
        ],
        {
          highYield: true,
          values: [v("Stefan Constant", "5.67 x 10^-8 W m^-2 K^-4"), v("Wien Constant", "2.898 x 10^-3 m K")],
          formulas: [f("Stefan-Boltzmann", "P = e\\sigma A(T^4 - T_0^4)"), f("Wien's Law", "\\lambda_m T = b")]
        }
      ),
      note(
        "Newton's Law of Cooling & Convection",
        [
          "Valid for small excess temperature ($T - T_0 \\ll T_0$): $-\\frac{dT}{dt} = K(T - T_0)$ where $K = \\frac{4e\\sigma A T_0^3}{ms}$.",
          "Exact solution: $T(t) = T_0 + (T_i - T_0)e^{-Kt}$; plot of $\\ln(T - T_0)$ vs $t$ is linear with slope $-K$.",
          "JEE average-temperature shortcut: $\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)$.",
          "Natural convection relies on buoyancy ($\\rho g$) and disappears in zero gravity ($g_{\\text{eff}} = 0$)."
        ],
        {
          highYield: true,
          values: [v("Small Excess Condition", "T - T_0 << T_0"), v("Slope of ln(T-T_0) vs t", "-K")],
          formulas: [f("Average Cooling", "\\frac{T_1 - T_2}{t} = K\\left(\\frac{T_1 + T_2}{2} - T_0\\right)"), f("Constant K", "K = \\frac{4e\\sigma A T_0^3}{ms}")]
        }
      )
    ],
    mindMap: [
      branch("Thermal Expansion", "Solids, cavities, clocks & liquids", [
        ["Solid Ratios", "beta = 2 alpha, gamma = 3 alpha; cavities expand", "\\gamma = \\alpha_x + \\alpha_y + \\alpha_z", true],
        ["Clock & Scale", "Clock slows by (1/2) alpha delta T; hot scale under-reads", "\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta", true],
        ["Liquids & Water", "gamma_real = gamma_app + 3 alpha_v; max rho at 4 C", "\\rho' = \\frac{\\rho_0}{1 + \\gamma\\Delta T}", true]
      ]),
      branch("Calorimetry", "Sensible heat, latent heat & mixtures", [
        ["Water Constants", "c_w = 1, c_ice = 0.5, L_f = 80, L_v = 540 cal/g", "Q = mc\\Delta T + mL", true],
        ["Mixing Check", "Compare Q_avail vs Q_melt before assuming T_f > 0", "Q_{\\text{lost}} = Q_{\\text{gained}}", true]
      ]),
      branch("Conduction", "Thermal Ohm's law & freezing lakes", [
        ["Thermal Circuit", "R = L/(kA); series adds R, parallel adds 1/R", "T_J = \\frac{\\sum T_i/R_i}{\\sum 1/R_i}", true],
        ["Lake Freezing", "Time scales as x^2 (1:3:5 for equal steps)", "t = \\frac{\\rho L}{2k\\theta}(x_2^2 - x_1^2)", true],
        ["Radial Shells", "Cylinder uses ln(r2/r1); sphere uses (r2-r1)/(r1 r2)", "R_{\\text{sph}} = \\frac{r_2 - r_1}{4\\pi k r_1 r_2}", false]
      ]),
      branch("Radiation & Cooling", "Stefan, Wien & Newton cooling", [
        ["Stefan-Boltzmann", "P ~ T^4 (Kelvin!); cooling rate ~ 1/r for spheres", "P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)", true],
        ["Wien's Law", "Hotter stars shift to shorter lambda_m (blue)", "\\lambda_m T = b", true],
        ["Newton Cooling", "Average form for small T - T_0", "\\frac{T_1-T_2}{t} = K\\left(\\frac{T_1+T_2}{2} - T_0\\right)", true]
      ])
    ]
  },

  {
    slug: "thermodynamics-physics",
    overview: "Zeroth & First laws (Physics sign convention), internal energy, all standard + polytropic processes, free expansion, gas mixing, cyclic engines, Carnot cycle, refrigerators, and entropy.",
    flashcards: [
      fc(
        "Zeroth Law, State vs Path & Internal Energy",
        "Basic Concepts",
        "Distinguish state vs path functions and write $\\Delta U$ for an ideal gas in ANY process.",
        "Zeroth law defines thermal equilibrium & temperature. State functions: $P, V, T, U, S$. Path functions: $Q, W$. For an ideal gas, $U$ depends ONLY on $T$: $\\Delta U = nC_V\\Delta T = \\frac{f}{2}nR\\Delta T = \\frac{f}{2}(P_2 V_2 - P_1 V_1)$ in EVERY process!",
        [
          "Even in an isobaric, isothermal, adiabatic, or irreversible process, $\\Delta U = nC_V\\Delta T$ holds strictly for an ideal gas.",
          "For any closed cycle, $\\Delta U_{\\text{cycle}} = 0$ because initial and final states coincide.",
          "Real gases have intermolecular potential energy, so $U_{\\text{real}}$ depends on BOTH $T$ and $V$."
        ],
        {
          formulas: [f("Ideal Gas Internal Energy", "\\Delta U = nC_V\\Delta T = \\frac{P_2 V_2 - P_1 V_1}{\\gamma - 1}")],
          trap: "Using $nC_P\\Delta T$ instead of $nC_V\\Delta T$ for $\\Delta U$ during an isobaric process!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "First Law of Thermodynamics (Physics Convention)",
        "First Law",
        "State the First Law in Physics sign convention and how it differs from Chemistry.",
        "$\\Delta Q = \\Delta U + \\Delta W$, where $\\Delta Q > 0$ is heat absorbed BY the gas and $\\Delta W = \\int P\\,dV > 0$ is work done BY the gas (expansion). Chemistry defines $W_{\\text{chem}} = -\\int P\\,dV$ (work ON gas), so $\\Delta U = q + w_{\\text{chem}}$.",
        [
          "Work done BY gas equals the signed area under the $P$-$V$ curve projected onto the $V$-axis (positive right/expansion, negative left/compression).",
          "Wait: on a $V$-$P$ graph (axes swapped!), work is the area to the $V$-axis, NOT the $P$-axis!",
          "First Law is simply conservation of energy applied to thermal systems."
        ],
        {
          formulas: [f("Physics 1st Law", "\\Delta Q = \\Delta U + \\Delta W"), f("Boundary Work", "W = \\int_{V_1}^{V_2} P\\,dV")],
          trap: "Mixing Chemistry's $W = -P\\Delta V$ into Physics problems (check whether the question asks for work done BY the gas or ON the gas!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Sign Convention"]
        }
      ),
      fc(
        "Isochoric & Isobaric Processes",
        "Thermodynamic Processes",
        "Write $W$, $\\Delta U$, $Q$, and energy split fractions for isochoric ($V = \\text{const}$) and isobaric ($P = \\text{const}$) processes.",
        "Isochoric: $W = 0$, $Q = \\Delta U = nC_V\\Delta T$, $P \\propto T$. Isobaric: $W = P\\Delta V = nR\\Delta T$, $\\Delta U = nC_V\\Delta T$, $Q = nC_P\\Delta T$, with $\\frac{\\Delta U}{Q} = \\frac{1}{\\gamma}$ and $\\frac{W}{Q} = 1 - \\frac{1}{\\gamma}$.",
        [
          "Exact isobaric work fractions ($W/Q = 1 - 1/\\gamma$): Monoatomic ($\\gamma = 5/3$) $\\Rightarrow 2/5 = 40\\%$; Diatomic ($\\gamma = 7/5$) $\\Rightarrow 2/7 \\approx 28.6\\%$; Nonlinear polyatomic ($\\gamma = 4/3$) $\\Rightarrow 1/4 = 25\\%$.",
          "Mayer's relation: $C_P - C_V = R$ ($C_V = \\frac{R}{\\gamma - 1}$, $C_P = \\frac{\\gamma R}{\\gamma - 1}$).",
          "On a $P$-$T$ diagram, an isochore is a straight line passing through the origin ($0\\,\\text{K}$) with slope $\\frac{nR}{V} \\propto \\frac{1}{V}$ (steeper line = smaller $V$!)."
        ],
        {
          formulas: [f("Isobaric Splits", "\\frac{\\Delta U}{Q} = \\frac{1}{\\gamma},\\quad \\frac{W}{Q} = 1 - \\frac{1}{\\gamma}"), f("Mayer's Relation", "C_P - C_V = R")],
          trap: "Thinking a steeper isochore on a $P$-$T$ graph corresponds to a LARGER volume — slope is $nR/V$, so steeper means SMALLER volume!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Processes", "High-Yield"]
        }
      ),
      fc(
        "Isothermal Process",
        "Thermodynamic Processes",
        "Write all equations, work, molar heat capacity, $P$-$V$ slope, and bulk modulus for an isothermal process ($T = \\text{const}$).",
        "$PV = \\text{const}$, $\\Delta U = 0$, $Q = W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = nRT\\ln\\left(\\frac{P_1}{P_2}\\right) = 2.303\\,nRT\\log_{10}\\left(\\frac{V_2}{V_1}\\right)$. Slope $\\left(\\frac{dP}{dV}\\right)_T = -\\frac{P}{V}$; $B_T = P$; $C_{\\text{iso}} = \\infty$.",
        [
          "Must occur SLOWLY inside a conducting (diathermic) vessel so heat exchanges freely with the surroundings to hold $T$ constant.",
          "Notice $V_2/V_1 = P_1/P_2$ — don't invert the pressure ratio inside the logarithm!",
          "Because $\\Delta T = 0$ while $Q \\ne 0$, molar specific heat $C = \\frac{Q}{n\\Delta T} = \\infty$."
        ],
        {
          formulas: [f("Isothermal Work", "W = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = nRT\\ln\\left(\\frac{P_1}{P_2}\\right)"), f("Slope & Bulk Modulus", "\\left(\\frac{dP}{dV}\\right)_T = -\\frac{P}{V},\\quad B_T = P")],
          trap: "Writing $W = nRT\\ln(P_2/P_1)$ instead of $nRT\\ln(P_1/P_2)$ (gives the opposite sign!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Processes", "Formula"]
        }
      ),
      fc(
        "Adiabatic Process",
        "Thermodynamic Processes",
        "Write all 3 state equations, work formula, $P$-$V$ slope, and bulk modulus for a reversible adiabatic process ($Q = 0$).",
        "$PV^\\gamma = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$, $T^\\gamma P^{1-\\gamma} = \\text{const}$ (or $P^{1-\\gamma}T^\\gamma = \\text{const}$). $Q = 0$, $W = -\\Delta U = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}$. Slope $= -\\gamma\\frac{P}{V}$; $B_S = \\gamma P$; $C_{\\text{ad}} = 0$.",
        [
          "Occurs either in an insulated vessel OR very SUDDENLY (e.g. tyre burst, sound propagation) so no time for heat flow.",
          "Adiabatic expansion COOLS the gas ($W > 0 \\implies \\Delta U < 0 \\implies T_2 < T_1$); adiabatic compression HEATS it.",
          "At any intersection point $(P, V)$ on a $P$-$V$ diagram, the adiabat is steeper than the isotherm by factor $\\gamma$: $\\frac{\\text{slope}_{\\text{ad}}}{\\text{slope}_{\\text{iso}}} = \\gamma > 1$."
        ],
        {
          formulas: [f("Adiabatic Equations", "PV^\\gamma = \\text{const},\\quad TV^{\\gamma-1} = \\text{const},\\quad T^\\gamma P^{1-\\gamma} = \\text{const}"), f("Adiabatic Work", "W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\frac{nR(T_1 - T_2)}{\\gamma - 1}")],
          trap: "Writing $(P_2 V_2 - P_1 V_1)/(\\gamma - 1)$ for adiabatic work (wrong sign! It is $P_1 V_1 - P_2 V_2$, i.e. $T_1 - T_2$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Processes", "High-Yield"]
        }
      ),
      fc(
        "Expansion vs Compression Curve Comparison",
        "Indicator Diagrams",
        "From the same initial state $(P_1, V_1)$, compare final pressure, final temperature, and $|W|$ across isobaric, isothermal, and adiabatic curves.",
        "Expansion ($V_1 \\to V_2 > V_1$): Adiabat drops steepest below isotherm, so $P_{\\text{bar}} > P_{\\text{iso}} > P_{\\text{ad}}$, $T_{\\text{bar}} > T_{\\text{iso}} > T_{\\text{ad}}$, and $W_{\\text{bar}} > W_{\\text{iso}} > W_{\\text{ad}}$. Compression ($V_1 \\to V_2 < V_1$): Adiabat rises steepest ABOVE isotherm, so $P_{\\text{ad}} > P_{\\text{iso}} > P_{\\text{bar}}$ and $|W_{\\text{ad}}| > |W_{\\text{iso}}| > |W_{\\text{bar}}|$.",
        [
          "Comparing monoatomic ($\\gamma = 5/3 = 1.67$) vs diatomic ($\\gamma = 7/5 = 1.4$) adiabats from the same point: monoatomic has LARGER $\\gamma$, so it is STEEPER!",
          "In adiabatic expansion to same $V_2$, monoatomic ends at LOWER $P$ and LOWER $T$ than diatomic.",
          "In adiabatic compression to same $V_2$, monoatomic ends at HIGHER $P$ and HIGHER $T$ than diatomic."
        ],
        {
          formulas: [f("Slope Ratio", "\\frac{(dP/dV)_{\\text{ad}}}{(dP/dV)_{\\text{iso}}} = \\gamma")],
          trap: "Assuming isothermal compression always requires more work than adiabatic compression — the order REVERSES between expansion and compression!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "PYQ"]
        }
      ),
      fc(
        "Polytropic Process ($PV^x = \\text{const}$)",
        "Polytropic Processes",
        "Write the exact molar heat capacity $C$ and work done $W$ for a general polytropic process $PV^x = \\text{const}$.",
        "$C = C_V + \\frac{R}{1 - x} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}$ and $W = \\frac{P_1 V_1 - P_2 V_2}{x - 1} = \\frac{nR(T_1 - T_2)}{x - 1}$ (for $x \\ne 1$).",
        [
          "Instant check for all 4 standard processes: $x = 0 \\implies C = C_P$ (isobaric); $x = 1 \\implies C = \\infty$ (isothermal); $x = \\gamma \\implies C = 0$ (adiabatic); $x = \\infty \\implies C = C_V$ (isochoric).",
          "Convert non-$P$-$V$ power laws first using $PV = nRT$: e.g. $TV^k = \\text{const} \\implies PV^{k+1} = \\text{const}$ ($x = k + 1$); $PT^k = \\text{const} \\implies P^{1+k}V^k = \\text{const} \\implies x = \\frac{k}{k+1}$.",
          "Notice $C$ can be NEGATIVE when $1 < x < \\gamma$ (gas absorbs heat yet cools down, or rejects heat yet warms up!)."
        ],
        {
          formulas: [f("Polytropic Molar C", "C = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}"), f("Polytropic Work", "W = \\frac{nR(T_1 - T_2)}{x - 1}")],
          trap: "Writing $\\frac{R}{x - 1}$ instead of $\\frac{R}{1 - x}$ in $C = C_V + \\frac{R}{1 - x}$ (sign flip!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polytropic", "High-Yield"]
        }
      ),
      fc(
        "Straight-Line P-V Process & Max Temperature",
        "Non-Standard Processes",
        "For an ideal gas expanding along a negatively sloped straight line $P = P_0 - kV$ on a $P$-$V$ diagram, where is temperature maximum?",
        "$T = \\frac{PV}{nR} = \\frac{P_0 V - kV^2}{nR}$ is a downward parabola peaking at the midpoint $V_m = \\frac{P_0}{2k}$, $P_m = \\frac{P_0}{2}$, where $T_{\\max} = \\frac{P_0^2}{4knR}$!",
        [
          "For any general process, instantaneous molar heat capacity is $C = C_V + \\frac{P}{n}\\frac{dV}{dT}$.",
          "Along $P = P_0 - kV$, heat is absorbed up to the point where the line is tangent to an adiabat ($\\frac{dP}{dV} = -\\gamma\\frac{P}{V} \\implies V = \\frac{\\gamma}{\\gamma + 1}\\frac{P_0}{k}$), AFTER which the gas starts REJECTING heat even while still expanding!",
          "This 'where does $dQ$ change sign along a straight line' is a classic JEE Advanced favorite."
        ],
        {
          formulas: [f("General Molar C", "C = C_V + \\frac{P}{n}\\frac{dV}{dT}"), f("Max Temp on Line", "T_{\\max} = \\frac{P_0^2}{4knR}")],
          trap: "Assuming heat is absorbed all the way to the end of an expansion along $P = P_0 - kV$ — $dQ$ turns negative once the line becomes shallower than an adiabat!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Graphs"]
        }
      ),
      fc(
        "Free Expansion & Adiabatic Gas Mixing",
        "Irreversible Processes",
        "State $Q, W, \\Delta U, \\Delta T$ for free expansion of an ideal gas into vacuum, and final $T_f$ for adiabatic mixing of two gases.",
        "Free expansion ($P_{\\text{ext}} = 0$, insulated): $Q = 0$, $W = 0 \\implies \\Delta U = 0 \\implies T_f = T_i$ (irreversible!). Insulated mixing (no external work): $U_f = U_i \\implies T_f = \\frac{n_1 C_{V1} T_1 + n_2 C_{V2} T_2}{n_1 C_{V1} + n_2 C_{V2}}$.",
        [
          "Even though $T_f = T_i$ in free expansion, it is NOT an isothermal process ($T$ is undefined during the violent non-equilibrium expansion, and $W = 0 \\ne nRT\\ln(V_2/V_1)$!).",
          "In free expansion, entropy STRICTLY increases: $\\Delta S = nR\\ln(V_2/V_1) > 0$.",
          "For insulated mixing of two chambers of the SAME gas: $T_f = \\frac{n_1 T_1 + n_2 T_2}{n_1 + n_2}$ and final pressure $P_f = \\frac{P_1 V_1 + P_2 V_2}{V_1 + V_2}$."
        ],
        {
          formulas: [f("Free Expansion", "Q = W = \\Delta U = 0 \\implies T_f = T_i"), f("Adiabatic Mixing", "T_f = \\frac{n_1 C_{V1} T_1 + n_2 C_{V2} T_2}{n_1 C_{V1} + n_2 C_{V2}}")],
          trap: "Using $W = nRT\\ln(V_2/V_1)$ for free expansion into vacuum — external opposing pressure is zero, so $W = 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Free Expansion", "Trap"]
        }
      ),
      fc(
        "Cyclic Process Work & Thermal Efficiency",
        "Cyclic Processes",
        "How do you compute net work $W_{\\text{net}}$ and thermal efficiency $\\eta$ of ANY closed cycle on a $P$-$V$ diagram?",
        "$\\Delta U_{\\text{cycle}} = 0 \\implies Q_{\\text{net}} = W_{\\text{net}} = \\text{enclosed area}$ (CW loop $\\Rightarrow W > 0$; CCW loop $\\Rightarrow W < 0$). Efficiency $\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{absorbed}}} = \\frac{Q_{\\text{in}} - |Q_{\\text{out}}|}{Q_{\\text{in}}}$.",
        [
          "CRITICAL: Sum ONLY the POSITIVE heat legs ($\\Delta Q > 0$) to compute $Q_{\\text{in}}$ in the denominator — NEVER use $Q_{\\text{net}}$!",
          "Watch axis orientation: on a $V$-$P$ graph (volume vertical, pressure horizontal), CW loop gives NEGATIVE work and CCW gives POSITIVE work!",
          "For an elliptical cycle with semi-axes $\\Delta P/2$ and $\\Delta V/2$: $|W_{\\text{net}}| = \\frac{\\pi}{4}\\Delta P\\Delta V$."
        ],
        {
          formulas: [f("Cycle Efficiency", "\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{in}}} = 1 - \\frac{|Q_{\\text{out}}|}{Q_{\\text{in}}}"), f("Ellipse Loop Work", "|W| = \\frac{\\pi}{4}(P_{\\max}-P_{\\min})(V_{\\max}-V_{\\min})")],
          trap: "Putting $Q_{\\text{net}}$ in the denominator of $\\eta$ (gives $\\eta = 100\\%$ always — completely wrong!) or missing swapped $V$-$P$ axes!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cycles", "High-Yield"]
        }
      ),
      fc(
        "Second Law of Thermodynamics",
        "Second Law",
        "State both the Kelvin-Planck and Clausius statements of the Second Law of Thermodynamics.",
        "Kelvin-Planck: No cyclic heat engine can convert $100\\%$ of absorbed heat into work without rejecting some heat to a colder sink ($\\eta < 1$). Clausius: Heat cannot flow spontaneously from a colder body to a hotter body without external work.",
        [
          "Both statements are logically equivalent — violating either one automatically violates the other.",
          "Notice Kelvin-Planck says 'in a CYCLIC process' — a single isothermal expansion CAN convert $100\\%$ of $Q$ into $W$, without violating the 2nd Law!",
          "The 2nd Law defines the arrow of time via $\\Delta S_{\\text{universe}} \\ge 0$."
        ],
        {
          formulas: [f("2nd Law Bound", "\\eta < 1,\\quad \\Delta S_{\\text{universe}} \\ge 0")],
          trap: "Claiming a single isothermal expansion violates the Second Law because $Q = W$ (the law forbids $100\\%$ conversion in a CYCLE!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["2nd Law", "NCERT"]
        }
      ),
      fc(
        "Carnot Cycle & Carnot's Theorem",
        "Heat Engines",
        "Describe the 4 reversible steps of a Carnot engine, its efficiency, and its volume-ratio identity.",
        "Steps: (1) Isothermal expansion at $T_H$, (2) Adiabatic expansion $T_H \\to T_C$, (3) Isothermal compression at $T_C$, (4) Adiabatic compression $T_C \\to T_H$. Efficiency $\\eta = 1 - \\frac{T_C}{T_H} = 1 - \\frac{Q_C}{Q_H}$ (strictly Kelvin!). Volume identity: $\\frac{V_2}{V_1} = \\frac{V_3}{V_4}$.",
        [
          "Carnot efficiency depends ONLY on $T_H$ and $T_C$ — completely independent of the working substance!",
          "Carnot's Theorem: No engine working between $T_H$ and $T_C$ can have efficiency higher than a reversible Carnot engine ($\\eta_{\\text{real}} \\le 1 - T_C/T_H$).",
          "Increasing efficiency: lowering sink $T_C$ by $\\Delta T$ raises $\\eta$ MORE than raising source $T_H$ by the same $\\Delta T$!"
        ],
        {
          formulas: [f("Carnot Efficiency", "\\eta = 1 - \\frac{T_C}{T_H}"), f("Volume Ratios", "\\frac{V_2}{V_1} = \\frac{V_3}{V_4}")],
          trap: "Plugging temperatures in $^\\circ\\text{C}$ instead of Kelvin into $\\eta = 1 - T_C/T_H$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carnot", "High-Yield"]
        }
      ),
      fc(
        "Carnot Engines in Series",
        "Heat Engines",
        "Two Carnot engines run in series between $T_1 \\to T_2 \\to T_3$. Find $T_2$ for (a) equal work outputs and (b) equal efficiencies.",
        "(a) Equal work ($W_1 = W_2$): $T_2 = \\frac{T_1 + T_3}{2}$ (arithmetic mean). (b) Equal efficiencies ($\\eta_1 = \\eta_2$): $T_2 = \\sqrt{T_1 T_3}$ (geometric mean). Overall combined efficiency is $\\eta_{\\text{net}} = \\eta_1 + \\eta_2 - \\eta_1\\eta_2 = 1 - \\frac{T_3}{T_1}$.",
        [
          "Proof for equal work: $\\frac{W_1}{Q_2} = \\frac{T_1 - T_2}{T_2}$ and $\\frac{W_2}{Q_2} = \\frac{T_2 - T_3}{T_2} \\implies T_1 - T_2 = T_2 - T_3 \\implies T_2 = \\frac{T_1 + T_3}{2}$.",
          "Proof for equal efficiency: $1 - \\frac{T_2}{T_1} = 1 - \\frac{T_3}{T_2} \\implies T_2^2 = T_1 T_3 \\implies T_2 = \\sqrt{T_1 T_3}$.",
          "Overall efficiency $\\eta_{\\text{net}}$ matches a single Carnot engine between $T_1$ and $T_3$."
        ],
        {
          formulas: [f("Equal Work", "T_2 = \\frac{T_1 + T_3}{2}"), f("Equal Efficiency", "T_2 = \\sqrt{T_1 T_3}"), f("Combined Efficiency", "\\eta_{\\text{net}} = \\eta_1 + \\eta_2 - \\eta_1\\eta_2")],
          trap: "Swapping arithmetic mean and geometric mean between the equal-work and equal-efficiency cases!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carnot", "Shortcut"]
        }
      ),
      fc(
        "Refrigerator & Heat Pump (COP)",
        "Refrigerators",
        "Write the Coefficient of Performance for a refrigerator ($\\beta$) and a heat pump ($\\text{COP}_{\\text{HP}}$), and link $\\beta$ to Carnot $\\eta$.",
        "Refrigerator: $\\beta = \\frac{Q_C}{W} = \\frac{Q_C}{Q_H - Q_C}$; ideal $\\beta = \\frac{T_C}{T_H - T_C}$. Heat pump: $\\text{COP}_{\\text{HP}} = \\frac{Q_H}{W} = \\frac{T_H}{T_H - T_C} = 1 + \\beta$. Link to engine efficiency: $\\beta = \\frac{1 - \\eta}{\\eta}$.",
        [
          "Unlike efficiency ($< 1$), COP ($\\beta$) is typically GREATER than $1$ (often $3$ to $6$).",
          "Energy balance: $Q_H = Q_C + W$ (more heat is dumped into the kitchen than removed from inside the fridge!).",
          "Therefore, leaving a refrigerator door open inside a closed insulated room WARMS the room up!"
        ],
        {
          formulas: [f("Refrigerator COP", "\\beta = \\frac{Q_C}{W} = \\frac{T_C}{T_H - T_C}"), f("Heat Pump COP", "\\text{COP}_{\\text{HP}} = 1 + \\beta = \\frac{T_H}{T_H - T_C}"), f("Engine-Fridge Link", "\\beta = \\frac{1 - \\eta}{\\eta}")],
          trap: "Thinking an open refrigerator cools a sealed room (net electrical work $W$ enters the room, so room temperature RISES!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Refrigerator", "PYQ"]
        }
      ),
      fc(
        "Entropy Change Formulas",
        "Entropy",
        "Write the entropy change $\\Delta S$ for a reversible process, phase change, and an ideal gas transitioning from $(T_1, V_1, P_1)$ to $(T_2, V_2, P_2)$.",
        "$dS = \\frac{dQ_{\\text{rev}}}{T}$; phase change $\\Delta S = \\frac{mL}{T}$; ideal gas $\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$.",
        [
          "Because entropy is a STATE function, compute $\\Delta S$ for an irreversible process (like free expansion) along ANY reversible path connecting the same endpoints!",
          "In a reversible adiabatic process: $dQ_{\\text{rev}} = 0 \\implies \\Delta S = 0$ (isentropic).",
          "On a $T$-$S$ diagram, the enclosed area of a cycle equals net heat absorbed ($Q_{\\text{net}} = W_{\\text{net}}$), and a Carnot cycle is a pure RECTANGLE!"
        ],
        {
          formulas: [f("Ideal Gas T-V", "\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}"), f("Ideal Gas T-P", "\\Delta S = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}")],
          trap: "Saying $\\Delta S = 0$ for an IRREVERSIBLE adiabatic process like free expansion (only REVERSIBLE adiabatic is isentropic; free expansion has $\\Delta S = nR\\ln(V_2/V_1) > 0$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Entropy", "Trap"]
        }
      )
    ],
    notes: [
      note(
        "Zeroth Law, First Law & Sign Conventions",
        [
          "Zeroth Law defines temperature; state functions ($P, V, T, U, S$) depend only on state; path functions ($Q, W$) depend on path.",
          "Ideal gas internal energy depends strictly on $T$: $\\Delta U = nC_V\\Delta T = \\frac{f}{2}nR\\Delta T = \\frac{P_2 V_2 - P_1 V_1}{\\gamma - 1}$ in EVERY process.",
          "Physics First Law: $\\Delta Q = \\Delta U + \\Delta W$, with $\\Delta W = \\int P\\,dV$ ($> 0$ for expansion, $< 0$ for compression).",
          "Watch out: Chemistry uses $W_{\\text{chem}} = -\\int P\\,dV$ (work ON gas), giving $\\Delta U = q + w_{\\text{chem}}$.",
          "Mayer's relation for ideal gases: $C_P - C_V = R$, $C_V = \\frac{R}{\\gamma - 1}$, $C_P = \\frac{\\gamma R}{\\gamma - 1}$."
        ],
        {
          highYield: true,
          values: [v("Physics Work Sign", "+ when gas expands (dV > 0)"), v("Ideal Gas U", "Function of T only")],
          formulas: [f("First Law", "\\Delta Q = \\Delta U + \\Delta W"), f("Internal Energy", "\\Delta U = nC_V\\Delta T")]
        }
      ),
      note(
        "Standard Thermodynamic Processes",
        [
          "Isochoric ($V = \\text{const}$): $W = 0$, $Q = \\Delta U = nC_V\\Delta T$; on $P$-$T$ plot, steeper line means smaller $V$.",
          "Isobaric ($P = \\text{const}$): $W = P\\Delta V = nR\\Delta T$, $Q = nC_P\\Delta T$, $\\frac{\\Delta U}{Q} = \\frac{1}{\\gamma}$, $\\frac{W}{Q} = 1 - \\frac{1}{\\gamma}$.",
          "Isothermal ($T = \\text{const}$): $\\Delta U = 0$, $Q = W = nRT\\ln(V_2/V_1) = nRT\\ln(P_1/P_2)$, slope $= -P/V$, $B_T = P$, $C = \\infty$.",
          "Adiabatic ($Q = 0$): $PV^\\gamma = \\text{const}$, $TV^{\\gamma-1} = \\text{const}$, $T^\\gamma P^{1-\\gamma} = \\text{const}$; $W = -\\Delta U = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}$; slope $= -\\gamma P/V$, $B_S = \\gamma P$, $C = 0$.",
          "Same volume expansion: $W_{\\text{bar}} > W_{\\text{iso}} > W_{\\text{ad}}$; same volume compression: $|W_{\\text{ad}}| > |W_{\\text{iso}}| > |W_{\\text{bar}}|$."
        ],
        {
          highYield: true,
          values: [v("Adiabatic / Isothermal Slope", "Ratio equals gamma > 1"), v("Isobaric W/Q", "Mono 2/5, Dia 2/7, Poly 1/4")],
          formulas: [f("Isothermal W", "W = nRT\\ln\\frac{V_2}{V_1}"), f("Adiabatic W", "W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}")]
        }
      ),
      note(
        "Polytropic & General Processes",
        [
          "For $PV^x = \\text{const}$: molar heat capacity $C = C_V + \\frac{R}{1 - x} = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}$ and work $W = \\frac{nR(T_1 - T_2)}{x - 1}$.",
          "General molar heat capacity for any process: $C = C_V + \\frac{P}{n}\\frac{dV}{dT}$ (negative when $1 < x < \\gamma$).",
          "Straight-line expansion $P = P_0 - kV$: temperature peaks at midpoint $V = P_0/(2k)$ with $T_{\\max} = \\frac{P_0^2}{4knR}$; heat changes from absorbed to rejected at $V = \\frac{\\gamma}{\\gamma + 1}\\frac{P_0}{k}$.",
          "Free expansion into vacuum (insulated): $Q = 0, W = 0, \\Delta U = 0 \\implies T_f = T_i$, irreversible, $\\Delta S = nR\\ln(V_2/V_1) > 0$.",
          "Insulated mixing of ideal gases (no work): $T_f = \\frac{n_1 C_{V1} T_1 + n_2 C_{V2} T_2}{n_1 C_{V1} + n_2 C_{V2}}$."
        ],
        {
          highYield: true,
          values: [v("Negative C Range", "1 < x < gamma"), v("Free Expansion W", "Strictly 0")],
          formulas: [f("Polytropic C", "C = \\frac{R}{\\gamma - 1} + \\frac{R}{1 - x}"), f("Adiabatic Mix", "T_f = \\frac{\\sum n_i C_{Vi} T_i}{\\sum n_i C_{Vi}}")]
        }
      ),
      note(
        "Cyclic Processes, Heat Engines & Carnot Cycle",
        [
          "Closed cycle: $\\Delta U = 0$, $W_{\\text{net}} = Q_{\\text{net}} = \\text{enclosed } P\\text{-}V \\text{ area}$ (CW = $+W$, CCW = $-W$; reversed if axes are $V$-$P$!).",
          "Thermal efficiency: $\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{in}}} = 1 - \\frac{|Q_{\\text{out}}|}{Q_{\\text{in}}}$ (denominator uses ONLY heat-absorbed legs!).",
          "Carnot cycle (2 isotherms + 2 adiabats): max theoretical efficiency $\\eta = 1 - \\frac{T_C}{T_H}$ (Kelvin ONLY!), with $\\frac{V_2}{V_1} = \\frac{V_3}{V_4}$.",
          "Two Carnot engines in series ($T_1 \\to T_2 \\to T_3$): equal work $\\implies T_2 = \\frac{T_1 + T_3}{2}$; equal efficiency $\\implies T_2 = \\sqrt{T_1 T_3}$; combined $\\eta = \\eta_1 + \\eta_2 - \\eta_1\\eta_2$."
        ],
        {
          highYield: true,
          values: [v("Series Carnot Equal W", "T_2 = (T_1 + T_3)/2"), v("Series Carnot Equal eta", "T_2 = sqrt(T_1 T_3)")],
          formulas: [f("Efficiency", "\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}"), f("Carnot", "\\eta = 1 - \\frac{T_C}{T_H}")]
        }
      ),
      note(
        "Refrigerators, Heat Pumps & Entropy",
        [
          "Refrigerator COP: $\\beta = \\frac{Q_C}{W} = \\frac{T_C}{T_H - T_C} = \\frac{1 - \\eta}{\\eta}$ (typically $> 1$).",
          "Heat pump COP: $\\text{COP}_{\\text{HP}} = \\frac{Q_H}{W} = \\frac{T_H}{T_H - T_C} = 1 + \\beta$.",
          "Open fridge in a sealed room warms the room because $Q_H = Q_C + W > Q_C$.",
          "Entropy change (state function): $\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$.",
          "Phase transition at constant $T$: $\\Delta S = \\frac{mL}{T}$; reversible adiabatic has $\\Delta S = 0$; universe always satisfies $\\Delta S_{\\text{universe}} \\ge 0$."
        ],
        {
          highYield: true,
          values: [v("Carnot on T-S Graph", "Exact rectangle"), v("HP vs Fridge", "COP_HP = 1 + beta")],
          formulas: [f("Fridge COP", "\\beta = \\frac{T_C}{T_H - T_C}"), f("Ideal Gas Entropy", "\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1}")]
        }
      )
    ],
    mindMap: [
      branch("Laws & Basics", "Zeroth law, First law & internal energy", [
        ["Physics 1st Law", "dQ = dU + dW; W > 0 on expansion", "\\Delta Q = \\Delta U + \\Delta W", true],
        ["Ideal Gas U", "Depends ONLY on T in every process", "\\Delta U = nC_V\\Delta T", true],
        ["2nd Law", "No 100% cyclic engine; delta S_univ >= 0", "\\Delta S_{\\text{univ}} \\ge 0", false]
      ]),
      branch("Standard Processes", "Isochoric, isobaric, isothermal & adiabatic", [
        ["Isochoric & Isobaric", "W = 0 vs W = nR delta T; W/Q = 1 - 1/gamma", "\\frac{W}{Q} = 1 - \\frac{1}{\\gamma}", true],
        ["Isothermal", "dU = 0, Q = W = nRT ln(V2/V1), slope = -P/V", "W = nRT\\ln\\frac{V_2}{V_1}", true],
        ["Adiabatic", "Q = 0, PV^gamma = const, steeper by gamma", "W = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}", true]
      ]),
      branch("Polytropic & Irreversible", "General PV^x, free expansion & mixing", [
        ["Polytropic C", "Covers all processes; negative for 1 < x < gamma", "C = C_V + \\frac{R}{1 - x}", true],
        ["Free Expansion", "Q = W = dU = 0, T_f = T_i, dS > 0", "\\Delta S = nR\\ln\\frac{V_2}{V_1}", true],
        ["Adiabatic Mix", "Conserve total internal energy U", "T_f = \\frac{\\sum n_i C_{Vi} T_i}{\\sum n_i C_{Vi}}", false]
      ]),
      branch("Engines & Entropy", "Cycles, Carnot, refrigerators & S", [
        ["Cycle Efficiency", "Enclosed area / Q_absorbed only", "\\eta = \\frac{W_{\\text{net}}}{Q_{\\text{in}}}", true],
        ["Carnot Cycle", "Kelvin only! Series: AM (eq W), GM (eq eta)", "\\eta = 1 - \\frac{T_C}{T_H}", true],
        ["Fridge & Entropy", "beta = (1-eta)/eta; COP_HP = 1 + beta", "\\beta = \\frac{T_C}{T_H - T_C}", true]
      ])
    ]
  }
];

export default PACK;