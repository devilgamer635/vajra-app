import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "electric-charges-and-fields",
    overview: "Charge quantization & conservation, Coulomb's law, 3-charge equilibrium, electric fields of discrete & continuous bodies, electric dipoles, electric flux, Gauss's law, and cavity fields.",
    flashcards: [
      fc(
        "Charge Properties & Coulomb's Law",
        "Coulomb's Law",
        "State charge quantization, relativistic invariance, and Coulomb's law in vacuum vs dielectric medium $K$.",
        "$q = \\pm ne$ ($e = 1.6\\times 10^{-19}\\,\\text{C}$), charge is conserved & velocity-invariant. $F = \\frac{1}{4\\pi\\epsilon_0 K}\\frac{|q_1 q_2|}{r^2}$, with $k = \\frac{1}{4\\pi\\epsilon_0} = 9\\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$ and $\\epsilon_0 = 8.854\\times 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$.",
        [
          "Interaction force between two point charges ($k q_1 q_2 / r^2$) is unchanged by inserting other charges; dielectric reduces NET force by factor $K$ due to induced bound charges.",
          "Vector form: $\\vec{F}_{12} = \\frac{k q_1 q_2}{|\\vec{r}_1 - \\vec{r}_2|^3}(\\vec{r}_1 - \\vec{r}_2)$.",
          "Charging by friction transfers electrons: mass of negatively charged body increases slightly while positively charged body loses mass."
        ],
        {
          formulas: [f("Coulomb Force", "F = \\frac{1}{4\\pi\\epsilon_0 K}\\frac{|q_1 q_2|}{r^2}"), f("Dielectric Reduction", "F_{\\text{med}} = \\frac{F_{\\text{vac}}}{K}")],
          trap: "Using $F_{\\text{med}} = F_{\\text{vac}}/K$ when the dielectric only PARTIALLY fills the gap between charges (exact reduction by $K$ requires an infinite homogeneous dielectric!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Constants"]
        }
      ),
      fc(
        "Null Point & Three-Charge Equilibrium",
        "Equilibrium of Charges",
        "Find the zero-field null point between charges $q_1, q_2$ (separation $d$) and the 3rd charge $q_3$ that puts all 3 charges in equilibrium.",
        "Like charges: $x = \\frac{d\\sqrt{q_1}}{\\sqrt{q_1} + \\sqrt{q_2}}$ (between them, closer to smaller $|q|$). Unlike charges ($|q_1| < |q_2|$): $x = \\frac{d\\sqrt{|q_1|}}{\\sqrt{|q_2|} - \\sqrt{|q_1|}}$ (OUTSIDE, nearer smaller $|q_1|$). For all 3 charges in equilibrium (like $q_1, q_2$): $q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1} + \\sqrt{q_2})^2}$.",
        [
          "3-charge electrostatic equilibrium is ALWAYS UNSTABLE in 3D (Earnshaw's Theorem).",
          "Wait: for a test charge $+q_0$ midway between two fixed $+q$ charges, it is STABLE along the line joining them and UNSTABLE perpendicular to the line (reversed for $-q_0$!).",
          "If $q_1 = q_2 = q$, then $q_3 = -\\frac{q}{4}$ at the midpoint puts the entire 3-charge system in equilibrium."
        ],
        {
          formulas: [f("Like Charges Null", "x = \\frac{d\\sqrt{q_1}}{\\sqrt{q_1} + \\sqrt{q_2}}"), f("3-Charge Equilibrium", "q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1} + \\sqrt{q_2})^2}")],
          trap: "Placing the null point for unlike charges between them instead of outside on the side of the smaller-magnitude charge!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equilibrium", "PYQ"]
        }
      ),
      fc(
        "Charged Pendulum Equilibrium (Air vs Liquid)",
        "Coulomb Applications",
        "Two identical charged balls ($m, q$) hang from strings of length $L$ at half-angle $\\theta$. Write the equilibrium relation and the liquid condition for unchanged $\\theta$.",
        "$\\tan\\theta = \\frac{F_e}{mg} = \\frac{kq^2}{4L^2\\sin^2\\theta\\,mg}$ (for small $\\theta$: $x = \\left(\\frac{kq^2 L}{2\\pi\\epsilon_0?}\\right)$ -> exact: $x = \\left(\\frac{q^2 L}{2\\pi\\epsilon_0 mg}\\right)^{1/3}$). Submerged in dielectric liquid ($K, \\sigma$), $\\theta$ stays UNCHANGED iff $K = \\frac{\\rho}{\\rho - \\sigma}$.",
        [
          "Small-angle check: $\\tan\\theta \\approx \\frac{x}{2L} = \\frac{q^2}{4\\pi\\epsilon_0 x^2 mg} \\implies x^3 = \\frac{q^2 L}{2\\pi\\epsilon_0 mg} \\implies x \\propto q^{2/3} L^{1/3}$.",
          "In a liquid of density $\\sigma$ and dielectric constant $K$: $F_e' = F_e/K$ and $W_{\\text{eff}} = mg(1 - \\sigma/\\rho)$, so $\\tan\\theta' = \\tan\\theta \\iff K(1 - \\sigma/\\rho) = 1 \\implies K = \\frac{\\rho}{\\rho - \\sigma}$.",
          "In zero gravity (satellite), strings stretch completely horizontal ($2\\theta = 180^\\circ$) with $T = \\frac{kq^2}{(2L)^2}$."
        ],
        {
          formulas: [f("Small-Angle Separation", "x = \\left(\\frac{q^2 L}{2\\pi\\epsilon_0 mg}\\right)^{1/3}"), f("Unchanged Angle in Liquid", "K = \\frac{\\rho}{\\rho - \\sigma}")],
          trap: "Using $x = L\\sin\\theta$ instead of $x = 2L\\sin\\theta$ for the separation between the two hanging charges!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["PYQ", "Shortcut"]
        }
      ),
      fc(
        "Electric Field Lines Properties",
        "Electric Field",
        "List the 5 strict rules obeyed by electrostatic field lines.",
        "1) Originate on $+q$ and terminate on $-q$ (never form closed loops in electrostatics!). 2) Tangent gives $\\vec{E}$ direction. 3) Two lines NEVER intersect. 4) Line density $\\propto |\\vec{E}|$ and number of lines $\\propto |q|$. 5) Always perpendicular to a conductor surface and absent inside a static conductor.",
        [
          "Induced (non-electrostatic) electric fields from changing magnetic flux DO form closed loops — only ELECTROSTATIC fields cannot!",
          "A free test charge released from rest follows a field line ONLY if the field line is straight (curved lines require centripetal force, so velocity deviates from the tangent!).",
          "Equally spaced parallel straight lines represent a strictly uniform electric field."
        ],
        {
          formulas: [f("Line Ratio", "\\frac{N_1}{N_2} = \\frac{|q_1|}{|q_2|}")],
          trap: "Claiming a charged particle always travels along an electric field line — true ONLY for straight lines (when released from rest)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "NCERT"]
        }
      ),
      fc(
        "Field of Charged Ring & Circular Arc",
        "Continuous Charge Distributions",
        "Write the electric field on the axis of a uniform ring ($Q, R$) and at the center of a circular arc ($\\lambda, R$, angle $\\theta$).",
        "Ring on axis: $E = \\frac{kQx}{(R^2 + x^2)^{3/2}}$ ($E = 0$ at center; MAX at $x = \\pm\\frac{R}{\\sqrt{2}}$ with $E_{\\max} = \\frac{2kQ}{3\\sqrt{3}R^2}$). Circular arc (angle $\\theta$ in rad): $E = \\frac{2k\\lambda}{R}\\sin\\left(\\frac{\\theta}{2}\\right)$ along angle bisector.",
        [
          "Arc special cases: semicircle ($\\theta = \\pi$) $\\Rightarrow E = \\frac{2k\\lambda}{R}$; quarter-circle ($\\theta = \\pi/2$) $\\Rightarrow E = \\frac{\\sqrt{2}k\\lambda}{R}$; full ring ($\\theta = 2\\pi$) $\\Rightarrow E = 0$.",
          "Small oscillation of $-q$ (mass $m$) released near the center of a positively charged ring ($x \\ll R$): $F \\approx -\\frac{kQq}{R^3}x \\implies T = 2\\pi\\sqrt{\\frac{mR^3}{kQq}}$.",
          "For $x \\gg R$, the ring behaves like a point charge: $E \\approx \\frac{kQ}{x^2}$."
        ],
        {
          formulas: [f("Ring Axis", "E = \\frac{kQx}{(R^2 + x^2)^{3/2}}"), f("Circular Arc", "E = \\frac{2k\\lambda}{R}\\sin\\frac{\\theta}{2}"), f("Ring Max Field", "x = \\pm\\frac{R}{\\sqrt{2}}")],
          trap: "Using $\\theta$ in degrees or forgetting the factor $2$ in $\\frac{2k\\lambda}{R}\\sin(\\theta/2)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Continuous Field", "High-Yield"]
        }
      ),
      fc(
        "Field of Finite, Infinite & Semi-Infinite Wires",
        "Continuous Charge Distributions",
        "Write $E_\\perp$ and $E_\\parallel$ at perpendicular distance $r$ from a finite straight wire ($\\lambda$, subtending angles $\\alpha, \\beta$).",
        "$E_\\perp = \\frac{k\\lambda}{r}(\\sin\\alpha + \\sin\\beta)$ and $E_\\parallel = \\frac{k\\lambda}{r}(\\cos\\beta - \\cos\\alpha)$. Infinite wire ($\\alpha = \\beta = 90^\\circ$): $E = \\frac{2k\\lambda}{r} = \\frac{\\lambda}{2\\pi\\epsilon_0 r}$. Semi-infinite wire ($\\alpha = 90^\\circ, \\beta = 0^\\circ$): $E_\\perp = E_\\parallel = \\frac{k\\lambda}{r}$, net $E = \\frac{\\sqrt{2}k\\lambda}{r}$ at $45^\\circ$!",
        [
          "Check semi-infinite wire carefully: it has BOTH perpendicular AND parallel components of equal size $\\frac{k\\lambda}{r}$, so the net field points at $45^\\circ$ away from the wire!",
          "For a rod of length $L$ and charge $Q$ at axial distance $a$ from one end: $E = \\frac{kQ}{a(a + L)}$ (geometric mean distance!).",
          "Note $E \\propto \\frac{1}{r}$ for an infinite line charge (slower decay than $1/r^2$ of a point charge)."
        ],
        {
          formulas: [f("Finite Wire", "E_\\perp = \\frac{k\\lambda}{r}(\\sin\\alpha + \\sin\\beta),\\; E_\\parallel = \\frac{k\\lambda}{r}(\\cos\\beta - \\cos\\alpha)"), f("Infinite Wire", "E = \\frac{\\lambda}{2\\pi\\epsilon_0 r}"), f("Axial Rod", "E = \\frac{kQ}{a(a + L)}")],
          trap: "Writing $E = \\frac{k\\lambda}{r}$ for a semi-infinite wire and forgetting its parallel component (net is $\\frac{\\sqrt{2}k\\lambda}{r}$ at $45^\\circ$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Continuous Field", "PYQ"]
        }
      ),
      fc(
        "Field of Charged Disc & Infinite Sheets",
        "Continuous Charge Distributions",
        "Write the field on the axis of a uniform disc ($\\sigma, R$), an infinite non-conducting sheet, and outside a conducting surface.",
        "Disc on axis: $E = \\frac{\\sigma}{2\\epsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2 + x^2}}\\right) = \\frac{\\sigma}{2\\epsilon_0}(1 - \\cos\\alpha)$. Infinite non-conducting sheet ($R \\to \\infty$): $E = \\frac{\\sigma}{2\\epsilon_0}$ (uniform!). Just outside a charged conductor: $E = \\frac{\\sigma}{\\epsilon_0}$.",
        [
          "Why a conductor has $\\frac{\\sigma}{\\epsilon_0}$ (twice a thin sheet's $\\frac{\\sigma}{2\\epsilon_0}$): a conducting plate has charge on BOTH faces (or induced charges making $E_{\\text{in}} = 0$, doubling the exterior field)!",
          "Two large parallel sheets with $+\\sigma$ and $-\\sigma$: $E = \\frac{\\sigma}{\\epsilon_0}$ between them, $E = 0$ outside both.",
          "Two large parallel sheets with $+\\sigma$ and $+\\sigma$: $E = 0$ between them, $E = \\frac{\\sigma}{\\epsilon_0}$ outside both."
        ],
        {
          formulas: [f("Disc Axis", "E = \\frac{\\sigma}{2\\epsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2 + x^2}}\\right)"), f("Sheet vs Conductor", "E_{\\text{sheet}} = \\frac{\\sigma}{2\\epsilon_0},\\quad E_{\\text{cond}} = \\frac{\\sigma}{\\epsilon_0}")],
          trap: "Confusing $\\frac{\\sigma}{2\\epsilon_0}$ (single non-conducting sheet) with $\\frac{\\sigma}{\\epsilon_0}$ (conductor surface or capacitor gap)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Continuous Field", "Trap"]
        }
      ),
      fc(
        "Electric Dipole Field (Axial, Equatorial & General)",
        "Electric Dipole",
        "State dipole moment $\\vec{p}$ direction and the exact short-dipole ($r \\gg d$) fields at axial, equatorial, and general $(r, \\theta)$ points.",
        "$\\vec{p} = q\\vec{d}$ points from $-q$ to $+q$ (Physics convention!). Short dipole: $\\vec{E}_{\\text{ax}} = \\frac{2k\\vec{p}}{r^3}$ (parallel to $\\vec{p}$); $\\vec{E}_{\\text{eq}} = -\\frac{k\\vec{p}}{r^3}$ (antiparallel to $\\vec{p}$); general $E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}$ at angle $\\alpha$ to $\\vec{r}$ where $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$.",
        [
          "Angle between $\\vec{E}$ and $\\vec{p}$ is $\\theta + \\alpha$: $\\vec{E} \\perp \\vec{p}$ when $\\theta + \\alpha = 90^\\circ \\implies \\tan\\theta = \\sqrt{2}$ ($\\theta \\approx 54.7^\\circ$).",
          "Dipole field decays as $1/r^3$ (faster than a point charge's $1/r^2$), and $|E_{\\text{ax}}| = 2|E_{\\text{eq}}|$ at the same distance $r$.",
          "Exact axial field (not short): $E_{\\text{ax}} = \\frac{2kpr}{(r^2 - a^2)^2}$; exact equatorial: $E_{\\text{eq}} = \\frac{kp}{(r^2 + a^2)^{3/2}}$ where $d = 2a$."
        ],
        {
          formulas: [f("Axial & Equatorial", "\\vec{E}_{\\text{ax}} = \\frac{2k\\vec{p}}{r^3},\\quad \\vec{E}_{\\text{eq}} = -\\frac{k\\vec{p}}{r^3}"), f("General Dipole Field", "E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta},\\; \\tan\\alpha = \\frac{1}{2}\\tan\\theta")],
          trap: "Reversing $\\vec{p}$ direction (Chemistry arrows sometimes point $+ \\to -$, but Physics $\\vec{p}$ ALWAYS points $-q \\to +q$!) or forgetting $\\vec{E}_{\\text{eq}}$ is ANTIPARALLEL to $\\vec{p}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dipole", "High-Yield"]
        }
      ),
      fc(
        "Dipole Torque, Energy, SHM & Non-Uniform Force",
        "Electric Dipole",
        "Write $\\vec{F}$, $\\vec{\\tau}$, $U$, rotation work $W$, oscillation period $T$, and non-uniform field force for a dipole in $\\vec{E}$.",
        "Uniform $\\vec{E}$: $\\vec{F}_{\\text{net}} = \\vec{0}$, $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ ($pE\\sin\\theta$), $U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta$, $W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$, small SHM $T = 2\\pi\\sqrt{\\frac{I}{pE}}$. Non-uniform $\\vec{E}$: $F = p\\frac{dE}{dr}$ (aligned).",
        [
          "Stable equilibrium: $\\theta = 0^\\circ$ ($U_{\\min} = -pE$, $\\tau = 0$). Unstable equilibrium: $\\theta = 180^\\circ$ ($U_{\\max} = +pE$, $\\tau = 0$). Max torque at $\\theta = 90^\\circ$ ($U = 0$).",
          "Work to flip a dipole from stable ($0^\\circ$) to unstable ($180^\\circ$) is $2pE$ (NOT $pE$!).",
          "Force between two coaxial aligned short dipoles: $F = \\frac{6kp_1 p_2}{r^4}$ (attractive if parallel, repulsive if antiparallel)."
        ],
        {
          formulas: [f("Torque & Energy", "\\vec{\\tau} = \\vec{p}\\times\\vec{E},\\quad U = -\\vec{p}\\cdot\\vec{E}"), f("Dipole SHM", "T = 2\\pi\\sqrt{\\frac{I}{pE}}"), f("Non-Uniform Force", "F = p\\frac{dE}{dr}")],
          trap: "Writing work to rotate from $0^\\circ$ to $180^\\circ$ as $pE$ instead of $2pE$ ($U_f - U_i = (+pE) - (-pE) = 2pE$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dipole", "Formula"]
        }
      ),
      fc(
        "Electric Flux & Gauss's Law",
        "Gauss's Law",
        "State Gauss's Law and clarify which charges determine $\\vec{E}$ on the surface vs total flux $\\Phi$ through the surface.",
        "$\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{enclosed}}}{\\epsilon_0}$. Net flux $\\Phi$ depends ONLY on charges INSIDE the closed Gaussian surface (independent of shape/size/outer charges), whereas $\\vec{E}$ at any point on the surface is the resultant of ALL charges (inside + outside)!",
        [
          "If a dipole is enclosed inside a closed surface, $q_{\\text{in}} = 0 \\implies \\Phi_{\\text{net}} = 0$ (even though $\\vec{E} \\ne \\vec{0}$ on the surface!).",
          "Solid-angle flux through a circular disc/cone base subtending half-angle $\\theta$ at point charge $q$: $\\Phi = \\frac{q}{2\\epsilon_0}(1 - \\cos\\theta)$.",
          "Flux through a hemisphere with charge $q$ placed right at the center of its open circular base is $\\frac{q}{2\\epsilon_0}$."
        ],
        {
          formulas: [f("Gauss's Law", "\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\epsilon_0}"), f("Cone / Disc Flux", "\\Phi = \\frac{q}{2\\epsilon_0}(1 - \\cos\\theta)")],
          trap: "Saying $\\Phi = 0$ implies $\\vec{E} = \\vec{0}$ everywhere on the Gaussian surface, or saying $\\vec{E}$ in Gauss's law is only due to $q_{\\text{in}}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gauss Law", "Trap"]
        }
      ),
      fc(
        "Cube Symmetry Flux Shortcuts",
        "Gauss's Law",
        "Give the exact flux through a cube (and through ONE face) when point charge $q$ sits at the center, face-center, edge-center, or corner.",
        "Center: total $\\frac{q}{\\epsilon_0}$, per face $\\frac{q}{6\\epsilon_0}$. Face-center: total $\\frac{q}{2\\epsilon_0}$ (needs 2 cubes). Edge-center: total $\\frac{q}{4\\epsilon_0}$ (needs 4 cubes). Corner: total $\\frac{q}{8\\epsilon_0}$ (needs 8 cubes); flux through each of the 3 ADJACENT faces $= 0$, and through each of the 3 OPPOSITE faces $= \\frac{q}{24\\epsilon_0}$!",
        [
          "Why adjacent faces get ZERO flux for a corner charge: $\\vec{E}$ lies completely parallel to the 3 faces meeting at that corner ($\\vec{E}\\cdot d\\vec{A} = 0$)!",
          "Therefore, all $\\frac{q}{8\\epsilon_0}$ flux exits equally through the 3 non-adjacent faces: $\\frac{1}{3}\\left(\\frac{q}{8\\epsilon_0}\\right) = \\frac{q}{24\\epsilon_0}$ each.",
          "For a charge right at the center of a square of side $a$ at height $a/2$ above it: imagine a cube enclosing it $\\implies \\Phi = \\frac{q}{6\\epsilon_0}$."
        ],
        {
          formulas: [f("Corner Total", "\\Phi_{\\text{cube}} = \\frac{q}{8\\epsilon_0}"), f("Corner Opposite Face", "\\Phi_{\\text{opp face}} = \\frac{q}{24\\epsilon_0}")],
          trap: "Dividing $\\frac{q}{8\\epsilon_0}$ by 6 faces (giving $\\frac{q}{48\\epsilon_0}$) instead of by the 3 opposite faces ($\\frac{q}{24\\epsilon_0}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gauss Law", "PYQ"]
        }
      ),
      fc(
        "Gauss's Law: Spheres & Cylinders",
        "Gauss's Law Applications",
        "State $E(r)$ inside and outside a hollow/conducting sphere, a solid uniform non-conducting sphere, and an infinite solid non-conducting cylinder.",
        "Hollow/conducting sphere: $E_{\\text{in}} = 0$, $E_{\\text{out}} = \\frac{kQ}{r^2}$. Solid non-conducting sphere: $E_{\\text{in}} = \\frac{kQr}{R^3} = \\frac{\\rho r}{3\\epsilon_0}$, $E_{\\text{out}} = \\frac{kQ}{r^2}$. Solid non-conducting cylinder ($\\rho, R$): $E_{\\text{in}} = \\frac{\\rho r}{2\\epsilon_0}$, $E_{\\text{out}} = \\frac{\\rho R^2}{2\\epsilon_0 r}$.",
        [
          "For non-uniform spherical density $\\rho(r) = kr^n$, find $q_{\\text{in}} = \\int_0^r \\rho(r')\\,4\\pi r'^2\\,dr'$ and apply $E(4\\pi r^2) = q_{\\text{in}}/\\epsilon_0$.",
          "Notice: if $\\rho(r) \\propto 1/r$, then $q_{\\text{in}} \\propto r^2$, so $E_{\\text{in}}$ is CONSTANT (independent of $r$)!",
          "For a hollow cylinder (charged only on surface): $E_{\\text{in}} = 0$ everywhere inside."
        ],
        {
          formulas: [f("Solid Sphere Inside", "E_{\\text{in}} = \\frac{\\rho r}{3\\epsilon_0} = \\frac{kQr}{R^3}"), f("Solid Cylinder Inside", "E_{\\text{in}} = \\frac{\\rho r}{2\\epsilon_0}")],
          trap: "Using $\\frac{\\rho r}{3\\epsilon_0}$ for an infinite cylinder (cylinder has factor $2\\epsilon_0$, sphere has factor $3\\epsilon_0$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gauss Law", "High-Yield"]
        }
      ),
      fc(
        "Uniform Field Inside a Charged Cavity",
        "Gauss's Law Applications",
        "Find the electric field inside an off-center spherical cavity (center shift $\\vec{d}$ from sphere center) carved in a uniform solid sphere ($\\rho$).",
        "By superposition ($+\\rho$ full sphere + $-\\rho$ cavity), the field inside the cavity is COMPLETELY UNIFORM: $\\vec{E}_{\\text{cav}} = \\frac{\\rho\\,\\vec{d}}{3\\epsilon_0}$ (directed from sphere center to cavity center)!",
        [
          "Independent of both cavity radius AND position inside the cavity!",
          "For a cylindrical cavity (axis offset $\\vec{d}$) carved parallel to the axis of an infinite uniform charged cylinder ($\\rho$): $\\vec{E}_{\\text{cav}} = \\frac{\\rho\\,\\vec{d}}{2\\epsilon_0}$ (also uniform!).",
          "If the cavity is concentric ($\\vec{d} = \\vec{0}$), then $\\vec{E}_{\\text{cav}} = \\vec{0}$."
        ],
        {
          formulas: [f("Spherical Cavity", "\\vec{E}_{\\text{cav}} = \\frac{\\rho\\,\\vec{d}}{3\\epsilon_0}"), f("Cylindrical Cavity", "\\vec{E}_{\\text{cav}} = \\frac{\\rho\\,\\vec{d}}{2\\epsilon_0}")],
          trap: "Thinking the field inside an off-center cavity points radially from the cavity center — it is uniform along $\\vec{d}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Superposition", "JEE Adv"]
        }
      ),
      fc(
        "Charged Particle Trajectory in Uniform E",
        "Motion in Electric Field",
        "A charge $q$ (mass $m$) enters a uniform transverse electric field $E$ (plate length $L$) with horizontal speed $v_0$. Find deflection $y$ and exit angle $\\theta$.",
        "Constant transverse acceleration $a_y = \\frac{qE}{m}$ gives a parabola: $y = \\frac{qEL^2}{2mv_0^2}$ and exit slope $\\tan\\theta = \\frac{v_y}{v_0} = \\frac{qEL}{mv_0^2}$.",
        [
          "If two particles (say proton and $\\alpha$-particle) enter with the SAME kinetic energy $K = \\frac{1}{2}mv_0^2$: $y = \\frac{qEL^2}{4K} \\propto q$ (independent of mass $m$!).",
          "If they enter with the SAME speed $v_0$: $y \\propto \\frac{q}{m}$ (specific charge).",
          "If they enter with the SAME momentum $p$: $y = \\frac{qmEL^2}{2p^2} \\propto qm$."
        ],
        {
          formulas: [f("Vertical Deflection", "y = \\frac{qEL^2}{2mv_0^2} = \\frac{qEL^2}{4K}"), f("Exit Angle", "\\tan\\theta = \\frac{qEL}{mv_0^2}")],
          trap: "Using $y \\propto q/m$ when particles are accelerated through the same voltage/have the same KE — for equal KE, $y \\propto q$ only!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Kinematics", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Coulomb's Law & Charge Equilibrium",
        [
          "Charge is quantized ($q = \\pm ne$), conserved, and relativistically invariant; $k = \\frac{1}{4\\pi\\epsilon_0} = 9\\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$, $\\epsilon_0 = 8.854\\times 10^{-12}\\,\\text{C}^2/(\\text{N}\\cdot\\text{m}^2)$.",
          "Coulomb force in homogeneous infinite dielectric $K$: $F = \\frac{1}{4\\pi\\epsilon_0 K}\\frac{|q_1 q_2|}{r^2}$.",
          "Zero-field null point: like charges $\\Rightarrow x = \\frac{d\\sqrt{q_1}}{\\sqrt{q_1}+\\sqrt{q_2}}$ (inside); unlike charges ($|q_1| < |q_2|$) $\\Rightarrow x = \\frac{d\\sqrt{|q_1|}}{\\sqrt{|q_2|}-\\sqrt{|q_1|}}$ (outside near $|q_1|$).",
          "3-charge equilibrium (like $q_1, q_2$): $q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1}+\\sqrt{q_2})^2}$ (unstable in 3D).",
          "Charged hanging pendulums: small-angle separation $x = \\left(\\frac{q^2 L}{2\\pi\\epsilon_0 mg}\\right)^{1/3}$; submerged in liquid ($K, \\sigma$), angle unchanged iff $K = \\frac{\\rho}{\\rho - \\sigma}$."
        ],
        {
          highYield: true,
          values: [v("k = 1/(4 pi eps_0)", "9 x 10^9 N m^2 / C^2"), v("Liquid Constant Angle", "K = rho / (rho - sigma)")],
          formulas: [f("3-Charge Eq", "q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1}+\\sqrt{q_2})^2}"), f("Pendulum Gap", "x = \\left(\\frac{q^2 L}{2\\pi\\epsilon_0 mg}\\right)^{1/3}")]
        }
      ),
      note(
        "Electric Fields of Continuous Charge Bodies",
        [
          "Uniform ring ($Q, R$) on axis: $E = \\frac{kQx}{(R^2+x^2)^{3/2}}$; peaks at $x = \\pm R/\\sqrt{2}$ ($E_{\\max} = \\frac{2kQ}{3\\sqrt{3}R^2}$).",
          "Circular arc ($\\lambda, R$, angle $\\theta$): $E = \\frac{2k\\lambda}{R}\\sin(\\theta/2)$ (semicircle $\\frac{2k\\lambda}{R}$, quarter-circle $\\frac{\\sqrt{2}k\\lambda}{R}$).",
          "Finite wire ($\\lambda$, distance $r$, angles $\\alpha, \\beta$): $E_\\perp = \\frac{k\\lambda}{r}(\\sin\\alpha + \\sin\\beta)$, $E_\\parallel = \\frac{k\\lambda}{r}(\\cos\\beta - \\cos\\alpha)$.",
          "Infinite wire: $E = \\frac{\\lambda}{2\\pi\\epsilon_0 r}$; semi-infinite wire at end: $E = \\frac{\\sqrt{2}k\\lambda}{r}$ at $45^\\circ$; axial rod ($L$, distance $a$): $E = \\frac{kQ}{a(a+L)}$.",
          "Charged disc ($\\sigma, R$) on axis: $E = \\frac{\\sigma}{2\\epsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2+x^2}}\\right)$; infinite non-conducting sheet $\\frac{\\sigma}{2\\epsilon_0}$; conductor surface $\\frac{\\sigma}{\\epsilon_0}$."
        ],
        {
          highYield: true,
          values: [v("Ring Peak E", "x = +/- R / sqrt(2)"), v("Sheet vs Conductor", "sigma/(2 eps_0) vs sigma/eps_0")],
          formulas: [f("Ring Axis", "E = \\frac{kQx}{(R^2+x^2)^{3/2}}"), f("Disc Axis", "E = \\frac{\\sigma}{2\\epsilon_0}\\left(1 - \\frac{x}{\\sqrt{R^2+x^2}}\\right)")]
        }
      ),
      note(
        "Electric Dipole: Field, Torque & Energy",
        [
          "Dipole moment $\\vec{p} = q\\vec{d}$ points from $-q$ to $+q$.",
          "Short dipole ($r \\gg d$): $\\vec{E}_{\\text{ax}} = \\frac{2k\\vec{p}}{r^3}$ (parallel), $\\vec{E}_{\\text{eq}} = -\\frac{k\\vec{p}}{r^3}$ (antiparallel), general $E = \\frac{kp}{r^3}\\sqrt{1+3\\cos^2\\theta}$ with $\\tan\\alpha = \\frac{1}{2}\\tan\\theta$.",
          "In uniform $\\vec{E}$: $\\vec{F} = \\vec{0}$, $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, $U = -\\vec{p}\\cdot\\vec{E}$, $W_{\\text{ext}} = pE(\\cos\\theta_1 - \\cos\\theta_2)$.",
          "Stable equilibrium at $\\theta = 0^\\circ$ ($U = -pE$), unstable at $180^\\circ$ ($U = +pE$, flip work $= 2pE$); small oscillation $T = 2\\pi\\sqrt{\\frac{I}{pE}}$.",
          "In non-uniform $\\vec{E}$: $F = p\\frac{dE}{dr}$; coaxial aligned dipoles exert $F = \\frac{6kp_1 p_2}{r^4}$."
        ],
        {
          highYield: true,
          values: [v("Flip Work 0 -> 180", "2 p E"), v("E perp p Angle", "tan(theta) = sqrt(2) (~54.7 deg)")],
          formulas: [f("General E", "E = \\frac{kp}{r^3}\\sqrt{1 + 3\\cos^2\\theta}"), f("Dipole SHM", "T = 2\\pi\\sqrt{\\frac{I}{pE}}")]
        }
      ),
      note(
        "Electric Flux, Gauss's Law & Cavities",
        [
          "Gauss's Law: $\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\epsilon_0}$; flux depends ONLY on $q_{\\text{in}}$, while $\\vec{E}$ on surface depends on ALL charges.",
          "Cone/disc flux from point charge $q$ (half-angle $\\theta$): $\\Phi = \\frac{q}{2\\epsilon_0}(1 - \\cos\\theta)$.",
          "Cube symmetry: center $\\frac{q}{6\\epsilon_0}$/face; face-center $\\frac{q}{2\\epsilon_0}$ total; edge $\\frac{q}{4\\epsilon_0}$ total; corner $\\frac{q}{8\\epsilon_0}$ total ($0$ on 3 adjacent faces, $\\frac{q}{24\\epsilon_0}$ on each of 3 opposite faces).",
          "Spheres: hollow/conducting $E_{\\text{in}} = 0$; solid uniform non-conducting $E_{\\text{in}} = \\frac{\\rho r}{3\\epsilon_0}$; solid cylinder $E_{\\text{in}} = \\frac{\\rho r}{2\\epsilon_0}$.",
          "Off-center cavity (shift $\\vec{d}$) in uniform solid body: spherical cavity $\\vec{E} = \\frac{\\rho\\vec{d}}{3\\epsilon_0}$; cylindrical cavity $\\vec{E} = \\frac{\\rho\\vec{d}}{2\\epsilon_0}$ (strictly uniform!)."
        ],
        {
          highYield: true,
          values: [v("Corner Cube Opposite Face", "q / (24 eps_0)"), v("Cavity Field", "Uniform rho*d / (3 eps_0)")],
          formulas: [f("Cone Flux", "\\Phi = \\frac{q}{2\\epsilon_0}(1 - \\cos\\theta)"), f("Spherical Cavity", "\\vec{E} = \\frac{\\rho\\,\\vec{d}}{3\\epsilon_0}")]
        }
      )
    ],
    mindMap: [
      branch("Coulomb & Equilibrium", "Force law, null points & pendulums", [
        ["Coulomb's Law", "k = 9e9; dielectric K reduces net force", "F = \\frac{kq_1 q_2}{Kr^2}", true],
        ["3-Charge & Null Point", "Outside nearer smaller |q| for unlike charges", "q_3 = -\\frac{q_1 q_2}{(\\sqrt{q_1}+\\sqrt{q_2})^2}", true],
        ["Pendulum in Liquid", "Unchanged angle when K = rho / (rho - sigma)", "K = \\frac{\\rho}{\\rho - \\sigma}", true]
      ]),
      branch("Continuous Fields", "Ring, arc, wire, disc & sheet", [
        ["Ring & Arc", "Ring max at R/sqrt(2); arc (2k lambda/R) sin(theta/2)", "E = \\frac{kQx}{(R^2+x^2)^{3/2}}", true],
        ["Wires", "Infinite 2k lambda/r; semi-infinite sqrt(2) k lambda/r at 45 deg", "E = \\frac{\\lambda}{2\\pi\\epsilon_0 r}", true],
        ["Disc & Sheets", "Non-cond sheet sigma/(2 eps_0); conductor sigma/eps_0", "E = \\frac{\\sigma}{2\\epsilon_0}(1-\\cos\\alpha)", true]
      ]),
      branch("Electric Dipole", "Fields, torque, energy & SHM", [
        ["Dipole Fields", "p from -q to +q; E_ax = 2kp/r^3, E_eq = -kp/r^3", "E = \\frac{kp}{r^3}\\sqrt{1+3\\cos^2\\theta}", true],
        ["Torque & Energy", "tau = p x E, U = -p dot E, flip work = 2pE", "T = 2\\pi\\sqrt{\\frac{I}{pE}}", true]
      ]),
      branch("Flux & Gauss's Law", "Symmetry cubes, spheres & cavities", [
        ["Flux & Cubes", "Cone (q/2 eps_0)(1-cos theta); corner opp face q/(24 eps_0)", "\\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\epsilon_0}", true],
        ["Spheres & Cavities", "Solid E_in = rho r/(3 eps_0); cavity uniform rho d/(3 eps_0)", "\\vec{E}_{\\text{cav}} = \\frac{\\rho\\vec{d}}{3\\epsilon_0}", true]
      ])
    ]
  },

  {
    slug: "electrostatic-potential-and-capacitance",
    overview: "Potential & equipotential surfaces, potential of rings/dipoles/spheres, self-energy & electrostatic pressure, conductors/earthing/concentric shells, capacitors, charge sharing, and dielectrics.",
    flashcards: [
      fc(
        "Potential, Field Gradient & Equipotentials",
        "Electrostatic Potential",
        "Relate $\\vec{E}$ and $V$, write the work done by external vs electric forces, and state equipotential rules.",
        "$\\vec{E} = -\\nabla V = -\\left(\\frac{\\partial V}{\\partial x}\\hat{i} + \\frac{\\partial V}{\\partial y}\\hat{j} + \\frac{\\partial V}{\\partial z}\\hat{k}\\right)$, $V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}$; $W_{\\text{ext}} = q(V_f - V_i)$ and $W_{\\text{elec}} = -q(V_f - V_i) = q(V_i - V_f)$.",
        [
          "$\\vec{E}$ always points perpendicular to equipotential surfaces in the direction of DECREASING potential $V$.",
          "Where equipotential surfaces (for equal $\\Delta V$) are closer together, $|\\vec{E}|$ is STRONGER.",
          "$E = 0$ does NOT imply $V = 0$ (e.g. inside a charged hollow shell), and $V = 0$ does NOT imply $E = 0$ (e.g. equatorial plane of a dipole!)."
        ],
        {
          formulas: [f("Field from V", "\\vec{E} = -\\nabla V"), f("Potential Difference", "\\Delta V = -\\int_A^B \\vec{E}\\cdot d\\vec{r}"), f("External Work", "W_{\\text{ext}} = q(V_f - V_i)")],
          trap: "Dropping the minus sign in $\\vec{E} = -\\nabla V$, or claiming $V = 0 \\implies E = 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "Potential of Ring, Dipole & Spheres",
        "Potential Distributions",
        "Write $V$ for a dipole, charged ring on axis, hollow/conducting shell, and solid non-conducting sphere.",
        "Dipole: $V = \\frac{k\\vec{p}\\cdot\\hat{r}}{r^2} = \\frac{kp\\cos\\theta}{r^2}$. Ring: $V = \\frac{kQ}{\\sqrt{R^2 + x^2}}$. Hollow/conducting shell: $V_{\\text{in}} = \\frac{kQ}{R}$ (constant!), $V_{\\text{out}} = \\frac{kQ}{r}$. Solid uniform non-conducting sphere: $V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)$, so $V_{\\text{center}} = \\frac{3kQ}{2R} = 1.5\\,V_{\\text{surf}}$.",
        [
          "For a charged disc ($\\sigma, R$) on axis: $V = \\frac{\\sigma}{2\\epsilon_0}(\\sqrt{R^2 + x^2} - |x|)$, so at center $V_0 = \\frac{\\sigma R}{2\\epsilon_0}$.",
          "When $n$ identical charged drops (radius $r$, charge $q$, potential $V$) merge into one drop ($R = n^{1/3}r$, $Q = nq$): $V' = n^{2/3}V$, $C' = n^{1/3}C$, and $U' = n^{5/3}U$!",
          "Potential is a scalar — add potentials algebraically with signs (no vector components needed!)."
        ],
        {
          formulas: [f("Dipole Potential", "V = \\frac{kp\\cos\\theta}{r^2}"), f("Solid Sphere Inside", "V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)"), f("n Drops Merged", "V' = n^{2/3}V,\\; U' = n^{5/3}U")],
          trap: "Writing $V' = nV$ when $n$ charged drops coalesce — radius also grows by $n^{1/3}$, giving $V' = n/n^{1/3} = n^{2/3}V$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Self-Energy, Energy Density & Electrostatic Pressure",
        "Electrostatic Energy",
        "Write electrostatic self-energy of hollow vs solid sphere, field energy density $u$, and outward pressure on a conductor.",
        "Self-energy: hollow shell $U = \\frac{kQ^2}{2R}$; solid uniform sphere $U = \\frac{3kQ^2}{5R}$. Field energy density: $u = \\frac{1}{2}\\epsilon_0 E^2$ (in dielectric: $\\frac{1}{2}K\\epsilon_0 E^2$). Electrostatic pressure on conductor surface: $P_e = \\frac{\\sigma^2}{2\\epsilon_0} = \\frac{1}{2}\\epsilon_0 E^2$.",
        [
          "Why $P_e = \\frac{\\sigma^2}{2\\epsilon_0}$ (and NOT $\\frac{\\sigma^2}{\\epsilon_0}$): a surface element $dA$ experiences field ONLY from the REST of the conductor ($E_{\\text{rest}} = \\frac{\\sigma}{2\\epsilon_0}$), not its own field!",
          "Soap bubble of radius $R$ charged to $\\sigma$ (or $V$) ALWAYS EXPANDS regardless of sign ($+$ or $-$): equilibrium $\\frac{4T}{R} = \\frac{\\sigma^2}{2\\epsilon_0} = \\frac{\\epsilon_0 V^2}{2R^2}$ when inside/outside pressures match!",
          "Total interaction energy of $N$ point charges has $\\frac{N(N-1)}{2}$ pairs: $U = \\sum_{i < j} \\frac{k q_i q_j}{r_{ij}}$."
        ],
        {
          formulas: [f("Self-Energy", "U_{\\text{shell}} = \\frac{kQ^2}{2R},\\quad U_{\\text{solid}} = \\frac{3kQ^2}{5R}"), f("Electrostatic Pressure", "P_e = \\frac{\\sigma^2}{2\\epsilon_0} = \\frac{1}{2}\\epsilon_0 E^2")],
          trap: "Writing $P_e = \\sigma E = \\frac{\\sigma^2}{\\epsilon_0}$ on a conductor — forgets to subtract the self-field $\\frac{\\sigma}{2\\epsilon_0}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Energy", "Trap"]
        }
      ),
      fc(
        "Conductors, Shielding & Concentric Shells",
        "Conductors & Earthing",
        "State the 4 rules of static conductors, earthing, and concentric shell charge induction.",
        "1) Inside bulk conductor: $E = 0$ and $V = \\text{const}$. 2) Excess charge resides strictly on the outer surface ($\\sigma \\propto 1/R_{\\text{curv}}$, highest at sharp points). 3) Cavity with charge $q$ induces $-q$ on inner cavity wall and $+q$ on outer wall (shielding outer world from cavity position!). 4) Earthing a conductor sets its TOTAL potential $V = 0$ (NOT necessarily its charge $q = 0$!).",
        [
          "Concentric shells ($a < b$ with charges $q_1, q_2$): $V_a = \\frac{kq_1}{a} + \\frac{kq_2}{b}$ and $V_b = \\frac{k(q_1 + q_2)}{b}$. Notice $V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$ depends ONLY on inner charge $q_1$!",
          "Therefore, connecting inner shell to outer shell by a wire ALWAYS sends $100\\%$ of $q_1$ to the outer shell (Van de Graaff principle!).",
          "Earthing the INNER shell of two shells ($a < b$, outer has $Q$): $V_a = \\frac{kq_1}{a} + \\frac{kQ}{b} = 0 \\implies q_1 = -\\frac{a}{b}Q$ (non-zero charge!)."
        ],
        {
          formulas: [f("Concentric Potential Diff", "V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right)"), f("Earthed Inner Shell", "q_1 = -\\frac{a}{b}Q")],
          trap: "Setting $q = 0$ when a conductor is earthed — earthing sets $V = 0$, so induced charge remains if nearby charges exist!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conductors", "High-Yield"]
        }
      ),
      fc(
        "Parallel Conducting Plates Charge Distribution",
        "Conductors",
        "Two large parallel conducting plates carry net charges $Q_1$ and $Q_2$. Find the exact charges on all 4 surfaces.",
        "Outer-most surfaces ALWAYS carry equal charges $\\frac{Q_1 + Q_2}{2}$ each! Facing inner surfaces carry equal and opposite charges: $+\\frac{Q_1 - Q_2}{2}$ (on plate 1's inner face) and $-\\frac{Q_1 - Q_2}{2}$ (on plate 2's inner face).",
        [
          "General rule for ANY stack of $N$ parallel conducting plates: (1) Both outermost faces equal $\\frac{\\sum Q_i}{2}$; (2) Every pair of facing inner surfaces carries equal and opposite charges ($+q$ and $-q$) so $E = 0$ inside every plate!",
          "Field inside the gap between plates 1 and 2 is $E = \\frac{|Q_1 - Q_2|}{2A\\epsilon_0}$ (only the inner facing charge contributes to the gap!).",
          "Potential difference between the two plates is $V = Ed = \\frac{|Q_1 - Q_2|d}{2A\\epsilon_0}$."
        ],
        {
          formulas: [f("Outer Surfaces", "q_{\\text{outer}} = \\frac{Q_1 + Q_2}{2}"), f("Inner Facing", "q_{\\text{inner}} = \\pm\\frac{Q_1 - Q_2}{2}"), f("Gap Field", "E = \\frac{|Q_1 - Q_2|}{2A\\epsilon_0}")],
          trap: "Computing gap voltage as $\\frac{Q_1 d}{A\\epsilon_0}$ when $Q_2 \\ne -Q_1$ — always use the inner facing charge $\\frac{Q_1 - Q_2}{2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conductors", "PYQ"]
        }
      ),
      fc(
        "Standard Capacitors & Force Between Plates",
        "Capacitors",
        "Write capacitance $C$ for an isolated sphere, parallel plates, spherical capacitor, and cylindrical capacitor, plus plate attraction force.",
        "Sphere: $C = 4\\pi\\epsilon_0 R$. Parallel plate: $C = \\frac{\\epsilon_0 A}{d}$. Spherical ($a < b$): outer earthed $C = \\frac{4\\pi\\epsilon_0 ab}{b - a}$; inner earthed $C = \\frac{4\\pi\\epsilon_0 b^2}{b - a}$. Cylindrical ($a < b, L$): $C = \\frac{2\\pi\\epsilon_0 L}{\\ln(b/a)}$. Plate force: $F = \\frac{Q^2}{2\\epsilon_0 A} = \\frac{1}{2}QE = \\frac{1}{2}\\epsilon_0 A E^2$.",
        [
          "Capacitance $C$ depends ONLY on geometry and dielectric medium — NEVER on $Q$ or $V$!",
          "For $n$ identical parallel plates spaced by $d$ wired alternately (1,3,5... vs 2,4,6...), there are $(n - 1)$ capacitors in PARALLEL: $C_{\\text{eq}} = (n - 1)\\frac{\\epsilon_0 A}{d}$.",
          "Plate force is $\\frac{1}{2}QE$ (NOT $QE$!) because one plate sits in the field $E/2 = \\frac{\\sigma}{2\\epsilon_0}$ of the OTHER plate alone."
        ],
        {
          formulas: [f("Parallel Plate", "C = \\frac{\\epsilon_0 A}{d}"), f("Spherical (Outer Earthed)", "C = \\frac{4\\pi\\epsilon_0 ab}{b - a}"), f("Cylindrical", "C = \\frac{2\\pi\\epsilon_0 L}{\\ln(b/a)}"), f("Plate Force", "F = \\frac{Q^2}{2\\epsilon_0 A}")],
          trap: "Writing plate attraction force as $F = QE = \\frac{Q^2}{\\epsilon_0 A}$ (off by a factor of 2!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Capacitors", "Formula"]
        }
      ),
      fc(
        "Capacitor Combinations & Voltage Rating",
        "Capacitor Networks",
        "State series/parallel rules, voltage division, and how to find max safe voltage of a series combination.",
        "Series: $\\frac{1}{C_{\\text{eq}}} = \\sum \\frac{1}{C_i}$ (same $Q$, $V_1 = V\\frac{C_2}{C_1 + C_2}$ — smaller $C$ gets LARGER voltage!). Parallel: $C_{\\text{eq}} = \\sum C_i$ (same $V$, $Q_1 = Q\\frac{C_1}{C_1 + C_2}$).",
        [
          "Maximum safe voltage for series capacitors with breakdown ratings $(C_1, V_{1\\max})$ and $(C_2, V_{2\\max})$: compute $Q_{\\max} = \\min(C_1 V_{1\\max},\\; C_2 V_{2\\max})$, then $V_{\\text{safe}} = \\frac{Q_{\\max}}{C_{\\text{eq}}}$!",
          "In parallel, max safe voltage is simply $\\min(V_{1\\max}, V_{2\\max})$.",
          "Notice capacitor series/parallel formulas are the EXACT opposite of resistor series/parallel formulas!"
        ],
        {
          formulas: [f("Series Voltage Split", "V_1 = V\\frac{C_2}{C_1 + C_2}"), f("Series Safe Voltage", "V_{\\text{safe}} = \\frac{\\min(C_1 V_{1\\max}, C_2 V_{2\\max})}{C_{\\text{eq}}}")],
          trap: "Adding breakdown voltages $V_{1\\max} + V_{2\\max}$ directly in series (only valid if $C_1 V_{1\\max} = C_2 V_{2\\max}$; otherwise the smaller-$Q_{\\max}$ capacitor breaks down first!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Capacitors", "Trap"]
        }
      ),
      fc(
        "Stored Energy, Battery Work & Charge Sharing",
        "Capacitor Energy",
        "Write capacitor energy $U$, heat lost during battery charging, and common potential + heat lost when sharing charges between $C_1(V_1)$ and $C_2(V_2)$.",
        "$U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$. Charging an uncharged $C$ with battery $V$: $W_{\\text{bat}} = CV^2$, $U = \\frac{1}{2}CV^2$, heat lost $= \\frac{1}{2}CV^2$ (always $50\\%$, independent of wire $R$!). Sharing: $V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}$, heat lost $H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2$.",
        [
          "Sign rule in charge sharing: like plates connected ($+$ to $+$) $\\Rightarrow V_c = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}$ and $H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$; opposite plates ($+$ to $-$) $\\Rightarrow V_c = \\frac{|C_1 V_1 - C_2 V_2|}{C_1 + C_2}$ and $H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 + V_2)^2$!",
          "Universal heat-loss formula in ANY switching circuit: $H = W_{\\text{battery}} - (U_f - U_i)$, where $W_{\\text{battery}} = \\sum \\Delta q_{\\text{out of + terminal}} \\cdot \\mathcal{E}$!",
          "If a capacitor already charged to $V_1$ is connected to a battery of voltage $V_2$ (same polarity): $H = \\frac{1}{2}C(V_2 - V_1)^2$."
        ],
        {
          formulas: [f("Common Potential", "V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}"), f("Sharing Heat Loss", "H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2"), f("Universal Heat", "H = W_{\\text{bat}} - \\Delta U")],
          trap: "Forgetting that $W_{\\text{battery}}$ can be NEGATIVE if charge is forced BACK into the battery's positive terminal!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Energy", "High-Yield"]
        }
      ),
      fc(
        "Dielectrics: Slabs, Series/Parallel & Bound Charge",
        "Dielectrics",
        "Write capacitance with a partial dielectric slab ($t, K$), conducting slab ($t$), series/parallel slabs, and induced bound charge.",
        "Partial slab ($t, K$): $C = \\frac{\\epsilon_0 A}{d - t + t/K}$; conducting slab ($K \\to \\infty$): $C = \\frac{\\epsilon_0 A}{d - t}$ (independent of slab position!). Area split (parallel): $C = \\frac{\\epsilon_0}{d}(K_1 A_1 + K_2 A_2)$. Thickness split (series): $C = \\frac{\\epsilon_0 A}{d_1/K_1 + d_2/K_2}$. Bound charge: $q_b = q\\left(1 - \\frac{1}{K}\\right)$.",
        [
          "For a continuously varying dielectric $K(x)$ along thickness $d$: slice into thin series slabs $\\frac{1}{C} = \\int_0^d \\frac{dx}{\\epsilon_0 K(x) A}$; varying along plate width $K(y)$: slice into parallel strips $C = \\int \\frac{\\epsilon_0 K(y)\\,dA}{d}$.",
          "Inserting a thin conducting foil ($t \\to 0$) parallel to plates causes ZERO change in capacitance.",
          "Polarization vector $\\vec{P} = \\chi_e\\epsilon_0\\vec{E} = (K - 1)\\epsilon_0\\vec{E}$, with bound surface charge density $\\sigma_b = P = \\sigma_f(1 - 1/K)$."
        ],
        {
          formulas: [f("Partial Slab", "C = \\frac{\\epsilon_0 A}{d - t + t/K}"), f("Bound Charge", "q_b = q\\left(1 - \\frac{1}{K}\\right)")],
          trap: "Putting $C = \\frac{\\epsilon_0 A}{d - t(1 + 1/K)}$ instead of $\\frac{\\epsilon_0 A}{d - t + t/K} = \\frac{\\epsilon_0 A}{d - t(1 - 1/K)}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dielectrics", "Formula"]
        }
      ),
      fc(
        "Dielectric Insertion: Battery Connected vs Disconnected",
        "Dielectrics",
        "Compare how $C, Q, V, E, U$ change when a full dielectric $K$ is inserted with the battery DISCONNECTED vs CONNECTED.",
        "Battery DISCONNECTED ($Q$ const): $C \\to KC$, $V \\to V/K$, $E \\to E/K$, $U \\to U/K$ (energy decreases!). Battery CONNECTED ($V$ const): $C \\to KC$, $Q \\to KQ$, $E$ UNCHANGED, $U \\to KU$ (energy increases!).",
        [
          "In BOTH cases, the capacitor PULLS the dielectric slab INWARD (fringing fields attract the polarized slab!).",
          "Force pulling a slab (width $b$, depth $d$, constant $V$) into a capacitor: $F = \\frac{\\epsilon_0 b(K - 1)V^2}{2d}$ (constant while entering!).",
          "With battery connected, external agent holding the slab slowly does negative work $-\\frac{1}{2}(K-1)CV^2$, while battery supplies $(K-1)CV^2$ (half stored as $+\\Delta U$, half absorbed by the agent!)."
        ],
        {
          formulas: [f("Disconnected (Q const)", "V' = \\frac{V}{K},\\; E' = \\frac{E}{K},\\; U' = \\frac{U}{K}"), f("Connected (V const)", "Q' = KQ,\\; E' = E,\\; U' = KU"), f("Slab Pull Force (Const V)", "F = \\frac{\\epsilon_0 b(K - 1)V^2}{2d}")],
          trap: "Thinking the capacitor pushes the dielectric OUT when battery is connected because $U$ increases — $U$ increases ONLY because the battery pumps in $2\\Delta U$ of work, so force is STILL INWARD!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dielectrics", "High-Yield"]
        }
      ),
      fc(
        "Plate Separation Change: Connected vs Disconnected",
        "Capacitors",
        "How do $C, Q, V, E, U$ and plate force $F$ change when plate spacing $d$ is doubled ($d \\to 2d$) with battery disconnected vs connected?",
        "Disconnected ($Q$ const): $C \\to C/2$, $V \\to 2V$, $E = \\frac{\\sigma}{\\epsilon_0}$ UNCHANGED, $F = \\frac{Q^2}{2\\epsilon_0 A}$ UNCHANGED, $U \\to 2U$ (external agent does positive work $W_{\\text{ext}} = +\\Delta U = U_0$). Connected ($V$ const): $C \\to C/2$, $Q \\to Q/2$, $E \\to E/2$, $F \\to F/4$, $U \\to U/2$.",
        [
          "Notice: with battery disconnected, pulling plates apart requires a CONSTANT force $F = \\frac{Q^2}{2\\epsilon_0 A}$!",
          "With battery connected, pulling plates apart pushes charge BACK into the battery ($W_{\\text{bat}} = -\\frac{1}{2}CV^2 < 0$), while external agent still pulls positively ($W_{\\text{ext}} = +\\frac{1}{4}CV^2$) so $\\Delta U = -\\frac{1}{4}CV^2$!"
        ],
        {
          formulas: [f("Const Q Force", "F = \\frac{Q^2}{2\\epsilon_0 A} = \\text{const}"), f("Const V Force", "F = \\frac{\\epsilon_0 A V^2}{2d^2} \\propto \\frac{1}{d^2}")],
          trap: "Assuming electric field $E$ halves when $d$ doubles with the battery disconnected — at constant $Q$, $E = \\frac{Q}{A\\epsilon_0}$ is strictly INDEPENDENT of $d$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Capacitors", "Trap"]
        }
      ),
      fc(
        "Nodal Method for Multi-Loop Capacitor Circuits",
        "Capacitor Networks",
        "How do you find steady-state charges on every capacitor in a multi-battery, multi-capacitor circuit?",
        "Assign node potentials (setting one reference node $= 0$), apply isolated-island charge conservation $\\sum C_i(V_{\\text{node}} - V_i) = Q_{\\text{initial}}$ at every floating node (usually $Q_{\\text{initial}} = 0$ for initially uncharged capacitors)!",
        [
          "An 'isolated island' is a set of capacitor plates connected only to each other with no wire path to a battery.",
          "If capacitors were initially charged, do NOT set $\\sum q_i = 0$ — set $\\sum q_{\\text{final}} = \\sum q_{\\text{initial}}$ for each isolated island!",
          "After finding node potentials, compute each charge via $q = C\\Delta V$ and check total energy/heat via $H = W_{\\text{bat}} - \\Delta U$."
        ],
        {
          formulas: [f("Floating Node Rule", "\\sum_i C_i(V_x - V_i) = Q_{\\text{island,init}}")],
          trap: "Setting $\\sum q = 0$ at a node that is directly connected to a battery terminal (charge CAN flow in/out of a battery node!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Circuits", "Method"]
        }
      )
    ],
    notes: [
      note(
        "Electrostatic Potential & Standard Distributions",
        [
          "$\\vec{E} = -\\nabla V$ and $V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}$; $W_{\\text{ext}} = q\\Delta V$, $W_{\\text{elec}} = -q\\Delta V$.",
          "Equipotential surfaces are perpendicular to $\\vec{E}$, never cross, and pack closer where $|\\vec{E}|$ is stronger.",
          "Dipole: $V = \\frac{kp\\cos\\theta}{r^2}$ ($0$ on equatorial plane); Ring on axis: $V = \\frac{kQ}{\\sqrt{R^2+x^2}}$; Disc on axis: $V = \\frac{\\sigma}{2\\epsilon_0}(\\sqrt{R^2+x^2} - |x|)$.",
          "Hollow/conducting shell: $V_{\\text{in}} = \\frac{kQ}{R}$ (constant); Solid uniform non-conducting sphere: $V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)$, $V_c = 1.5 V_{\\text{surf}}$.",
          "$n$ identical charged drops merging: $R' = n^{1/3}r$, $C' = n^{1/3}C$, $V' = n^{2/3}V$, $U' = n^{5/3}U$."
        ],
        {
          highYield: true,
          values: [v("Solid Sphere Center V", "1.5 kQ/R"), v("n Merged Drops", "V' = n^(2/3) V, U' = n^(5/3) U")],
          formulas: [f("Gradient", "\\vec{E} = -\\nabla V"), f("Solid Sphere V_in", "V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2 - r^2)")]
        }
      ),
      note(
        "Self-Energy, Conductors, Earthing & Parallel Plates",
        [
          "Self-energy: hollow shell $\\frac{kQ^2}{2R}$; solid uniform sphere $\\frac{3kQ^2}{5R}$; field energy density $u = \\frac{1}{2}K\\epsilon_0 E^2$.",
          "Electrostatic outward pressure on conductor surface: $P_e = \\frac{\\sigma^2}{2\\epsilon_0} = \\frac{1}{2}\\epsilon_0 E^2$ (soap bubble expands for either $+$ or $-$ charge).",
          "Static conductor: $E_{\\text{in}} = 0$, $V = \\text{const}$, excess charge on outer surface; earthing sets $V = 0$ (NOT $q = 0$!).",
          "Concentric shells ($a < b$): $V_a - V_b = kq_1(\\frac{1}{a} - \\frac{1}{b})$; shorting them transfers $100\\%$ of $q_1$ to outer shell; earthing inner shell induces $q_1 = -\\frac{a}{b}Q$.",
          "Parallel conducting plates ($Q_1, Q_2$): outer surfaces $= \\frac{Q_1 + Q_2}{2}$ each; facing inner surfaces $= \\pm\\frac{Q_1 - Q_2}{2}$; gap field $E = \\frac{|Q_1 - Q_2|}{2A\\epsilon_0}$."
        ],
        {
          highYield: true,
          values: [v("Outer Plate Surfaces", "(Q1 + Q2) / 2 each"), v("Inner Facing Surfaces", "+/- (Q1 - Q2) / 2")],
          formulas: [f("Conductor Pressure", "P_e = \\frac{\\sigma^2}{2\\epsilon_0}"), f("Shell Diff", "V_a - V_b = kq_1\\left(\\frac{1}{a} - \\frac{1}{b}\\right)")]
        }
      ),
      note(
        "Capacitors, Combinations & Charge Sharing",
        [
          "Isolated sphere $4\\pi\\epsilon_0 R$; parallel plate $\\frac{\\epsilon_0 A}{d}$; spherical (outer earthed) $\\frac{4\\pi\\epsilon_0 ab}{b-a}$ (inner earthed $\\frac{4\\pi\\epsilon_0 b^2}{b-a}$); cylindrical $\\frac{2\\pi\\epsilon_0 L}{\\ln(b/a)}$.",
          "Force between parallel plates: $F = \\frac{Q^2}{2\\epsilon_0 A} = \\frac{1}{2}QE$ ($n$ alternate plates $\\Rightarrow C = (n-1)\\frac{\\epsilon_0 A}{d}$).",
          "Series ($1/C_{\\text{eq}} = \\sum 1/C_i$): same $Q$, $V \\propto 1/C$, safe voltage $= \\frac{\\min(C_i V_{i\\max})}{C_{\\text{eq}}}$. Parallel ($C_{\\text{eq}} = \\sum C_i$): same $V$, $Q \\propto C$.",
          "Energy $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$; charging from battery always loses $50\\%$ ($\\frac{1}{2}CV^2$) as heat.",
          "Charge sharing: $V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}$, heat lost $H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2$; in general $H = W_{\\text{bat}} - \\Delta U$."
        ],
        {
          highYield: true,
          values: [v("Plate Force", "Q^2 / (2 eps_0 A)"), v("Universal Heat Loss", "H = W_battery - (U_f - U_i)")],
          formulas: [f("Common V", "V_c = \\frac{C_1 V_1 \\pm C_2 V_2}{C_1 + C_2}"), f("Sharing Heat", "H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 \\mp V_2)^2")]
        }
      ),
      note(
        "Dielectrics: Slabs & Battery Conditions",
        [
          "Partial slab ($t, K$): $C = \\frac{\\epsilon_0 A}{d - t + t/K}$; conducting slab ($t$): $C = \\frac{\\epsilon_0 A}{d - t}$; bound charge $q_b = q(1 - 1/K)$.",
          "Area split $\\Rightarrow$ parallel ($\\sum K_i A_i$); thickness split $\\Rightarrow$ series ($\\sum d_i/K_i$).",
          "Inserting dielectric $K$ with battery DISCONNECTED ($Q$ const): $C \\to KC, V \\to V/K, E \\to E/K, U \\to U/K$.",
          "Inserting dielectric $K$ with battery CONNECTED ($V$ const): $C \\to KC, Q \\to KQ, E$ const, $U \\to KU$.",
          "Dielectric slab is ALWAYS pulled INWARD in both cases; at constant $V$, pull force $F = \\frac{\\epsilon_0 b(K - 1)V^2}{2d}$."
        ],
        {
          highYield: true,
          values: [v("Q Constant + Dielectric", "V, E, U all divide by K"), v("V Constant + Dielectric", "Q, U multiply by K; E unchanged")],
          formulas: [f("Partial Slab", "C = \\frac{\\epsilon_0 A}{d - t + t/K}"), f("Slab Pull Force", "F = \\frac{\\epsilon_0 b(K - 1)V^2}{2d}")]
        }
      )
    ],
    mindMap: [
      branch("Potential & Energy", "Gradient, distributions & pressure", [
        ["E-V Link", "E = -grad V; normal to equipotentials", "\\vec{E} = -\\nabla V", true],
        ["Standard V", "Dipole kp cos(theta)/r^2; solid center 1.5 kQ/R", "V_{\\text{in}} = \\frac{kQ}{2R^3}(3R^2-r^2)", true],
        ["Self-Energy & Pressure", "Shell kQ^2/2R, solid 3kQ^2/5R; P_e = sigma^2/(2 eps_0)", "P_e = \\frac{\\sigma^2}{2\\epsilon_0}", true]
      ]),
      branch("Conductors & Shells", "Shielding, earthing & parallel plates", [
        ["Earthing Rule", "Sets V = 0, NOT q = 0; inner shell q1 = -(a/b)Q", "V_a - V_b = kq_1\\left(\\frac{1}{a}-\\frac{1}{b}\\right)", true],
        ["Parallel Plates", "Outer (Q1+Q2)/2; inner +/-(Q1-Q2)/2", "q_{\\text{outer}} = \\frac{Q_1+Q_2}{2}", true]
      ]),
      branch("Capacitors & Sharing", "Geometries, networks & heat loss", [
        ["Geometries & Force", "Parallel eps_0 A/d; plate force Q^2/(2 eps_0 A)", "C = \\frac{\\epsilon_0 A}{d}", true],
        ["Sharing & Heat", "H = W_bat - delta U; 50% lost charging from battery", "H = \\frac{1}{2}\\frac{C_1 C_2}{C_1+C_2}(V_1\\mp V_2)^2", true]
      ]),
      branch("Dielectrics", "Slabs, bound charge & battery rules", [
        ["Partial Slab", "C = eps_0 A / (d - t + t/K); q_b = q(1 - 1/K)", "C = \\frac{\\epsilon_0 A}{d - t + t/K}", true],
        ["Connected vs Disconnected", "Q const -> U/K; V const -> KU; slab pulled IN both ways", "F = \\frac{\\epsilon_0 b(K-1)V^2}{2d}", true]
      ])
    ]
  },

  {
    slug: "current-electricity",
    overview: "Drift velocity & mobility, Ohm's law & stretching/temperature effects, symmetry circuits, Kirchhoff's laws, cells & mixed grouping, max power & bulbs, Wheatstone/meter bridges, ammeter/voltmeter/potentiometer, and RC transients.",
    flashcards: [
      fc(
        "Drift Velocity, Mobility & Microscopic Ohm's Law",
        "Drift Velocity & Ohm's Law",
        "Write the formulas for drift velocity $v_d$, current $I$, mobility $\\mu$, resistivity $\\rho$, and vector Ohm's law.",
        "$v_d = \\frac{eE\\tau}{m}$, $I = n e A v_d$ ($J = n e v_d$), mobility $\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}$, resistivity $\\rho = \\frac{m}{ne^2\\tau}$, and microscopic Ohm's law $\\vec{J} = \\sigma\\vec{E}$ ($\\sigma = 1/\\rho$).",
        [
          "Typical magnitudes in copper: thermal speed $v_{\\text{th}} \\sim 10^5\\,\\text{m/s}$, drift speed $v_d \\sim 10^{-4}\\,\\text{m/s}$, electric signal speed $\\sim c$!",
          "For a non-uniform cross-section wire carrying steady current $I$: $I$ is constant everywhere, while $J \\propto 1/A$, $v_d \\propto 1/A$, and $E = \\rho J \\propto 1/A$ (faster drift and stronger $E$ in narrower sections!).",
          "Current $I$ is a SCALAR (doesn't follow vector addition); current density $\\vec{J}$ is a VECTOR."
        ],
        {
          formulas: [f("Current-Drift", "I = n e A v_d"), f("Drift Speed", "v_d = \\frac{eE\\tau}{m}"), f("Resistivity", "\\rho = \\frac{m}{ne^2\\tau}")],
          trap: "Thinking drift speed is constant along a tapered wire carrying steady current — $v_d = \\frac{I}{neA} \\propto \\frac{1}{A}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Resistance Scaling: Stretching & Temperature",
        "Resistance & Resistivity",
        "How does $R$ scale when a wire is stretched at constant volume, and how does $\\rho(T)$ behave in metals, semiconductors, and alloys?",
        "Stretching (volume $AL = V$ const): $R = \\frac{\\rho L^2}{V} = \\frac{\\rho V}{A^2} \\propto L^2 \\propto A^{-2} \\propto r^{-4}$ (small $\\%$ stretch: $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta L}{L} = -4\\frac{\\Delta r}{r}$). Temperature: $\\rho(T) = \\rho_0(1 + \\alpha\\Delta T)$.",
        [
          "Metals: $\\alpha > 0$ (heating increases lattice vibrations $\\implies$ relaxation time $\\tau$ drops $\\implies \\rho$ rises).",
          "Semiconductors & carbon: $\\alpha < 0$ (heating raises carrier density $n$ exponentially, dominating $\\tau$ drop $\\implies \\rho$ drops).",
          "Alloys (Manganin, Constantan, Nichrome): high $\\rho$ and tiny $\\alpha \\approx 0$ (ideal for standard resistors and meter-bridge wires!)."
        ],
        {
          formulas: [f("Constant-Volume Stretch", "R \\propto L^2 \\propto \\frac{1}{A^2} \\propto \\frac{1}{r^4}"), f("Temperature Law", "R(T) = R_0(1 + \\alpha\\Delta T)")],
          trap: "Using $R \\propto L$ instead of $R \\propto L^2$ when a wire is STRETCHED (stretching also thins the area $A$!) or using $\\Delta R/R = 2\\Delta L/L$ for a large $50\\%$ stretch (exact is $1.5^2 = 2.25 \\implies +125\\%$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Resistance", "Trap"]
        }
      ),
      fc(
        "Symmetry Tricks, Resistor Cube & Infinite Ladder",
        "Resistor Networks",
        "Give the equivalent resistances of a cube of 12 identical resistors $R$ across body diagonal, face diagonal, and adjacent edge, plus the infinite ladder method.",
        "Cube: across body diagonal $= \\frac{5}{6}R$; across face diagonal $= \\frac{3}{4}R$; across one edge $= \\frac{7}{12}R$. Infinite ladder: replace the repeating tail by $R_{\\text{eq}}$ and solve the quadratic!",
        [
          "Memory check for cube fractions: $\\frac{7}{12} (0.583) < \\frac{3}{4} (0.75) < \\frac{5}{6} (0.833)$ (edge $<$ face diagonal $<$ body diagonal!).",
          "Two symmetry tools: (1) Mirror/perpendicular symmetry (nodes on perpendicular bisector plane are equipotential — disconnect/remove branches on it!); (2) Folding symmetry (symmetric nodes across the A-B axis have identical potential — merge them!).",
          "For a uniform frustum cone (end radii $r_1, r_2$, length $L$): $R = \\frac{\\rho L}{\\pi r_1 r_2}$."
        ],
        {
          formulas: [f("Resistor Cube", "R_{\\text{edge}} = \\frac{7}{12}R,\\; R_{\\text{face}} = \\frac{3}{4}R,\\; R_{\\text{body}} = \\frac{5}{6}R"), f("Tapered Rod R", "R = \\frac{\\rho L}{\\pi r_1 r_2}")],
          trap: "Mixing up the three cube fractions ($7/12, 3/4, 5/6$) — remember shortest distance (edge) has smallest $R$, longest (body diagonal) has largest $R$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Circuits", "Shortcut"]
        }
      ),
      fc(
        "Kirchhoff's Laws & Nodal Analysis",
        "Kirchhoff's Rules",
        "State KCL and KVL, the conservation laws behind them, and the nodal voltage shortcut.",
        "KCL: $\\sum I_{\\text{in}} = \\sum I_{\\text{out}}$ at any junction (conservation of CHARGE). KVL: $\\sum \\Delta V = 0$ around any closed loop (conservation of ENERGY). Nodal shortcut for $N$ branches meeting at node $O$: $V_O = \\frac{\\sum (V_i / R_i)}{\\sum (1 / R_i)}$.",
        [
          "KVL sign rules walking along path: crossing resistor WITH assumed current $\\Rightarrow -IR$; AGAINST current $\\Rightarrow +IR$; crossing cell $-$ to $+$ $\\Rightarrow +\\mathcal{E}$; $+$ to $-$ $\\Rightarrow -\\mathcal{E}$.",
          "Nodal analysis solves multi-loop circuits with far fewer equations than mesh-current KVL.",
          "Remember: KVL applies to electrostatic/steady DC circuits; when magnetic flux changes through a loop, $\\oint \\vec{E}\\cdot d\\vec{l} = -d\\Phi_B/dt \\ne 0$!"
        ],
        {
          formulas: [f("Nodal Formula", "V_O = \\frac{\\sum V_i / R_i}{\\sum 1 / R_i}")],
          trap: "Flipping the sign of $IR$ when walking opposite to the assumed current direction in KVL!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Kirchhoff", "Core"]
        }
      ),
      fc(
        "Cells: Terminal Voltage & Series/Parallel/Mixed Grouping",
        "Cells & EMF",
        "Write terminal voltage $V$ during discharging/charging, parallel cell $\\mathcal{E}_{\\text{eq}}$, and optimal mixed grouping.",
        "Discharging: $V = \\mathcal{E} - Ir$. Charging: $V = \\mathcal{E} + Ir$. Parallel cells: $\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\mathcal{E}_i / r_i}{\\sum 1 / r_i}$ and $\\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$ (watch polarity signs!). Mixed ($m$ rows of $n$ cells): $I = \\frac{n\\mathcal{E}}{R + nr/m}$, maximized when $R = \\frac{nr}{m}$.",
        [
          "Short-circuited cell ($R = 0$): $I = \\mathcal{E}/r$ and terminal voltage $V = \\mathcal{E} - (\\mathcal{E}/r)r = 0$!",
          "If $k$ out of $n$ identical series cells are accidentally connected in REVERSE polarity, net EMF drops by $2k\\mathcal{E}$ to $(n - 2k)\\mathcal{E}$, while total internal resistance stays $nr$!",
          "For $V$ vs $I$ graph of a discharging cell: $y$-intercept $= \\mathcal{E}$, $x$-intercept $= \\mathcal{E}/r$, slope $= -r$."
        ],
        {
          formulas: [f("Terminal Voltage", "V = \\mathcal{E} \\mp Ir"), f("Parallel Cells", "\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\mathcal{E}_i/r_i}{\\sum 1/r_i}"), f("Mixed Max I", "R = \\frac{nr}{m}")],
          trap: "Subtracting only $k\\mathcal{E}$ instead of $2k\\mathcal{E}$ when $k$ cells are reversed in series!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cells", "High-Yield"]
        }
      ),
      fc(
        "Maximum Power Transfer & Electric Bulbs",
        "Power & Heating",
        "State the Maximum Power Transfer Theorem and compare bulb brightness/fusing in series vs parallel.",
        "Power in load $R$ from source $(\\mathcal{E}, r)$ is $P = \\frac{\\mathcal{E}^2 R}{(R + r)^2}$, peaking at $R = r$ with $P_{\\max} = \\frac{\\mathcal{E}^2}{4r}$ (efficiency $= 50\\%$). Bulb resistance $R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}$: in SERIES, LOWER-wattage bulb glows brighter & fuses first; in PARALLEL, HIGHER-wattage bulb glows brighter!",
        [
          "Same power $P$ is delivered to TWO distinct loads $R_1$ and $R_2$ iff $r = \\sqrt{R_1 R_2}$ (geometric mean!).",
          "Heater coils boiling fixed water: in series $t_s = t_1 + t_2$ ($\\frac{1}{P_s} = \\frac{1}{P_1} + \\frac{1}{P_2}$); in parallel $\\frac{1}{t_p} = \\frac{1}{t_1} + \\frac{1}{t_2}$ ($P_p = P_1 + P_2$)!",
          "Efficiency of a cell supplying load $R$ is $\\eta = \\frac{R}{R + r}$ (approaches $100\\%$ as $R \\gg r$, NOT at max power!)."
        ],
        {
          formulas: [f("Max Power", "P_{\\max} = \\frac{\\mathcal{E}^2}{4r} \\; (R = r)"), f("Equal-Power Loads", "r = \\sqrt{R_1 R_2}"), f("Bulb Resistance", "R = \\frac{V_{\\text{rated}}^2}{P_{\\text{rated}}}")],
          trap: "Assuming the higher-wattage bulb always glows brighter — in SERIES ($I$ same), $P = I^2 R$ makes the LOWER-wattage (higher $R$) bulb glow brighter!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Power", "PYQ"]
        }
      ),
      fc(
        "Wheatstone Bridge & Meter Bridge",
        "Bridges",
        "State the Wheatstone balance condition, meter bridge formula, and how to minimize meter-bridge percentage error.",
        "Balanced when $\\frac{P}{Q} = \\frac{R}{S}$ ($I_g = 0$; remove/short central branch freely). Meter bridge: $\\frac{R}{S} = \\frac{l}{100 - l}$ (with end corrections $e_1, e_2$: $\\frac{R}{S} = \\frac{l + e_1}{100 - l + e_2}$). Fractional error $\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}$ is MINIMIZED at $l = 50\\,\\text{cm}$!",
        [
          "At balance, interchanging the battery and the galvanometer leaves the bridge STILL BALANCED.",
          "Meter bridge wire is made of Manganin or Constantan (uniform cross-section, low $\\alpha$).",
          "Remember: an unbalanced Wheatstone bridge is solved via nodal analysis or Delta-Star conversion — NEVER just drop the middle resistor unless $PS = QR$!"
        ],
        {
          formulas: [f("Meter Bridge", "\\frac{R}{S} = \\frac{l}{100 - l}"), f("Fractional Error", "\\frac{\\Delta R}{R} = \\frac{100\\,\\Delta l}{l(100 - l)}")],
          trap: "Dropping the diagonal resistor without first checking $\\frac{P}{Q} = \\frac{R}{S}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bridges", "Experiment"]
        }
      ),
      fc(
        "Ammeter & Voltmeter Conversions",
        "Electrical Instruments",
        "How do you convert a galvanometer ($G, I_g$) into an ammeter (range $I$) or a voltmeter (range $V$)?",
        "Ammeter (connected in SERIES): put low shunt $S = \\frac{I_g G}{I - I_g}$ in PARALLEL ($R_A = \\frac{GS}{G + S} < S$, ideal $R_A = 0$). Voltmeter (connected in PARALLEL): put high resistor $R = \\frac{V}{I_g} - G$ in SERIES ($R_V = G + R$, ideal $R_V = \\infty$).",
        [
          "To increase ammeter range $n$-fold ($I = n I_g$): $S = \\frac{G}{n - 1}$.",
          "To increase voltmeter range $n$-fold ($V = n V_g$): $R = (n - 1)G$.",
          "A real (non-ideal) ammeter slightly UNDER-reads true circuit current; a real voltmeter connected across a resistor slightly UNDER-reads true voltage."
        ],
        {
          formulas: [f("Ammeter Shunt", "S = \\frac{I_g G}{I - I_g}"), f("Voltmeter Series R", "R = \\frac{V}{I_g} - G")],
          trap: "Swapping series/parallel or putting $I$ instead of $I - I_g$ in the shunt denominator!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Instruments", "High-Yield"]
        }
      ),
      fc(
        "Potentiometer: Principle & Internal Resistance",
        "Electrical Instruments",
        "Write the potential gradient $x$, cell comparison formula, internal resistance formula, and why a potentiometer beats a voltmeter.",
        "$x = \\frac{V_{AB}}{L} = \\left(\\frac{\\mathcal{E}_0}{R_0 + R_w + r_0}\\right)\\frac{R_w}{L}$; $\\mathcal{E} = xl$; comparison $\\frac{\\mathcal{E}_1}{\\mathcal{E}_2} = \\frac{l_1}{l_2}$; internal resistance $r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$. At null balance it draws ZERO current from the test cell (equivalent to an ideal voltmeter of $\\infty$ resistance!).",
        [
          "Null point exists ONLY if (1) positive terminals of driver and test cells meet at the same end A, AND (2) $V_{AB} > \\mathcal{E}_{\\text{test}}$.",
          "Sensitivity increases when potential gradient $x$ DECREASES (achieved by increasing wire length $L$ or adding series resistance $R_0$ in the primary circuit).",
          "Sum-and-difference method: $\\frac{\\mathcal{E}_1 + \\mathcal{E}_2}{\\mathcal{E}_1 - \\mathcal{E}_2} = \\frac{l_1}{l_2} \\implies \\frac{\\mathcal{E}_1}{\\mathcal{E}_2} = \\frac{l_1 + l_2}{l_1 - l_2}$."
        ],
        {
          formulas: [f("Potential Gradient", "x = \\frac{V_{AB}}{L}"), f("Internal Resistance", "r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)")],
          trap: "Putting $l_1$ in the denominator of $r = R\\frac{l_1 - l_2}{l_2}$ (remember $l_1$ is open-circuit EMF length and $l_2 < l_1$ is closed-circuit terminal voltage length!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Potentiometer", "PYQ"]
        }
      ),
      fc(
        "RC Circuits: Charging, Discharging & Time Constant",
        "RC Circuits",
        "Write charging & discharging $q(t), i(t)$, the $t=0^+$ vs $t\\to\\infty$ rules, and how to find $\\tau$ in complex circuits.",
        "Charging: $q(t) = q_0(1 - e^{-t/\\tau})$, $i(t) = \\frac{\\mathcal{E}}{R}e^{-t/\\tau}$ ($q_0 = C\\mathcal{E}$). Discharging: $q(t) = q_0 e^{-t/\\tau}$, $i(t) = \\frac{q_0}{RC}e^{-t/\\tau}$. Complex circuit: $\\tau = R_{\\text{th}} C$, where $R_{\\text{th}}$ is the resistance across the capacitor with all ideal batteries SHORTED!",
        [
          "At $t = 0^+$ (initially uncharged capacitor): acts like a ZERO-resistance wire (short circuit); if initially charged to $V_0$, acts like a battery of voltage $V_0$!",
          "At $t \\to \\infty$ (steady state): acts like an OPEN circuit ($i_C = 0$); voltage across $C$ equals the steady-state potential difference across its two nodes.",
          "After $t = \\tau = RC$: charging reaches $1 - e^{-1} \\approx 63.2\\%$ of $q_0$; discharging falls to $e^{-1} \\approx 36.8\\%$ of $q_0$."
        ],
        {
          formulas: [f("Charging", "q(t) = C\\mathcal{E}(1 - e^{-t/(RC)})"), f("Discharging", "q(t) = q_0 e^{-t/(RC)}"), f("General Time Constant", "\\tau = R_{\\text{th}} C")],
          trap: "Using $R_{\\text{total}}$ of the whole circuit instead of the Thevenin resistance $R_{\\text{th}}$ seen across the capacitor terminals (with batteries shorted)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["RC Circuits", "High-Yield"]
        }
      ),
      fc(
        "Energy & Heat in Multi-Resistor RC Circuits",
        "RC Circuits",
        "In a complex RC circuit with resistors in parallel/series, how do you find total heat dissipated across ALL resistors during charging?",
        "Use energy conservation: $H_{\\text{total}} = W_{\\text{battery}} - \\Delta U_C$; if two resistors $R_1, R_2$ are in SERIES in the discharge path, heat splits as $H_1 : H_2 = R_1 : R_2$; if in PARALLEL, $H_1 : H_2 = \\frac{1}{R_1} : \\frac{1}{R_2}$!",
        [
          "For a simple series $R$-$C$-$\\mathcal{E}$ charging circuit: heat dissipated in $R$ is ALWAYS $\\frac{1}{2}C\\mathcal{E}^2$ regardless of the value of $R$.",
          "During discharging of a capacitor ($q_0, C$) through $R$: total heat in $R$ equals $100\\%$ of initial stored energy $\\frac{q_0^2}{2C}$.",
          "Half-life for capacitor charge/voltage to drop by $50\\%$: $t_{1/2} = \\tau\\ln 2 \\approx 0.693\\,RC$."
        ],
        {
          formulas: [f("Series Heat Split", "\\frac{H_1}{H_2} = \\frac{R_1}{R_2}"), f("Parallel Heat Split", "\\frac{H_1}{H_2} = \\frac{R_2}{R_1}")],
          trap: "Trying to integrate $I^2 R\\,dt$ in a multi-resistor discharge when you can just split $\\frac{1}{2}CV_0^2$ by resistance ratios!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["RC Circuits", "Shortcut"]
        }
      ),
      fc(
        "Radial Resistance: Cylinder & Spherical Shell",
        "Resistance",
        "Write the resistance for radial current flow through a hollow cylinder (length $L$, radii $a < b$) and a hollow spherical shell ($a < b$).",
        "Hollow cylinder: $R = \\frac{\\rho}{2\\pi L}\\ln\\left(\\frac{b}{a}\\right)$. Hollow spherical shell: $R = \\frac{\\rho}{4\\pi}\\left(\\frac{1}{a} - \\frac{1}{b}\\right) = \\frac{\\rho(b - a)}{4\\pi ab}$.",
        [
          "Universal $RC$ product identity for ANY capacitor geometry filled with a leaky medium ($K, \\rho$): $R \\cdot C = \\rho K \\epsilon_0$ (completely independent of geometry $a, b, L, A, d$!).",
          "Check with parallel plate: $R = \\rho d/A$, $C = K\\epsilon_0 A/d \\implies RC = \\rho K\\epsilon_0$.",
          "Check with spherical shell: $R = \\frac{\\rho(b-a)}{4\\pi ab}$, $C = \\frac{4\\pi K\\epsilon_0 ab}{b-a} \\implies RC = \\rho K\\epsilon_0$!"
        ],
        {
          formulas: [f("Radial Cylinder", "R = \\frac{\\rho}{2\\pi L}\\ln\\frac{b}{a}"), f("Radial Sphere", "R = \\frac{\\rho(b - a)}{4\\pi ab}"), f("Leaky RC Identity", "RC = \\rho K \\epsilon_0")],
          trap: "Integrating the whole geometry from scratch when you know $C$ and can immediately get $R = \\rho K\\epsilon_0 / C$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "JEE Adv"]
        }
      )
    ],
    notes: [
      note(
        "Drift Velocity, Ohm's Law & Resistance Scaling",
        [
          "Drift speed $v_d = \\frac{eE\\tau}{m}$, current $I = neAv_d$, mobility $\\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}$, resistivity $\\rho = \\frac{m}{ne^2\\tau}$, vector Ohm's law $\\vec{J} = \\sigma\\vec{E}$.",
          "In a tapered wire with constant $I$: $J, v_d, E$ all scale as $1/A$.",
          "Constant-volume wire stretching: $R \\propto L^2 \\propto A^{-2} \\propto r^{-4}$ (small stretch: $\\frac{\\Delta R}{R} \\approx 2\\frac{\\Delta L}{L}$).",
          "Temperature effect: $R(T) = R_0(1 + \\alpha\\Delta T)$; metals $\\alpha > 0$, semiconductors $\\alpha < 0$, Manganin/Constantan $\\alpha \\approx 0$.",
          "Radial geometries: hollow cylinder $R = \\frac{\\rho}{2\\pi L}\\ln(b/a)$; hollow sphere $R = \\frac{\\rho(b-a)}{4\\pi ab}$; leaky dielectric identity $RC = \\rho K\\epsilon_0$."
        ],
        {
          highYield: true,
          values: [v("Cube Resistances", "Edge 7/12 R, Face 3/4 R, Body 5/6 R"), v("Leaky Dielectric RC", "RC = rho * K * eps_0")],
          formulas: [f("Drift Current", "I = neAv_d"), f("Stretch Scaling", "R \\propto L^2 \\propto \\frac{1}{r^4}")]
        }
      ),
      note(
        "Kirchhoff's Laws, Cells & Power Transfer",
        [
          "KCL = charge conservation; KVL = energy conservation; floating-node shortcut $V_O = \\frac{\\sum V_i/R_i}{\\sum 1/R_i}$.",
          "Cell terminal voltage: $V = \\mathcal{E} - Ir$ (discharging), $V = \\mathcal{E} + Ir$ (charging), $V = 0$ (short circuit).",
          "Parallel cells: $\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\mathcal{E}_i/r_i}{\\sum 1/r_i}$, $\\frac{1}{r_{\\text{eq}}} = \\sum \\frac{1}{r_i}$; $k$ reversed series cells lose $2k\\mathcal{E}$.",
          "Mixed grouping ($m$ rows of $n$ cells): max current when $R = nr/m$; Max Power Transfer at $R = r$ gives $P_{\\max} = \\frac{\\mathcal{E}^2}{4r}$ ($\\eta = 50\\%$).",
          "Bulbs ($R = V_0^2/P_0$): in series, lower-wattage glows brighter; in parallel, higher-wattage glows brighter. Equal power in $R_1, R_2 \\iff r = \\sqrt{R_1 R_2}$."
        ],
        {
          highYield: true,
          values: [v("Max Power Efficiency", "50% at R = r"), v("Series Bulbs", "Lower wattage glows brighter")],
          formulas: [f("Parallel Cells", "\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\mathcal{E}_i/r_i}{\\sum 1/r_i}"), f("Max Power", "P_{\\max} = \\frac{\\mathcal{E}^2}{4r}")]
        }
      ),
      note(
        "Bridges, Meters & Potentiometer",
        [
          "Balanced Wheatstone bridge: $\\frac{P}{Q} = \\frac{R}{S}$ ($I_g = 0$; swapping battery & galvanometer preserves balance).",
          "Meter bridge: $\\frac{R}{S} = \\frac{l}{100 - l}$; percentage error minimized at $l = 50\\,\\text{cm}$.",
          "Ammeter: parallel low shunt $S = \\frac{I_g G}{I - I_g}$ ($n$-fold: $G/(n-1)$); Voltmeter: series high $R = \\frac{V}{I_g} - G$ ($n$-fold: $(n-1)G$).",
          "Potentiometer (ideal null device): $x = V_{AB}/L$, $\\mathcal{E} = xl$, internal resistance $r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)$."
        ],
        {
          highYield: true,
          values: [v("Best Meter Bridge Null", "l = 50 cm"), v("Potentiometer Sensitivity", "Higher when x = V/L is smaller")],
          formulas: [f("Shunt", "S = \\frac{I_g G}{I - I_g}"), f("Potentiometer r", "r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)")]
        }
      ),
      note(
        "RC Transient Circuits",
        [
          "Charging: $q(t) = C\\mathcal{E}(1 - e^{-t/\\tau})$, $i(t) = \\frac{\\mathcal{E}}{R}e^{-t/\\tau}$; Discharging: $q(t) = q_0 e^{-t/\\tau}$.",
          "At $t = 0^+$, uncharged capacitor $=$ short circuit (wire); at $t \\to \\infty$, capacitor $=$ open circuit ($i_C = 0$).",
          "In any complex circuit, time constant $\\tau = R_{\\text{th}} C$, where $R_{\\text{th}}$ is resistance across $C$ with all ideal batteries shorted.",
          "At $t = \\tau$, charging reaches $63.2\\%$, discharging drops to $36.8\\%$; half-life $= 0.693\\tau$."
        ],
        {
          highYield: true,
          values: [v("t = 0+ (Uncharged)", "Short circuit"), v("t -> infinity", "Open circuit")],
          formulas: [f("Charging", "q(t) = C\\mathcal{E}(1 - e^{-t/\\tau})"), f("Time Constant", "\\tau = R_{\\text{th}} C")]
        }
      )
    ],
    mindMap: [
      branch("Conduction & Resistance", "Drift speed, stretching & symmetry", [
        ["Microscopic Ohm", "I = neAv_d; v_d = eE tau/m; rho = m/(ne^2 tau)", "\\vec{J} = \\sigma\\vec{E}", true],
        ["Stretch & Temp", "Stretch R ~ L^2 ~ r^-4; metals alpha > 0, semi alpha < 0", "R \\propto L^2", true],
        ["Cube & Radial", "Edge 7/12, face 3/4, body 5/6; leaky RC = rho K eps_0", "RC = \\rho K\\epsilon_0", true]
      ]),
      branch("Kirchhoff, Cells & Power", "Nodal analysis, grouping & bulbs", [
        ["Cells & Grouping", "V = E -/+ Ir; mixed max I at R = nr/m", "\\mathcal{E}_{\\text{eq}} = \\frac{\\sum \\mathcal{E}_i/r_i}{\\sum 1/r_i}", true],
        ["Max Power & Bulbs", "P_max = E^2/(4r) at R=r; series: low-W glows brighter", "P_{\\max} = \\frac{\\mathcal{E}^2}{4r}", true]
      ]),
      branch("Bridges & Instruments", "Wheatstone, meters & potentiometer", [
        ["Wheatstone & Meter", "PS = QR; meter bridge min error at l = 50 cm", "\\frac{R}{S} = \\frac{l}{100 - l}", true],
        ["Ammeter & Voltmeter", "Parallel shunt S; series high R", "S = \\frac{I_g G}{I - I_g}", true],
        ["Potentiometer", "Zero-current null measurement", "r = R\\left(\\frac{l_1 - l_2}{l_2}\\right)", true]
      ]),
      branch("RC Circuits", "Transients, steady state & tau", [
        ["Charging & Discharging", "t=0+ short, t->inf open; 63.2% at t = tau", "q(t) = C\\mathcal{E}(1 - e^{-t/\\tau})", true],
        ["Complex tau", "Short batteries to find R_th across C", "\\tau = R_{\\text{th}} C", true]
      ])
    ]
  },

  {
    slug: "moving-charges-and-magnetism",
    overview: "Biot-Savart law, fields of wires/arcs/loops/solenoids/toroids/cavities, Ampere's law, Lorentz force, circular & helical paths, velocity selector & cyclotron, force on wires, parallel currents, torque on loops, and moving-coil galvanometer.",
    flashcards: [
      fc(
        "Biot-Savart Law & Straight Wire Fields",
        "Biot-Savart Law",
        "Write Biot-Savart's law (current element & moving charge) and the magnetic field of finite, infinite, and semi-infinite straight wires.",
        "$d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\vec{r})}{r^3}$ ($\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$); moving charge $\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{q(\\vec{v}\\times\\vec{r})}{r^3}$. Finite wire: $B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$; infinite: $B = \\frac{\\mu_0 I}{2\\pi d}$; semi-infinite (end): $B = \\frac{\\mu_0 I}{4\\pi d}$.",
        [
          "Along the line of a straight wire ($\\vec{dl} \\parallel \\vec{r}$): $B = 0$ identically!",
          "Watch angles $\\theta_1, \\theta_2$: if both ends lie on the SAME side of the perpendicular foot, SUBTRACT ($|\\sin\\theta_1 - \\sin\\theta_2|$) instead of adding!",
          "Magnetic field of a regular $n$-sided polygon of side $a$ carrying current $I$ at its center: $B = \\frac{n\\mu_0 I}{\\pi a}\\tan\\left(\\frac{\\pi}{n}\\right)\\sin\\left(\\frac{\\pi}{n}\\right)$ (square of side $a$: $B = \\frac{2\\sqrt{2}\\mu_0 I}{\\pi a}$)."
        ],
        {
          formulas: [f("Finite Wire", "B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)"), f("Infinite Wire", "B = \\frac{\\mu_0 I}{2\\pi d}"), f("Moving Charge B", "\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{q(\\vec{v}\\times\\vec{r})}{r^3}")],
          trap: "Adding $\\sin\\theta_1 + \\sin\\theta_2$ when the perpendicular foot falls OUTSIDE the wire segment (must subtract $|\\sin\\theta_1 - \\sin\\theta_2|$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Circular Arc, Loop Axis & Helmholtz Coils",
        "Biot-Savart Applications",
        "Write $B$ at the center of a circular arc ($\\theta$), on the axis of a $N$-turn loop ($R, x$), and the Helmholtz coil spacing.",
        "Circular arc (angle $\\theta$ in rad): $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$ (full loop center: $\\frac{\\mu_0 NI}{2R}$). Loop axis: $B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$ ($= \\frac{B_{\\text{center}}}{(1 + x^2/R^2)^{3/2}}$). Helmholtz coils (spacing $d = R$) produce a highly uniform field at the midpoint!",
        [
          "At $x = \\pm\\frac{R}{2}$ on a loop axis, $\\frac{d^2 B}{dx^2} = 0$ (inflection points) — placing two identical coils at distance $R$ cancels the slope, creating a flat uniform field $B = \\frac{8\\mu_0 N I}{5\\sqrt{5} R}$!",
          "Current entering and leaving a uniform circular ring at ANY two points produces $B = 0$ at the center! (Because $I_1 \\theta_1 = I_2 \\theta_2$ cancels opposing arc fields!)",
          "For $x \\gg R$, loop behaves as a magnetic dipole $M = NIA$: $B \\approx \\frac{\\mu_0}{4\\pi}\\frac{2M}{x^3}$."
        ],
        {
          formulas: [f("Arc Center", "B = \\frac{\\mu_0 I\\theta}{4\\pi R}"), f("Loop Axis", "B = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}")],
          trap: "Using $\\theta$ in degrees instead of radians inside $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Biot-Savart", "High-Yield"]
        }
      ),
      fc(
        "Ampere's Law: Thick Wire, Cavity & Sheet",
        "Ampere's Law",
        "State Ampere's law and $B(r)$ for a thick solid wire ($R$), cylindrical cavity (offset $\\vec{d}$), hollow pipe, and infinite current sheet ($K$).",
        "$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$. Thick wire: $B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2} = \\frac{1}{2}\\mu_0 J r \\propto r$, $B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}$. Cavity in solid wire: uniform $\\vec{B}_{\\text{cav}} = \\frac{\\mu_0}{2}(\\vec{J}\\times\\vec{d})$! Hollow pipe: $B_{\\text{in}} = 0$. Infinite sheet ($K$ A/m): $B = \\frac{1}{2}\\mu_0 K$ (uniform!).",
        [
          "Notice the exact electrostatics parallel: solid sphere cavity $\\vec{E} = \\frac{\\rho\\vec{d}}{3\\epsilon_0}$, solid cylinder cavity $\\vec{E} = \\frac{\\rho\\vec{d}}{2\\epsilon_0}$, solid wire cavity $\\vec{B} = \\frac{\\mu_0}{2}(\\vec{J}\\times\\vec{d})$!",
          "$B$ of a thick solid wire peaks right at its surface ($r = R$), falling linearly inside and as $1/r$ outside.",
          "Ampere's law holds for steady currents (needs Maxwell's displacement current $+\\mu_0\\epsilon_0\\frac{d\\Phi_E}{dt}$ for changing electric fields)."
        ],
        {
          formulas: [f("Thick Wire Inside", "B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}"), f("Wire Cavity", "\\vec{B}_{\\text{cav}} = \\frac{\\mu_0}{2}(\\vec{J}\\times\\vec{d})"), f("Current Sheet", "B = \\frac{1}{2}\\mu_0 K")],
          trap: "Using $B = \\frac{\\mu_0 I}{2\\pi r}$ inside a thick wire instead of $B = \\frac{\\mu_0 I r}{2\\pi R^2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ampere Law", "PYQ"]
        }
      ),
      fc(
        "Solenoid & Toroid Magnetic Fields",
        "Ampere's Law",
        "Write $B$ inside an infinite solenoid, at its open end, inside a finite solenoid, and inside/outside a toroid.",
        "Infinite solenoid ($n = N/L$ turns/m): interior $B = \\mu_0 n I$, open end $B = \\frac{1}{2}\\mu_0 n I$. Finite solenoid (angles $\\theta_1, \\theta_2$ to axis): $B = \\frac{\\mu_0 n I}{2}(\\cos\\theta_1 - \\cos\\theta_2)$. Toroid: inside core $B = \\frac{\\mu_0 N I}{2\\pi r} = \\mu_0 n I$; inside hollow center and outside $= 0$.",
        [
          "If a soft-iron/ferromagnetic core ($\\mu_r$) fills a solenoid or toroid: $B = \\mu_0 \\mu_r n I$.",
          "Inside a finite solenoid, if $\\alpha_1, \\alpha_2$ are the acute angles made by the two ends with the perpendicular from the point: $B = \\frac{\\mu_0 n I}{2}(\\sin\\alpha_1 + \\sin\\alpha_2)$.",
          "Notice $n = N/L$ is turns per unit LENGTH (not total turns $N$!)."
        ],
        {
          formulas: [f("Infinite Solenoid", "B_{\\text{in}} = \\mu_0 n I,\\quad B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I"), f("Toroid", "B = \\frac{\\mu_0 N I}{2\\pi r}")],
          trap: "Plugging total turns $N$ instead of turn density $n = N/L$ into $B = \\mu_0 n I$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Solenoid", "Formula"]
        }
      ),
      fc(
        "Lorentz Force & Circular Path in Uniform B",
        "Motion in Magnetic Field",
        "Write the Lorentz force, why magnetic force does zero work, and $R, T, \\omega$ for a charge entering $\\perp$ to uniform $\\vec{B}$.",
        "$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$. Since $\\vec{F}_m \\perp \\vec{v}$, magnetic force does ZERO work (speed & KE stay constant, ONLY direction changes!). Circular path: $R = \\frac{mv}{qB} = \\frac{p}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}$, $T = \\frac{2\\pi m}{qB}$, $\\omega = \\frac{qB}{m}$.",
        [
          "Time period $T = \\frac{2\\pi m}{qB}$ is COMPLETELY INDEPENDENT of particle speed $v$, kinetic energy $K$, and orbit radius $R$!",
          "Compare proton ($m, e$), deuteron ($2m, e$), and $\\alpha$-particle ($4m, 2e$) accelerated through SAME potential $V$ ($R \\propto \\sqrt{m/q}$): $R_p : R_d : R_\\alpha = 1 : \\sqrt{2} : \\sqrt{2}$ (deuteron & $\\alpha$ have the SAME radius!).",
          "With SAME kinetic energy $K$ ($R \\propto \\sqrt{m}/q$): $R_p : R_d : R_\\alpha = 1 : \\sqrt{2} : 1$ (proton & $\\alpha$ have the SAME radius!)."
        ],
        {
          formulas: [f("Orbit Radius", "R = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}"), f("Time Period", "T = \\frac{2\\pi m}{qB}")],
          trap: "Mixing up the proton-deuteron-alpha radius ratios for equal $v$, equal $p$, equal $K$, and equal accelerating voltage $V$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lorentz", "High-Yield"]
        }
      ),
      fc(
        "Helical Path & Magnetic Field Slab Deviation",
        "Motion in Magnetic Field",
        "Write radius, period, and pitch for oblique entry (angle $\\theta$ to $\\vec{B}$), plus deviation across a slab of width $d$.",
        "Helix: $R = \\frac{mv\\sin\\theta}{qB}$, $T = \\frac{2\\pi m}{qB}$ (unchanged!), pitch $p = (v\\cos\\theta)T = \\frac{2\\pi m v\\cos\\theta}{qB}$. Entering slab (width $d$) perpendicularly: if $d < R$, exits with deflection $\\sin\\alpha = \\frac{d}{R}$ in time $t = \\frac{\\alpha m}{qB}$; if $d \\ge R$, completes semicircle and reflects back ($t = \\frac{\\pi m}{qB}$)!",
        [
          "If a particle enters a semi-infinite uniform $B$-region at angle $\\theta$ to the boundary: time spent inside is either $\\frac{2\\theta m}{qB}$ (minor arc) or $\\frac{2(\\pi - \\theta)m}{qB}$ (major arc) depending on charge sign and $\\vec{B}$ direction!",
          "In a helix, the magnetic field is parallel to the helix axis; speed stays constant throughout.",
          "Minimum $B$ to prevent a charge from crossing a slab of thickness $d$: set $R = d \\implies B_{\\min} = \\frac{mv}{qd}$."
        ],
        {
          formulas: [f("Helix Pitch", "p = \\frac{2\\pi m v\\cos\\theta}{qB}"), f("Slab Deflection", "\\sin\\alpha = \\frac{d}{R}")],
          trap: "Assuming a particle entering at angle $\\theta$ to a straight magnetic boundary ALWAYS spends time $\\frac{2\\theta m}{qB}$ inside (check $\\vec{v}\\times\\vec{B}$ — it might trace the major arc $2(\\pi - \\theta)$ instead!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lorentz", "PYQ"]
        }
      ),
      fc(
        "Velocity Selector, Cycloid & Cyclotron",
        "Crossed E and B Fields",
        "Give the velocity selector condition, cycloid max height/speed (released from rest in $\\vec{E}\\perp\\vec{B}$), and cyclotron max KE.",
        "Velocity selector (straight undeflected path): $qE = qvB \\implies v = \\frac{E}{B}$ (independent of $q, m$). Released from rest in $\\vec{E}\\perp\\vec{B}$: cycloid with $y_{\\max} = \\frac{2mE}{qB^2}$ and $v_{\\max} = \\frac{2E}{B}$. Cyclotron: $f = \\frac{qB}{2\\pi m}$, $K_{\\max} = \\frac{q^2 B^2 R^2}{2m}$.",
        [
          "In a cyclotron, resonance requires oscillator frequency $f_{\\text{osc}} = \\frac{qB}{2\\pi m}$ (constant only for non-relativistic speeds!).",
          "Cyclotron CANNOT accelerate neutrons (uncharged) or high-energy electrons (tiny mass $\\implies$ relativistic mass increase breaks resonance quickly).",
          "In the cycloid, average drift speed perpendicular to both $\\vec{E}$ and $\\vec{B}$ is $v_{\\text{drift}} = \\frac{E}{B}$ (along $\\vec{E}\\times\\vec{B}$)."
        ],
        {
          formulas: [f("Velocity Selector", "v = \\frac{E}{B}"), f("Cycloid Max", "y_{\\max} = \\frac{2mE}{qB^2},\\quad v_{\\max} = \\frac{2E}{B}"), f("Cyclotron K_max", "K_{\\max} = \\frac{q^2 B^2 R^2}{2m}")],
          trap: "Writing $y_{\\max} = \\frac{mE}{qB^2}$ instead of $\\frac{2mE}{qB^2}$ for a charge released from rest in crossed $\\vec{E}, \\vec{B}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Crossed Fields", "JEE Adv"]
        }
      ),
      fc(
        "Force on Current-Carrying Wire & Loop Tension",
        "Magnetic Force on Currents",
        "Write the magnetic force on an arbitrary shaped wire in uniform $\\vec{B}$ and the tension in a circular current loop in perpendicular $\\vec{B}$.",
        "$\\vec{F} = I(\\vec{L}_{\\text{eff}} \\times \\vec{B})$, where $\\vec{L}_{\\text{eff}}$ is the straight vector from entry point to exit point (so any CLOSED loop in uniform $\\vec{B}$ has $\\vec{F}_{\\text{net}} = \\vec{0}$!). Circular loop ($I, R$) in $\\perp B$: tension $T = I B R$.",
        [
          "A semicircular wire of radius $R$ carrying $I$ in uniform $\\perp B$ experiences force $F = I(2R)B = 2IRB$ (using straight diameter $2R$, NOT arc length $\\pi R$!).",
          "Check loop tension derivation: small element $d\\theta$ has $2T\\sin(d\\theta/2) = I(R\\,d\\theta)B \\implies T = IBR$ (no $2\\pi$!).",
          "In a NON-uniform magnetic field, a closed current loop CAN experience a non-zero net force!"
        ],
        {
          formulas: [f("Wire Force", "\\vec{F} = I(\\vec{L}_{\\text{eff}} \\times \\vec{B})"), f("Loop Tension", "T = I B R")],
          trap: "Using arc length $\\pi R$ instead of chord displacement $2R$ for a semicircular wire in uniform $\\vec{B}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Current Force", "PYQ"]
        }
      ),
      fc(
        "Force Between Parallel Wires & Moving Beams",
        "Magnetic Force on Currents",
        "Write force per unit length between two parallel wires ($I_1, I_2$, spacing $d$), and contrast parallel current wires vs parallel charge beams.",
        "$\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$: currents in SAME direction ATTRACT, OPPOSITE directions REPEL. However, two parallel beams of like charges (e.g. two electron beams) in vacuum NET REPEL because $\\frac{F_m}{F_e} = \\frac{v^2}{c^2} < 1$!",
        [
          "Why parallel current wires attract while parallel electron beams repel: wires are electrically NEUTRAL ($F_e = 0$, only $F_m$ acts), whereas free charge beams have huge electrostatic repulsion $F_e > F_m$!",
          "This force defines the Ampere (pre-2019): $I_1 = I_2 = 1\\,\\text{A}$ at $d = 1\\,\\text{m}$ gives $F/L = 2\\times 10^{-7}\\,\\text{N/m}$.",
          "For a rectangular loop placed next to an infinite straight wire, evaluate forces on the near and far parallel edges separately (net force is non-zero because $B \\propto 1/r$ is non-uniform!)."
        ],
        {
          formulas: [f("Parallel Wires", "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}"), f("Beam Force Ratio", "\\frac{F_m}{F_e} = \\frac{v^2}{c^2}")],
          trap: "Saying two parallel electron beams in vacuum attract each other like parallel current wires!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Parallel Wires", "Trap"]
        }
      ),
      fc(
        "Magnetic Dipole Moment & Gyromagnetic Ratio",
        "Magnetic Dipole",
        "Write magnetic moment $\\vec{M}$ of a current loop and the exact $M/L$ ratio for ANY uniformly charged rotating rigid body.",
        "Loop: $\\vec{M} = N I \\vec{A}$ (right-hand curl rule). For a revolving charge ($q, v, r$): $I = \\frac{qv}{2\\pi r} \\implies M = \\frac{1}{2}qvr$. For ANY rigid body with uniform charge-to-mass ratio $q/m$ rotating about any axis: $\\frac{M}{L} = \\frac{q}{2m}$ (independent of shape!).",
        [
          "Instant $M$ shortcut via $M = \\frac{q}{2m}I_{\\text{mech}}\\omega$: rotating ring ($I = mR^2$) $\\Rightarrow M = \\frac{1}{2}q\\omega R^2$; uniform disc ($I = \\frac{1}{2}mR^2$) $\\Rightarrow M = \\frac{1}{4}q\\omega R^2$; solid sphere ($I = \\frac{2}{5}mR^2$) $\\Rightarrow M = \\frac{1}{5}q\\omega R^2$; hollow sphere $\\Rightarrow M = \\frac{1}{3}q\\omega R^2$!",
          "Bohr magneton (electron $n=1$ orbit): $\\mu_B = \\frac{eh}{4\\pi m_e} = 9.27\\times 10^{-24}\\,\\text{A}\\cdot\\text{m}^2$.",
          "For a negatively charged particle (electron), $\\vec{M}$ points OPPOSITE to angular momentum $\\vec{L}$."
        ],
        {
          formulas: [f("Loop Moment", "\\vec{M} = N I \\vec{A}"), f("Gyromagnetic Ratio", "\\frac{M}{L} = \\frac{q}{2m}"), f("Bohr Magneton", "\\mu_B = \\frac{eh}{4\\pi m_e}")],
          trap: "Using $M = \\frac{1}{2}q\\omega R^2$ for a rotating charged DISC instead of $\\frac{1}{4}q\\omega R^2$ (always use $M = \\frac{q}{2m}I\\omega$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dipole", "Shortcut"]
        }
      ),
      fc(
        "Torque on Loop & Moving-Coil Galvanometer",
        "Galvanometer",
        "Write torque & potential energy of a loop in uniform $\\vec{B}$, and compare current sensitivity $S_I$ vs voltage sensitivity $S_V$ of a galvanometer.",
        "$\\vec{\\tau} = \\vec{M}\\times\\vec{B}$ ($NIAB\\sin\\theta$, where $\\theta$ is angle with area NORMAL; $= NIAB\\cos\\alpha$ with loop PLANE!), $U = -\\vec{M}\\cdot\\vec{B}$. Galvanometer (radial field $\\implies \\sin\\theta = 1$): $NIAB = C\\phi$, $S_I = \\frac{\\phi}{I} = \\frac{NAB}{C}$, $S_V = \\frac{\\phi}{V} = \\frac{NAB}{CR_g} = \\frac{S_I}{R_g}$.",
        [
          "CRITICAL NCERT/JEE favorite: doubling the number of coil turns $N$ (with same wire thickness) DOUBLES $S_I$, AND also DOUBLES coil resistance $R_g$, so voltage sensitivity $S_V = S_I / R_g$ stays COMPLETELY UNCHANGED!",
          "Radial magnetic field is created using concave cylindrical pole pieces and a soft-iron cylindrical core so the coil plane stays parallel to $\\vec{B}$ at every deflection ($\\phi \\propto I$ linear scale!).",
          "Phosphor-bronze suspension fibre is used for its tiny torsional constant $C$ and negligible elastic after-effect."
        ],
        {
          formulas: [f("Torque", "\\tau = NIAB\\sin\\theta = NIAB\\cos\\alpha"), f("Current Sensitivity", "S_I = \\frac{NAB}{C}"), f("Voltage Sensitivity", "S_V = \\frac{NAB}{CR_g}")],
          trap: "Saying doubling $N$ doubles voltage sensitivity $S_V$ (ignores that wire length and resistance $R_g$ also double!) or confusing angle with plane ($\\alpha$) vs angle with normal ($\\theta$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Galvanometer", "Trap"]
        }
      )
    ],
    notes: [
      note(
        "Biot-Savart Law & Standard Magnetic Fields",
        [
          "$d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\vec{r})}{r^3}$ ($\\frac{\\mu_0}{4\\pi} = 10^{-7}\\,\\text{T}\\cdot\\text{m/A}$); moving charge $\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{q(\\vec{v}\\times\\vec{r})}{r^3}$.",
          "Straight wire: finite $\\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)$ (subtract if foot lies outside segment), infinite $\\frac{\\mu_0 I}{2\\pi d}$, semi-infinite end $\\frac{\\mu_0 I}{4\\pi d}$, on wire line $0$.",
          "Circular arc ($\\theta$ rad): $B = \\frac{\\mu_0 I\\theta}{4\\pi R}$; full loop center $\\frac{\\mu_0 NI}{2R}$; loop axis $\\frac{\\mu_0 NIR^2}{2(R^2+x^2)^{3/2}}$.",
          "Helmholtz coils (spacing $d = R$) produce uniform field at midpoint; current entering & leaving a uniform circular ring at any two points gives $B = 0$ at center."
        ],
        {
          highYield: true,
          values: [v("mu_0 / (4 pi)", "10^-7 T m / A"), v("Helmholtz Spacing", "d = R")],
          formulas: [f("Finite Wire", "B = \\frac{\\mu_0 I}{4\\pi d}(\\sin\\theta_1 + \\sin\\theta_2)"), f("Loop Axis", "B = \\frac{\\mu_0 NIR^2}{2(R^2+x^2)^{3/2}}")]
        }
      ),
      note(
        "Ampere's Law: Wires, Cavities, Solenoid & Toroid",
        [
          "Ampere's Law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$.",
          "Thick solid wire ($R$): $B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2} \\propto r$, $B_{\\text{out}} = \\frac{\\mu_0 I}{2\\pi r}$; off-center cylindrical cavity (offset $\\vec{d}$): uniform $\\vec{B} = \\frac{\\mu_0}{2}(\\vec{J}\\times\\vec{d})$.",
          "Hollow pipe: $B_{\\text{in}} = 0$; Infinite current sheet ($K$ A/m): $B = \\frac{1}{2}\\mu_0 K$ (uniform).",
          "Infinite solenoid: interior $\\mu_0 n I$, open end $\\frac{1}{2}\\mu_0 n I$; finite solenoid $\\frac{\\mu_0 n I}{2}(\\cos\\theta_1 - \\cos\\theta_2)$.",
          "Toroid: core $B = \\frac{\\mu_0 NI}{2\\pi r} = \\mu_0 n I$; $0$ both inside empty center and outside."
        ],
        {
          highYield: true,
          values: [v("Solenoid Open End", "(1/2) mu_0 n I"), v("Wire Cavity B", "(mu_0 / 2)(J x d) — uniform!")],
          formulas: [f("Thick Wire Inside", "B_{\\text{in}} = \\frac{\\mu_0 I r}{2\\pi R^2}"), f("Toroid", "B = \\frac{\\mu_0 NI}{2\\pi r}")]
        }
      ),
      note(
        "Lorentz Force, Helical Paths & Cyclotron",
        [
          "$\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B})$; magnetic force does ZERO work (constant speed & KE).",
          "Perpendicular circle: $R = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB} = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}}$, $T = \\frac{2\\pi m}{qB}$ (independent of $v, R$!).",
          "Oblique helix ($\\theta$ to $\\vec{B}$): $R = \\frac{mv\\sin\\theta}{qB}$, $T = \\frac{2\\pi m}{qB}$, pitch $p = \\frac{2\\pi mv\\cos\\theta}{qB}$.",
          "Slab (width $d$): exits at $\\sin\\alpha = d/R$ if $d < R$; reflects in semicircle if $d \\ge R$.",
          "Crossed $\\vec{E}, \\vec{B}$: velocity selector $v = E/B$; released from rest gives cycloid ($y_{\\max} = \\frac{2mE}{qB^2}$, $v_{\\max} = \\frac{2E}{B}$); cyclotron $K_{\\max} = \\frac{q^2 B^2 R^2}{2m}$."
        ],
        {
          highYield: true,
          values: [v("Equal V Radii (p:d:alpha)", "1 : sqrt(2) : sqrt(2)"), v("Equal K Radii (p:d:alpha)", "1 : sqrt(2) : 1")],
          formulas: [f("Orbit Radius", "R = \\frac{mv}{qB}"), f("Cyclotron K_max", "K_{\\max} = \\frac{q^2 B^2 R^2}{2m}")]
        }
      ),
      note(
        "Force on Wires, Magnetic Dipole & Galvanometer",
        [
          "Wire in uniform $\\vec{B}$: $\\vec{F} = I(\\vec{L}_{\\text{eff}}\\times\\vec{B})$ ($\\vec{F} = \\vec{0}$ for any closed loop); circular loop tension $T = IBR$.",
          "Parallel wires: $\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$ (same direction attract, opposite repel); parallel like-charge beams net REPEL ($F_m/F_e = v^2/c^2 < 1$).",
          "Magnetic dipole: $\\vec{M} = NI\\vec{A}$; uniform $q/m$ rotating rigid body obeys $\\frac{M}{L} = \\frac{q}{2m}$ ($\\mu_B = \\frac{eh}{4\\pi m_e} = 9.27\\times 10^{-24}\\,\\text{A}\\cdot\\text{m}^2$).",
          "Torque $\\tau = NIAB\\sin\\theta$ ($\\theta$ with normal) $= NIAB\\cos\\alpha$ ($\\alpha$ with plane); $U = -\\vec{M}\\cdot\\vec{B}$.",
          "Moving-coil galvanometer (radial $B$): $S_I = \\frac{NAB}{C}$, $S_V = \\frac{NAB}{CR_g}$ (doubling $N$ doubles $S_I$ but leaves $S_V$ unchanged!)."
        ],
        {
          highYield: true,
          values: [v("Gyromagnetic Ratio", "M/L = q/(2m) for any shape"), v("Double Galvanometer N", "S_I doubles, S_V unchanged")],
          formulas: [f("Parallel Wires", "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}"), f("Galvanometer", "S_I = \\frac{NAB}{C},\\; S_V = \\frac{S_I}{R_g}")]
        }
      )
    ],
    mindMap: [
      branch("Biot-Savart & Ampere", "Fields of wires, loops & solenoids", [
        ["Wires & Arcs", "Finite (sin1+sin2); arc mu_0 I theta/(4 pi R)", "B = \\frac{\\mu_0 I}{2\\pi d}", true],
        ["Thick Wire & Cavity", "Inside ~ r; cavity uniform (mu_0/2)(J x d)", "\\vec{B}_{\\text{cav}} = \\frac{\\mu_0}{2}(\\vec{J}\\times\\vec{d})", true],
        ["Solenoid & Toroid", "Solenoid mu_0 n I (end half); toroid mu_0 NI/(2 pi r)", "B = \\mu_0 n I", true]
      ]),
      branch("Charge in B & Crossed Fields", "Circles, helices, cycloids & cyclotron", [
        ["Circular & Helical", "Zero work; T = 2 pi m/(qB) independent of v", "R = \\frac{mv\\sin\\theta}{qB}", true],
        ["Velocity Selector & Cycloid", "Straight v = E/B; rest cycloid v_max = 2E/B", "y_{\\max} = \\frac{2mE}{qB^2}", true],
        ["Cyclotron", "Resonance f = qB/(2 pi m); fails for e- & n", "K_{\\max} = \\frac{q^2 B^2 R^2}{2m}", false]
      ]),
      branch("Current Forces & Torque", "Wires, dipoles & galvanometer", [
        ["Wire & Parallel Force", "Use L_eff; parallel same-I attract, charge beams repel", "\\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}", true],
        ["Dipole & M/L", "M = NIA; rotating body M/L = q/(2m)", "\\frac{M}{L} = \\frac{q}{2m}", true],
        ["Galvanometer", "Radial B gives linear scale; doubling N keeps S_V same", "S_V = \\frac{NAB}{CR_g}", true]
      ])
    ]
  }
];

export default PACK;