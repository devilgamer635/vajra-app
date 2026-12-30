import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "center-of-mass-and-collisions",
    overview: "Discrete & continuous center of mass, cavity method, COM dynamics, linear momentum conservation, 1D/oblique collisions, bouncing balls, and variable-mass rockets.",
    flashcards: [
      fc(
        "Discrete & Continuous COM",
        "Center of Mass",
        "Write the general formula for COM and the two-body distance split from the COM.",
        "$\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i} = \\frac{1}{M}\\int \\vec{r}\\,dm$; for two masses separated by $d$, $r_1 = \\frac{m_2 d}{m_1 + m_2}$ and $r_2 = \\frac{m_1 d}{m_1 + m_2}$.",
        [
          "COM always lies closer to the heavier mass ($m_1 r_1 = m_2 r_2$).",
          "COM is independent of the choice of coordinate origin and need not lie inside the material body (e.g. a ring).",
          "For uniform bodies, mass weighting reduces to length ($dl$), area ($dA$), or volume ($dV$) weighting."
        ],
        {
          formulas: [f("Discrete COM", "\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}"), f("Two-Body Split", "r_1 = \\frac{m_2 d}{m_1 + m_2},\\; r_2 = \\frac{m_1 d}{m_1 + m_2}")],
          trap: "Putting $m_1$ in the numerator for $r_1$ instead of $m_2$ (remember heavier mass is CLOSER to COM!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Standard Bodies COM Table (2D)",
        "COM of Continuous Bodies",
        "State the exact COM position (from center/base) of a semicircular wire, circular arc, semicircular disc, and triangular plate.",
        "Semicircular wire: $\\frac{2R}{\\pi}$; circular arc (half-angle $\\alpha$): $\\frac{R\\sin\\alpha}{\\alpha}$; semicircular disc: $\\frac{4R}{3\\pi}$; circular sector (half-angle $\\alpha$): $\\frac{2R\\sin\\alpha}{3\\alpha}$; triangle: $\\frac{h}{3}$ from base.",
        [
          "Check limit $\\alpha = \\pi/2$: arc formula $\\frac{R\\sin(\\pi/2)}{\\pi/2} = \\frac{2R}{\\pi}$ and sector formula $= \\frac{4R}{3\\pi}$.",
          "For a quarter-ring ($\\alpha = \\pi/4$): $x_{\\text{cm}} = y_{\\text{cm}} = \\frac{2R}{\\pi}$ (radial distance $= \\frac{2\\sqrt{2}R}{\\pi}$).",
          "For a quarter-disc: $x_{\\text{cm}} = y_{\\text{cm}} = \\frac{4R}{3\\pi}$ (radial distance $= \\frac{4\\sqrt{2}R}{3\\pi}$)."
        ],
        {
          formulas: [f("Wire & Disc", "y_{\\text{wire}} = \\frac{2R}{\\pi},\\quad y_{\\text{disc}} = \\frac{4R}{3\\pi}"), f("Arc & Sector", "r_{\\text{arc}} = \\frac{R\\sin\\alpha}{\\alpha},\\quad r_{\\text{sec}} = \\frac{2R\\sin\\alpha}{3\\alpha}")],
          trap: "Swapping $\\frac{2R}{\\pi}$ (wire) and $\\frac{4R}{3\\pi}$ (disc) — note $\\frac{2}{\\pi} \\approx 0.637 > \\frac{4}{3\\pi} \\approx 0.424$ because wire mass sits further out on the rim!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Table", "High-Yield"]
        }
      ),
      fc(
        "Standard Bodies COM Table (3D)",
        "COM of Continuous Bodies",
        "State the exact COM height from center/base for hollow hemisphere, solid hemisphere, hollow cone, and solid cone.",
        "Hollow hemisphere: $\\frac{R}{2}$ from center; solid hemisphere: $\\frac{3R}{8}$ from center; hollow cone: $\\frac{h}{3}$ from base; solid cone (or pyramid): $\\frac{h}{4}$ from base.",
        [
          "Notice the uniform hollow > solid pattern: $\\frac{R}{2} > \\frac{3R}{8}$ and $\\frac{h}{3} > \\frac{h}{4}$.",
          "If asked from the APEX of a cone, subtract from $h$: hollow cone $= \\frac{2h}{3}$, solid cone $= \\frac{3h}{4}$.",
          "For a hollow hemisphere of radius $R$ sitting on a flat table, its COM is at height $\\frac{R}{2}$ above the rim."
        ],
        {
          formulas: [f("Hemispheres", "y_{\\text{hollow}} = \\frac{R}{2},\\quad y_{\\text{solid}} = \\frac{3R}{8}"), f("Cones (from base)", "y_{\\text{hollow}} = \\frac{h}{3},\\quad y_{\\text{solid}} = \\frac{h}{4}")],
          trap: "Giving $\\frac{h}{4}$ when the question asks for distance from the VERTEX/APEX instead of the base!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Table", "PYQ"]
        }
      ),
      fc(
        "Cavity (Negative Mass) Method",
        "Center of Mass",
        "How do you find the COM of a body with a cavity removed, and what are the classic disc/sphere results?",
        "Treat the cavity as negative mass $-m$: $\\vec{r}_{\\text{cm}} = \\frac{M\\vec{r}_1 - m\\vec{r}_2}{M - m}$. For a hole of radius $R/2$ touching the rim of a uniform disc ($R$), COM shifts by $\\frac{R}{6}$ away; for a solid sphere ($R$), it shifts by $\\frac{R}{14}$ away.",
        [
          "Disc check: $m/M = (R/2)^2/R^2 = 1/4$, $r_2 = R/2 \\implies x_{\\text{cm}} = \\frac{0 - (1/4)(R/2)}{1 - 1/4} = -\\frac{R}{6}$.",
          "Sphere check: $m/M = (R/2)^3/R^3 = 1/8$, $r_2 = R/2 \\implies x_{\\text{cm}} = \\frac{0 - (1/8)(R/2)}{1 - 1/8} = -\\frac{R}{14}$.",
          "Remember $M$ is the mass of the COMPLETE uncut body (not the remaining body!)."
        ],
        {
          formulas: [f("Cavity Formula", "\\vec{r}_{\\text{cm}} = \\frac{M\\vec{r}_1 - m\\vec{r}_2}{M - m}"), f("Classic Shifts", "\\Delta x_{\\text{disc}} = \\frac{R}{6},\\quad \\Delta x_{\\text{sphere}} = \\frac{R}{14}")],
          trap: "Using $r^2$ instead of $r^3$ for a 3D spherical cavity, or putting $M + m$ instead of $M - m$ in the denominator.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "JEE Main"]
        }
      ),
      fc(
        "Motion of COM & Internal Forces",
        "COM Dynamics",
        "Write the equations of motion for the COM of a multi-particle system.",
        "$\\vec{v}_{\\text{cm}} = \\frac{\\vec{P}_{\\text{sys}}}{M}$ and $\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}$; internal forces cancel in pairs and can NEVER accelerate the COM.",
        [
          "If a projectile explodes in mid-air into fragments, the COM of all fragments continues along the EXACT same parabolic trajectory until a fragment hits the ground.",
          "If $\\vec{F}_{\\text{ext}} = \\vec{0}$ and $\\vec{v}_{\\text{cm},i} = \\vec{0}$, the COM remains permanently fixed ($\\Delta\\vec{r}_{\\text{cm}} = \\vec{0}$).",
          "Once one fragment hits the ground, the ground exerts a new external impulse/normal force, so the COM path changes."
        ],
        {
          formulas: [f("COM Newton Law", "\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}"), f("Fixed COM", "\\sum m_i \\Delta \\vec{r}_i = \\vec{0}")],
          trap: "Assuming an internal explosion alters the COM path while all fragments are still in flight.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Concept"]
        }
      ),
      fc(
        "Man-Boat & Block-Wedge Shift",
        "COM Conservation",
        "A man of mass $m$ walks length $L$ across a boat of mass $M$ on frictionless water. How far does the boat move?",
        "Since $F_{\\text{ext},x} = 0$ and system starts at rest, $\\Delta x_{\\text{cm}} = 0 \\implies$ boat shifts backward by $\\Delta x_b = \\frac{mL}{M + m}$ and man advances by $\\frac{ML}{M + m}$ relative to ground.",
        [
          "Sign check: $m(L - x_b) - Mx_b = 0 \\implies x_b = \\frac{mL}{M+m}$.",
          "Identical rule for a block $m$ sliding down a smooth free wedge $M$ of horizontal base $b$: wedge recoils by $\\Delta x_w = \\frac{mb}{M+m}$.",
          "Works ONLY if horizontal external force (water drag / floor friction) is zero!"
        ],
        {
          formulas: [f("Boat Recoil", "\\Delta x_{\\text{boat}} = \\frac{mL}{M + m}"), f("Man Ground Shift", "\\Delta x_{\\text{man}} = \\frac{ML}{M + m}")],
          trap: "Writing $mL = Mx_b$ by using man's displacement RELATIVE to boat ($L$) instead of his ground displacement ($L - x_b$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Conservation of Linear Momentum",
        "Momentum Conservation",
        "State the exact condition for linear momentum conservation, including axis-wise conservation.",
        "$\\vec{P}_{\\text{sys}} = \\text{const}$ whenever $\\vec{F}_{\\text{ext}} = \\vec{0}$; along a single axis (say $x$), $P_x = \\text{const}$ whenever $F_{\\text{ext},x} = 0$, even if $F_{\\text{ext},y} \\ne 0$.",
        [
          "Recoil of gun ($M$) firing bullet ($m$) at muzzle speed $v_{\\text{rel}}$ relative to gun: $v_{\\text{gun}} = \\frac{m v_{\\text{rel}}}{M + m}$.",
          "If bullet speed $v$ is given relative to GROUND: $v_{\\text{gun}} = \\frac{mv}{M}$.",
          "During a brief mid-air explosion or collision, gravity ($mg\\Delta t \\to 0$) is negligible compared to huge internal impulsive forces, so total momentum is conserved across the instant of impact."
        ],
        {
          formulas: [f("Axis Conservation", "F_{\\text{ext},x} = 0 \\implies \\Delta P_x = 0"), f("Gun Recoil (Relative)", "v_g = \\frac{m v_{\\text{rel}}}{M + m}")],
          trap: "Forgetting to check whether muzzle velocity is specified relative to the GROUND or relative to the GUN.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "Trap"]
        }
      ),
      fc(
        "Reduced Mass & C-Frame Kinetic Energy",
        "C-Frame Analysis",
        "Decompose the total kinetic energy of a two-body system into COM and relative parts using reduced mass $\\mu$.",
        "$K_{\\text{sys}} = K_{\\text{cm}} + K_{\\text{rel}} = \\frac{1}{2}(m_1 + m_2)v_{\\text{cm}}^2 + \\frac{1}{2}\\mu v_{\\text{rel}}^2$, where $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$.",
        [
          "If $\\vec{F}_{\\text{ext}} = \\vec{0}$, $K_{\\text{cm}}$ is strictly LOCKED and cannot be converted into potential energy or heat!",
          "Therefore, the MAXIMUM energy available for spring compression or inelastic heat loss is $K_{\\text{rel}} = \\frac{1}{2}\\mu v_{\\text{rel}}^2$.",
          "For two blocks connected by a spring $k$: max compression satisfies $\\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}\\mu v_{\\text{rel},0}^2$."
        ],
        {
          formulas: [f("Reduced Mass", "\\mu = \\frac{m_1 m_2}{m_1 + m_2}"), f("KE Decomposition", "K_{\\text{sys}} = \\frac{1}{2}(m_1+m_2)v_{\\text{cm}}^2 + \\frac{1}{2}\\mu v_{\\text{rel}}^2")],
          trap: "Setting total initial kinetic energy $\\frac{1}{2}m_1 u_1^2$ equal to $\\frac{1}{2}kx_{\\max}^2$ when the second block is free to move.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "High-Yield"]
        }
      ),
      fc(
        "Coefficient of Restitution (e)",
        "Collisions",
        "Define coefficient of restitution $e$ in terms of velocities and impulses, and classify collision types.",
        "$e = \\frac{\\text{velocity of separation along LOI}}{\\text{velocity of approach along LOI}} = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{J_{\\text{reformation}}}{J_{\\text{deformation}}}$; $e = 1$ (elastic), $0 < e < 1$ (inelastic), $e = 0$ (perfectly inelastic).",
        [
          "$e$ applies strictly along the Line of Impact (LOI — the common normal at the contact point).",
          "In an elastic collision, KE is conserved ONLY between before and after impact — during contact, some KE is temporarily stored as elastic deformation PE!",
          "At maximum deformation during any head-on collision, both bodies momentarily share the same velocity $v_{\\text{cm}}$."
        ],
        {
          formulas: [f("Velocity Form", "e = \\frac{v_2 - v_1}{u_1 - u_2}"), f("Impulse Form", "e = \\frac{J_{\\text{ref}}}{J_{\\text{def}}}")],
          trap: "Saying kinetic energy remains constant THROUGHOUT an elastic collision (it dips to a minimum at maximum compression!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Collisions", "Concept"]
        }
      ),
      fc(
        "1D Head-On Collision Formulas",
        "Collisions",
        "Write the exact final velocities $v_1$ and $v_2$ after a 1D head-on collision with restitution $e$.",
        "$v_1 = \\frac{(m_1 - e m_2)u_1 + (1 + e)m_2 u_2}{m_1 + m_2}$ and $v_2 = \\frac{(m_2 - e m_1)u_2 + (1 + e)m_1 u_1}{m_1 + m_2}$.",
        [
          "Compact C-frame memory form: $v_1 = (1 + e)v_{\\text{cm}} - e u_1$ and $v_2 = (1 + e)v_{\\text{cm}} - e u_2$ (check: for $e=1$, $v_i = 2v_{\\text{cm}} - u_i$!).",
          "For $e = 1$ (elastic): $v_1 = \\frac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2}$ and $v_2 = \\frac{(m_2 - m_1)u_2 + 2m_1 u_1}{m_1 + m_2}$.",
          "For $e = 0$ (sticking): $v_1 = v_2 = v_{\\text{cm}} = \\frac{m_1 u_1 + m_2 u_2}{m_1 + m_2}$."
        ],
        {
          formulas: [f("General v1", "v_1 = \\frac{(m_1 - e m_2)u_1 + (1+e)m_2 u_2}{m_1 + m_2}"), f("C-Frame Shortcut", "v_i = (1 + e)v_{\\text{cm}} - e u_i")],
          trap: "Forgetting signs of $u_1$ and $u_2$ when particles approach each other from opposite directions!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Elastic Collision Special Cases & KE Transfer",
        "Collisions",
        "State the 3 classic elastic ($e=1$) special cases and the fractional KE transferred to a stationary target $m_2$.",
        "1) $m_1 = m_2$: velocities exchange. 2) $m_1 \\gg m_2, u_2 = 0$: $v_1 \\approx u_1, v_2 \\approx 2u_1$. 3) $m_1 \\ll m_2, u_2 = 0$: $v_1 \\approx -u_1, v_2 \\approx 0$. Fractional KE transferred $= \\frac{4m_1 m_2}{(m_1 + m_2)^2}$.",
        [
          "Maximum ($100\\%$) kinetic energy transfer occurs when $m_1 = m_2$ (used in nuclear reactor moderators!).",
          "Fractional KE retained by projectile $m_1$ is $\\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)^2$.",
          "Notice $\\frac{4m_1 m_2}{(m_1 + m_2)^2} + \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)^2 = 1$."
        ],
        {
          formulas: [f("KE Transferred Fraction", "\\frac{\\Delta K_2}{K_1} = \\frac{4m_1 m_2}{(m_1 + m_2)^2}"), f("Heavy Hits Light", "v_1 \\approx u_1,\\quad v_2 \\approx 2u_1")],
          trap: "Thinking a truck hitting a stationary tennis ball gives the ball speed $u_1$ instead of $2u_1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Kinetic Energy Loss in Inelastic Collisions",
        "Collisions",
        "Write the exact formula for mechanical energy lost as heat/sound in a 1D collision with restitution $e$.",
        "$\\Delta K_{\\text{loss}} = \\frac{1}{2}\\mu (u_1 - u_2)^2 (1 - e^2) = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2 (1 - e^2)$.",
        [
          "Strictly zero when $e = 1$ (elastic) and maximum when $e = 0$ (perfectly inelastic: $\\Delta K_{\\max} = \\frac{1}{2}\\mu(u_1 - u_2)^2$).",
          "Notice $(u_1 - u_2)$ is the signed relative approach speed — if moving toward each other with speeds $v_a, v_b$, use $(v_a + v_b)^2$.",
          "In an oblique collision, replace $(u_1 - u_2)$ with the relative approach velocity ALONG the Line of Impact."
        ],
        {
          formulas: [f("KE Loss", "\\Delta K_{\\text{loss}} = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2(1 - e^2)")],
          trap: "Writing $(1 - e)$ instead of $(1 - e^2)$ in the kinetic energy loss formula.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "Trap"]
        }
      ),
      fc(
        "Oblique Collision of Smooth Spheres",
        "Oblique Collisions",
        "State the 3 governing equations for an oblique collision between two smooth spheres.",
        "1) Perpendicular to LOI: individual velocities are unchanged ($v_{1\\perp} = u_{1\\perp}, v_{2\\perp} = u_{2\\perp}$). 2) Along LOI: total momentum is conserved. 3) Along LOI: $v_{2\\parallel} - v_{1\\parallel} = e(u_{1\\parallel} - u_{2\\parallel})$.",
        [
          "Because spheres are smooth, impulsive normal force acts purely along the line joining centers (LOI).",
          "For an ELASTIC ($e=1$) oblique collision between two IDENTICAL masses with one initially at rest, their final velocities are ALWAYS perpendicular ($\\theta_1 + \\theta_2 = 90^\\circ$).",
          "Impact parameter $b$ satisfies $\\sin\\theta = \\frac{b}{R_1 + R_2}$ where $\\theta$ is the angle between $\\vec{u}_1$ and LOI."
        ],
        {
          formulas: [f("Equal-Mass Elastic Angle", "\\theta_1 + \\theta_2 = 90^\\circ"), f("Impact Parameter", "\\sin\\theta = \\frac{b}{R_1 + R_2}")],
          trap: "Applying the restitution formula $e = (v_2 - v_1)/(u_1 - u_2)$ to total speeds instead of components along the Line of Impact.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Oblique", "JEE Main"]
        }
      ),
      fc(
        "Repeated Bouncing on a Fixed Floor",
        "Collisions with Surface",
        "A ball is dropped from height $h_0$ onto a horizontal floor (restitution $e$). Find $h_n$, total distance $D$, and total time $T$.",
        "$v_n = e^n\\sqrt{2gh_0}$, $h_n = e^{2n}h_0$, total distance $D = h_0\\left(\\frac{1 + e^2}{1 - e^2}\\right)$, and total time $T = \\sqrt{\\frac{2h_0}{g}}\\left(\\frac{1 + e}{1 - e}\\right)$.",
        [
          "Total impulse delivered to the floor across infinite bounces is $J_{\\text{total}} = m\\sqrt{2gh_0}\\left(\\frac{1 + e}{1 - e}\\right) = mgT$.",
          "Average force exerted on the floor over total time $T$ equals simply $mg$!",
          "For an oblique bounce off a smooth floor at angle $\\theta$ to the normal: rebound angle $\\phi$ satisfies $\\tan\\phi = \\frac{\\tan\\theta}{e}$ and $v = u\\sqrt{\\sin^2\\theta + e^2\\cos^2\\theta}$."
        ],
        {
          formulas: [f("nth Height", "h_n = e^{2n}h_0"), f("Total Distance", "D = h_0\\frac{1 + e^2}{1 - e^2}"), f("Total Time", "T = \\sqrt{\\frac{2h_0}{g}}\\frac{1 + e}{1 - e}")],
          trap: "Writing $h_n = e^n h_0$ instead of $e^{2n} h_0$ (height scales as $v^2 \\propto e^{2n}$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Ballistic Pendulum",
        "Collision Applications",
        "A bullet of mass $m$ embeds into a suspended wooden block of mass $M$ ($L$), lifting it to height $h$. Find bullet speed $u$.",
        "Two-stage solve: (1) Momentum conserved in impact $\\Rightarrow v = \\frac{mu}{M + m}$; (2) Mechanical energy conserved in swing $\\Rightarrow v = \\sqrt{2gh}$, giving $u = \\frac{M + m}{m}\\sqrt{2gh}$.",
        [
          "Mechanical energy is NOT conserved during the impact! Fraction lost as heat $= \\frac{M}{M + m}$.",
          "If the bullet passes through with exit speed $u'$, replace $mu$ by $m(u - u')$: $Mv = m(u - u')$ and $v = \\sqrt{2gh}$.",
          "Minimum bullet speed for the block (on a string of length $L$) to complete a vertical circle: $v = \\sqrt{5gL} \\implies u_{\\min} = \\frac{M + m}{m}\\sqrt{5gL}$."
        ],
        {
          formulas: [f("Bullet Speed", "u = \\frac{M + m}{m}\\sqrt{2gh}"), f("Fractional KE Lost", "\\frac{\\Delta K}{K_i} = \\frac{M}{M + m}")],
          trap: "Equating initial bullet kinetic energy $\\frac{1}{2}mu^2$ directly to $(M + m)gh$ (misses the huge inelastic heat loss!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Application", "Trap"]
        }
      ),
      fc(
        "Rocket Propulsion Equation",
        "Variable Mass Systems",
        "Write the thrust force and velocity of a rocket (initial mass $m_0$, exhaust speed $u_{\\text{rel}}$ relative to rocket) with and without gravity.",
        "$F_{\\text{thrust}} = u_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|$; gravity-free velocity $v = v_0 + u_{\\text{rel}}\\ln\\left(\\frac{m_0}{m}\\right)$; in uniform gravity $g$: $v = v_0 + u_{\\text{rel}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$.",
        [
          "Instantaneous upward acceleration in gravity: $a = \\frac{u_{\\text{rel}}}{m}\\left|\\frac{dm}{dt}\\right| - g$.",
          "Minimum burn rate required just to lift off a pad: $\\left|\\frac{dm}{dt}\\right|_{\\min} = \\frac{m_0 g}{u_{\\text{rel}}}$.",
          "Remember $u_{\\text{rel}}$ is exhaust speed RELATIVE to the rocket, NOT relative to Earth."
        ],
        {
          formulas: [f("Rocket Velocity", "v = v_0 + u_{\\text{rel}}\\ln\\left(\\frac{m_0}{m}\\right) - gt"), f("Lift-Off Burn Rate", "\\left|\\frac{dm}{dt}\\right|_{\\min} = \\frac{m_0 g}{u_{\\text{rel}}}")],
          trap: "Using base-10 log ($\\log_{10}$) instead of natural log ($\\ln$) in the Tsiolkovsky rocket equation.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Variable Mass", "Formula"]
        }
      )
    ],
    notes: [
      note(
        "Center of Mass: Discrete, Continuous & Standard Shapes",
        [
          "Discrete COM: $\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}$; continuous COM: $\\vec{r}_{\\text{cm}} = \\frac{1}{M}\\int \\vec{r}\\,dm$.",
          "Two-particle split: distances from COM are inversely proportional to mass: $r_1 = \\frac{m_2 d}{m_1 + m_2}$ and $r_2 = \\frac{m_1 d}{m_1 + m_2}$.",
          "2D shapes: semicircular wire $= \\frac{2R}{\\pi}$, arc ($2\\alpha$) $= \\frac{R\\sin\\alpha}{\\alpha}$, semicircular disc $= \\frac{4R}{3\\pi}$, sector ($2\\alpha$) $= \\frac{2R\\sin\\alpha}{3\\alpha}$, triangle $= \\frac{h}{3}$ from base.",
          "3D shapes: hollow hemisphere $= \\frac{R}{2}$, solid hemisphere $= \\frac{3R}{8}$, hollow cone $= \\frac{h}{3}$ from base, solid cone $= \\frac{h}{4}$ from base.",
          "Cavity method (negative mass): $\\vec{r}_{\\text{cm}} = \\frac{M\\vec{r}_1 - m\\vec{r}_2}{M - m}$, where $M$ is the complete uncut mass.",
          "Standard cavity shifts ($R/2$ hole touching rim): uniform disc shifts by $\\frac{R}{6}$; solid sphere shifts by $\\frac{R}{14}$ away from the cavity."
        ],
        {
          highYield: true,
          values: [v("Wire vs Disc", "2R/pi vs 4R/(3 pi)"), v("Hollow vs Solid Hemisphere", "R/2 vs 3R/8"), v("Hollow vs Solid Cone", "h/3 vs h/4 from base")],
          formulas: [f("Cavity COM", "\\vec{r}_{\\text{cm}} = \\frac{M\\vec{r}_1 - m\\vec{r}_2}{M - m}"), f("Two-Body COM", "r_1 = \\frac{m_2 d}{m_1 + m_2}")]
        }
      ),
      note(
        "COM Dynamics & Zero-External-Force Shifts",
        [
          "System equation of motion: $\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}$; internal forces cancel pairwise and never move the COM.",
          "Mid-air explosion: COM continues along the original parabola until any fragment encounters an external force (ground).",
          "If $\\vec{F}_{\\text{ext},x} = 0$ and system starts from rest, $\\Delta x_{\\text{cm}} = 0 \\implies \\sum m_i \\Delta x_i = 0$.",
          "Man ($m$) walks $L$ on boat ($M$, smooth water): boat moves backward by $\\Delta x_b = \\frac{mL}{M+m}$; man moves forward by $\\frac{ML}{M+m}$.",
          "Block ($m$) slides down smooth movable wedge ($M$, base $b$): wedge recoils by $\\frac{mb}{M+m}$."
        ],
        {
          highYield: true,
          values: [v("Man-Boat Recoil", "mL / (M + m)"), v("Explosion Rule", "COM follows original parabola")],
          formulas: [f("COM Law", "\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}"), f("Zero Shift", "\\sum m_i \\Delta x_i = 0")]
        }
      ),
      note(
        "Linear Momentum & C-Frame Energy Decomposition",
        [
          "Total momentum $\\vec{P} = M\\vec{v}_{\\text{cm}}$ is conserved along any direction with zero net external force.",
          "Gun recoil: $v_g = \\frac{mv}{M}$ (if $v$ is ground speed of bullet) or $v_g = \\frac{mv_{\\text{rel}}}{M+m}$ (if $v_{\\text{rel}}$ is muzzle speed relative to gun).",
          "Reduced mass of a two-body system is $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$.",
          "Total kinetic energy splits cleanly into $K_{\\text{sys}} = \\frac{1}{2}(m_1+m_2)v_{\\text{cm}}^2 + \\frac{1}{2}\\mu v_{\\text{rel}}^2$.",
          "In an isolated spring-two-block system, maximum compression/extension occurs when both blocks reach $v_{\\text{cm}}$, giving $\\frac{1}{2}kx_{\\max}^2 = \\frac{1}{2}\\mu v_{\\text{rel},0}^2$."
        ],
        {
          highYield: true,
          values: [v("Reduced Mass", "mu = m1*m2 / (m1 + m2)"), v("Max Spring Energy", "Equals K_rel = (1/2) mu v_rel^2")],
          formulas: [f("KE Split", "K = K_{\\text{cm}} + \\frac{1}{2}\\mu v_{\\text{rel}}^2"), f("Spring Max Comp", "x_{\\max} = v_{\\text{rel},0}\\sqrt{\\frac{\\mu}{k}}")]
        }
      ),
      note(
        "1D Head-On Collisions & Coefficient of Restitution",
        [
          "Restitution $e = \\frac{v_2 - v_1}{u_1 - u_2} = \\frac{J_{\\text{ref}}}{J_{\\text{def}}}$ along the Line of Impact ($e = 1$ elastic, $0 < e < 1$ inelastic, $e = 0$ perfectly inelastic).",
          "General post-collision velocities: $v_1 = (1 + e)v_{\\text{cm}} - eu_1$ and $v_2 = (1 + e)v_{\\text{cm}} - eu_2$.",
          "Expanded forms: $v_1 = \\frac{(m_1 - e m_2)u_1 + (1 + e)m_2 u_2}{m_1 + m_2}$ and $v_2 = \\frac{(m_2 - e m_1)u_2 + (1 + e)m_1 u_1}{m_1 + m_2}$.",
          "Elastic special cases ($e=1$): equal masses exchange velocities; heavy hits stationary light ($v_2 \\approx 2u_1$); light hits stationary heavy ($v_1 \\approx -u_1$).",
          "Fractional KE transferred in elastic head-on impact to stationary $m_2$: $\\frac{4m_1 m_2}{(m_1+m_2)^2}$ (max $100\\%$ at $m_1 = m_2$).",
          "Energy lost in any 1D collision: $\\Delta K_{\\text{loss}} = \\frac{1}{2}\\mu (u_1 - u_2)^2 (1 - e^2)$."
        ],
        {
          highYield: true,
          values: [v("At Max Deformation", "Both velocities equal v_cm"), v("Max KE Loss", "Occurs at e = 0")],
          formulas: [f("C-Frame Velocity", "v_i = (1 + e)v_{\\text{cm}} - e u_i"), f("KE Loss", "\\Delta K = \\frac{1}{2}\\mu(u_1 - u_2)^2(1 - e^2)")]
        }
      ),
      note(
        "Oblique Collisions & Bouncing Balls",
        [
          "For smooth spheres in oblique impact: tangential velocity components (perpendicular to LOI) remain UNCHANGED for each body.",
          "Apply momentum conservation and $e$ strictly along the Line of Impact (line joining centers at contact).",
          "Equal-mass elastic oblique collision with a stationary target ALWAYS sends the two balls at $90^\\circ$ to each other.",
          "Ball dropped from $h_0$ on floor ($e$): $v_n = e^n\\sqrt{2gh_0}$, $h_n = e^{2n}h_0$, total distance $D = h_0\\frac{1+e^2}{1-e^2}$, total time $T = \\sqrt{\\frac{2h_0}{g}}\\frac{1+e}{1-e}$.",
          "Oblique bounce off smooth floor at angle $\\theta$ to normal: $\\tan\\phi = \\frac{\\tan\\theta}{e}$ (rebounds closer to the floor!)."
        ],
        {
          highYield: true,
          values: [v("nth Bounce Height", "e^(2n) * h_0"), v("Equal-Mass 2D Elastic", "theta_1 + theta_2 = 90 deg")],
          formulas: [f("Total Distance", "D = h_0\\frac{1 + e^2}{1 - e^2}"), f("Oblique Bounce", "\\tan\\phi = \\frac{\\tan\\theta}{e}")]
        }
      ),
      note(
        "Ballistic Pendulum & Variable-Mass Rockets",
        [
          "Ballistic pendulum: momentum conserved during embedding ($v = \\frac{mu}{M+m}$), then energy conserved during swing ($v = \\sqrt{2gh}$), giving $u = \\frac{M+m}{m}\\sqrt{2gh}$.",
          "Never equate $\\frac{1}{2}mu^2$ to $(M+m)gh$ — fraction $\\frac{M}{M+m}$ of initial KE is lost as heat in the wood.",
          "Variable-mass thrust: $F_{\\text{thrust}} = u_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|$; lift-off requires $u_{\\text{rel}}\\left|\\frac{dm}{dt}\\right| > m_0 g$.",
          "Rocket velocity equation: $v = v_0 + u_{\\text{rel}}\\ln\\left(\\frac{m_0}{m}\\right) - gt$ (omit $-gt$ in gravity-free space)."
        ],
        {
          highYield: false,
          values: [v("Ballistic Loss Fraction", "M / (M + m)"), v("Rocket Log Base", "Natural log ln(m0/m)")],
          formulas: [f("Ballistic Speed", "u = \\frac{M+m}{m}\\sqrt{2gh}"), f("Rocket Equation", "v = v_0 + u_{\\text{rel}}\\ln\\frac{m_0}{m} - gt")]
        }
      )
    ],
    mindMap: [
      branch("Center of Mass", "Locations, shapes & cavities", [
        ["Discrete & 2-Body", "r_1 = m_2 d / (m_1 + m_2)", "\\vec{r}_{\\text{cm}} = \\frac{\\sum m_i\\vec{r}_i}{M}", true],
        ["2D Shapes", "Wire 2R/pi, disc 4R/(3 pi), triangle h/3", "y_{\\text{disc}} = \\frac{4R}{3\\pi}", true],
        ["3D Shapes", "Hollow/solid hemi R/2, 3R/8; cones h/3, h/4", "y_{\\text{cone}} = \\frac{h}{4}", true],
        ["Cavity Method", "Negative mass -m; disc R/6, sphere R/14", "\\vec{r}_{\\text{cm}} = \\frac{M\\vec{r}_1 - m\\vec{r}_2}{M-m}", true]
      ]),
      branch("COM Dynamics", "External force & conservation", [
        ["Motion Law", "Internal forces never shift COM", "\\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}", true],
        ["Man-Boat & Wedge", "Zero horizontal external force => delta x_cm = 0", "\\Delta x_b = \\frac{mL}{M+m}", true],
        ["C-Frame Energy", "Only K_rel = (1/2) mu v_rel^2 is convertible", "\\mu = \\frac{m_1 m_2}{m_1 + m_2}", true]
      ]),
      branch("1D Collisions", "Restitution, velocities & heat loss", [
        ["Restitution e", "Separation / approach along LOI", "e = \\frac{v_2 - v_1}{u_1 - u_2}", true],
        ["Post-Impact Speeds", "C-frame form v_i = (1+e)v_cm - e u_i", "v_i = (1+e)v_{\\text{cm}} - e u_i", true],
        ["KE Loss", "Proportional to (1 - e^2) and reduced mass", "\\Delta K = \\frac{1}{2}\\mu(u_1-u_2)^2(1-e^2)", true]
      ]),
      branch("Oblique & Bounces", "2D impacts & repeated floor rebounds", [
        ["Smooth Spheres", "Perp to LOI unchanged; equal-mass elastic -> 90 deg", "\\theta_1 + \\theta_2 = 90^\\circ", false],
        ["Floor Rebounds", "h_n = e^(2n) h_0; D = h_0 (1+e^2)/(1-e^2)", "T = \\sqrt{\\frac{2h_0}{g}}\\frac{1+e}{1-e}", true]
      ]),
      branch("Applications", "Ballistic pendulum & rockets", [
        ["Ballistic Pendulum", "Conserve p at impact, E during swing", "u = \\frac{M+m}{m}\\sqrt{2gh}", false],
        ["Tsiolkovsky Rocket", "Thrust = u_rel |dm/dt|", "v = v_0 + u_{\\text{rel}}\\ln\\frac{m_0}{m} - gt", false]
      ])
    ]
  },

  {
    slug: "rotational-motion",
    overview: "Moment of inertia, parallel/perpendicular axes, torque, toppling, angular momentum & impulse, pure rolling on flats/inclines, slipping-to-rolling transition, and rigid-body dynamics.",
    flashcards: [
      fc(
        "Moment of Inertia & Radius of Gyration",
        "Moment of Inertia",
        "Define moment of inertia $I$ and radius of gyration $K$, and state what $I$ depends on.",
        "$I = \\sum m_i r_i^2 = \\int r^2\\,dm$ and $K = \\sqrt{\\frac{I}{M}}$; $I$ depends on mass, mass distribution relative to the axis, AND the exact position/orientation of the axis.",
        [
          "Unlike mass, $I$ is NOT a fixed property of a body — changing the axis changes $I$.",
          "Moving mass farther from the axis increases $I$ quadratically ($\\propto r^2$).",
          "For composite bodies about the SAME axis, moments of inertia simply add: $I_{\\text{total}} = I_1 + I_2 + \\dots$."
        ],
        {
          formulas: [f("Moment of Inertia", "I = \\int r^2\\,dm"), f("Radius of Gyration", "K = \\sqrt{\\frac{I}{M}}")],
          trap: "Assuming radius of gyration $K$ is the distance from the axis to the center of mass (it is the RMS distance, always $\\ge d_{\\text{cm}}$!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Core", "Definition"]
        }
      ),
      fc(
        "Standard MI Table: Rods, Rings & Discs",
        "Moment of Inertia",
        "Give the exact moments of inertia for a thin rod, circular ring, and uniform disc about their standard axes.",
        "Rod: $\\frac{ML^2}{12}$ (center $\\perp$), $\\frac{ML^2}{3}$ (end $\\perp$). Ring: $MR^2$ (central $\\perp$), $\\frac{MR^2}{2}$ (diameter). Disc/Solid cylinder: $\\frac{MR^2}{2}$ (central $\\perp$), $\\frac{MR^2}{4}$ (diameter).",
        [
          "Ring tangents: $\\frac{3}{2}MR^2$ (in plane), $2MR^2$ ($\\perp$ to plane).",
          "Disc tangents: $\\frac{5}{4}MR^2$ (in plane), $\\frac{3}{2}MR^2$ ($\\perp$ to plane).",
          "Rod at angle $\\theta$ to axis through one end: $I = \\frac{ML^2\\sin^2\\theta}{3}$; through center: $\\frac{ML^2\\sin^2\\theta}{12}$."
        ],
        {
          formulas: [f("Rod", "I_c = \\frac{ML^2}{12},\\quad I_{\\text{end}} = \\frac{ML^2}{3}"), f("Ring & Disc", "I_{\\text{ring}} = MR^2,\\quad I_{\\text{disc}} = \\frac{MR^2}{2}")],
          trap: "Confusing tangent-in-plane ($\\frac{5}{4}MR^2$) with tangent-perpendicular-to-plane ($\\frac{3}{2}MR^2$) for a disc!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Table", "High-Yield"]
        }
      ),
      fc(
        "Standard MI Table: Spheres, Plates & Cones",
        "Moment of Inertia",
        "Give the exact moments of inertia for hollow/solid spheres, rectangular/square plates, and hollow/solid cones.",
        "Hollow sphere: $\\frac{2}{3}MR^2$ (diameter), $\\frac{5}{3}MR^2$ (tangent). Solid sphere: $\\frac{2}{5}MR^2$ (diameter), $\\frac{7}{5}MR^2$ (tangent). Rectangular plate ($a\\times b$): $\\frac{M(a^2+b^2)}{12}$ (central $\\perp$). Hollow/solid cone: $\\frac{1}{2}MR^2$ / $\\frac{3}{10}MR^2$.",
        [
          "Square plate (side $a$): MI about ANY in-plane axis passing through its center (side-parallel, diagonal, or tilted!) is ALWAYS $\\frac{Ma^2}{12}$!",
          "Solid cylinder ($R, L$) about central transverse axis: $I = M\\left(\\frac{R^2}{4} + \\frac{L^2}{12}\\right)$.",
          "Annular disc (inner $R_1$, outer $R_2$) about central $\\perp$ axis: $I = \\frac{M}{2}(R_1^2 + R_2^2)$ (PLUS sign, not minus!)."
        ],
        {
          formulas: [f("Spheres", "I_{\\text{hollow}} = \\frac{2}{3}MR^2,\\quad I_{\\text{solid}} = \\frac{2}{5}MR^2"), f("Annular Disc", "I = \\frac{M}{2}(R_1^2 + R_2^2)"), f("Square Plate (any central in-plane)", "I = \\frac{Ma^2}{12}")],
          trap: "Writing $\\frac{M}{2}(R_2^2 - R_1^2)$ instead of $\\frac{M}{2}(R_1^2 + R_2^2)$ for an annular disc when $M$ is the actual mass of the annulus!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Table", "Trap"]
        }
      ),
      fc(
        "Parallel & Perpendicular Axes Theorems",
        "Moment of Inertia Theorems",
        "State both axis theorems and their STRICT validity conditions.",
        "Parallel Axis (any 1D/2D/3D body): $I = I_{\\text{cm}} + Md^2$ (must pass through COM!). Perpendicular Axis (STRICTLY 2D planar laminas in $xy$-plane): $I_z = I_x + I_y$.",
        [
          "$I_{\\text{cm}}$ is ALWAYS the minimum moment of inertia among all parallel axes.",
          "To jump between two non-COM parallel axes ($A \\to B$): first go $A \\to \\text{COM}$ ($I_{\\text{cm}} = I_A - Md_A^2$), then $\\text{COM} \\to B$ ($I_B = I_{\\text{cm}} + Md_B^2$).",
          "Perpendicular Axis Theorem CANNOT be applied to 3D bodies like spheres, cylinders, or cones!"
        ],
        {
          formulas: [f("Parallel Axis", "I = I_{\\text{cm}} + Md^2"), f("Perpendicular Axis (2D only)", "I_z = I_x + I_y")],
          trap: "Applying $I_B = I_A + Md_{AB}^2$ directly between two axes when NEITHER axis passes through the center of mass!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Theorem", "Trap"]
        }
      ),
      fc(
        "Cavity Moment of Inertia",
        "Moment of Inertia",
        "How do you compute the MI of a body with a cutout cavity (e.g., disc of radius $R$ with hole $R/2$ touching rim)?",
        "Compute $I_{\\text{rem}} = I_{\\text{whole}} - I_{\\text{cavity}}$ about the EXACT same target axis using the Parallel Axis Theorem for the cavity.",
        [
          "Example (disc $M, R$; hole $R/2$ touching rim, about original center $O$): $m = M/4$, $I_{\\text{cavity},O} = \\frac{1}{2}m(R/2)^2 + m(R/2)^2 = \\frac{3}{8}mR^2 = \\frac{3}{32}MR^2$.",
          "So $I_{\\text{rem},O} = \\frac{1}{2}MR^2 - \\frac{3}{32}MR^2 = \\frac{13}{32}MR^2$.",
          "Check carefully whether $M$ in the problem means original uncut mass or remaining mass."
        ],
        {
          formulas: [f("Cavity Subtraction", "I_{\\text{rem}} = I_{\\text{whole}} - \\left(I_{\\text{cav,cm}} + m d^2\\right)")],
          trap: "Subtracting $I_{\\text{cav,cm}}$ without shifting the cavity's MI to the target axis via $+md^2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["PYQ", "JEE Main"]
        }
      ),
      fc(
        "Torque & Rotational 2nd Law",
        "Torque & Dynamics",
        "Define torque $\\vec{\\tau}$ and state when $\\vec{\\tau}_P = I_P\\vec{\\alpha}$ is valid.",
        "$\\vec{\\tau} = \\vec{r}\\times\\vec{F}$ ($|\\tau| = r_\\perp F$); $\\vec{\\tau}_P = I_P\\vec{\\alpha}$ holds without pseudo-torque corrections ONLY if point $P$ is (1) fixed/inertial, (2) the COM, or (3) accelerating strictly along the line joining $P$ and COM.",
        [
          "A force passing through the axis or parallel to it produces ZERO torque.",
          "A pure couple (equal, opposite, parallel forces separated by $d$) produces the SAME torque $\\tau = Fd$ about EVERY point in space.",
          "Rotational work $W = \\int \\tau\\,d\\theta$ and rotational power $P = \\vec{\\tau}\\cdot\\vec{\\omega}$."
        ],
        {
          formulas: [f("Torque", "\\vec{\\tau} = \\vec{r} \\times \\vec{F}"), f("COM Dynamics", "\\vec{\\tau}_{\\text{cm}} = I_{\\text{cm}}\\vec{\\alpha}"), f("Power", "P = \\vec{\\tau}\\cdot\\vec{\\omega}")],
          trap: "Taking $\\tau = I\\alpha$ blindly about an arbitrary accelerating point (such as an accelerating contact point on a moving plank) without including the pseudo-force torque $-M(\\vec{r}_{\\text{cm}/P}\\times\\vec{a}_P)$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "JEE Adv"]
        }
      ),
      fc(
        "Rigid Body Equilibrium & Ladder Problems",
        "Static Equilibrium",
        "State the conditions for mechanical equilibrium and the fastest trick for ladder problems.",
        "Both $\\sum \\vec{F}_{\\text{ext}} = \\vec{0}$ and $\\sum \\vec{\\tau}_{\\text{ext}} = \\vec{0}$ about ANY chosen point; pick the torque pivot where the most unknown forces (like floor $N$ and $f$) intersect!",
        [
          "Uniform ladder leaning against a smooth vertical wall at angle $\\theta$ to rough floor: $N_{\\text{floor}} = mg$, $f = N_{\\text{wall}} = \\frac{mg}{2}\\cot\\theta$, so no-slip requires $\\mu_s \\ge \\frac{1}{2}\\cot\\theta$.",
          "If a body is in translational equilibrium ($\\sum \\vec{F} = \\vec{0}$), its net torque is identical about EVERY point.",
          "For a rigid rod hinged at a wall, the hinge exerts BOTH horizontal ($H$) and vertical ($V$) reaction components — never assume the hinge force lies along the rod!"
        ],
        {
          formulas: [f("Equilibrium", "\\sum \\vec{F} = \\vec{0},\\quad \\sum \\vec{\\tau} = \\vec{0}"), f("Smooth-Wall Ladder", "\\mu_{\\min} = \\frac{1}{2}\\cot\\theta")],
          trap: "Assuming a hinge reaction force points strictly along the rod (it can point in any direction!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Equilibrium"]
        }
      ),
      fc(
        "Toppling vs Sliding Conditions",
        "Toppling",
        "When does a uniform block (width $b$, height $h$) pushed horizontally at height $y$, or placed on an incline $\\theta$, topple before sliding?",
        "Pushed at height $y$: slides at $F = \\mu_s mg$, topples at $F = \\frac{mgb}{2y} \\implies$ topples first iff $\\mu_s > \\frac{b}{2y}$. On rough incline $\\theta$: slides at $\\tan\\theta = \\mu_s$, topples at $\\tan\\theta = \\frac{b}{h} \\implies$ topples first iff $\\mu_s > \\frac{b}{h}$.",
        [
          "As applied force $F$ increases, the line of action of normal force $N$ shifts toward the front edge by $x = \\frac{Fy}{mg}$.",
          "Toppling begins the instant $N$ reaches the front-most edge ($x = b/2$).",
          "For a cube ($b = h$) on a rough incline: topples before sliding iff $\\mu_s > 1$."
        ],
        {
          formulas: [f("Topple Force", "F_{\\text{topple}} = \\frac{mgb}{2y}"), f("Incline Topple", "\\tan\\theta_{\\text{topple}} = \\frac{b}{h}")],
          trap: "Using $y = h$ when the force is applied at the center of mass ($y = h/2$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Toppling", "PYQ"]
        }
      ),
      fc(
        "Angular Momentum of Particle & Rigid Body",
        "Angular Momentum",
        "Write the angular momentum $\\vec{L}$ of a moving particle and of a translating + rotating rigid body about a fixed point $O$.",
        "Particle: $\\vec{L} = \\vec{r}\\times\\vec{p}$ ($L = mvr_\\perp$). Rigid body: $\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}})$ (spin + orbital).",
        [
          "For a particle moving in a straight line at constant velocity $\\vec{v}$, its angular momentum $mvr_\\perp$ about any fixed point is CONSTANT (even though it isn't rotating in a circle!).",
          "For a pure rolling body on horizontal ground about a floor point: spin ($I_{\\text{cm}}\\omega$) and orbital ($Mv_{\\text{cm}}R$) point in the SAME direction, giving $L_{\\text{floor}} = (I_{\\text{cm}} + MR^2)\\omega = I_{\\text{IAOR}}\\omega$.",
          "Watch the signs when $\\vec{\\omega}$ (spin) and $\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}}$ (orbital) point in OPPOSITE directions (backspin!)."
        ],
        {
          formulas: [f("Particle L", "\\vec{L} = \\vec{r}\\times\\vec{p}"), f("Rigid Body L", "\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}})")],
          trap: "Forgetting the orbital term $M(\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}})$ when computing $\\vec{L}$ about a point other than the COM!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "High-Yield"]
        }
      ),
      fc(
        "Conservation of Angular Momentum & Angular Impulse",
        "Angular Momentum",
        "State angular momentum conservation, how $K_{\\text{rot}}$ changes when $I$ changes, and the angular impulse relation.",
        "If $\\vec{\\tau}_{\\text{ext}} = \\vec{0}$ about a point/axis, $\\vec{L} = \\text{const}$ ($I_1\\omega_1 = I_2\\omega_2$); $K_{\\text{rot}} = \\frac{L^2}{2I} \\propto \\frac{1}{I}$; angular impulse $\\vec{J}_{\\text{ang}} = \\int \\vec{\\tau}\\,dt = \\Delta\\vec{L} = \\vec{r}\\times\\vec{J}_{\\text{linear}}$.",
        [
          "When an ice skater pulls arms inward ($I$ decreases), $\\omega$ increases AND kinetic energy $K = L^2/(2I)$ INCREASES (work is done by internal muscles!).",
          "When a mass drops gently onto a spinning turntable, $L$ is conserved ($I_1\\omega_1 = (I_1+I_2)\\omega_2$) while KE DECREASES due to friction heat.",
          "In a hinged-rod collision, linear momentum is NOT conserved (hinge exerts external impulse!), but angular momentum ABOUT THE HINGE IS conserved."
        ],
        {
          formulas: [f("Conservation", "I_1\\omega_1 = I_2\\omega_2"), f("Rotational KE", "K_{\\text{rot}} = \\frac{L^2}{2I}"), f("Angular Impulse", "\\Delta\\vec{L} = \\vec{r}\\times\\vec{J}")],
          trap: "Conserving linear momentum when a bullet hits a hinged rod (the hinge applies a huge impulsive reaction — conserve $\\vec{L}$ about the hinge instead!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conservation", "PYQ"]
        }
      ),
      fc(
        "Pure Rolling Kinematics & IAOR",
        "Rolling Motion",
        "State the pure rolling condition on stationary and moving surfaces, and find velocities on a rolling wheel using IAOR.",
        "Zero slip at contact: $v_{\\text{cm}} - \\omega R = v_{\\text{surface}}$ (stationary ground: $v_{\\text{cm}} = \\omega R$, $a_{\\text{cm}} = \\alpha R$). About the bottom IAOR, a rim point at angle $\\phi$ from bottom moves at $v = 2v_{\\text{cm}}\\sin(\\phi/2)$.",
        [
          "Speeds on rim: bottom $= 0$, center $= v_{\\text{cm}}$, top $= 2v_{\\text{cm}}$, horizontal ends (left/right) $= \\sqrt{2}v_{\\text{cm}}$ at $45^\\circ$ to horizontal.",
          "Acceleration of bottom contact point is NOT zero! Its tangential acceleration is $a_{\\text{cm}} - \\alpha R = 0$, but its radial centripetal acceleration is $a_c = \\omega^2 R = \\frac{v_{\\text{cm}}^2}{R}$ UPWARD.",
          "Static friction in pure rolling on fixed ground does ZERO work because the instantaneous contact point has zero velocity."
        ],
        {
          formulas: [f("No-Slip Condition", "v_{\\text{cm}} - \\omega R = v_{\\text{surface}}"), f("Rim Speed", "v(\\phi) = 2v_{\\text{cm}}\\sin\\frac{\\phi}{2}"), f("Contact Accel", "a_{\\text{bottom}} = \\omega^2 R \\;(\\text{upward})")],
          trap: "Saying acceleration of the bottom contact point in pure rolling is zero (velocity is zero, acceleration is $\\omega^2 R$ upward!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rolling", "Trap"]
        }
      ),
      fc(
        "Kinetic Energy in Pure Rolling",
        "Rolling Motion",
        "Express total kinetic energy and the rotational-to-translational energy split using shape factor $\\beta = \\frac{K^2}{R^2}$.",
        "$K_{\\text{total}} = \\frac{1}{2}Mv_{\\text{cm}}^2 + \\frac{1}{2}I_{\\text{cm}}\\omega^2 = \\frac{1}{2}Mv_{\\text{cm}}^2(1 + \\beta) = \\frac{1}{2}I_{\\text{IAOR}}\\omega^2$, with $K_{\\text{rot}} : K_{\\text{trans}} : K_{\\text{total}} = \\beta : 1 : (1 + \\beta)$.",
        [
          "Memorize the 4 exact $\\beta = K^2/R^2$ values: Solid sphere $= \\frac{2}{5}$ ($0.4$), Disc/Solid cylinder $= \\frac{1}{2}$ ($0.5$), Hollow sphere $= \\frac{2}{3}$ ($0.67$), Ring/Hollow cylinder $= 1$.",
          "Example: for a rolling solid sphere, $K_{\\text{rot}}/K_{\\text{total}} = \\frac{2/5}{7/5} = \\frac{2}{7}$ and $K_{\\text{trans}}/K_{\\text{total}} = \\frac{5}{7}$.",
          "Because friction does zero work in pure rolling, $K_{\\text{total}} = mgh$ gives bottom speed $v = \\sqrt{\\frac{2gh}{1 + \\beta}}$ directly."
        ],
        {
          formulas: [f("Rolling KE", "K = \\frac{1}{2}Mv_{\\text{cm}}^2(1 + \\beta)"), f("Bottom Speed from Height h", "v = \\sqrt{\\frac{2gh}{1 + \\beta}}")],
          trap: "Using $v = \\sqrt{2gh}$ for a rolling body without dividing by $(1 + \\beta)$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rolling", "Formula"]
        }
      ),
      fc(
        "Pure Rolling on an Inclined Plane",
        "Rolling on Inclines",
        "State acceleration $a$, required static friction $f$, minimum $\\mu_{\\min}$, and race order for rolling on an incline of angle $\\theta$.",
        "$a = \\frac{g\\sin\\theta}{1 + \\beta}$, $f = \\frac{\\beta}{1 + \\beta}mg\\sin\\theta$ (acting UP the incline), and $\\mu_{\\min} = \\frac{\\beta}{1 + \\beta}\\tan\\theta$. Fastest to slowest: Solid sphere $>$ Disc $>$ Hollow sphere $>$ Ring.",
        [
          "Exact values: Solid sphere $a = \\frac{5}{7}g\\sin\\theta$, $\\mu_{\\min} = \\frac{2}{7}\\tan\\theta$; Disc $a = \\frac{2}{3}g\\sin\\theta$, $\\mu_{\\min} = \\frac{1}{3}\\tan\\theta$; Ring $a = \\frac{1}{2}g\\sin\\theta$, $\\mu_{\\min} = \\frac{1}{2}\\tan\\theta$.",
          "Crucial subtlety: whether the body rolls DOWN or rolls UP an incline, static friction STILL acts UP the incline!",
          "All pure rolling quantities ($a, v, t, \\mu_{\\min}$) are completely independent of mass $M$ and radius $R$ (depend ONLY on shape $\\beta$!)."
        ],
        {
          formulas: [f("Incline Accel", "a = \\frac{g\\sin\\theta}{1 + \\beta}"), f("Static Friction", "f = \\frac{\\beta}{1 + \\beta}mg\\sin\\theta"), f("Min Friction Coeff", "\\mu_{\\min} = \\frac{\\beta}{1 + \\beta}\\tan\\theta")],
          trap: "Reversing friction to point DOWN the incline when a body rolls UP an incline — gravity slows translation, so UPWARD friction must slow $\\omega$ to keep $v = \\omega R$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rolling", "High-Yield"]
        }
      ),
      fc(
        "Horizontal Force Pull & Zero-Friction Height",
        "Rolling Dynamics",
        "A horizontal force $F$ acts at height $h$ above the center of a body (radius $R$, $\\beta = K^2/R^2$) in pure rolling on rough floor. Find $a$, $f$, and when $f = 0$.",
        "$a = \\frac{F(1 + h/R)}{M(1 + \\beta)}$ and $f = F\\left(\\frac{h/R - \\beta}{1 + \\beta}\\right)$ (positive = forward); friction is ZERO when $h = \\beta R = \\frac{K^2}{R}$!",
        [
          "If pulled ABOVE $h = \\beta R$ (e.g. top of a disc or sphere, $h = R$): $f > 0$, so static friction acts FORWARD in the direction of $F$!",
          "If pulled at center ($h = 0$): $f = -\\frac{\\beta}{1 + \\beta}F$ (acts BACKWARD) and $a = \\frac{F}{M(1 + \\beta)}$.",
          "For a ring ($\\beta = 1$) pulled horizontally at the top ($h = R$): $f = 0$ (rolls without friction even on ice!)."
        ],
        {
          formulas: [f("Rolling Accel", "a = \\frac{F(1 + h/R)}{M(1 + \\beta)}"), f("Forward Friction", "f = F\\frac{h/R - \\beta}{1 + \\beta}"), f("Zero-Friction Height", "h = \\beta R = \\frac{K^2}{R}")],
          trap: "Assuming friction always opposes the applied pulling force $F$ — when $h > \\beta R$, friction acts IN THE SAME DIRECTION as $F$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rolling", "JEE Adv"]
        }
      ),
      fc(
        "Slipping to Pure Rolling Transition",
        "Rolling Dynamics",
        "A round body ($\\beta = K^2/R^2$) is projected on a rough floor ($\\mu$) with $v_0 > 0$ and $\\omega_0 = 0$. Find time $t_0$ and final pure-rolling speed $v_f$.",
        "$t_0 = \\frac{\\beta v_0}{(1 + \\beta)\\mu g}$ and $v_f = \\frac{v_0}{1 + \\beta}$ (remarkably, $v_f$ and total heat lost are COMPLETELY independent of $\\mu$!).",
        [
          "Fastest derivation: torque of floor friction about any ground line is ZERO, so angular momentum about the floor is conserved: $Mv_0 R = Mv_f R + I_{\\text{cm}}(v_f/R) \\implies v_f = \\frac{v_0}{1 + \\beta}$.",
          "For a solid sphere ($\\beta = 2/5$): $v_f = \\frac{5}{7}v_0$; for a disc ($\\beta = 1/2$): $v_f = \\frac{2}{3}v_0$; for a ring ($\\beta = 1$): $v_f = \\frac{1}{2}v_0$.",
          "With initial backspin $\\omega_0$ (opposing $v_0$): $v_f = \\frac{v_0 - \\beta\\omega_0 R}{1 + \\beta}$; the body reverses backward if $\\beta\\omega_0 R > v_0$!"
        ],
        {
          formulas: [f("Transition Time", "t_0 = \\frac{\\beta v_0}{(1 + \\beta)\\mu g}"), f("Final Speed", "v_f = \\frac{v_0}{1 + \\beta}"), f("With Backspin", "v_f = \\frac{v_0 - \\beta\\omega_0 R}{1 + \\beta}")],
          trap: "Trying to conserve mechanical energy during slipping-to-rolling — kinetic friction DOES dissipate energy until $v = \\omega R$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rolling", "PYQ"]
        }
      ),
      fc(
        "Center of Percussion (Sweet Spot)",
        "Angular Impulse",
        "Where should a hinged rigid body be struck by a horizontal impulse $J$ so that the hinge feels ZERO horizontal reaction impulse?",
        "At distance $x = \\frac{I_{\\text{pivot}}}{M d_{\\text{cm}}}$ below the pivot (for a uniform rod of length $L$ hinged at one end, $x = \\frac{ML^2/3}{M(L/2)} = \\frac{2L}{3}$).",
        [
          "At this point, $J_{\\text{hinge}} = 0$ because $\\omega = \\frac{Jx}{I_{\\text{pivot}}}$ produces $v_{\\text{cm}} = \\omega d_{\\text{cm}} = \\frac{J}{M}$ automatically.",
          "If struck ABOVE $x$, hinge pushes backward; if struck BELOW $x$, hinge pushes forward.",
          "Notice $x = \\frac{I_{\\text{pivot}}}{M d_{\\text{cm}}}$ is also identical to the equivalent simple pendulum length $L_{\\text{eq}}$ of the physical pendulum!"
        ],
        {
          formulas: [f("Center of Percussion", "x = \\frac{I_{\\text{pivot}}}{M d_{\\text{cm}}}"), f("Uniform Rod", "x = \\frac{2L}{3}")],
          trap: "Assuming zero hinge reaction occurs when striking the rod at its center of mass ($L/2$) instead of $2L/3$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Impulse", "JEE Adv"]
        }
      ),
      fc(
        "Falling Hinged Rod Dynamics",
        "Rigid Body Rotation",
        "A uniform rod ($M, L$) hinged smoothly at one end is released from horizontal. Find initial $\\alpha$, tip acceleration, and bottom hinge force.",
        "At angle $\\theta$ below horizontal: $\\alpha = \\frac{3g\\cos\\theta}{2L}$ and $\\omega = \\sqrt{\\frac{3g\\sin\\theta}{L}}$. Initially ($\\theta = 0$): $a_{\\text{tip}} = \\frac{3g}{2} > g$ and hinge force $= \\frac{Mg}{4}$; at bottom ($\\theta = 90^\\circ$): hinge force $= \\frac{5}{2}Mg$.",
        [
          "Initial torque: $Mg(L/2) = (ML^2/3)\\alpha \\implies \\alpha = \\frac{3g}{2L}$, so $a_{\\text{cm}} = \\frac{3g}{4}$ and $N_y = Mg - M(3g/4) = \\frac{Mg}{4}$.",
          "At lowest vertical position: energy gives $\\frac{1}{2}(ML^2/3)\\omega^2 = Mg(L/2) \\implies \\omega^2 = \\frac{3g}{L}$, so $N_y = Mg + M\\omega^2(L/2) = \\frac{5}{2}Mg$.",
          "Free tip falls faster than free fall ($1.5g > g$) at release!"
        ],
        {
          formulas: [f("Angular Accel", "\\alpha = \\frac{3g\\cos\\theta}{2L}"), f("Angular Speed", "\\omega = \\sqrt{\\frac{3g\\sin\\theta}{L}}"), f("Bottom Hinge Force", "N_{\\text{bot}} = \\frac{5}{2}Mg")],
          trap: "Using $L$ instead of $L/2$ for the drop in center-of-mass height in energy conservation!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rigid Body", "PYQ"]
        }
      ),
      fc(
        "Massive Pulley & Unwinding Yo-Yo",
        "Rotational Dynamics",
        "Give the acceleration of an Atwood machine with a massive pulley ($I, R$) and an unwinding solid cylinder/yo-yo ($\\beta = K^2/R^2$).",
        "Massive pulley Atwood: $a = \\frac{(m_2 - m_1)g}{m_1 + m_2 + I/R^2}$ (tensions are UNEQUAL: $T_2 - T_1 = \\frac{I}{R^2}a$). Vertically unwinding body: $a = \\frac{g}{1 + \\beta}$ and string tension $T = \\frac{\\beta}{1 + \\beta}mg$.",
        [
          "For a uniform disc pulley ($I = \\frac{1}{2}MR^2$): effective added inertia in Atwood denominator is simply $\\frac{M}{2}$.",
          "For a solid cylinder unwinding from a vertical string ($\\beta = 1/2$): $a = \\frac{2g}{3}$ and $T = \\frac{mg}{3}$.",
          "For a hollow cylinder/ring unwinding vertically ($\\beta = 1$): $a = \\frac{g}{2}$ and $T = \\frac{mg}{2}$."
        ],
        {
          formulas: [f("Massive Pulley Atwood", "a = \\frac{(m_2 - m_1)g}{m_1 + m_2 + I/R^2}"), f("Unwinding Yo-Yo", "a = \\frac{g}{1 + \\beta},\\quad T = \\frac{\\beta}{1 + \\beta}mg")],
          trap: "Setting $T_1 = T_2$ on both sides of a pulley that has mass/moment of inertia (if $T_1 = T_2$, net torque is zero and the pulley cannot accelerate!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Pulley", "Formula"]
        }
      )
    ],
    notes: [
      note(
        "Moment of Inertia & Standard Formulas",
        [
          "Definition: $I = \\sum m_i r_i^2 = \\int r^2\\,dm$; radius of gyration $K = \\sqrt{I/M}$.",
          "Thin rod: $\\frac{ML^2}{12}$ (center $\\perp$), $\\frac{ML^2}{3}$ (end $\\perp$); tilted at $\\theta$ through end: $\\frac{ML^2\\sin^2\\theta}{3}$.",
          "Ring: $MR^2$ (central $\\perp$), $\\frac{MR^2}{2}$ (diameter), $\\frac{3}{2}MR^2$ (in-plane tangent), $2MR^2$ ($\\perp$ tangent).",
          "Disc / solid cylinder: $\\frac{MR^2}{2}$ (central $\\perp$), $\\frac{MR^2}{4}$ (diameter), $\\frac{5}{4}MR^2$ (in-plane tangent), $\\frac{3}{2}MR^2$ ($\\perp$ tangent).",
          "Spheres: hollow $= \\frac{2}{3}MR^2$ (tangent $\\frac{5}{3}MR^2$); solid $= \\frac{2}{5}MR^2$ (tangent $\\frac{7}{5}MR^2$).",
          "Plates & cones: rectangle $= \\frac{M(a^2+b^2)}{12}$; square about ANY central in-plane axis $= \\frac{Ma^2}{12}$; annular disc $= \\frac{M}{2}(R_1^2 + R_2^2)$; cones: hollow $\\frac{1}{2}MR^2$, solid $\\frac{3}{10}MR^2$."
        ],
        {
          highYield: true,
          values: [v("Shape Factors beta = K^2/R^2", "Solid sphere 2/5, Disc 1/2, Hollow sphere 2/3, Ring 1"), v("Square Plate Trick", "Ma^2/12 about ANY central in-plane line")],
          formulas: [f("Gyration", "K = \\sqrt{\\frac{I}{M}}"), f("Annular Disc", "I = \\frac{M}{2}(R_1^2 + R_2^2)")]
        }
      ),
      note(
        "Parallel, Perpendicular Axes & Cavity MI",
        [
          "Parallel Axis Theorem (any body): $I = I_{\\text{cm}} + Md^2$; one axis MUST pass through the center of mass.",
          "Perpendicular Axis Theorem (2D planar lamina ONLY): $I_z = I_x + I_y$ where $x, y$ lie in the lamina plane and $z$ is perpendicular.",
          "Never apply $I_z = I_x + I_y$ to 3D solids like spheres or cylinders.",
          "Cavity MI: $I_{\\text{rem}} = I_{\\text{whole}} - (I_{\\text{cav,cm}} + md^2)$ about the same target axis.",
          "Classic cutout: uniform disc ($M, R$) with $R/2$ hole touching rim has $I_O = \\frac{13}{32}MR^2$ about original center."
        ],
        {
          highYield: true,
          values: [v("Min Parallel MI", "Always through COM"), v("2D Restriction", "Perp axis theorem is strictly planar")],
          formulas: [f("Parallel Axis", "I = I_{\\text{cm}} + Md^2"), f("Perpendicular Axis", "I_z = I_x + I_y")]
        }
      ),
      note(
        "Torque, Equilibrium & Toppling",
        [
          "Torque $\\vec{\\tau} = \\vec{r}\\times\\vec{F}$; rotational 2nd law $\\vec{\\tau}_{\\text{cm}} = I_{\\text{cm}}\\vec{\\alpha}$ holds even when COM accelerates.",
          "Work $W = \\int \\tau\\,d\\theta$; Power $P = \\vec{\\tau}\\cdot\\vec{\\omega}$; pure couple torque $\\tau = Fd$ is reference-point independent.",
          "Static equilibrium: $\\sum \\vec{F} = \\vec{0}$ AND $\\sum \\vec{\\tau} = \\vec{0}$ (choose pivot at intersection of unknown forces).",
          "Uniform ladder against smooth wall: $\\mu_{\\min} = \\frac{1}{2}\\cot\\theta$.",
          "Block ($b \\times h$) pushed horizontally at height $y$: topples at $F = \\frac{mgb}{2y}$, slides at $\\mu_s mg$; topples before sliding iff $\\mu_s > \\frac{b}{2y}$.",
          "Block on rough incline $\\theta$: topples before sliding iff $\\mu_s > \\frac{b}{h}$."
        ],
        {
          highYield: true,
          values: [v("Cube on Incline", "Topples first iff mu_s > 1"), v("Hinge Force", "Has both H and V components")],
          formulas: [f("Topple Limit", "F_{\\text{topple}} = \\frac{mgb}{2y}"), f("Incline Topple", "\\tan\\theta = \\frac{b}{h}")]
        }
      ),
      note(
        "Angular Momentum, Conservation & Impulse",
        [
          "Particle: $\\vec{L} = \\vec{r}\\times\\vec{p}$ ($L = mvr_\\perp$); constant for any straight-line uniform motion.",
          "General rigid body about fixed point $O$: $\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}})$.",
          "If $\\vec{\\tau}_{\\text{ext}} = \\vec{0}$ about an axis/point: $I_1\\omega_1 = I_2\\omega_2$ and $K_{\\text{rot}} = \\frac{L^2}{2I}$ (decreasing $I$ increases $K$!).",
          "Angular impulse: $\\vec{J}_{\\text{ang}} = \\int \\vec{\\tau}\\,dt = \\Delta\\vec{L} = \\vec{r}\\times\\vec{J}_{\\text{linear}}$.",
          "Hinged body collisions: conserve $\\vec{L}$ about the hinge (do NOT conserve linear momentum!).",
          "Center of percussion (zero hinge impulse): $x = \\frac{I_{\\text{pivot}}}{M d_{\\text{cm}}}$ ($= \\frac{2L}{3}$ for uniform hinged rod)."
        ],
        {
          highYield: true,
          values: [v("Rod Sweet Spot", "x = 2L/3 from hinge"), v("Skater Arms In", "I down => omega up, K up")],
          formulas: [f("Total L", "\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}})"), f("Percussion", "x = \\frac{I_{\\text{pivot}}}{M d_{\\text{cm}}}")]
        }
      ),
      note(
        "Pure Rolling Kinematics, IAOR & Energy",
        [
          "No-slip condition: $v_{\\text{cm}} - \\omega R = v_{\\text{surface}}$; on fixed ground, $v_{\\text{cm}} = \\omega R$ and $a_{\\text{cm}} = \\alpha R$.",
          "Instantaneous Axis of Rotation (IAOR) sits at bottom contact point: speed of rim point at angle $\\phi$ from bottom is $v = 2v_{\\text{cm}}\\sin(\\phi/2)$.",
          "Rim speeds: bottom $= 0$, center $= v_{\\text{cm}}$, top $= 2v_{\\text{cm}}$, side ends $= \\sqrt{2}v_{\\text{cm}}$.",
          "Acceleration of bottom contact point is $\\omega^2 R$ vertically UPWARD (never zero while rolling!).",
          "Total rolling KE: $K = \\frac{1}{2}Mv_{\\text{cm}}^2(1 + \\beta) = \\frac{1}{2}I_{\\text{IAOR}}\\omega^2$, with $K_{\\text{rot}} : K_{\\text{trans}} : K_{\\text{total}} = \\beta : 1 : (1 + \\beta)$.",
          "Static friction does ZERO work during pure rolling on stationary surfaces, so mechanical energy is conserved."
        ],
        {
          highYield: true,
          values: [v("Top Rim Speed", "2 v_cm"), v("Bottom Contact Accel", "omega^2 * R upward")],
          formulas: [f("Rolling KE", "K = \\frac{1}{2}Mv_{\\text{cm}}^2(1 + \\beta)"), f("Speed After Drop h", "v = \\sqrt{\\frac{2gh}{1 + \\beta}}")]
        }
      ),
      note(
        "Rolling on Inclines & Pulled Horizontal Rolling",
        [
          "Incline pure rolling (angle $\\theta$): $a = \\frac{g\\sin\\theta}{1 + \\beta}$, $f = \\frac{\\beta}{1 + \\beta}mg\\sin\\theta$ (always UP incline, even while rolling up!), $\\mu_{\\min} = \\frac{\\beta}{1 + \\beta}\\tan\\theta$.",
          "Incline race winner order (fastest first): Frictionless block $>$ Solid sphere ($5/7$) $>$ Disc ($2/3$) $>$ Hollow sphere ($3/5$) $>$ Ring ($1/2$).",
          "Horizontal force $F$ applied at height $h$ above center on rough floor: $a = \\frac{F(1 + h/R)}{M(1 + \\beta)}$ and forward friction $f = F\\frac{h/R - \\beta}{1 + \\beta}$.",
          "Zero-friction pull height: $h = \\beta R = \\frac{K^2}{R}$ (above this, friction acts FORWARD; below this, friction acts BACKWARD!)."
        ],
        {
          highYield: true,
          values: [v("Incline Friction Direction", "Always UP incline (both going up and down)"), v("Zero-Friction Height", "h = beta * R")],
          formulas: [f("Incline a", "a = \\frac{g\\sin\\theta}{1 + \\beta}"), f("Pulled Friction", "f = F\\frac{h/R - \\beta}{1 + \\beta}")]
        }
      ),
      note(
        "Slipping-to-Rolling, Massive Pulleys & Falling Rod",
        [
          "Body thrown on rough floor ($\\mu$) with $v_0, \\omega_0 = 0$: angular momentum about floor is conserved $\\Rightarrow$ pure rolling speed $v_f = \\frac{v_0}{1 + \\beta}$ (independent of $\\mu$!) at time $t_0 = \\frac{\\beta v_0}{(1 + \\beta)\\mu g}$.",
          "With initial backspin $\\omega_0$: $v_f = \\frac{v_0 - \\beta\\omega_0 R}{1 + \\beta}$ (reverses direction if $\\beta\\omega_0 R > v_0$).",
          "Massive pulley Atwood machine: $a = \\frac{(m_2 - m_1)g}{m_1 + m_2 + I/R^2}$ and $T_2 - T_1 = (I/R^2)a$.",
          "Unwinding vertical yo-yo: $a = \\frac{g}{1 + \\beta}$, $T = \\frac{\\beta}{1 + \\beta}mg$.",
          "Hinged uniform rod released from horizontal: $\\alpha = \\frac{3g\\cos\\theta}{2L}$, $\\omega = \\sqrt{\\frac{3g\\sin\\theta}{L}}$; initial $a_{\\text{tip}} = \\frac{3g}{2}$, initial hinge force $= \\frac{Mg}{4}$, bottom hinge force $= \\frac{5}{2}Mg$."
        ],
        {
          highYield: true,
          values: [v("Slip-to-Roll v_f", "v_0 / (1 + beta) — independent of mu!"), v("Rod Bottom Hinge", "2.5 Mg")],
          formulas: [f("Slip-to-Roll Time", "t_0 = \\frac{\\beta v_0}{(1 + \\beta)\\mu g}"), f("Massive Atwood", "a = \\frac{(m_2 - m_1)g}{m_1 + m_2 + I/R^2}")]
        }
      )
    ],
    mindMap: [
      branch("Moment of Inertia", "Shapes, theorems & cavities", [
        ["Standard Values", "Rod ML^2/12, Disc MR^2/2, Solid Sphere 2MR^2/5", "I = \\int r^2\\,dm", true],
        ["Parallel Axis", "Must pass through COM (minimum MI)", "I = I_{\\text{cm}} + Md^2", true],
        ["Perpendicular Axis", "Strictly 2D planar laminas only", "I_z = I_x + I_y", true],
        ["Cavity Method", "Subtract shifted cavity MI about same axis", "I_{\\text{rem}} = I_w - (I_c + md^2)", false]
      ]),
      branch("Torque & Equilibrium", "Rotation 2nd law & toppling", [
        ["Torque & Couple", "tau_cm = I_cm alpha; pure couple is point-free", "\\vec{\\tau} = \\vec{r}\\times\\vec{F}", true],
        ["Toppling vs Slip", "Pushed at y: mu_s > b/(2y); incline: mu_s > b/h", "F_{\\text{top}} = \\frac{mgb}{2y}", true],
        ["Falling Hinged Rod", "Initial tip a = 3g/2; bottom hinge = 5Mg/2", "\\alpha = \\frac{3g\\cos\\theta}{2L}", false]
      ]),
      branch("Angular Momentum", "Spin + orbital, conservation & impulse", [
        ["General Rigid Body", "Spin about COM plus orbital of COM", "\\vec{L}_O = I_{\\text{cm}}\\vec{\\omega} + M(\\vec{r}_{\\text{cm}}\\times\\vec{v}_{\\text{cm}})", true],
        ["Conservation & KE", "I1 w1 = I2 w2; K = L^2 / (2I)", "K_{\\text{rot}} = \\frac{L^2}{2I}", true],
        ["Center of Percussion", "Zero hinge impulse at x = I_p / (M d_cm) = 2L/3", "x = \\frac{I_{\\text{pivot}}}{M d_{\\text{cm}}}", false]
      ]),
      branch("Pure Rolling", "IAOR, energy & inclines", [
        ["IAOR & Contact", "Top = 2 v_cm, bottom v = 0, a = w^2 R up", "v(\\phi) = 2v_{\\text{cm}}\\sin\\frac{\\phi}{2}", true],
        ["Rolling KE", "K_rot : K_trans = beta : 1", "K = \\frac{1}{2}Mv_{\\text{cm}}^2(1+\\beta)", true],
        ["Incline Rolling", "Friction always UP incline; sphere wins race", "a = \\frac{g\\sin\\theta}{1+\\beta}", true],
        ["Horizontal Pull", "Zero friction at h = beta R; forward if h > beta R", "f = F\\frac{h/R - \\beta}{1+\\beta}", true]
      ]),
      branch("Rolling Transitions", "Slipping to pure rolling & pulleys", [
        ["Slip-to-Roll", "Conserve L about floor => v_f independent of mu", "v_f = \\frac{v_0}{1+\\beta}", true],
        ["Massive Pulley", "T2 != T1; add I/R^2 to Atwood denominator", "a = \\frac{(m_2-m_1)g}{m_1+m_2+I/R^2}", false]
      ])
    ]
  },

  {
    slug: "gravitation",
    overview: "Newton's gravitation, altitude/depth/latitude variation of g, fields & potentials of shells/spheres/cavities, escape velocity, satellites, Kepler's laws, and binary stars.",
    flashcards: [
      fc(
        "Newton's Law of Universal Gravitation",
        "Newton's Law",
        "State Newton's Law of Gravitation, the exact value & dimensions of $G$, and its key properties.",
        "$\\vec{F}_{12} = -\\frac{Gm_1 m_2}{r^2}\\hat{r}_{12}$, where $G = 6.674 \\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$ and $[G] = [M^{-1}L^3T^{-2}]$.",
        [
          "Always attractive, central, conservative, and strictly independent of the intervening medium (unlike electrostatics!).",
          "Obeys superposition and Newton's 3rd law regardless of mass ratio.",
          "Strictly valid for point masses and spherically symmetric bodies (outside their surfaces)."
        ],
        {
          formulas: [f("Force Law", "F = \\frac{Gm_1 m_2}{r^2}"), f("Constant G", "G = 6.674 \\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2\\,\\text{kg}^{-2}")],
          trap: "Assuming a denser medium between two masses shields or reduces gravitational attraction.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Core", "Constant"]
        }
      ),
      fc(
        "Variation of g with Altitude & Depth",
        "Acceleration Due to Gravity",
        "Write exact and small-height formulas for $g$ at altitude $h$ and depth $d$ inside a uniform Earth.",
        "Surface: $g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R$. Altitude $h$: $g_h = \\frac{g}{(1 + h/R)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right)$ (for $h \\ll R$). Depth $d$: $g_d = g\\left(1 - \\frac{d}{R}\\right)$ (exact for uniform $\\rho$).",
        [
          "For equal small reduction in $g$ ($h, d \\ll R$): $d = 2h$.",
          "At Earth's center ($d = R$): $g = 0$ (weight is zero, mass is unchanged!).",
          "At $h = R$ (NOT small!): do NOT use the linear approximation — exact formula gives $g_h = g/4$ (whereas $1 - 2h/R$ gives nonsense $-g$!)."
        ],
        {
          formulas: [f("Altitude Exact", "g_h = \\frac{g}{(1 + h/R)^2}"), f("Depth Exact", "g_d = g\\left(1 - \\frac{d}{R}\\right)"), f("Small-Height Match", "d = 2h")],
          trap: "Using $g_h = g(1 - 2h/R)$ when $h$ is comparable to $R$ (e.g. $h = R/2$ or $h = R$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Variation of g with Earth's Rotation & Shape",
        "Acceleration Due to Gravity",
        "How does Earth's rotation ($\\omega$) modify effective gravity at latitude $\\lambda$, and when does weightlessness occur at the equator?",
        "$g_{\\text{eff}} = g - \\omega^2 R\\cos^2\\lambda$ ($\\lambda = 0^\\circ$ at equator, $90^\\circ$ at poles); weightlessness at the equator occurs at $\\omega = \\sqrt{\\frac{g}{R}} \\approx 17\\omega_{\\text{Earth}}$ (day length $\\approx 1.4\\,\\text{hr}$).",
        [
          "Rotation has ZERO effect at the poles ($\\cos 90^\\circ = 0$) and MAXIMUM effect at the equator ($\\Delta g = \\omega^2 R \\approx 0.034\\,\\text{m/s}^2$).",
          "Because Earth is an oblate spheroid ($R_e - R_p \\approx 21\\,\\text{km}$), $g_{\\text{pole}} > g_{\\text{equator}}$ even without rotation.",
          "If Earth stopped spinning, $g$ at the equator would increase by $\\omega^2 R$, while $g$ at the poles would stay unchanged."
        ],
        {
          formulas: [f("Latitude Effect", "g_{\\text{eff}} = g - \\omega^2 R\\cos^2\\lambda"), f("Weightless Equator", "\\omega = \\sqrt{\\frac{g}{R}}")],
          trap: "Using $\\sin^2\\lambda$ instead of $\\cos^2\\lambda$ when $\\lambda$ is the standard latitude measured from the equator.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Gravitational Field: Shell, Sphere & Ring",
        "Gravitational Field",
        "Give the gravitational field $E$ inside and outside a hollow shell, solid sphere, and along the axis of a ring.",
        "Hollow shell: $E_{\\text{in}} = 0$, $E_{\\text{out}} = \\frac{GM}{r^2}$. Solid sphere: $E_{\\text{in}} = \\frac{GMr}{R^3} \\propto r$, $E_{\\text{out}} = \\frac{GM}{r^2}$. Ring on axis: $E = \\frac{GMx}{(R^2 + x^2)^{3/2}}$ (max at $x = \\pm\\frac{R}{\\sqrt{2}}$).",
        [
          "Inside a uniform solid sphere, $E$ increases linearly from $0$ at center to max $\\frac{GM}{R^2}$ at surface, then falls as $1/r^2$.",
          "Inside a uniform hollow shell, $E = 0$ EVERYWHERE (not just at the center!), with a jump discontinuity at $r = R$.",
          "Outside any spherically symmetric mass, the field is identical to a point mass $M$ at the center."
        ],
        {
          formulas: [f("Solid Sphere Inside", "E_{\\text{in}} = \\frac{GMr}{R^3}"), f("Ring Axis", "E = \\frac{GMx}{(R^2 + x^2)^{3/2}}")],
          trap: "Thinking $E_{\\text{in}} = 0$ only at the center of a spherical shell — it is strictly zero at EVERY interior point!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Field", "High-Yield"]
        }
      ),
      fc(
        "Field Inside a Spherical Cavity",
        "Gravitational Field",
        "A spherical cavity is carved inside a uniform solid sphere of density $\\rho$, with center-to-center vector $\\vec{d}$ from sphere center to cavity center. Find $\\vec{E}$ inside the cavity.",
        "By superposition of $+\\rho$ and $-\\rho$, the field inside the cavity is COMPLETELY UNIFORM: $\\vec{E} = -\\frac{4}{3}\\pi G\\rho\\,\\vec{d}$ (independent of both cavity radius and point position!).",
        [
          "Proof: $\\vec{E} = -\\frac{4}{3}\\pi G\\rho\\,\\vec{r}_1 - \\left(-\\frac{4}{3}\\pi G\\rho\\,\\vec{r}_2\\right) = -\\frac{4}{3}\\pi G\\rho(\\vec{r}_1 - \\vec{r}_2) = -\\frac{4}{3}\\pi G\\rho\\,\\vec{d}$.",
          "Direction is parallel to the vector pointing from cavity center toward the solid sphere's center.",
          "Magnitude depends ONLY on density $\\rho$ and center offset $d$!"
        ],
        {
          formulas: [f("Cavity Field", "\\vec{E}_{\\text{cav}} = -\\frac{4}{3}\\pi G\\rho\\,\\vec{d}")],
          trap: "Assuming the field inside an off-center spherical cavity depends on the cavity's radius or vanishes like in a concentric shell.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Superposition"]
        }
      ),
      fc(
        "Gravitational Potential: Shell & Solid Sphere",
        "Gravitational Potential",
        "Write the gravitational potential $V(r)$ inside and outside a hollow shell and a uniform solid sphere.",
        "Shell: $V_{\\text{out}} = -\\frac{GM}{r}$, $V_{\\text{in}} = -\\frac{GM}{R}$ (constant!). Solid sphere: $V_{\\text{out}} = -\\frac{GM}{r}$, $V_{\\text{in}} = -\\frac{GM}{2R^3}(3R^2 - r^2)$, so at center $V_c = -\\frac{3GM}{2R} = 1.5\\,V_{\\text{surface}}$.",
        [
          "Remember $E = -\\frac{dV}{dr}$; since $E = 0$ inside a shell, $V$ is CONSTANT (not zero!) inside the shell.",
          "For a uniform solid sphere, $V(r)$ is a downward parabola inside ($r \\le R$) and continuous with $-GM/r$ at $r = R$.",
          "Always include the MINUS sign in gravitational potential (reference $V(\\infty) = 0$)."
        ],
        {
          formulas: [f("Shell Inside", "V_{\\text{in}} = -\\frac{GM}{R}"), f("Solid Sphere Inside", "V_{\\text{in}} = -\\frac{GM}{2R^3}(3R^2 - r^2)"), f("Center Potential", "V_c = -\\frac{3GM}{2R}")],
          trap: "Setting $V_{\\text{in}} = 0$ inside a hollow shell because $E_{\\text{in}} = 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Potential", "Trap"]
        }
      ),
      fc(
        "Gravitational Potential Energy & Lifting Work",
        "Potential Energy",
        "Write the exact work needed to lift mass $m$ from Earth's surface to altitude $h$, and the self-energy of a shell vs solid sphere.",
        "$\\Delta U = -\\frac{GMm}{R+h} - \\left(-\\frac{GMm}{R}\\right) = \\frac{mgh}{1 + h/R}$; Self-energy: hollow shell $U = -\\frac{GM^2}{2R}$, solid sphere $U = -\\frac{3GM^2}{5R}$.",
        [
          "Check limits of $\\Delta U = \\frac{mgh}{1 + h/R}$: for $h \\ll R$, $\\Delta U \\approx mgh$; for $h = R$, $\\Delta U = \\frac{1}{2}mgR$; for $h \\to \\infty$, $\\Delta U = mgR$.",
          "For $n$ particles, total system potential energy has $\\frac{n(n-1)}{2}$ distinct pairs: $U = -\\sum_{i < j}\\frac{Gm_i m_j}{r_{ij}}$.",
          "Self-energy is the negative of the work needed to disperse a body's particles to infinity."
        ],
        {
          formulas: [f("Exact Lift Work", "\\Delta U = \\frac{mgh}{1 + h/R}"), f("Self-Energy", "U_{\\text{shell}} = -\\frac{GM^2}{2R},\\quad U_{\\text{solid}} = -\\frac{3GM^2}{5R}")],
          trap: "Using $\\Delta U = mgh$ for large heights like $h = R$ (gives $mgR$ instead of the exact $\\frac{1}{2}mgR$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Escape Velocity & Launch Height",
        "Escape Velocity",
        "Write escape velocity $v_e$ from surface and general potential $V$, plus interstellar speed $v_\\infty$ and max height $h$ for $v < v_e$.",
        "$v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\,\\text{km/s}$ (general: $v_e = \\sqrt{-2V}$); if $v > v_e$, $v_\\infty = \\sqrt{v^2 - v_e^2}$; if $v < v_e$ vertically, $h = \\frac{R}{\\frac{v_e^2}{v^2} - 1}$.",
        [
          "$v_e$ is COMPLETELY independent of projectile mass $m$ AND launch angle (as long as the body doesn't hit the planet).",
          "From Earth's center (assuming uniform density): $V_c = -\\frac{3GM}{2R} \\implies v_{e,\\text{center}} = \\sqrt{\\frac{3GM}{R}} = \\sqrt{\\frac{3}{2}}\\,v_{e,\\text{surface}}$.",
          "For planets of same density $\\rho$: $v_e = R\\sqrt{\\frac{8}{3}\\pi G\\rho} \\propto R$."
        ],
        {
          formulas: [f("Escape Speed", "v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}"), f("Speed at Infinity", "v_\\infty = \\sqrt{v^2 - v_e^2}"), f("Max Altitude", "h = \\frac{R}{(v_e/v)^2 - 1}")],
          trap: "Writing $v_\\infty = v - v_e$ instead of $\\sqrt{v^2 - v_e^2}$ (must conserve ENERGY, not velocity!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Escape Velocity", "Trap"]
        }
      ),
      fc(
        "Orbital Velocity, Period & Geostationary Orbit",
        "Satellites",
        "State circular orbital speed $v_o$, period $T$, relation to $v_e$, and geostationary satellite parameters.",
        "$v_o = \\sqrt{\\frac{GM}{r}} = R\\sqrt{\\frac{g}{R+h}}$; $T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$; near surface $v_o = \\sqrt{gR} \\approx 7.92\\,\\text{km/s}$, $v_e = \\sqrt{2}\\,v_o$, $T_0 = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\,\\text{min}$.",
        [
          "Geostationary orbit: strictly in equatorial plane, West-to-East, $T = 24\\,\\text{h}$, $h \\approx 35{,}800\\,\\text{km}$ ($r \\approx 6.6 R_E$), $v_o \\approx 3.08\\,\\text{km/s}$.",
          "For a close satellite around a planet of uniform density $\\rho$: $T_0 = \\sqrt{\\frac{3\\pi}{G\\rho}}$ (independent of planet radius $R$!).",
          "To make a circular satellite escape, increase its speed by a factor of $\\sqrt{2}$ (a $41.4\\%$ speed increase, or $100\\%$ KE increase)."
        ],
        {
          formulas: [f("Orbital Speed", "v_o = \\sqrt{\\frac{GM}{r}}"), f("Period", "T = 2\\pi\\sqrt{\\frac{r^3}{GM}}"), f("Close-Orbit Density Rule", "T_0 = \\sqrt{\\frac{3\\pi}{G\\rho}}")],
          trap: "Using altitude $h$ instead of orbital radius $r = R + h$ in $v_o = \\sqrt{GM/r}$ and $T = 2\\pi\\sqrt{r^3/GM}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Satellites", "High-Yield"]
        }
      ),
      fc(
        "Satellite Energy, Binding Energy & Drag Paradox",
        "Satellites",
        "Write $K$, $U$, $E$, and Binding Energy for a circular satellite of radius $r$, and explain the effect of atmospheric drag.",
        "$K = +\\frac{GMm}{2r}$, $U = -\\frac{GMm}{r}$, $E = -\\frac{GMm}{2r}$, Binding Energy $= -E = +\\frac{GMm}{2r}$. Thus $K = -E = -\\frac{U}{2}$.",
        [
          "Atmospheric drag removes total energy ($E$ becomes MORE negative) $\\implies r$ DECREASES $\\implies$ speed $v_o$ and kinetic energy $K$ INCREASE!",
          "Work required to shift a satellite from orbit $r_1$ to $r_2$: $W = E_2 - E_1 = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$.",
          "Minimum energy to launch a satellite of mass $m$ from Earth's surface to circular orbit $r$: $W = E_f - U_i = -\\frac{GMm}{2r} + \\frac{GMm}{R}$."
        ],
        {
          formulas: [f("Energy Ratios", "K = -E = -\\frac{U}{2} = \\frac{GMm}{2r}"), f("Orbit Shift Work", "W = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)")],
          trap: "Saying air drag slows a satellite down — it actually causes the satellite to spiral inward and SPEED UP!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Satellites", "Trap"]
        }
      ),
      fc(
        "Kepler's Three Laws & Elliptical Orbits",
        "Kepler's Laws",
        "State Kepler's 3 laws and the exact perihelion/aphelion speed and energy formulas for an ellipse ($a, e$).",
        "1) Elliptical orbit with Sun at focus. 2) Areal velocity $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}$. 3) $T^2 = \\frac{4\\pi^2}{GM}a^3$. Total energy $E = -\\frac{GMm}{2a}$ depends ONLY on semi-major axis $a$.",
        [
          "$r_{\\min} = a(1 - e)$ (perihelion), $r_{\\max} = a(1 + e)$ (aphelion), $a = \\frac{r_{\\min} + r_{\\max}}{2}$.",
          "By angular momentum conservation: $v_{\\max} r_{\\min} = v_{\\min} r_{\\max} \\implies \\frac{v_{\\max}}{v_{\\min}} = \\frac{1 + e}{1 - e}$.",
          "Vis-viva speed at any distance $r$: $v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)$."
        ],
        {
          formulas: [f("Areal Velocity", "\\frac{dA}{dt} = \\frac{L}{2m}"), f("3rd Law", "T^2 = \\frac{4\\pi^2}{GM}a^3"), f("Vis-Viva", "v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)")],
          trap: "Thinking total energy $E$ of an elliptical orbit depends on eccentricity $e$ — it depends ONLY on semi-major axis $a$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Kepler", "High-Yield"]
        }
      ),
      fc(
        "Binary Star System",
        "Orbital Mechanics",
        "Two stars ($m_1, m_2$) separated by constant distance $d$ orbit their common COM. Find their radii, $\\omega$, and period $T$.",
        "$r_1 = \\frac{m_2 d}{m_1 + m_2}$, $r_2 = \\frac{m_1 d}{m_1 + m_2}$, common angular speed $\\omega = \\sqrt{\\frac{G(m_1 + m_2)}{d^3}}$, and $T = 2\\pi\\sqrt{\\frac{d^3}{G(m_1 + m_2)}}$.",
        [
          "Both stars have the SAME angular speed $\\omega$ and period $T$, and stay diametrically opposite across the COM.",
          "Kinetic energy ratio: $\\frac{K_1}{K_2} = \\frac{m_2}{m_1}$ (lighter star moves faster and has larger KE!).",
          "Total mechanical energy of the binary system: $E = -\\frac{Gm_1 m_2}{2d}$."
        ],
        {
          formulas: [f("Binary Omega", "\\omega = \\sqrt{\\frac{G(m_1 + m_2)}{d^3}}"), f("Binary Period", "T = 2\\pi\\sqrt{\\frac{d^3}{G(m_1 + m_2)}}")],
          trap: "Equating $\\frac{Gm_1 m_2}{d^2} = m_1\\omega^2 d$ instead of $m_1\\omega^2 r_1$ (orbit radius is $r_1$, NOT separation $d$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Binary Star", "PYQ"]
        }
      ),
      fc(
        "Tunnel Through Earth (SHM)",
        "Gravitation Applications",
        "A particle is dropped into a smooth straight tunnel dug along ANY chord of a uniform Earth. Describe its motion and find its period $T$.",
        "Component of gravity along the tunnel is $F = -\\frac{GMm}{R^3}x = -\\frac{mg}{R}x$, giving pure SHM with $T = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\,\\text{min}$ — completely independent of chord length!",
        [
          "Notice $T$ is identical to the time period of a near-Earth circular satellite.",
          "One-way travel time across Earth through any straight chord tunnel is $T/2 \\approx 42.3\\,\\text{min}$.",
          "Max speed at the center of a diametric tunnel is $v_{\\max} = \\omega R = \\sqrt{gR} = v_o$."
        ],
        {
          formulas: [f("Tunnel Period", "T = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\,\\text{min}"), f("Center Speed", "v_{\\max} = \\sqrt{gR}")],
          trap: "Assuming a shorter off-center chord tunnel has a shorter oscillation period (both amplitude AND restoring force scale down equally, so $T$ is identical!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["SHM", "Shortcut"]
        }
      ),
      fc(
        "Null Point & Launch Trajectory Shapes",
        "Orbital Mechanics",
        "Where is the zero-field null point between masses $M_1, M_2$ separated by $d$, and what orbit shape corresponds to launch speed $v$?",
        "Null point distance from $M_1$ is $x = \\frac{d\\sqrt{M_1}}{\\sqrt{M_1} + \\sqrt{M_2}}$. For horizontal launch at $r$: $v < v_o$ (ellipse, launch = apogee), $v = v_o$ (circle), $v_o < v < v_e$ (ellipse, launch = perigee), $v = v_e$ (parabola), $v > v_e$ (hyperbola).",
        [
          "Total energy determines trajectory: $E < 0$ (bound ellipse/circle), $E = 0$ (parabola), $E > 0$ (hyperbola).",
          "At the null point, gravitational field $E = 0$, but gravitational potential $V$ is NOT zero ($V = -\\frac{GM_1}{x} - \\frac{GM_2}{d-x} < 0$).",
          "Minimum speed to shoot a particle from $M_1$ to $M_2$ is just enough to reach the null point with zero speed!"
        ],
        {
          formulas: [f("Null Point", "x = \\frac{d\\sqrt{M_1}}{\\sqrt{M_1} + \\sqrt{M_2}}"), f("Trajectory vs E", "E < 0:\\text{Ellipse},\\; E = 0:\\text{Parabola},\\; E > 0:\\text{Hyperbola}")],
          trap: "Launching from $M_1$ with enough speed to reach infinity instead of just enough to cross the null point!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "JEE Main"]
        }
      )
    ],
    notes: [
      note(
        "Newton's Law & Variations of g",
        [
          "Universal gravitation: $F = \\frac{Gm_1 m_2}{r^2}$ with $G = 6.674 \\times 10^{-11}\\,\\text{N}\\cdot\\text{m}^2/\\text{kg}^2$; central, conservative, medium-independent.",
          "Surface gravity: $g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G\\rho R$.",
          "Altitude $h$: exact $g_h = \\frac{g}{(1 + h/R)^2}$; approximate $g_h \\approx g(1 - 2h/R)$ ONLY when $h \\ll R$.",
          "Depth $d$ (uniform Earth): exact $g_d = g(1 - d/R)$; zero at Earth's center ($d = R$). Small-change match: $d = 2h$.",
          "Rotation at latitude $\\lambda$: $g_{\\text{eff}} = g - \\omega^2 R\\cos^2\\lambda$ (zero effect at poles, max at equator); equator weightlessness at $\\omega = \\sqrt{g/R} \\approx 17\\omega_E$."
        ],
        {
          highYield: true,
          values: [v("Small Depth vs Altitude", "d = 2h for equal delta g"), v("Weightless Day Length", "~1.4 hours (17x faster spin)")],
          formulas: [f("Altitude", "g_h = \\frac{g}{(1 + h/R)^2}"), f("Depth", "g_d = g\\left(1 - \\frac{d}{R}\\right)"), f("Latitude", "g_{\\text{eff}} = g - \\omega^2 R\\cos^2\\lambda")]
        }
      ),
      note(
        "Gravitational Field & Potential of Symmetric Bodies",
        [
          "Field-potential link: $\\vec{E} = -\\nabla V$ (in 1D radial: $E_r = -\\frac{dV}{dr}$); $V(\\infty) = 0$, so $V$ is always negative.",
          "Hollow spherical shell ($M, R$): outside $E = \\frac{GM}{r^2}, V = -\\frac{GM}{r}$; inside $E = 0$, $V = -\\frac{GM}{R}$ (constant, NOT zero!).",
          "Solid uniform sphere ($M, R$): outside $E = \\frac{GM}{r^2}, V = -\\frac{GM}{r}$; inside $E = \\frac{GMr}{R^3}$, $V = -\\frac{GM}{2R^3}(3R^2 - r^2)$, center $V_c = -\\frac{3GM}{2R}$.",
          "Uniform ring ($M, R$) on axis: $V = -\\frac{GM}{\\sqrt{R^2 + x^2}}$, $E = \\frac{GMx}{(R^2 + x^2)^{3/2}}$ (max at $x = \\pm R/\\sqrt{2}$).",
          "Spherical cavity in uniform sphere (center shift $\\vec{d}$): interior field is uniform $\\vec{E} = -\\frac{4}{3}\\pi G\\rho\\,\\vec{d}$."
        ],
        {
          highYield: true,
          values: [v("Center of Solid Sphere", "E = 0, V = -1.5 GM/R"), v("Ring Max Field", "x = +/- R / sqrt(2)")],
          formulas: [f("Solid Sphere V_in", "V_{\\text{in}} = -\\frac{GM}{2R^3}(3R^2 - r^2)"), f("Cavity Field", "\\vec{E} = -\\frac{4}{3}\\pi G\\rho\\,\\vec{d}")]
        }
      ),
      note(
        "Potential Energy, Self-Energy & Escape Velocity",
        [
          "Two-body PE: $U = -\\frac{Gm_1 m_2}{r}$; exact work to lift $m$ from surface to altitude $h$ is $\\Delta U = \\frac{mgh}{1 + h/R}$.",
          "Self-energy: hollow shell $U = -\\frac{GM^2}{2R}$; solid uniform sphere $U = -\\frac{3GM^2}{5R}$.",
          "Escape velocity: $v_e = \\sqrt{-2V}$; from surface $v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\,\\text{km/s}$ (independent of mass & angle).",
          "From center of uniform solid sphere: $v_{e,c} = \\sqrt{\\frac{3GM}{R}} = \\sqrt{1.5}\\,v_e$.",
          "If launched at $v > v_e$: speed at infinity $v_\\infty = \\sqrt{v^2 - v_e^2}$; if vertical $v < v_e$: max height $h = \\frac{R}{(v_e/v)^2 - 1}$."
        ],
        {
          highYield: true,
          values: [v("Earth v_e", "11.2 km/s"), v("Lift to h = R", "delta U = 0.5 mgR")],
          formulas: [f("Lift Work", "\\Delta U = \\frac{mgh}{1 + h/R}"), f("Speed at Infinity", "v_\\infty = \\sqrt{v^2 - v_e^2}")]
        }
      ),
      note(
        "Satellites, Geostationary Orbits & Energy",
        [
          "Circular orbit ($r = R + h$): $v_o = \\sqrt{\\frac{GM}{r}}$, $T = 2\\pi\\sqrt{\\frac{r^3}{GM}}$; near-Earth $v_o \\approx 7.92\\,\\text{km/s}$, $v_e = \\sqrt{2}v_o$, $T_0 \\approx 84.6\\,\\text{min}$.",
          "Close orbit period around uniform planet depends ONLY on density: $T_0 = \\sqrt{\\frac{3\\pi}{G\\rho}}$.",
          "Circular satellite energies: $K = +\\frac{GMm}{2r}$, $U = -\\frac{GMm}{r}$, $E = -\\frac{GMm}{2r}$, Binding Energy $= +\\frac{GMm}{2r}$ ($K = -E = -U/2$).",
          "Drag paradox: drag lowers $E \\implies r$ drops $\\implies$ satellite speeds up ($K$ rises while $U$ drops twice as much).",
          "Geostationary satellite: equatorial, West-to-East, $T = 24\\,\\text{h}$, $h \\approx 35{,}800\\,\\text{km}$ ($r \\approx 6.6 R_E$)."
        ],
        {
          highYield: true,
          values: [v("Near-Earth T_0", "84.6 min"), v("Geostationary h", "~35,800 km (~6.6 R_E radius)")],
          formulas: [f("Energy Ratio", "K = -E = -\\frac{U}{2} = \\frac{GMm}{2r}"), f("Orbit Transfer", "W = \\frac{GMm}{2}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)")]
        }
      ),
      note(
        "Kepler's Laws, Binary Stars & Earth Tunnel",
        [
          "Kepler 1st: ellipse with Sun at focus; 2nd: $\\frac{dA}{dt} = \\frac{L}{2m} = \\text{const}$; 3rd: $T^2 = \\frac{4\\pi^2}{GM}a^3$.",
          "Elliptical orbit: $a = \\frac{r_{\\min} + r_{\\max}}{2}$, $\\frac{v_{\\max}}{v_{\\min}} = \\frac{1+e}{1-e}$, $E = -\\frac{GMm}{2a}$, and vis-viva $v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)$.",
          "Binary stars ($m_1, m_2$, separation $d$): $r_1 = \\frac{m_2 d}{m_1+m_2}$, $\\omega = \\sqrt{\\frac{G(m_1+m_2)}{d^3}}$, $T = 2\\pi\\sqrt{\\frac{d^3}{G(m_1+m_2)}}$.",
          "Straight chord tunnel through uniform Earth: particle executes SHM with $T = 2\\pi\\sqrt{\\frac{R}{g}} \\approx 84.6\\,\\text{min}$ (independent of chord position)."
        ],
        {
          highYield: true,
          values: [v("Ellipse Energy", "Depends ONLY on semi-major axis a"), v("Tunnel One-Way Time", "~42.3 min")],
          formulas: [f("Vis-Viva", "v^2 = GM\\left(\\frac{2}{r} - \\frac{1}{a}\\right)"), f("Binary Period", "T = 2\\pi\\sqrt{\\frac{d^3}{G(m_1+m_2)}}")]
        }
      )
    ],
    mindMap: [
      branch("Gravity & g Variations", "Force law, altitude, depth & spin", [
        ["Universal Law", "Attractive, central, medium-independent", "F = \\frac{Gm_1 m_2}{r^2}", true],
        ["Altitude & Depth", "Exact (1+h/R)^(-2) and (1-d/R); small d = 2h", "g_d = g\\left(1 - \\frac{d}{R}\\right)", true],
        ["Rotation Effect", "Zero at poles, max at equator; 17x spin weightless", "g_{\\text{eff}} = g - \\omega^2 R\\cos^2\\lambda", false]
      ]),
      branch("Field & Potential", "Shell, sphere, ring & cavity", [
        ["Hollow Shell", "Inside E = 0, V = -GM/R (constant!)", "V_{\\text{in}} = -\\frac{GM}{R}", true],
        ["Solid Sphere", "Inside E ~ r, V_center = -3GM/(2R)", "V_{\\text{in}} = -\\frac{GM}{2R^3}(3R^2-r^2)", true],
        ["Spherical Cavity", "Uniform interior field independent of cavity size", "\\vec{E} = -\\frac{4}{3}\\pi G\\rho\\,\\vec{d}", true]
      ]),
      branch("Escape & Energy", "Lifting work, self-energy & v_e", [
        ["Exact Lifting", "delta U = mgh / (1 + h/R)", "\\Delta U = \\frac{mgh}{1 + h/R}", true],
        ["Escape Velocity", "sqrt(-2V); independent of mass & angle", "v_e = \\sqrt{2gR}", true],
        ["Interstellar Speed", "Conserve energy => sqrt(v^2 - v_e^2)", "v_\\infty = \\sqrt{v^2 - v_e^2}", true]
      ]),
      branch("Satellites & Kepler", "Circular/elliptical orbits & binary stars", [
        ["Satellite Energy", "K = -E = -U/2; drag speeds up satellite!", "E = -\\frac{GMm}{2r}", true],
        ["Kepler's Laws", "dA/dt = L/(2m); T^2 ~ a^3; E = -GMm/(2a)", "v^2 = GM\\left(\\frac{2}{r}-\\frac{1}{a}\\right)", true],
        ["Binary & Tunnel", "Binary uses (m1+m2); Earth tunnel T = 84.6 min", "T = 2\\pi\\sqrt{\\frac{d^3}{G(m_1+m_2)}}", false]
      ])
    ]
  },

  {
    slug: "mechanical-properties-of-solids",
    overview: "Stress-strain curves, Hooke's law, Young's/Bulk/Shear moduli, Poisson's ratio & elastic identities, elastic energy density, thermal stress, bending beams, and rotating wires/rings.",
    flashcards: [
      fc(
        "Stress, Strain & Hooke's Law",
        "Elasticity Basics",
        "Define longitudinal, shear, and volumetric stress/strain, and state why steel is MORE elastic than rubber.",
        "Stress $= \\frac{F_{\\text{restoring}}}{A}$ ($\\text{N/m}^2$ or $\\text{Pa}$); Strain $= \\frac{\\Delta \\text{dimension}}{\\text{original}}$ (dimensionless). Steel is more elastic than rubber because $Y_{\\text{steel}} \\gg Y_{\\text{rubber}}$ (much larger stress needed for equal strain).",
        [
          "Hooke's Law ($\\text{Stress} = E \\times \\text{Strain}$) is valid strictly up to the PROPORTIONAL limit (which sits slightly below or at the elastic limit).",
          "Elasticity measures resistance to deformation and quick recovery — NOT stretchiness!",
          "Elastic moduli ($Y, B, \\eta$) depend ONLY on material and temperature (decrease as temperature rises), NOT on wire dimensions."
        ],
        {
          formulas: [f("Hooke's Law", "\\text{Stress} = E \\times \\text{Strain}"), f("Dimensions", "[\\text{Stress}] = [Y] = [ML^{-1}T^{-2}]")],
          trap: "Saying rubber is more elastic than steel because rubber stretches more easily.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "NCERT"]
        }
      ),
      fc(
        "Stress-Strain Curve & Material Types",
        "Stress-Strain Curve",
        "Identify the key points on a ductile metal stress-strain curve and distinguish ductile, brittle, and elastomer materials.",
        "Points: Proportional limit (linear) $\\to$ Elastic limit / Yield point $\\to$ Ultimate Tensile Strength (max stress) $\\to$ Fracture point. Ductile: large plastic region; Brittle: breaks near elastic limit; Elastomer: no linear region, huge elastic recovery.",
        [
          "Yield strength is the stress at which permanent plastic deformation begins.",
          "Breaking stress (ultimate strength) depends ONLY on the material; breaking FORCE $= \\sigma_{\\text{break}} \\times A$ scales with area $A$.",
          "Area under the stress-strain curve up to elastic limit equals elastic potential energy per unit volume (resilience)."
        ],
        {
          formulas: [f("Breaking Force", "F_{\\text{break}} = \\sigma_{\\text{break}} A"), f("Max Self-Hang Length", "L_{\\max} = \\frac{\\sigma_{\\text{break}}}{\\rho g}")],
          trap: "Thinking cutting a wire in half changes its breaking stress or breaking force — both stay identical because cross-sectional area $A$ is unchanged!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Graphs", "NCERT"]
        }
      ),
      fc(
        "Young's Modulus & Wire Spring Analogy",
        "Young's Modulus",
        "Write wire elongation $\\Delta L$, its equivalent spring constant $k$, and series/parallel wire combinations.",
        "$Y = \\frac{FL}{A\\Delta L} \\implies \\Delta L = \\frac{FL}{AY}$ and $k = \\frac{YA}{L}$. Series: $\\Delta L = \\Delta L_1 + \\Delta L_2$ (same $F$); Parallel: $k_{\\text{eq}} = k_1 + k_2$ (same $\\Delta L$).",
        [
          "For equal-length, equal-area wires in series: $Y_{\\text{eq}} = \\frac{2Y_1 Y_2}{Y_1 + Y_2}$; in parallel: $Y_{\\text{eq}} = \\frac{Y_1 + Y_2}{2}$.",
          "If a wire is stretched to $n$ times its volume-conserving radius/length: since $AL = V = \\text{const}$, $\\Delta L = \\frac{FL^2}{VY} \\propto L^2$ (or $\\propto r^{-4}$ for constant volume!).",
          "For a tapered frustum rod (end radii $r_1, r_2$) pulled by $F$: $\\Delta L = \\frac{FL}{\\pi r_1 r_2 Y}$."
        ],
        {
          formulas: [f("Elongation", "\\Delta L = \\frac{FL}{AY}"), f("Wire Stiffness", "k = \\frac{YA}{L}"), f("Tapered Rod", "\\Delta L = \\frac{FL}{\\pi r_1 r_2 Y}")],
          trap: "Using $Y_{\\text{eq}} = \\frac{Y_1+Y_2}{2}$ for series wires instead of the harmonic mean $\\frac{2Y_1 Y_2}{Y_1 + Y_2}$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Elongation Under Self-Weight",
        "Young's Modulus",
        "A uniform vertical wire ($M, L, A, \\rho, Y$) hangs freely under its own weight. Find its total elongation $\\Delta L$.",
        "$\\Delta L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}$ (half of the elongation caused by hanging mass $M$ at the bottom end!).",
        [
          "Tension varies linearly from $0$ at bottom to $Mg$ at top, so average tension is $Mg/2$ (equivalent to placing whole mass $M$ at COM $L/2$).",
          "If an additional load $W$ hangs at the bottom end: total $\\Delta L = \\frac{WL}{AY} + \\frac{MgL}{2AY}$.",
          "Notice $\\Delta L_{\\text{self}} = \\frac{\\rho g L^2}{2Y}$ is independent of cross-sectional area $A$!"
        ],
        {
          formulas: [f("Self-Weight Elongation", "\\Delta L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}")],
          trap: "Forgetting the factor of $\\frac{1}{2}$ in $\\frac{\\rho g L^2}{2Y}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Bulk Modulus & Compressibility",
        "Bulk Modulus",
        "Define Bulk Modulus $B$ and compressibility $\\kappa$, and relate $\\Delta\\rho/\\rho$ to excess pressure $\\Delta P$.",
        "$B = -\\frac{\\Delta P}{\\Delta V / V}$ and $\\kappa = \\frac{1}{B}$; fractional density increase is $\\frac{\\Delta\\rho}{\\rho} = -\\frac{\\Delta V}{V} = \\frac{\\Delta P}{B}$.",
        [
          "The minus sign ensures $B > 0$ because increasing pressure ($+\\Delta P$) reduces volume ($-\\Delta V$).",
          "For a solid sphere of radius $R$ under uniform excess pressure $\\Delta P$: $\\frac{\\Delta R}{R} = \\frac{1}{3}\\frac{\\Delta V}{V} = -\\frac{\\Delta P}{3B}$.",
          "For ideal gases: isothermal $B_T = P$, adiabatic $B_S = \\gamma P$; for liquids/solids $B_{\\text{solid}} > B_{\\text{liquid}} > B_{\\text{gas}}$."
        ],
        {
          formulas: [f("Bulk Modulus", "B = -\\frac{\\Delta P}{\\Delta V / V}"), f("Density Change", "\\frac{\\Delta\\rho}{\\rho} = \\frac{\\Delta P}{B}"), f("Sphere Radius Drop", "\\left|\\frac{\\Delta R}{R}\\right| = \\frac{\\Delta P}{3B}")],
          trap: "Forgetting the factor of $1/3$ when finding fractional change in radius/side length from $\\Delta V / V$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bulk Modulus", "Formula"]
        }
      ),
      fc(
        "Shear Modulus & Torsion of a Cylinder",
        "Shear Modulus",
        "Define Shear Modulus (Modulus of Rigidity) $\\eta$ and write the torsional constant $C$ of a twisted solid cylinder.",
        "$\\eta = \\frac{F_\\parallel / A}{\\phi} = \\frac{F_\\parallel L}{A\\Delta x}$ (exists ONLY in solids; $\\eta = 0$ for ideal fluids). Twisting torque $\\tau = C\\theta$ where $C = \\frac{\\pi\\eta r^4}{2L}$.",
        [
          "Shearing changes SHAPE at constant volume; for most isotropic metals, $\\eta \\approx Y/3$.",
          "Because $C \\propto r^4$, a hollow shaft is much stronger per unit mass against twisting than a solid shaft of the same mass!",
          "For a hollow cylinder (inner $r_1$, outer $r_2$): $C = \\frac{\\pi\\eta(r_2^4 - r_1^4)}{2L}$."
        ],
        {
          formulas: [f("Shear Modulus", "\\eta = \\frac{F_\\parallel}{A\\phi}"), f("Torsion Constant", "C = \\frac{\\pi\\eta r^4}{2L}")],
          trap: "Confusing angle of twist $\\theta$ (at cylinder cross-section) with angle of shear $\\phi$ (along cylinder surface): $r\\theta = L\\phi$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Shear", "Formula"]
        }
      ),
      fc(
        "Poisson's Ratio & Elastic Constants Identities",
        "Poisson's Ratio",
        "Define Poisson's ratio $\\sigma$, give its bounds, volume strain formula, and exact identities linking $Y, B, \\eta, \\sigma$.",
        "$\\sigma = -\\frac{\\Delta r / r}{\\Delta L / L}$; theoretical $-1 < \\sigma < 0.5$, practical $0 < \\sigma < 0.5$. Volume strain $\\frac{\\Delta V}{V} = (1 - 2\\sigma)\\frac{\\Delta L}{L}$. Identities: $Y = 3B(1 - 2\\sigma) = 2\\eta(1 + \\sigma)$ and $\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{B}$.",
        [
          "At $\\sigma = 0.5$: $\\Delta V = 0$ (perfectly incompressible material, $B \\to \\infty$).",
          "Notice that if $\\sigma = 0$, stretching produces no lateral contraction ($\\Delta V/V = \\Delta L/L$).",
          "From $Y = 3B(1 - 2\\sigma) = 2\\eta(1 + \\sigma)$: $\\sigma = \\frac{3B - 2\\eta}{6B + 2\\eta}$."
        ],
        {
          formulas: [f("Volume Strain", "\\frac{\\Delta V}{V} = (1 - 2\\sigma)\\frac{\\Delta L}{L}"), f("Elastic Identities", "Y = 3B(1 - 2\\sigma) = 2\\eta(1 + \\sigma)"), f("Reciprocal Identity", "\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{B}")],
          trap: "Writing $\\sigma = 0.5$ as the lower bound or forgetting the minus sign in $\\sigma = -(\\Delta r/r)/(\\Delta L/L)$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Elastic Potential Energy & Energy Density",
        "Elastic Energy",
        "Write total stored elastic PE $U$ and energy density $u$, and explain why half the gravitational PE is lost when a load is hung gently.",
        "$U = \\frac{1}{2}F\\Delta L = \\frac{F^2 L}{2AY}$; energy density $u = \\frac{U}{AL} = \\frac{1}{2}(\\text{stress})(\\text{strain}) = \\frac{\\sigma^2}{2Y} = \\frac{1}{2}Y\\epsilon^2$.",
        [
          "When mass $m$ lowers slowly to equilibrium $\\Delta L = \\frac{mgL}{AY}$, gravitational PE drops by $mg\\Delta L$, while only $\\frac{1}{2}mg\\Delta L$ is stored in the wire (the other half goes to the supporting hand/damping heat!).",
          "If released SUDDENLY from unstretched length, max transient elongation is $2\\Delta L_{\\text{eq}}$ and max transient tension is $2mg$!",
          "Elastic energy density equals the triangular area under the linear stress-strain graph."
        ],
        {
          formulas: [f("Stored Energy", "U = \\frac{1}{2}F\\Delta L = \\frac{F^2 L}{2AY}"), f("Energy Density", "u = \\frac{\\sigma^2}{2Y} = \\frac{1}{2}Y\\epsilon^2")],
          trap: "Claiming stored elastic energy equals $mg\\Delta L$ instead of $\\frac{1}{2}mg\\Delta L$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Energy", "PYQ"]
        }
      ),
      fc(
        "Thermal Stress in a Clamped Rod",
        "Thermal Stress",
        "A rod ($L, A, Y, \\alpha$) is rigidly clamped between two immovable walls and heated by $\\Delta T$. Find thermal strain, stress, and force.",
        "Thermal strain $= \\alpha\\Delta T$, thermal stress $\\sigma = Y\\alpha\\Delta T$, and compressive force $F = YA\\alpha\\Delta T$ (completely independent of length $L$!).",
        [
          "If the walls yield/expand slightly by gap $\\delta < L\\alpha\\Delta T$, net strain becomes $\\frac{L\\alpha\\Delta T - \\delta}{L} = \\alpha\\Delta T - \\frac{\\delta}{L}$.",
          "Elastic energy stored per unit volume due to constrained heating: $u = \\frac{1}{2}Y(\\alpha\\Delta T)^2$.",
          "If a rod is free to expand, thermal stress is ZERO even though thermal strain is $\\alpha\\Delta T$."
        ],
        {
          formulas: [f("Thermal Stress", "\\sigma = Y\\alpha\\Delta T"), f("Thermal Force", "F = YA\\alpha\\Delta T")],
          trap: "Assuming a longer clamped rod exerts a larger force on the walls ($L$ cancels out in $F = YA\\alpha\\Delta T$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Thermal Stress", "PYQ"]
        }
      ),
      fc(
        "Rotating Ring & Rotating Rod Elongation",
        "Elasticity Applications",
        "Find the hoop tension/elongation of a thin rotating ring ($\\rho, R, \\omega$) and elongation of a rod ($\\rho, L, \\omega$) spun about one end.",
        "Ring: hoop stress $\\sigma = \\rho\\omega^2 R^2$, radius increase $\\Delta R = \\frac{\\rho\\omega^2 R^3}{Y}$. Rod about one end: $T(x) = \\frac{\\rho A\\omega^2}{2}(L^2 - x^2)$, total elongation $\\Delta L = \\frac{\\rho\\omega^2 L^3}{3Y} = \\frac{M\\omega^2 L^2}{3AY}$.",
        [
          "Ring max safe angular speed before bursting: $\\omega_{\\max} = \\frac{1}{R}\\sqrt{\\frac{\\sigma_{\\text{break}}}{\\rho}}$.",
          "Rod max tension sits at the pivot ($x = 0$): $T_{\\max} = \\frac{1}{2}M\\omega^2 L$, so rod breaks at the pivot first!",
          "For a rod spun about its CENTER, each half of length $L/2$ elongates by $\\frac{\\rho\\omega^2(L/2)^3}{3Y}$, giving total $\\Delta L = \\frac{\\rho\\omega^2 L^3}{12Y}$."
        ],
        {
          formulas: [f("Rotating Ring Stress", "\\sigma = \\rho\\omega^2 R^2"), f("Rotating Rod Elongation", "\\Delta L = \\frac{\\rho\\omega^2 L^3}{3Y}")],
          trap: "Using $T = M\\omega^2 R$ instead of $T = \\frac{M\\omega^2 R}{2\\pi}$ for hoop tension in a rotating ring!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Formula"]
        }
      ),
      fc(
        "Bending of Beams & I-Section Girders",
        "Engineering Applications",
        "Write the central depression $\\delta$ of a loaded beam and explain why steel girders use an I-shaped cross-section.",
        "Rectangular beam ($L$, breadth $b$, depth $d$, central load $W$): $\\delta = \\frac{WL^3}{4Ybd^3}$ (circular rod radius $r$: $\\delta = \\frac{WL^3}{12\\pi Yr^4}$). Because $\\delta \\propto 1/d^3$, increasing depth $d$ slashes sag dramatically.",
        [
          "In a bent beam, the top layer is compressed, the bottom layer is stretched, and the middle neutral surface has zero stress.",
          "An I-beam puts most mass in the top and bottom flanges (far from the neutral axis) to resist bending while preventing buckling and saving steel weight.",
          "Max mountain height on Earth estimate: $\\rho g h \\le \\sigma_{\\text{shear,rock}} \\implies h_{\\max} \\approx 10\\,\\text{km}$ (Mount Everest $\\approx 8.85\\,\\text{km}$!)."
        ],
        {
          formulas: [f("Beam Sag", "\\delta = \\frac{WL^3}{4Ybd^3}"), f("Mountain Height Limit", "h_{\\max} \\approx \\frac{\\sigma_{\\text{shear}}}{\\rho g} \\approx 10\\,\\text{km}")],
          trap: "Swapping $b$ and $d$ in $\\delta = \\frac{WL^3}{4Ybd^3}$ — DEPTH (vertical thickness) is cubed, breadth is linear!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Formula"]
        }
      ),
      fc(
        "Elastic Hysteresis, After-Effect & Fatigue",
        "Real Material Behavior",
        "Define elastic hysteresis, elastic after-effect, and elastic fatigue with one key application of each.",
        "Hysteresis: unloading curve lags loading curve; loop area $=$ heat lost per unit volume per cycle (used in car tyres/shock absorbers). After-effect: delay in regaining original shape (minimal in quartz/phosphor-bronze). Fatigue: weakening under repeated cyclic loads.",
        [
          "Vulcanized rubber has a LARGE hysteresis loop — great for damping vibrations in shock pads, bad for tyres that shouldn't overheat.",
          "Quartz and phosphor-bronze have almost zero elastic after-effect, making them ideal for galvanometer suspension fibres.",
          "Bridges are declared unsafe after decades due to elastic fatigue from cyclic traffic loading."
        ],
        {
          formulas: [f("Hysteresis Heat/Vol", "q = \\oint \\sigma\\,d\\epsilon")],
          trap: "Thinking a larger hysteresis loop means a more elastic material (it actually means MORE energy dissipated as heat!).",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["NCERT", "Concept"]
        }
      )
    ],
    notes: [
      note(
        "Stress, Strain & Stress-Strain Curve",
        [
          "Stress $= F/A$ ($[ML^{-1}T^{-2}]$, $\\text{Pa}$); Strain $= \\Delta\\text{dim}/\\text{dim}$ (dimensionless).",
          "Hooke's Law ($\\text{Stress} = E\\times\\text{Strain}$) holds within the proportional limit; steel ($Y \\approx 2\\times 10^{11}\\,\\text{Pa}$) is far more elastic than rubber.",
          "Ductile metals show wide plastic flow between yield point and fracture; brittle solids fracture right past elastic limit; elastomers show nonlinear large elastic recovery.",
          "Breaking stress depends ONLY on material; breaking force $= \\sigma_{\\text{break}} A$; max self-hanging length $L_{\\max} = \\frac{\\sigma_{\\text{break}}}{\\rho g}$.",
          "Elastic moduli decrease slightly with increasing temperature (except Invar steel)."
        ],
        {
          highYield: true,
          values: [v("Steel Y", "~2 x 10^11 N/m^2"), v("Elasticity Criterion", "Larger Y => more elastic")],
          formulas: [f("Breaking Force", "F_b = \\sigma_b A"), f("Max Hang Length", "L_{\\max} = \\frac{\\sigma_b}{\\rho g}")]
        }
      ),
      note(
        "Young's Modulus, Series/Parallel & Self-Weight",
        [
          "Elongation $\\Delta L = \\frac{FL}{AY}$; wire acts as a spring of stiffness $k = \\frac{YA}{L}$.",
          "Equal-geometry wires: series $Y_{\\text{eq}} = \\frac{2Y_1 Y_2}{Y_1 + Y_2}$; parallel $Y_{\\text{eq}} = \\frac{Y_1 + Y_2}{2}$.",
          "Self-weight elongation of hanging uniform wire: $\\Delta L = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}$ (factor of $1/2$!).",
          "Tapered frustum rod (radii $r_1, r_2$): $\\Delta L = \\frac{FL}{\\pi r_1 r_2 Y}$.",
          "Rotating thin ring: hoop stress $\\sigma = \\rho\\omega^2 R^2$, $\\Delta R = \\frac{\\rho\\omega^2 R^3}{Y}$; rod rotated about one end: $\\Delta L = \\frac{\\rho\\omega^2 L^3}{3Y}$."
        ],
        {
          highYield: true,
          values: [v("Self-Weight Factor", "1/2 of end-load stretch"), v("Rotating Rod Factor", "1/3 in rho omega^2 L^3 / (3Y)")],
          formulas: [f("Self-Weight", "\\Delta L = \\frac{\\rho g L^2}{2Y}"), f("Rotating Rod", "\\Delta L = \\frac{\\rho\\omega^2 L^3}{3Y}")]
        }
      ),
      note(
        "Bulk Modulus, Shear Modulus & Poisson's Ratio",
        [
          "Bulk modulus $B = -\\frac{\\Delta P}{\\Delta V / V}$, compressibility $\\kappa = 1/B$, fractional density change $\\frac{\\Delta\\rho}{\\rho} = \\frac{\\Delta P}{B}$.",
          "Solid sphere radius change under excess pressure $\\Delta P$: $\\left|\\frac{\\Delta R}{R}\\right| = \\frac{\\Delta P}{3B}$.",
          "Shear modulus $\\eta = \\frac{F_\\parallel}{A\\phi}$ (zero for ideal fluids); solid cylinder torsion constant $C = \\frac{\\pi\\eta r^4}{2L}$ ($r\\theta = L\\phi$).",
          "Poisson's ratio $\\sigma = -\\frac{\\Delta r / r}{\\Delta L / L}$ ($-1 < \\sigma < 0.5$ theoretical; $0 < \\sigma < 0.5$ practical; $\\sigma = 0.5$ incompressible).",
          "Volume strain under uniaxial pull: $\\frac{\\Delta V}{V} = (1 - 2\\sigma)\\frac{\\Delta L}{L}$.",
          "Exact isotropic relations: $Y = 3B(1 - 2\\sigma) = 2\\eta(1 + \\sigma)$ and $\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{B}$."
        ],
        {
          highYield: true,
          values: [v("Poisson Limits", "-1 < sigma < 0.5 (practical 0 to 0.5)"), v("Incompressible Limit", "sigma = 0.5 => delta V = 0")],
          formulas: [f("Elastic Links", "Y = 3B(1 - 2\\sigma) = 2\\eta(1 + \\sigma)"), f("Reciprocal", "\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{B}")]
        }
      ),
      note(
        "Elastic Energy, Thermal Stress & Beams",
        [
          "Stored elastic PE: $U = \\frac{1}{2}F\\Delta L = \\frac{F^2 L}{2AY}$; energy density $u = \\frac{1}{2}\\sigma\\epsilon = \\frac{\\sigma^2}{2Y} = \\frac{1}{2}Y\\epsilon^2$.",
          "Slow loading stores $\\frac{1}{2}mg\\Delta L$ in the wire and dissipates $\\frac{1}{2}mg\\Delta L$; sudden release doubles max stretch ($2\\Delta L_{\\text{eq}}$).",
          "Rigidly clamped rod heated by $\\Delta T$: thermal strain $= \\alpha\\Delta T$, stress $= Y\\alpha\\Delta T$, force $F = YA\\alpha\\Delta T$ (independent of $L$!).",
          "Beam central depression: $\\delta = \\frac{WL^3}{4Ybd^3}$ (I-beams maximize depth $d$ to slash sag without buckling).",
          "Hysteresis loop area equals heat lost per unit volume per cycle; quartz/phosphor-bronze minimize elastic after-effect."
        ],
        {
          highYield: true,
          values: [v("Thermal Force", "F = Y A alpha delta T (no L!)"), v("Max Mountain Height", "~10 km on Earth")],
          formulas: [f("Energy Density", "u = \\frac{\\sigma^2}{2Y}"), f("Beam Sag", "\\delta = \\frac{WL^3}{4Ybd^3}")]
        }
      )
    ],
    mindMap: [
      branch("Stress & Young's Modulus", "Hooke's law, curves & elongations", [
        ["Hooke's Law", "Steel more elastic than rubber (larger Y)", "\\Delta L = \\frac{FL}{AY}", true],
        ["Self-Weight Stretch", "Average tension Mg/2 => factor 1/2", "\\Delta L = \\frac{\\rho g L^2}{2Y}", true],
        ["Rotating Ring & Rod", "Ring sigma = rho w^2 R^2; rod delta L = rho w^2 L^3/(3Y)", "\\Delta L = \\frac{\\rho\\omega^2 L^3}{3Y}", true]
      ]),
      branch("Bulk, Shear & Poisson", "3D moduli & exact identities", [
        ["Bulk Modulus", "Compressibility kappa = 1/B; delta rho/rho = delta P/B", "B = -\\frac{\\Delta P}{\\Delta V/V}", true],
        ["Shear & Torsion", "Solids only; C ~ r^4 favors hollow shafts", "C = \\frac{\\pi\\eta r^4}{2L}", false],
        ["Poisson Identities", "0 < sigma < 0.5; delta V/V = (1 - 2 sigma) eps", "\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{B}", true]
      ]),
      branch("Energy & Thermal Stress", "Stored PE, clamped rods & beams", [
        ["Energy Density", "Half of GPE loss stored on slow loading", "u = \\frac{\\sigma^2}{2Y}", true],
        ["Thermal Stress", "Clamped force independent of rod length L", "F = YA\\alpha\\Delta T", true],
        ["Beam Bending", "Sag ~ 1/d^3 => I-section girders", "\\delta = \\frac{WL^3}{4Ybd^3}", false]
      ])
    ]
  }
];

export default PACK;