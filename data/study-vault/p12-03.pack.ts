import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "ray-optics-and-optical-instruments",
    overview: "Plane & spherical mirrors, mirror velocity, Snell's law, apparent depth, slabs, TIR, prisms & dispersion, spherical refraction, lens maker's formula, cutting/silvering lenses, Newton's & displacement methods, and microscopes/telescopes.",
    flashcards: [
      fc(
        "Plane Mirrors: Deviation, Rotation & Multiple Images",
        "Plane Mirrors",
        "Write the deviation angle, mirror rotation rule, velocity of image, and number of images between two plane mirrors inclined at $\\theta$.",
        "Deviation $\\delta = 180^\\circ - 2i$; rotating mirror by $\\alpha$ rotates reflected ray by $2\\alpha$ (same sense). Perpendicular velocity: $v_{I,\\perp} = 2v_{M,\\perp} - v_{O,\\perp}$; parallel: $v_{I,\\parallel} = v_{O,\\parallel}$. Number of images ($m = 360^\\circ/\\theta$): if $m$ is EVEN, $n = m - 1$; if $m$ is ODD, $n = m - 1$ (symmetric) or $n = m$ (asymmetric).",
        [
          "Minimum mirror height to view full body of height $H$ is $H/2$ (independent of distance from mirror!); minimum mirror height on back wall to see full wall height $H$ behind observer midway is $H/3$.",
          "Two mirrors at angle $\\theta$ produce total deviation $\\delta = 360^\\circ - 2\\theta$ after two reflections (independent of incidence angle $i$! For $\\theta = 90^\\circ$, ray reflects strictly antiparallel!).",
          "Vector reflection law: $\\hat{r} = \\hat{e} - 2(\\hat{e}\\cdot\\hat{n})\\hat{n}$."
        ],
        {
          formulas: [f("Mirror Velocity", "v_{I,\\perp} = 2v_{M,\\perp} - v_{O,\\perp}"), f("Two-Mirror Deviation", "\\delta = 360^\\circ - 2\\theta"), f("Vector Reflection", "\\hat{r} = \\hat{e} - 2(\\hat{e}\\cdot\\hat{n})\\hat{n}")],
          trap: "Giving $n = 360^\\circ/\\theta - 1$ blindly when $360^\\circ/\\theta$ is ODD and the object does NOT lie on the angle bisector (asymmetric gives $n = m$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Plane Mirror", "PYQ"]
        }
      ),
      fc(
        "Spherical Mirrors: Formula, Magnification & Velocity",
        "Spherical Mirrors",
        "Write the mirror equation, transverse/longitudinal magnifications, and axial image velocity with Cartesian sign conventions.",
        "$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ ($f = R/2$ for paraxial rays; concave $f < 0$, convex $f > 0$). Transverse $m = -\\frac{v}{u} = \\frac{f}{f - u} = \\frac{f - v}{f}$. Small axial object: $m_L = -\\frac{v^2}{u^2} = -m^2$. Axial velocity (mirror frame): $v_{I/M,\\parallel} = -m^2 v_{O/M,\\parallel}$.",
        [
          "Sign convention: light travels left $\\to$ right (positive); distances measured from pole $P$. Real object has $u < 0$; real image has $v < 0$; virtual image has $v > 0$.",
          "Perpendicular velocity (mirror stationary): $v_{I,\\perp} = m\\,v_{O,\\perp}$ (if $u$ is fixed; if $u$ also varies, differentiate $h_i = m h_o$!).",
          "Non-paraxial (marginal) ray parallel to axis at height $h$ (angle $\\theta$ at center): intersects axis at distance $x = R - \\frac{R}{2\\cos\\theta}$ from pole (reduces to $R/2$ as $\\theta \\to 0$)."
        ],
        {
          formulas: [f("Mirror Formula", "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}"), f("Magnification", "m = -\\frac{v}{u} = \\frac{f}{f - u}"), f("Axial Velocity", "v_{I/M} = -m^2 v_{O/M}")],
          trap: "Forgetting the MINUS sign in $m = -v/u$ or in $v_{I/M} = -m^2 v_{O/M}$ (for a mirror, real object & real image move in OPPOSITE directions along the axis!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mirrors", "High-Yield"]
        }
      ),
      fc(
        "Snell's Law, Optical Path & Glass Slab Shift",
        "Refraction",
        "State Snell's law, optical path length, lateral displacement, and normal apparent shift through a glass slab ($t, \\mu$).",
        "$n_1\\sin i = n_2\\sin r$ ($n\\sin\\theta = \\text{const}$ across parallel layers!); optical path $= \\mu x$. Normal viewing shift through slab ($t, \\mu$ in air): $\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)$ in the direction of incident light (if in medium $\\mu_m$: $t(1 - \\mu_m/\\mu)$). Oblique lateral shift: $d = \\frac{t\\sin(i - r)}{\\cos r}$.",
        [
          "Apparent depth (near-normal viewing): $\\frac{d_{\\text{app}}}{d_{\\text{real}}} = \\frac{n_{\\text{observer}}}{n_{\\text{object}}}$ (memorize 'observer over object' — works for BOTH fish-seen-by-bird AND bird-seen-by-fish!).",
          "Velocity ratio in normal viewing: $v_{\\text{app}} = \\frac{n_{\\text{obs}}}{n_{\\text{obj}}} v_{\\text{real}}$.",
          "For multiple stacked slabs of thicknesses $t_i$ and indices $\\mu_i$: total apparent depth $= \\sum \\frac{t_i}{\\mu_i}$ and total normal shift $= \\sum t_i\\left(1 - \\frac{1}{\\mu_i}\\right)$."
        ],
        {
          formulas: [f("Apparent Depth", "d_{\\text{app}} = d_{\\text{real}}\\frac{n_{\\text{obs}}}{n_{\\text{obj}}}"), f("Normal Slab Shift", "\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)"), f("Lateral Shift", "d = \\frac{t\\sin(i - r)}{\\cos r}")],
          trap: "Inverting $n_{\\text{obs}}/n_{\\text{obj}}$ when a fish underwater looks up at a bird in air (bird looks FARTHER away: $d_{\\text{app}} = \\mu d_{\\text{real}} > d_{\\text{real}}$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Refraction", "Trap"]
        }
      ),
      fc(
        "Total Internal Reflection (TIR), Circle of Illuminance & Fiber",
        "Total Internal Reflection",
        "State the 2 TIR conditions, critical angle $i_c$, fish's circle of illuminance radius, and optical fiber acceptance angle.",
        "Needs (1) denser $\\to$ rarer ($n_1 > n_2$) and (2) $i > i_c$ where $\\sin i_c = \\frac{n_2}{n_1}$. Underwater source at depth $h$: circular window radius $R = h\\tan i_c = \\frac{h}{\\sqrt{\\mu^2 - 1}}$. Optical fiber ($n_1$ core, $n_2$ cladding): max entry angle $\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}$ (Numerical Aperture).",
        [
          "Since $\\mu$ is larger for VIOLET than RED ($\\mu_V > \\mu_R$, Cauchy's relation $\\mu = A + B/\\lambda^2$), critical angle $i_{c,V} < i_{c,R}$ — violet undergoes TIR FIRST!",
          "For a grazing ray hitting a rectangular prism/cube of index $\\mu$ to never exit the adjacent perpendicular face (TIR at second face): requires $\\mu \\ge \\sqrt{2}$!",
          "Total internal reflection is $100\\%$ lossless (far better than metallic mirrors), powering optical fibers, Porro prisms, and diamond brilliance ($i_c \\approx 24.4^\\circ$)."
        ],
        {
          formulas: [f("Critical Angle", "\\sin i_c = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}}"), f("Window Radius", "R = \\frac{h}{\\sqrt{\\mu^2 - 1}}"), f("Fiber Acceptance", "\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}")],
          trap: "Using $\\mu$ in the numerator of $\\sin i_c$ or claiming RED light undergoes TIR before violet!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["TIR", "High-Yield"]
        }
      ),
      fc(
        "Prism: Minimum Deviation & No-Emergence Limits",
        "Prisms",
        "Write the exact prism equations, minimum deviation formula, thin-prism deviation, and maximum prism angle for ray emergence.",
        "$A = r_1 + r_2$, $\\delta = i + e - A$. At minimum deviation ($i = e$, $r_1 = r_2 = A/2$, ray parallel to base of symmetric prism): $\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}$. Thin prism ($A < 10^\\circ$): $\\delta = (\\mu - 1)A$.",
        [
          "Emergence conditions: (1) If $A > 2i_c$, NO ray can emerge for ANY angle of incidence $i$ (total internal reflection always occurs at face 2!). (2) If $A \\le i_c$, EVERY ray emerges for all $i$. (3) If $i_c < A \\le 2i_c$, ray emerges iff $i > i_{\\min}$ where $\\sin i_{\\min} = \\mu\\sin(A - i_c)$.",
          "Maximum deviation occurs at grazing incidence ($i = 90^\\circ$) or grazing emergence ($e = 90^\\circ$).",
          "The $\\delta$ vs $i$ graph is ASYMMETRIC around $i = e$ (steeper on the low-$i$ side)."
        ],
        {
          formulas: [f("Prism Basics", "A = r_1 + r_2,\\quad \\delta = i + e - A"), f("Minimum Deviation", "\\mu = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}"), f("No-Emergence Limit", "A > 2i_c")],
          trap: "Assuming $i + e = A + \\delta_m$ gives $i = A/2$ instead of $r_1 = r_2 = A/2$ and $i = e = (A + \\delta_m)/2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Prism", "High-Yield"]
        }
      ),
      fc(
        "Dispersion & Achromatic / Direct-Vision Prism Pairs",
        "Prisms & Dispersion",
        "Define angular dispersion $\\theta$, dispersive power $\\omega$, and the two thin-prism combination conditions.",
        "Angular dispersion $\\theta = \\delta_v - \\delta_r = (\\mu_v - \\mu_r)A$; dispersive power $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$ (property of glass material ONLY, independent of $A$!). Two inverted thin prisms: (1) Dispersion without deviation (direct-vision): $(\\mu_y - 1)A = (\\mu_y' - 1)A'$. (2) Deviation without dispersion (achromatic): $(\\mu_v - \\mu_r)A = (\\mu_v' - \\mu_r')A'$.",
        [
          "Mean refractive index (yellow): $\\mu_y \\approx \\frac{\\mu_v + \\mu_r}{2}$.",
          "In achromatic prism pair, net deviation is $\\delta_{\\text{net}} = \\delta_1\\left(1 - \\frac{\\omega_1}{\\omega_2}\\right)$ (requires two different glasses with $\\omega_1 \\ne \\omega_2$!).",
          "In achromatic doublet of two thin lenses IN CONTACT: $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$ (one must be convex, one concave!)."
        ],
        {
          formulas: [f("Dispersive Power", "\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}"), f("Achromatic Lens Doublet", "\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0")],
          trap: "Thinking dispersive power $\\omega$ depends on prism angle $A$ — $\\omega$ is strictly a material constant!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Dispersion", "Formula"]
        }
      ),
      fc(
        "Refraction at a Single Spherical Surface",
        "Spherical Refraction",
        "Write the refraction equation and transverse magnification for a single spherical boundary ($n_1 \\to n_2$, radius $R$).",
        "$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$ and transverse magnification $m = \\frac{n_1 v}{n_2 u}$ (notice the ratio $n_1 / n_2$!).",
        [
          "Sign rule: light travels from $n_1$ (incident medium) into $n_2$ (refracted medium); $R$ is measured from the pole to the center of curvature $C$.",
          "First focal length $f_1 = -\\frac{n_1 R}{n_2 - n_1}$ and second focal length $f_2 = +\\frac{n_2 R}{n_2 - n_1}$ (note $\\frac{f_1}{f_2} = -\\frac{n_1}{n_2}$, they are UNEQUAL!).",
          "Classic glass sphere ($n, R$) with parallel beam: apply the formula TWICE (air $\\to$ glass, then glass $\\to$ air); focus sits at distance $\\frac{nR}{2(n - 1)}$ from sphere center (for $n = 2$, focuses right on the back surface!)."
        ],
        {
          formulas: [f("Spherical Boundary", "\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}"), f("Magnification", "m = \\frac{n_1 v}{n_2 u}")],
          trap: "Using $m = v/u$ instead of $m = \\frac{n_1 v}{n_2 u}$ at a single refracting surface!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Refraction", "Trap"]
        }
      ),
      fc(
        "Lens Maker's Formula & Immersion in Liquid",
        "Thin Lenses",
        "Write the Lens Maker's formula, thin-lens equation, and what happens when a lens ($n_l$) is immersed in a liquid ($n_m$).",
        "$\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$, $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, $m = +\\frac{v}{u} = \\frac{f}{f + u} = \\frac{f - v}{f}$. In liquid: if $n_m < n_l$, $|f|$ INCREASES (same nature); if $n_m = n_l$, $f = \\infty$ (invisible glass plate!); if $n_m > n_l$, $f$ FLIPS SIGN (convex turns diverging, air bubble in water is DIVERGING!).",
        [
          "For an equiconvex lens of glass ($n = 1.5$, $|R_1| = |R_2| = R$) in air: $f = +R$; immersed in water ($n_m = 4/3$): $f_w = 4 f_{\\text{air}}$!",
          "For a plano-convex lens ($R_1 = \\infty, R_2 = -R$ or $R_1 = +R, R_2 = \\infty$): $f = \\frac{R}{n - 1}$ ($= 2R$ for $n = 1.5$).",
          "Axial velocity of image in thin lens (lens stationary): $v_I = +m^2 v_O$ (PLUS sign — object & real image move in the SAME direction along the axis!)."
        ],
        {
          formulas: [f("Lens Maker", "\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)"), f("Thin Lens", "\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f},\\quad m = \\frac{v}{u}"), f("Axial Velocity", "v_{I/L} = +m^2 v_{O/L}")],
          trap: "Using $-m^2 v_O$ (mirror rule!) instead of $+m^2 v_O$ for a thin lens, or forgetting an air bubble inside water acts as a DIVERGING lens!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lenses", "High-Yield"]
        }
      ),
      fc(
        "Cutting, Combining & Silvering Lenses",
        "Lens Combinations",
        "Give the focal length after cutting a lens (vertically vs horizontally), combining two lenses separated by $d$, and silvering one face.",
        "Vertical cut (along optical axis into 2 plano-convex halves): $f' = 2f$ each. Horizontal cut (across axis): $f' = f$ UNCHANGED (only image intensity drops by half!). Two lenses separated by $d$: $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$ (in contact $d = 0$: $P = P_1 + P_2$). Silvered lens (acts as mirror): $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_l}$ ($P_{\\text{eq}} = 2P_l + P_m$).",
        [
          "Plano-convex lens ($n, R$) silvered on FLAT face ($f_m = \\infty$): acts as concave mirror with $f_{\\text{eq}} = -\\frac{R}{2(n - 1)}$.",
          "Plano-convex lens ($n, R$) silvered on CURVED face ($f_m = -R/2$): acts as concave mirror with $f_{\\text{eq}} = -\\frac{R}{2n}$!",
          "Equiconvex lens ($n, R$) silvered on one face: acts as concave mirror with $f_{\\text{eq}} = -\\frac{R}{2(2n - 1)}$."
        ],
        {
          formulas: [f("Separated Lenses", "\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}"), f("Silvered Lens", "\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_l}"), f("Silvered Plano-Convex", "f_{\\text{flat}} = -\\frac{R}{2(n-1)},\\; f_{\\text{curved}} = -\\frac{R}{2n}")],
          trap: "Thinking covering/cutting the lower half of a lens removes half of the image — the FULL image still forms at the same position with half the brightness!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lenses", "PYQ"]
        }
      ),
      fc(
        "Displacement Method & Newton's Formula",
        "Lenses",
        "State Newton's lens formula and all 3 results of Bessel's displacement method (object-screen gap $D$, lens shift $d$).",
        "Newton's formula (distances $x_1, x_2$ measured from $F_1, F_2$): $x_1 x_2 = f^2$. Displacement method (requires $D > 4f$ for 2 sharp real images): $f = \\frac{D^2 - d^2}{4D}$, object height $h_o = \\sqrt{h_1 h_2}$, and magnification ratio $\\frac{h_1}{h_2} = \\left(\\frac{D + d}{D - d}\\right)^2$ (with $m_1 m_2 = 1$).",
        [
          "Minimum possible distance between a real object and its real image formed by a convex lens is $4f$ (when $u = -2f, v = +2f$).",
          "The two lens positions are symmetric conjugates: $u_1 = -\\frac{D - d}{2}, v_1 = +\\frac{D + d}{2}$ and $u_2 = -\\frac{D + d}{2}, v_2 = +\\frac{D - d}{2}$.",
          "If $D < 4f$, NO real image can be formed on the screen for any lens position."
        ],
        {
          formulas: [f("Displacement f", "f = \\frac{D^2 - d^2}{4D}"), f("Object Height", "h_o = \\sqrt{h_1 h_2}"), f("Newton's Formula", "x_1 x_2 = f^2")],
          trap: "Using $h_o = (h_1 + h_2)/2$ instead of the geometric mean $\\sqrt{h_1 h_2}$ in the displacement method!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Simple & Compound Microscopes",
        "Optical Instruments",
        "Write magnifying power $M$ and tube length $L$ for simple and compound microscopes (both relaxed eye and near-point $D = 25\\,\\text{cm}$).",
        "Simple: $M_\\infty = \\frac{D}{f}$ (relaxed), $M_D = 1 + \\frac{D}{f}$ (near point). Compound ($f_o < f_e$, both small): $M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)$ at near point ($L = v_o + u_e$); $M_\\infty = -\\frac{v_o}{u_o}\\frac{D}{f_e} \\approx -\\frac{L_{\\text{tube}} D}{f_o f_e}$ for relaxed eye ($L = v_o + f_e$).",
        [
          "Watch the subtle JEE trap on tube length $L$: sometimes textbooks define tube length as distance between lenses ($v_o + u_e$), while NCERT also uses distance between the second focus of objective and first focus of eyepiece ($L_{\\text{NCERT}}$ giving $M = \\frac{L_{\\text{NCERT}}}{f_o}\\frac{D}{f_e}$) — check whether the problem gives $u_o$ or asks for 'distance between lenses'!",
          "To maximize compound microscope magnification, BOTH $f_o$ and $f_e$ must be SMALL.",
          "Final image in a compound microscope is virtual and INVERTED relative to the original object."
        ],
        {
          formulas: [f("Simple Microscope", "M_\\infty = \\frac{D}{f},\\quad M_D = 1 + \\frac{D}{f}"), f("Compound (Near Point)", "M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)"), f("Compound (Relaxed)", "M_\\infty = -\\frac{v_o}{u_o}\\frac{D}{f_e}")],
          trap: "Assuming $f_o > f_e$ for a microscope — in a microscope $f_o$ is tiny ($< f_e$), whereas in a TELESCOPE $f_o \\gg f_e$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Instruments", "NCERT"]
        }
      ),
      fc(
        "Astronomical & Reflecting Telescopes",
        "Optical Instruments",
        "Write magnifying power $M$ and tube length $L$ for an astronomical refracting telescope ($f_o \\gg f_e$) in normal and near-point settings.",
        "Normal adjustment (final image at $\\infty$, relaxed eye): $M = -\\frac{f_o}{f_e}$, tube length $L = f_o + f_e$. Near point (final image at $D = 25\\,\\text{cm}$): $M = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$, tube length $L = f_o + u_e = f_o + \\frac{f_e D}{f_e + D}$.",
        [
          "Notice the eye-piece bracket flip! Microscope near-point has $\\left(1 + \\frac{D}{f_e}\\right)$, while Telescope near-point has $\\left(1 + \\frac{f_e}{D}\\right)$!",
          "Large objective aperture $D_o$ increases BOTH light-gathering power ($\\propto D_o^2$) AND resolving power ($\\propto D_o$).",
          "Cassegrain reflecting telescopes use a parabolic concave primary mirror — completely FREE of chromatic aberration and spherical aberration, and far lighter/cheaper at large diameters."
        ],
        {
          formulas: [f("Telescope Normal", "M = -\\frac{f_o}{f_e},\\quad L = f_o + f_e"), f("Telescope Near Point", "M = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)")],
          trap: "Writing $\\left(1 + \\frac{D}{f_e}\\right)$ instead of $\\left(1 + \\frac{f_e}{D}\\right)$ in the telescope near-point magnification formula!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Instruments", "High-Yield"]
        }
      ),
      fc(
        "Human Eye Defects & Corrective Lenses",
        "Optical Instruments",
        "Compare Myopia, Hypermetropia, Presbyopia, and Astigmatism with their exact corrective lens formulas.",
        "Myopia (near-sighted, image before retina, far point $x < \\infty$): CONCAVE lens $f = -x$. Hypermetropia (far-sighted, image behind retina, near point $y > D = 25\\,\\text{cm}$): CONVEX lens $\\frac{1}{f} = \\frac{1}{D} - \\frac{1}{y} = \\frac{y - D}{yD}$. Presbyopia: bifocal. Astigmatism (unequal corneal curvature): CYLINDRICAL lens.",
        [
          "Power of lens in Dioptres: $P = \\frac{1}{f\\,(\\text{in metres})}$ (if $f$ is in cm, $P = \\frac{100}{f\\,(\\text{cm})}$).",
          "Myopic lens maps an object at $u = -\\infty$ to a virtual image at the eye's far point $v = -x \\implies f = -x$.",
          "Hypermetropic lens maps an object at $u = -D$ to a virtual image at the eye's near point $v = -y \\implies \\frac{1}{f} = \\frac{1}{-y} - \\frac{1}{-D} = \\frac{1}{D} - \\frac{1}{y}$."
        ],
        {
          formulas: [f("Myopia", "f = -d_{\\text{far}}"), f("Hypermetropia", "\\frac{1}{f} = \\frac{1}{D} - \\frac{1}{d_{\\text{near}}}")],
          trap: "Forgetting to convert $f$ from cm to metres before computing power in Dioptres ($P = 100/f_{\\text{cm}}$)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Eye Defects", "Formula"]
        }
      ),
      fc(
        "Mirror & Lens Combinations with Slabs",
        "Composite Optics",
        "How do you handle a glass slab ($t, \\mu$) placed between an object and a mirror or lens?",
        "Replace the slab by shifting the object's apparent position toward the mirror/lens by $\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)$ along the ray direction — if light passes through the slab AGAIN on reflection, apply the shift a SECOND time in the reverse ray direction!",
        [
          "For a mirror-lens combination where rays go lens $\\to$ mirror $\\to$ lens back onto the object (self-retracing / auto-collimation): rays must hit the mirror NORMALLY (either at its center of curvature $C$ for a spherical mirror, or parallel for a plane mirror)!",
          "Effective mirror power of a lens + plane mirror in contact: $P_{\\text{eq}} = 2P_l + 0 \\implies f_{\\text{eq}} = -f_l/2$.",
          "Power of a mirror is $P_m = -\\frac{1}{f_m}$ (concave mirror has POSITIVE converging power, convex mirror has NEGATIVE diverging power!)."
        ],
        {
          formulas: [f("Mirror Power", "P_m = -\\frac{1}{f_m}"), f("Slab Shift", "\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)")],
          trap: "Adding $+1/f_m$ instead of $-1/f_m$ when mixing lens power and mirror power!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Composite", "JEE Main"]
        }
      )
    ],
    notes: [
      note(
        "Plane & Spherical Mirrors",
        [
          "Plane mirror: $\\delta = 180^\\circ - 2i$; rotating mirror by $\\alpha$ rotates reflected ray by $2\\alpha$; perpendicular velocity $v_{I,\\perp} = 2v_{M,\\perp} - v_{O,\\perp}$; two mirrors at $\\theta$ give $\\delta = 360^\\circ - 2\\theta$.",
          "Number of images ($m = 360^\\circ/\\theta$): even $m \\Rightarrow m - 1$; odd $m \\Rightarrow m - 1$ (symmetric) or $m$ (asymmetric).",
          "Spherical mirror ($f = R/2$; concave $f < 0$, convex $f > 0$): $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$, $m = -\\frac{v}{u} = \\frac{f}{f - u}$.",
          "Longitudinal magnification $m_L = -m^2$; axial image velocity (mirror frame) $v_{I/M} = -m^2 v_{O/M}$."
        ],
        {
          highYield: true,
          values: [v("Full Body Mirror", "Height H/2 (distance-independent)"), v("Mirror Axial Velocity", "-m^2 * v_obj")],
          formulas: [f("Mirror Formula", "\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}"), f("Magnification", "m = -\\frac{v}{u} = \\frac{f}{f - u}")]
        }
      ),
      note(
        "Refraction, Slabs, TIR & Prisms",
        [
          "Snell's law: $n_1\\sin i = n_2\\sin r$; apparent depth $d_{\\text{app}} = d_{\\text{real}}\\frac{n_{\\text{obs}}}{n_{\\text{obj}}}$; slab normal shift $\\Delta x = t(1 - 1/\\mu)$ along light direction.",
          "TIR (denser $\\to$ rarer, $i > i_c$): $\\sin i_c = n_2/n_1$; underwater circle of illuminance radius $R = \\frac{h}{\\sqrt{\\mu^2 - 1}}$; optical fiber $\\sin\\theta_{\\max} = \\sqrt{n_1^2 - n_2^2}$.",
          "Prism: $A = r_1 + r_2$, $\\delta = i + e - A$; minimum deviation ($i = e, r = A/2$): $\\mu = \\frac{\\sin((A + \\delta_m)/2)}{\\sin(A/2)}$; thin prism $\\delta = (\\mu - 1)A$.",
          "Prism emergence: $A > 2i_c \\Rightarrow$ no emergence for any $i$; $A \\le i_c \\Rightarrow$ always emerges.",
          "Dispersion: $\\omega = \\frac{\\mu_v - \\mu_r}{\\mu_y - 1}$; achromatic prism pair $(\\mu_v - \\mu_r)A = (\\mu_v' - \\mu_r')A'$; achromatic lens doublet $\\frac{\\omega_1}{f_1} + \\frac{\\omega_2}{f_2} = 0$."
        ],
        {
          highYield: true,
          values: [v("Violet vs Red TIR", "i_c,violet < i_c,red (violet TIRs first)"), v("No-Emergence Prism", "A > 2 i_c")],
          formulas: [f("Prism Min Dev", "\\mu = \\frac{\\sin\\frac{A + \\delta_m}{2}}{\\sin\\frac{A}{2}}"), f("Window Radius", "R = \\frac{h}{\\sqrt{\\mu^2 - 1}}")]
        }
      ),
      note(
        "Spherical Surfaces, Thin Lenses & Silvering",
        [
          "Single spherical surface ($n_1 \\to n_2$): $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$ with $m = \\frac{n_1 v}{n_2 u}$.",
          "Lens Maker: $\\frac{1}{f} = \\left(\\frac{n_l}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$; thin lens $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$, $m = +\\frac{v}{u}$, axial velocity $v_{I/L} = +m^2 v_{O/L}$.",
          "Immersion: $n_m > n_l$ reverses lens nature (air bubble in water diverges!); glass ($1.5$) equiconvex in water ($4/3$) has $f_w = 4f_{\\text{air}}$.",
          "Vertical cut doubles $f$ ($2f$); horizontal cut keeps $f$ same (halves brightness). Separated lenses: $\\frac{1}{f} = \\frac{1}{f_1} + \\frac{1}{f_2} - \\frac{d}{f_1 f_2}$.",
          "Silvered lens (equivalent mirror): $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_l}$ (plano-convex flat silvered $-\\frac{R}{2(n-1)}$; curved silvered $-\\frac{R}{2n}$).",
          "Displacement method ($D > 4f$): $f = \\frac{D^2 - d^2}{4D}$, $h_o = \\sqrt{h_1 h_2}$; Newton's formula $x_1 x_2 = f^2$."
        ],
        {
          highYield: true,
          values: [v("Min Real-to-Real Gap", "4f (at u = -2f, v = +2f)"), v("Lens Axial Velocity", "+m^2 * v_obj")],
          formulas: [f("Lens Maker", "\\frac{1}{f} = \\left(\\frac{n_l}{n_m}-1\\right)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)"), f("Silvered Lens", "\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_l}")]
        }
      ),
      note(
        "Microscopes, Telescopes & Eye Defects",
        [
          "Simple microscope: $M_\\infty = D/f$, $M_D = 1 + D/f$ ($D = 25\\,\\text{cm}$).",
          "Compound microscope ($f_o < f_e$, both small): $M_D = -\\frac{v_o}{u_o}(1 + D/f_e)$, $M_\\infty = -\\frac{v_o}{u_o}(D/f_e)$ ($L = v_o + u_e$).",
          "Astronomical telescope ($f_o \\gg f_e$): normal $M = -f_o/f_e$ ($L = f_o + f_e$); near point $M = -\\frac{f_o}{f_e}(1 + f_e/D)$ ($L = f_o + \\frac{f_e D}{f_e + D}$).",
          "Reflecting telescope (Cassegrain): zero chromatic aberration, zero spherical aberration (parabolic mirror), lighter large aperture.",
          "Eye defects: Myopia $\\to$ concave ($f = -d_{\\text{far}}$); Hypermetropia $\\to$ convex ($\\frac{1}{f} = \\frac{1}{D} - \\frac{1}{d_{\\text{near}}}$); Astigmatism $\\to$ cylindrical."
        ],
        {
          highYield: true,
          values: [v("Microscope vs Telescope", "Microscope: (1 + D/f_e); Telescope: (1 + f_e/D)"), v("Lens Power", "P = 100 / f(cm) Dioptres")],
          formulas: [f("Telescope Normal", "M = -\\frac{f_o}{f_e},\\; L = f_o + f_e"), f("Compound Microscope", "M_D = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)")]
        }
      )
    ],
    mindMap: [
      branch("Mirrors", "Plane & spherical reflection", [
        ["Plane Mirrors", "v_I = 2v_M - v_O; two-mirror dev = 360 - 2 theta", "\\delta = 360^\\circ - 2\\theta", true],
        ["Spherical Mirrors", "1/v + 1/u = 1/f; m = -v/u; v_I = -m^2 v_O", "m = \\frac{f}{f - u}", true]
      ]),
      branch("Refraction, TIR & Prisms", "Snell, slabs, critical angle & dispersion", [
        ["Slabs & Depth", "d_app = d_real (n_obs/n_obj); shift t(1 - 1/mu)", "\\Delta x = t\\left(1 - \\frac{1}{\\mu}\\right)", true],
        ["TIR & Fiber", "sin(i_c) = n2/n1; window R = h/sqrt(mu^2 - 1)", "R = \\frac{h}{\\sqrt{\\mu^2 - 1}}", true],
        ["Prisms", "Min dev (i=e); no emergence if A > 2 i_c", "\\mu = \\frac{\\sin\\frac{A+\\delta_m}{2}}{\\sin\\frac{A}{2}}", true]
      ]),
      branch("Lenses & Silvering", "Lens maker, cuts, silvering & Bessel", [
        ["Lens Maker & Liquid", "f flips sign if n_m > n_l; v_I = +m^2 v_O", "\\frac{1}{f} = \\left(\\frac{n_l}{n_m}-1\\right)\\left(\\frac{1}{R_1}-\\frac{1}{R_2}\\right)", true],
        ["Silvered & Separated", "1/f_eq = 1/f_m - 2/f_l; vertical cut -> 2f", "\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_m} - \\frac{2}{f_l}", true],
        ["Displacement Method", "D > 4f; h_o = sqrt(h1 h2); x1 x2 = f^2", "f = \\frac{D^2 - d^2}{4D}", true]
      ]),
      branch("Optical Instruments", "Microscopes, telescopes & eye", [
        ["Microscopes", "Both f_o, f_e small; (1 + D/f_e)", "M = -\\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)", true],
        ["Telescopes", "f_o >> f_e; normal L = f_o + f_e, (1 + f_e/D)", "M = -\\frac{f_o}{f_e}", true]
      ])
    ]
  },

  {
    slug: "wave-optics",
    overview: "Huygens' principle & optical Doppler effect, coherent interference, YDSE (fringe width, liquid immersion, thin slab, oblique incidence, white light), thin-film interference, single-slit diffraction, resolving power, Malus's law, and Brewster's polarization.",
    flashcards: [
      fc(
        "Huygens' Principle & Optical Doppler Effect",
        "Wavefronts & Doppler",
        "State Huygens' wavefront rules and the relativistic/low-speed optical Doppler shift for light ($v \\ll c$).",
        "Rays are ALWAYS perpendicular to wavefronts (point source $\\to$ spherical; line source $\\to$ cylindrical; distant source $\\to$ plane). Optical Doppler (depends ONLY on relative line-of-sight speed $v$, symmetric!): $\\frac{\\Delta f}{f} = -\\frac{\\Delta\\lambda}{\\lambda} = \\pm\\frac{v_{\\text{radial}}}{c}$ ($+$ approaching/blue-shift, $-$ receding/red-shift).",
        [
          "Exact relativistic optical Doppler: $f' = f\\sqrt{\\frac{c + v}{c - v}}$ (approaching) and $f' = f\\sqrt{\\frac{c - v}{c + v}}$ (receding).",
          "Unlike sound, light has NO medium, so source moving toward observer gives the EXACT same shift as observer moving toward source!",
          "Red-shift ($\\lambda' > \\lambda$) proves galaxies are receding (expanding universe)."
        ],
        {
          formulas: [f("Low-Speed Light Doppler", "\\frac{\\Delta\\lambda}{\\lambda} = -\\frac{\\Delta f}{f} = \\frac{v_{\\text{recede}}}{c}"), f("Relativistic Doppler", "f' = f\\sqrt{\\frac{1 + v/c}{1 - v/c}}")],
          trap: "Using the asymmetric sound formula $f' = f\\frac{c + v_o}{c - v_s}$ for light instead of relative speed $v_{\\text{rel}}$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Huygens", "Doppler"]
        }
      ),
      fc(
        "Coherence, Intensity & Fringe Visibility",
        "Interference Basics",
        "Write resultant intensity $I(\\phi)$, slit-width scaling, $I_{\\max}/I_{\\min}$, and fringe visibility $V$ for two coherent waves.",
        "$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; for equal slits ($I_1 = I_2 = I_0$): $I = 4I_0\\cos^2\\left(\\frac{\\phi}{2}\\right)$ ($I_{\\max} = 4I_0$, $I_{\\min} = 0$). Slit intensity $I \\propto \\text{slit width } w \\propto A^2$. $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2$; Visibility $V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}$.",
        [
          "Two independent sources (like two separate bulbs or lasers) are INCOHERENT (random phase jumps $\\implies$ uniform $I = I_1 + I_2$, NO sustained interference fringes!).",
          "Conservation of energy: average intensity over a fringe pattern is ALWAYS $I_{\\text{avg}} = I_1 + I_2 = \\frac{I_{\\max} + I_{\\min}}{2}$ (for equal slits, $I_{\\text{avg}} = 2I_0 = I_{\\max}/2$!).",
          "If one slit is covered with a thin filter transmitting fraction $\\alpha$ of intensity ($I_2 = \\alpha I_1$), amplitude scales as $\\sqrt{\\alpha}$ (NOT $\\alpha$!)."
        ],
        {
          formulas: [f("Equal-Slit Intensity", "I = 4I_0\\cos^2\\left(\\frac{\\phi}{2}\\right)"), f("Intensity-Width Link", "\\frac{I_1}{I_2} = \\frac{w_1}{w_2} = \\frac{A_1^2}{A_2^2}"), f("Visibility", "V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}")],
          trap: "Writing $\\frac{A_1}{A_2} = \\frac{w_1}{w_2}$ instead of $\\sqrt{\\frac{w_1}{w_2}}$ (slit width is proportional to INTENSITY $I$, not amplitude $A$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Interference", "Trap"]
        }
      ),
      fc(
        "YDSE: Path Difference, Fringe Width & Shape",
        "YDSE",
        "Write path difference, bright/dark fringe positions, linear & angular fringe widths, and max possible fringes in YDSE.",
        "$\\Delta x = d\\sin\\theta \\approx \\frac{dy}{D}$ (for $d \\ll D$ and small $\\theta$). Bright: $y_n = \\frac{n\\lambda D}{d}$ ($n = 0, \\pm 1, \\dots$). Dark: $y_n = (2n - 1)\\frac{\\lambda D}{2d}$ ($n = 1, 2, \\dots$). Linear fringe width $\\beta = \\frac{\\lambda D}{d}$; angular width $\\theta_w = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$.",
        [
          "Maximum order of maxima observable on an infinitely wide screen: $|d\\sin\\theta| \\le d \\implies n_{\\max} = \\lfloor d/\\lambda \\rfloor$ (total bright fringes $= 2n_{\\max} + 1$, if $d/\\lambda$ is NOT an integer; if exact integer, grazing $\\theta = 90^\\circ$ fringes lie at $\\infty$!).",
          "Immersion of entire YDSE in liquid of index $\\mu$: $\\lambda' = \\frac{\\lambda}{\\mu} \\implies \\beta' = \\frac{\\beta}{\\mu}$ (fringes shrink!).",
          "Exact shape of fringes on a flat screen parallel to the slits: HYPERBOLAS (appear nearly straight near center); on a screen perpendicular to the line joining slits (end-on): CONCENTRIC CIRCLES!"
        ],
        {
          formulas: [f("Fringe Width", "\\beta = \\frac{\\lambda D}{d},\\quad \\theta_w = \\frac{\\lambda}{d}"), f("Liquid Immersion", "\\beta' = \\frac{\\beta}{\\mu}"), f("Exact Path Diff", "\\Delta x = d\\sin\\theta")],
          trap: "Using $y_n = n\\lambda D/d$ when $d$ is only a few wavelengths (e.g. $d = 3\\lambda$) — for large angles, you MUST use exact $\\Delta x = d\\sin\\theta$ and $y = D\\tan\\theta$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["YDSE", "High-Yield"]
        }
      ),
      fc(
        "YDSE: Thin Glass Slab Insertion",
        "YDSE Variations",
        "A transparent sheet (thickness $t$, index $\\mu$) is placed in front of one slit in YDSE. Find extra path difference, fringe shift, and number of shifted fringes.",
        "Extra optical path $= (\\mu - 1)t$; fringe width $\\beta$ stays UNCHANGED; the entire fringe pattern shifts TOWARD the slit with the slab by $\\Delta y = \\frac{D}{d}(\\mu - 1)t = \\frac{\\beta}{\\lambda}(\\mu - 1)t$. Number of fringes crossing center: $N = \\frac{(\\mu - 1)t}{\\lambda}$.",
        [
          "If TWO slabs $(t_1, \\mu_1)$ and $(t_2, \\mu_2)$ are placed in front of slits $S_1$ and $S_2$: net path shift is $\\Delta x_{\\text{net}} = (\\mu_1 - 1)t_1 - (\\mu_2 - 1)t_2$ (central max stays unshifted iff $(\\mu_1 - 1)t_1 = (\\mu_2 - 1)t_2$!).",
          "If the entire apparatus is ALREADY immersed in liquid $\\mu_L$ and a slab $\\mu_s$ is inserted in front of one slit: replace $(\\mu - 1)$ by $(\\mu_s - \\mu_L)$ in optical path $\\Delta x = (\\mu_s - \\mu_L)t$, so $N = \\frac{(\\mu_s - \\mu_L)t}{\\lambda_{\\text{air}}}$!",
          "Minimum slab thickness to convert central maximum into the first minimum: $(\\mu - 1)t = \\frac{\\lambda}{2} \\implies t_{\\min} = \\frac{\\lambda}{2(\\mu - 1)}$."
        ],
        {
          formulas: [f("Fringe Shift", "\\Delta y = \\frac{D}{d}(\\mu - 1)t = \\frac{\\beta}{\\lambda}(\\mu - 1)t"), f("Fringes Crossed", "N = \\frac{(\\mu - 1)t}{\\lambda}")],
          trap: "Thinking inserting a thin glass slab changes the fringe width $\\beta$ — it only SHIFTS the whole pattern rigidly without altering $\\beta$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["YDSE", "PYQ"]
        }
      ),
      fc(
        "YDSE: White Light, Two Wavelengths & Oblique Incidence",
        "YDSE Variations",
        "Describe YDSE with (1) white light, (2) two wavelengths $\\lambda_1, \\lambda_2$, and (3) oblique parallel incidence at angle $\\alpha$.",
        "(1) White light: central fringe ($\\Delta x = 0$) is WHITE; closest bright/dark edge is VIOLET, followed by a few colored fringes, then uniform white illumination; missing wavelengths directly opposite slit $S_1$ ($y = d/2$) satisfy $\\frac{d^2}{2D} = (2n - 1)\\frac{\\lambda}{2} \\implies \\lambda = \\frac{d^2}{(2n - 1)D}$. (2) Coinciding maxima of $\\lambda_1, \\lambda_2$: $n_1\\lambda_1 = n_2\\lambda_2 \\implies y_{\\min} = \\text{LCM}(\\beta_1, \\beta_2)$. (3) Oblique incidence ($\\alpha$): $\\Delta x = d\\sin\\alpha + d\\sin\\theta$ (central max sits at $\\theta = -\\alpha$!).",
        [
          "Check missing wavelength directly in front of one slit ($y = d/2$): $\\Delta x = \\frac{d(d/2)}{D} = \\frac{d^2}{2D}$; setting equal to $(2n-1)\\frac{\\lambda}{2}$ gives $\\lambda = \\frac{d^2}{D}, \\frac{d^2}{3D}, \\frac{d^2}{5D}, \\dots$!",
          "In two-wavelength coincidence ($n_1\\lambda_1 = n_2\\lambda_2$), always reduce the fraction $\\lambda_1/\\lambda_2$ to lowest integer terms to find the MINIMUM non-zero distance $y_{\\min}$!",
          "If the light source slit $S$ itself is shifted vertically by $y_s$ at distance $D_1$ behind the slits, the central maximum shifts OPPOSITELY by $y_0 = -y_s\\frac{D}{D_1}$."
        ],
        {
          formulas: [f("Missing Wavelength at y=d/2", "\\lambda = \\frac{d^2}{(2n - 1)D}"), f("Two-Wavelength Match", "n_1\\lambda_1 = n_2\\lambda_2"), f("Oblique Path Diff", "\\Delta x = d(\\sin\\alpha + \\sin\\theta)")],
          trap: "Using $n\\lambda$ instead of $(2n - 1)\\frac{\\lambda}{2}$ for MISSING (destructive) wavelengths opposite a slit!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["YDSE", "JEE Main"]
        }
      ),
      fc(
        "Thin-Film Interference & Lloyd's Mirror",
        "Thin Films",
        "State the reflected constructive/destructive conditions for a thin film ($t, \\mu$) in air vs on higher-index glass ($\\mu_g > \\mu$).",
        "Reflection from a DENSER medium introduces a $\\pi$ phase jump ($+\\frac{\\lambda}{2}$ path shift); reflection from a RARER medium gives $0$ shift! Soap film in air (1 dense reflection): Constructive $2\\mu t\\cos r = (2n - 1)\\frac{\\lambda}{2}$; Destructive $2\\mu t\\cos r = n\\lambda$ (ultra-thin $t \\to 0$ looks DARK!). Anti-reflective coating on glass ($1 < \\mu < \\mu_g$, 2 dense reflections cancel!): Constructive $2\\mu t\\cos r = n\\lambda$, Destructive $2\\mu t\\cos r = (2n - 1)\\frac{\\lambda}{2}$ ($t_{\\min} = \\frac{\\lambda}{4\\mu}$!).",
        [
          "Transmitted light through a soap film in air has ZERO $\\pi$ jumps (both internal reflections are denser $\\to$ rarer!), so transmitted conditions are EXACTLY complementary to reflected conditions!",
          "Lloyd's mirror (1 direct ray + 1 grazing-reflected ray off mirror): the reflected ray gains a $\\pi$ phase flip, so the central fringe ($\\Delta x = 0$) is DARK!",
          "Always count the NUMBER of rarer $\\to$ denser reflections (0 or 2 $\\Rightarrow$ normal $n\\lambda$ constructive; 1 $\\Rightarrow$ flipped $(n - 1/2)\\lambda$ constructive!)."
        ],
        {
          formulas: [f("Soap Film Reflected (Bright)", "2\\mu t\\cos r = (2n - 1)\\frac{\\lambda}{2}"), f("Anti-Reflective Min Thickness", "t_{\\min} = \\frac{\\lambda}{4\\mu}")],
          trap: "Using $2\\mu t = n\\lambda$ for bright reflection from a soap film in air (forgets the $\\pi$ phase reversal at the front air-soap surface!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Thin Film", "Trap"]
        }
      ),
      fc(
        "Single-Slit Fraunhofer Diffraction",
        "Diffraction",
        "Write the exact minima, secondary maxima, central maximum width, and intensity formula for single-slit diffraction (width $a$).",
        "Minima: $a\\sin\\theta = n\\lambda$ ($n = \\pm 1, \\pm 2, \\dots$, note $n = 0$ is CENTRAL MAX!). Secondary maxima: $a\\sin\\theta \\approx (2n + 1)\\frac{\\lambda}{2}$ ($n = 1, 2, \\dots$). Central max angular width $= \\frac{2\\lambda}{a}$, linear width $W_0 = \\frac{2\\lambda D}{a}$ ($2\\times$ secondary width $\\frac{\\lambda D}{a}$!). Intensity: $I(\\theta) = I_0\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$ where $\\beta = \\frac{\\pi a\\sin\\theta}{\\lambda}$.",
        [
          "Notice the condition FLIP vs YDSE: $a\\sin\\theta = n\\lambda$ gives MINIMA in diffraction, whereas $d\\sin\\theta = n\\lambda$ gives MAXIMA in YDSE!",
          "Secondary maxima intensities drop rapidly: $I_0 : I_1 : I_2 \\approx 1 : \\frac{1}{22} : \\frac{1}{62}$ ($\\approx 4.5\\%, 1.6\\%$), unlike YDSE where all maxima are equally bright!",
          "Narrowing the slit ($a \\downarrow$) WIDENS the central diffraction peak ($W_0 \\propto 1/a$); diffraction becomes prominent when slit size $a \\sim \\lambda$."
        ],
        {
          formulas: [f("Diffraction Minima", "a\\sin\\theta = n\\lambda"), f("Central Max Width", "W_0 = \\frac{2\\lambda D}{a}"), f("Intensity Pattern", "I = I_0\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2,\\; \\beta = \\frac{\\pi a\\sin\\theta}{\\lambda}")],
          trap: "Using $W_0 = \\frac{\\lambda D}{a}$ for the full width of the central diffraction maximum (that is only the HALF-width from center to 1st minimum; full width is $\\frac{2\\lambda D}{a}$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diffraction", "High-Yield"]
        }
      ),
      fc(
        "Missing Orders in Finite-Slit YDSE",
        "Diffraction + Interference",
        "In a real YDSE with slit width $a$ and center-to-center spacing $d$, which interference maxima are MISSING due to diffraction minima?",
        "An interference maximum ($d\\sin\\theta = m\\lambda$) disappears whenever it coincides with a single-slit diffraction minimum ($a\\sin\\theta = n\\lambda$): $\\frac{m}{n} = \\frac{d}{a}$! Number of interference maxima inside the central diffraction peak is $2\\left\\lfloor\\frac{d}{a}\\right\\rfloor - 1$ (if $d/a$ is an exact integer $k$, then orders $k, 2k, 3k, \\dots$ are missing, leaving $2k - 1$ bright fringes inside the central envelope!).",
        [
          "Example: if $d/a = 3$, interference orders $m = \\pm 3, \\pm 6, \\pm 9, \\dots$ vanish, and there are $2(3) - 1 = 5$ bright fringes ($m = 0, \\pm 1, \\pm 2$) strictly inside the central diffraction peak!",
          "Combined intensity profile: $I(\\theta) = 4I_0\\cos^2\\left(\\frac{\\pi d\\sin\\theta}{\\lambda}\\right)\\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$.",
          "Fresnel distance (transition from ray optics to wave/diffraction optics): $Z_F = \\frac{a^2}{\\lambda}$ (ray optics valid for $D \\ll Z_F$)."
        ],
        {
          formulas: [f("Missing Order Condition", "\\frac{m}{n} = \\frac{d}{a}"), f("Fresnel Distance", "Z_F = \\frac{a^2}{\\lambda}")],
          trap: "Counting $2k + 1$ instead of $2k - 1$ bright fringes inside the central diffraction peak when $d/a = k$ is an exact integer (order $\\pm k$ is extinguished!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diffraction", "PYQ"]
        }
      ),
      fc(
        "Rayleigh Criterion & Resolving Power",
        "Resolving Power",
        "State Rayleigh's resolution criterion and the exact limit of resolution & resolving power for a telescope and a microscope.",
        "Rayleigh criterion: two point objects are just resolved when the central diffraction maximum of one falls on the FIRST diffraction minimum of the other. Telescope (aperture $D$): $\\Delta\\theta = \\frac{1.22\\lambda}{D}$, $RP = \\frac{1}{\\Delta\\theta} = \\frac{D}{1.22\\lambda}$. Microscope (medium index $\\mu$, half-cone angle $\\theta$): $d_{\\min} = \\frac{1.22\\lambda}{2\\mu\\sin\\theta}$ (NCERT often writes $\\frac{\\lambda}{2\\mu\\sin\\theta}$), $RP = \\frac{2\\mu\\sin\\theta}{\\lambda}$.",
        [
          "Why oil-immersion microscopes use cedar oil ($\\mu \\approx 1.5$): higher $\\mu$ shrinks $\\lambda$ inside the medium, increasing numerical aperture $\\mu\\sin\\theta$ and resolving power!",
          "To improve telescope resolving power: increase objective diameter $D$ or use shorter wavelength $\\lambda$ (focal length $f_o$ does NOT enter $RP$!).",
          "Electron microscopes achieve $1000\\times$ higher resolving power because de Broglie $\\lambda_e \\ll \\lambda_{\\text{light}}$."
        ],
        {
          formulas: [f("Telescope RP", "RP_{\\text{tel}} = \\frac{D}{1.22\\lambda}"), f("Microscope RP", "RP_{\\text{mic}} = \\frac{2\\mu\\sin\\theta}{\\lambda}")],
          trap: "Confusing magnifying power ($f_o/f_e$) with resolving power ($D / (1.22\\lambda)$) of a telescope!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Resolving Power", "NCERT"]
        }
      ),
      fc(
        "Polarization & Malus's Law",
        "Polarization",
        "What does polarization prove about light, and how does intensity transform through a stack of Polaroids?",
        "Polarization proves light is a TRANSVERSE wave (longitudinal sound waves CANNOT be polarized!). Unpolarized light ($I_0$) passing through the FIRST polarizer drops strictly to $I_1 = \\frac{I_0}{2}$ (independent of its orientation!). Each subsequent polarizer at angle $\\theta$ to the previous pass-axis obeys Malus's Law: $I = I_{\\text{in}}\\cos^2\\theta$.",
        [
          "Two crossed polaroids ($90^\\circ$ apart) transmit ZERO light; inserting a 3rd polaroid at angle $\\theta$ between them yields $I = \\frac{I_0}{2}\\cos^2\\theta\\sin^2\\theta = \\frac{I_0}{8}\\sin^2(2\\theta)$ — peaking at $I_{\\max} = \\frac{I_0}{8}$ when $\\theta = 45^\\circ$!",
          "For $N$ polaroids where each subsequent axis rotates by equal angle $\\theta$ from the first: $I_{\\text{out}} = \\frac{I_0}{2}(\\cos^2\\theta)^{N - 1}$.",
          "Watch carefully whether the problem gives UNPOLARIZED $I_0$ (first filter cuts to $I_0/2$) or ALREADY PLANE-POLARIZED $I_0$ (apply $\\cos^2\\theta$ directly!)."
        ],
        {
          formulas: [f("First Polarizer (Unpolarized)", "I_1 = \\frac{I_0}{2}"), f("Malus's Law", "I = I_{\\text{in}}\\cos^2\\theta"), f("3rd Polarizer Between Crossed", "I = \\frac{I_0}{8}\\sin^2(2\\theta)")],
          trap: "Forgetting the initial factor of $\\frac{1}{2}$ when unpolarized light enters the first Polaroid!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polarization", "High-Yield"]
        }
      ),
      fc(
        "Brewster's Law & Polarization by Reflection",
        "Polarization",
        "State Brewster's Law, the angle between reflected and refracted rays, and the polarization state of both rays at $i = i_p$.",
        "At polarizing (Brewster) angle $i_p$: $\\tan i_p = \\frac{n_2}{n_1} = \\mu$, and the reflected & refracted rays are strictly PERPENDICULAR ($i_p + r = 90^\\circ$). The reflected ray is $100\\%$ plane-polarized (electric field strictly PERPENDICULAR to the plane of incidence / parallel to surface!), while the refracted ray is only PARTIALLY polarized!",
        [
          "Check glass ($\\mu = 1.5$): $i_p = \\tan^{-1}(1.5) \\approx 56.3^\\circ$ (for $\\mu = \\sqrt{3}$: $i_p = 60^\\circ$, $r = 30^\\circ$).",
          "Link between Brewster's angle $i_p$ and critical angle $i_c$ for the same pair of media: $\\tan i_p = \\frac{1}{\\sin i_c}$!",
          "Polarization by scattering (Rayleigh scattering, $I \\propto 1/\\lambda^4$): sunlight scattered at $90^\\circ$ to the incident sunbeam is plane-polarized."
        ],
        {
          formulas: [f("Brewster's Law", "\\tan i_p = \\frac{n_2}{n_1}"), f("Orthogonality", "i_p + r = 90^\\circ"), f("Brewster-Critical Link", "\\tan i_p = \\frac{1}{\\sin i_c}")],
          trap: "Saying BOTH the reflected and refracted rays are completely plane-polarized at Brewster's angle — ONLY the reflected ray is $100\\%$ polarized; the refracted ray is partially polarized!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polarization", "Trap"]
        }
      )
    ],
    notes: [
      note(
        "Huygens' Principle, Coherence & Interference",
        [
          "Wavefronts are perpendicular to rays; optical Doppler shift depends only on relative radial speed ($\\frac{\\Delta f}{f} = -\\frac{\\Delta\\lambda}{\\lambda} = \\pm\\frac{v}{c}$ for $v \\ll c$; exact $\\sqrt{\\frac{1+v/c}{1-v/c}}$).",
          "Coherent interference: $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; equal slits $I = 4I_0\\cos^2(\\phi/2)$, average $I_{\\text{avg}} = I_1 + I_2 = 2I_0$.",
          "Slit width $w \\propto I \\propto A^2$; $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2$; visibility $V = \\frac{I_{\\max} - I_{\\min}}{I_{\\max} + I_{\\min}}$.",
          "Two independent light sources are incoherent and yield uniform intensity $I_1 + I_2$ without sustained fringes."
        ],
        {
          highYield: true,
          values: [v("Slit Width Scaling", "w proportional to I (and A^2)"), v("Equal-Slit Avg I", "2 I_0 = I_max / 2")],
          formulas: [f("Intensity", "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi"), f("Optical Doppler", "\\frac{\\Delta\\lambda}{\\lambda} = \\frac{v_{\\text{recede}}}{c}")]
        }
      ),
      note(
        "YDSE & All Standard Variations",
        [
          "Exact path difference $\\Delta x = d\\sin\\theta \\approx dy/D$; fringe width $\\beta = \\frac{\\lambda D}{d}$, angular width $\\theta_w = \\frac{\\lambda}{d}$.",
          "Liquid immersion ($\\mu$): $\\beta' = \\beta/\\mu$. Thin slab ($t, \\mu$) on one slit: $\\beta$ unchanged, pattern shifts toward slab by $\\Delta y = \\frac{D}{d}(\\mu - 1)t = \\frac{\\beta}{\\lambda}(\\mu - 1)t$, crossing $N = \\frac{(\\mu - 1)t}{\\lambda}$ fringes.",
          "White light: white central max, violet closest; missing wavelengths opposite slit ($y = d/2$): $\\lambda = \\frac{d^2}{(2n - 1)D}$.",
          "Two wavelengths coincide at $n_1\\lambda_1 = n_2\\lambda_2$; oblique incidence ($\\alpha$) gives $\\Delta x = d(\\sin\\alpha + \\sin\\theta)$.",
          "Thin film in air (1 dense reflection $\\pi$-jump): bright reflected $2\\mu t\\cos r = (2n - 1)\\frac{\\lambda}{2}$; anti-reflective coat on glass ($1 < \\mu < \\mu_g$): $t_{\\min} = \\frac{\\lambda}{4\\mu}$."
        ],
        {
          highYield: true,
          values: [v("Slab Shift Direction", "Toward the slit with the slab"), v("Soap Film at t -> 0", "Appears DARK in reflection")],
          formulas: [f("Fringe Width", "\\beta = \\frac{\\lambda D}{d}"), f("Slab Shift", "\\Delta y = \\frac{D}{d}(\\mu - 1)t")]
        }
      ),
      note(
        "Single-Slit Diffraction & Resolving Power",
        [
          "Single slit (width $a$): minima $a\\sin\\theta = n\\lambda$ ($n = 1,2,\\dots$); secondary maxima $a\\sin\\theta \\approx (2n+1)\\frac{\\lambda}{2}$; central max full width $W_0 = \\frac{2\\lambda D}{a}$ ($2\\times$ secondary width).",
          "Finite-slit YDSE missing orders: $\\frac{m}{n} = \\frac{d}{a}$ (if $d/a = k$ integer, $2k - 1$ interference maxima fit inside central diffraction peak).",
          "Fresnel distance $Z_F = a^2/\\lambda$ marks the boundary of ray optics.",
          "Resolving power: telescope $RP = \\frac{D}{1.22\\lambda}$; microscope $RP = \\frac{2\\mu\\sin\\theta}{\\lambda}$ (boosted by shorter $\\lambda$ or oil immersion $\\mu$)."
        ],
        {
          highYield: true,
          values: [v("Central vs Secondary Width", "2 : 1"), v("Missing Order Ratio", "m / n = d / a")],
          formulas: [f("Central Width", "W_0 = \\frac{2\\lambda D}{a}"), f("Telescope RP", "RP = \\frac{D}{1.22\\lambda}")]
        }
      ),
      note(
        "Polarization: Malus's Law & Brewster's Law",
        [
          "Polarization is unique to TRANSVERSE waves (light yes, sound no).",
          "Unpolarized $I_0 \\xrightarrow{\\text{1st polarizer}} I_0/2$; subsequent polarizers follow Malus's Law $I = I_{\\text{in}}\\cos^2\\theta$.",
          "Third polarizer at angle $\\theta$ between two crossed polaroids transmits $I = \\frac{I_0}{8}\\sin^2(2\\theta)$ (peaks at $I_0/8$ for $\\theta = 45^\\circ$).",
          "Brewster's Law: $\\tan i_p = n_2/n_1 = \\mu$, $i_p + r = 90^\\circ$, $\\tan i_p = 1/\\sin i_c$; reflected ray is $100\\%$ polarized perpendicular to plane of incidence, refracted ray is partially polarized."
        ],
        {
          highYield: true,
          values: [v("3rd Polaroid Max (Crossed)", "I_0 / 8 at 45 deg"), v("At Brewster Angle", "Reflected 100% polarized; Refracted partially")],
          formulas: [f("Malus's Law", "I = I_{\\text{in}}\\cos^2\\theta"), f("Brewster's Law", "\\tan i_p = \\mu,\\quad i_p + r = 90^\\circ")]
        }
      )
    ],
    mindMap: [
      branch("Interference & YDSE", "Coherence, fringe width & shifts", [
        ["Intensity & Width", "I = 4 I0 cos^2(phi/2); w ~ I ~ A^2", "\\beta = \\frac{\\lambda D}{d}", true],
        ["Slab & Liquid", "Liquid: beta/mu; slab shifts toward slab by (D/d)(mu-1)t", "\\Delta y = \\frac{D}{d}(\\mu - 1)t", true],
        ["Thin Films", "Count dense reflections (1 => flipped condition)", "t_{\\min} = \\frac{\\lambda}{4\\mu}", true]
      ]),
      branch("Diffraction & Resolution", "Single slit, missing orders & Rayleigh", [
        ["Single Slit", "Minima a sin(theta) = n lambda; central W0 = 2 lambda D/a", "W_0 = \\frac{2\\lambda D}{a}", true],
        ["Missing Orders", "m/n = d/a; 2k - 1 maxima in central peak", "\\frac{m}{n} = \\frac{d}{a}", true],
        ["Resolving Power", "Telescope D/(1.22 lambda); Microscope 2 mu sin(theta)/lambda", "RP_{\\text{tel}} = \\frac{D}{1.22\\lambda}", true]
      ]),
      branch("Polarization", "Transverse proof, Malus & Brewster", [
        ["Malus's Law", "1st polarizer -> I0/2; crossed + 45 deg -> I0/8", "I = I_{\\text{in}}\\cos^2\\theta", true],
        ["Brewster's Law", "tan(i_p) = mu; i_p + r = 90 deg; reflected 100% pol", "\\tan i_p = \\mu", true]
      ])
    ]
  },

  {
    slug: "dual-nature-of-radiation-and-matter",
    overview: "Photon energy/momentum/flux, photoelectric effect laws & Einstein's equation, stopping potential graphs, radiation pressure from photons, de Broglie wavelength shortcuts for particles & gases, and Davisson-Germer diffraction.",
    flashcards: [
      fc(
        "Photon Energy, Momentum & Number Flux",
        "Photon Properties",
        "Write photon energy (with the $1240$ shortcut), momentum $p$, rest mass, and photon emission rate from a source of power $P$.",
        "$E = hf = \\frac{hc}{\\lambda}$ with $hc \\approx 1240\\,\\text{eV}\\cdot\\text{nm} = 12400\\,\\text{eV}\\cdot\\text{\\AA}$ ($1242$ exact); $p = \\frac{E}{c} = \\frac{h}{\\lambda}$; rest mass $m_0 = 0$ (moving effective mass $m = \\frac{E}{c^2} = \\frac{h}{c\\lambda}$). Photon rate $n = \\frac{P}{E} = \\frac{P\\lambda}{hc}$ (per sec).",
        [
          "Photons are electrically neutral (never deflected by $\\vec{E}$ or $\\vec{B}$), always travel at speed $c$ in vacuum, and in photon-particle collisions total energy and momentum are conserved (photon count is NOT conserved — photons can be absorbed/created!).",
          "For fixed beam power $P$ (or intensity $I$): RED light (longer $\\lambda$, smaller energy per photon) contains MORE photons per second than VIOLET light ($n \\propto \\lambda$)! ",
          "Quantum efficiency $\\eta$: if only fraction $\\eta$ of incident photons eject electrons, saturation photocurrent is $i_s = \\eta e n = \\eta e\\frac{P\\lambda}{hc}$."
        ],
        {
          formulas: [f("Photon Energy Shortcut", "E\\,(\\text{eV}) = \\frac{1240}{\\lambda\\,(\\text{nm})} = \\frac{12400}{\\lambda\\,(\\text{\\AA})}"), f("Photon Rate", "n = \\frac{P\\lambda}{hc}"), f("Photon Momentum", "p = \\frac{h}{\\lambda} = \\frac{E}{c}")],
          trap: "Assuming violet light of the same intensity $I$ has more photons per second than red light — higher energy per photon means FEWER photons for the same total power!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Photons", "Shortcut"]
        }
      ),
      fc(
        "Photoelectric Effect: Experimental Laws",
        "Photoelectric Effect",
        "Summarize how frequency $f$ and intensity $I$ independently control emission, $K_{\\max}$ / $V_0$, and photocurrent $i$.",
        "1) Emission occurs ONLY if $f \\ge f_0$ ($\\lambda \\le \\lambda_0$), instantaneously ($< 10^{-9}\\,\\text{s}$) regardless of how weak $I$ is. 2) $K_{\\max}$ and stopping potential $V_0$ depend LINEARLY on frequency $f$ and are COMPLETELY INDEPENDENT of intensity $I$! 3) For $f > f_0$, saturation photocurrent $i_s \\propto I$ (at fixed $f$).",
        [
          "Why classical wave theory failed: wave theory predicted (i) any frequency could eject electrons at high intensity, (ii) $K_{\\max}$ should grow with intensity, and (iii) huge time delay at low intensity — ALL three contradicted experiment!",
          "Watch the subtle trap: if POWER $P$ is kept constant while frequency $f$ INCREASES, photon count $n = P/(hf)$ DECREASES, so saturation current $i_s$ DECREASES!",
          "Emitted photoelectrons have kinetic energies ranging continuously from $0$ all the way up to $K_{\\max}$ (only surface electrons escape with $K_{\\max}$)."
        ],
        {
          formulas: [f("Threshold Wavelength", "\\lambda_0 = \\frac{hc}{\\phi_0}"), f("Saturation Current", "i_s = \\eta e \\frac{P}{hf}")],
          trap: "Saying saturation current stays constant when frequency increases at constant intensity — at constant $I$, higher $f$ means FEWER photons per second, so $i_s$ DROPS!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Photoelectric", "Trap"]
        }
      ),
      fc(
        "Einstein's Photoelectric Equation & Graphs",
        "Photoelectric Effect",
        "Write Einstein's photoelectric equation and state the exact slopes and intercepts of the $K_{\\max}$-$f$ and $V_0$-$f$ graphs.",
        "$K_{\\max} = eV_0 = hf - \\phi_0 = h(f - f_0) = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$. On $K_{\\max}$ vs $f$: slope $= h$, $y$-intercept $= -\\phi_0$, $x$-intercept $= f_0$. On $V_0$ vs $f$: slope $= \\frac{h}{e}$ (UNIVERSAL, identical parallel lines for ALL metals!), $y$-intercept $= -\\frac{\\phi_0}{e}$, $x$-intercept $= f_0$.",
        [
          "On $V_0$ vs $\\frac{1}{\\lambda}$ graph: slope $= \\frac{hc}{e}$ (universal!), $x$-intercept $= \\frac{1}{\\lambda_0}$.",
          "If frequency $f$ is doubled ($f \\to 2f$), $K_{\\max}' = 2hf - \\phi_0 = 2(hf - \\phi_0) + \\phi_0 = 2K_{\\max} + \\phi_0 > 2K_{\\max}$ — stopping potential MORE THAN DOUBLES!",
          "Work function $\\phi_0$ depends ONLY on the metal & surface cleanliness (lowest for Cesium $\\approx 2.14\\,\\text{eV}$; highest for Platinum $\\approx 5.65\\,\\text{eV}$)."
        ],
        {
          formulas: [f("Einstein's Equation", "K_{\\max} = eV_0 = hf - \\phi_0"), f("Graph Slopes", "\\frac{dK_{\\max}}{df} = h,\\quad \\frac{dV_0}{df} = \\frac{h}{e}")],
          trap: "Thinking doubling $f$ simply doubles $K_{\\max}$ or $V_0$ — because of $-\\phi_0$, doubling $f$ ALWAYS MORE THAN DOUBLES $K_{\\max}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Photoelectric", "High-Yield"]
        }
      ),
      fc(
        "Photoelectric Effect on an Isolated Metal Sphere",
        "Photoelectric Applications",
        "An isolated neutral metal sphere (radius $R$, work function $\\phi_0$) is irradiated with light of wavelength $\\lambda < \\lambda_0$. Find its max potential $V_{\\max}$ and max emitted electrons $N$.",
        "As electrons leave, the sphere charges positively until its surface potential $V$ equals the stopping potential $V_0 = \\frac{1}{e}\\left(\\frac{hc}{\\lambda} - \\phi_0\\right)$ — then emission STOPS! Max charge $Q = CV_{\\max} = 4\\pi\\epsilon_0 R V_0$, so $N = \\frac{4\\pi\\epsilon_0 R V_0}{e}$.",
        [
          "Physical reason: an electron leaving with max KE $K_{\\max}$ gets pulled back by the positive sphere once $eV_{\\text{sphere}} = K_{\\max}$.",
          "If the sphere is initially at negative potential $-V_i$, it loses electrons until reaching $+V_0$, so total charge lost is $4\\pi\\epsilon_0 R(V_0 + V_i)$.",
          "Maximum speed of emitted photoelectrons: $v_{\\max} = \\sqrt{\\frac{2K_{\\max}}{m_e}} = \\sqrt{\\frac{2eV_0}{m_e}}$."
        ],
        {
          formulas: [f("Max Sphere Potential", "V_{\\max} = V_0 = \\frac{1}{e}\\left(\\frac{hc}{\\lambda} - \\phi_0\\right)"), f("Electrons Emitted", "N = \\frac{4\\pi\\epsilon_0 R V_0}{e}")],
          trap: "Forgetting that an isolated sphere stops emitting once its own positive potential builds up to $V_0$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Photoelectric", "JEE Main"]
        }
      ),
      fc(
        "Photon Radiation Force & Recoil",
        "Photon Momentum",
        "Write the radiation force on an absorbing/reflecting surface from beam power $P$, and the recoil KE of an emitting atom (mass $M$).",
        "Normal beam power $P$: absorbing $F = \\frac{P}{c}$, reflecting $F = \\frac{2P}{c}$, reflectivity $R$ at angle $\\theta$ to normal: $F = \\frac{(1 + R)P\\cos\\theta}{c}$ (watch: beam power $P = I A_{\\perp}$, so $F$ has $\\cos\\theta$ once, whereas fixed surface area $A$ has $P_{\\text{hit}} = IA\\cos\\theta$, giving $P_{\\text{rad}} = \\frac{(1+R)I\\cos^2\\theta}{c}$!). Recoil of atom emitting photon $E$: $p_{\\text{atom}} = \\frac{E}{c} \\implies K_{\\text{recoil}} = \\frac{E^2}{2Mc^2}$.",
        [
          "Check the power vs intensity oblique angle trap carefully! If a laser beam of fixed POWER $P$ hits a mirror at angle $\\theta$ to normal, ALL photons of power $P$ hit it $\\implies F = \\frac{2P\\cos\\theta}{c}$. If a broad plane wave of fixed INTENSITY $I$ hits a mirror of area $A$, intercepted power is $IA\\cos\\theta \\implies F = \\frac{2IA\\cos^2\\theta}{c}$!",
          "For an atom at rest undergoing transition $\\Delta E$: actual photon energy $E = \\Delta E - K_{\\text{recoil}} \\approx \\Delta E - \\frac{(\\Delta E)^2}{2Mc^2}$."
        ],
        {
          formulas: [f("Fixed Laser Power P", "F = \\frac{(1 + R)P\\cos\\theta}{c}"), f("Atom Recoil KE", "K_{\\text{recoil}} = \\frac{E^2}{2Mc^2}")],
          trap: "Mixing up $\\cos\\theta$ (fixed narrow beam power $P$) with $\\cos^2\\theta$ (broad uniform intensity $I$ on plate of area $A$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Photons", "Trap"]
        }
      ),
      fc(
        "de Broglie Wavelength: General & Particle Shortcuts",
        "de Broglie Matter Waves",
        "Write de Broglie's wavelength formulas and exact numerical $\\text{\\AA}$ shortcuts for electron, proton, $\\alpha$-particle, and thermal neutron.",
        "$\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$. Accelerated through $V$ volts: Electron $\\lambda_e = \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$ ($\\approx \\sqrt{\\frac{150}{V}}\\,\\text{\\AA}$); Proton $\\lambda_p = \\frac{0.286}{\\sqrt{V}}\\,\\text{\\AA}$; $\\alpha$-particle $\\lambda_\\alpha = \\frac{0.101}{\\sqrt{V}}\\,\\text{\\AA}$. Thermal neutron ($K = \\frac{3}{2}k_B T$): $\\lambda = \\frac{h}{\\sqrt{3mk_B T}} \\approx \\frac{30.8}{\\sqrt{T}}\\,\\text{\\AA}$ (or $\\frac{h}{\\sqrt{2mk_B T}}$ if using $K = k_B T$, check wording!).",
        [
          "Same accelerating voltage $V$ ($\\lambda \\propto \\frac{1}{\\sqrt{mq}}$): $\\lambda_p : \\lambda_d : \\lambda_\\alpha = 1 : \\frac{1}{\\sqrt{2}} : \\frac{1}{2\\sqrt{2}} = 2\\sqrt{2} : 2 : 1$!",
          "Same kinetic energy $K$ ($\\lambda \\propto \\frac{1}{\\sqrt{m}}$): $\\lambda_p : \\lambda_d : \\lambda_\\alpha = 2 : \\sqrt{2} : 1$.",
          "de Broglie wavelength is strictly INDEPENDENT of the particle's charge when expressed in terms of $p, v,$ or $K$ — uncharged neutrons have matter waves too!"
        ],
        {
          formulas: [f("General de Broglie", "\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}"), f("Electron Shortcut", "\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}"), f("Thermal Gas Molecule", "\\lambda = \\frac{h}{\\sqrt{3mk_B T}}")],
          trap: "Using $\\lambda_e = 12.27/\\sqrt{V}\\,\\text{\\AA}$ for a proton or forgetting that $q_\\alpha = 2e$ and $m_\\alpha = 4m_p$ gives $\\sqrt{m_\\alpha q_\\alpha} = 2\\sqrt{2}\\sqrt{m_p e}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["de Broglie", "High-Yield"]
        }
      ),
      fc(
        "Electron vs Photon: Same Energy vs Same Wavelength",
        "Matter Waves vs Photons",
        "Compare (1) momentum when a photon and an electron have the SAME wavelength $\\lambda$, and (2) wavelength when they have the SAME energy $E$.",
        "(1) Same wavelength $\\lambda$: BOTH have the EXACT SAME momentum $p = \\frac{h}{\\lambda}$! However, $E_{\\text{photon}} = \\frac{hc}{\\lambda} \\gg K_{\\text{electron}} = \\frac{h^2}{2m_e\\lambda^2}$ (ratio $\\frac{E_{\\text{ph}}}{K_e} = \\frac{2c}{v_e} \\gg 1$!). (2) Same energy $E = K$: $\\frac{\\lambda_{\\text{ph}}}{\\lambda_e} = \\frac{hc/E}{h/\\sqrt{2m_e E}} = c\\sqrt{\\frac{2m_e}{E}} = \\sqrt{\\frac{2m_e c^2}{E}}$ (for $E \\ll m_e c^2$, $\\lambda_{\\text{ph}} \\gg \\lambda_e$!).",
        [
          "Remember $m_e c^2 \\approx 0.511\\,\\text{MeV} = 5.11\\times 10^5\\,\\text{eV}$ — super handy for $\\frac{\\lambda_{\\text{ph}}}{\\lambda_e} = \\sqrt{\\frac{2m_e c^2}{E}}$!",
          "For a photoelectron ejected by photon $\\lambda_{\\text{ph}}$ with threshold $\\lambda_0$: minimum electron de Broglie wavelength is $\\lambda_{e,\\min} = \\frac{h}{\\sqrt{2m_e K_{\\max}}}$.",
          "When a stationary body splits into two fragments ($m_1, m_2$), both fragments have EQUAL and opposite momenta ($p_1 = p_2$), so they ALWAYS have the EXACT SAME de Broglie wavelength ($\\lambda_1 = \\lambda_2$)!"
        ],
        {
          formulas: [f("Same Energy Ratio", "\\frac{\\lambda_{\\text{ph}}}{\\lambda_e} = \\sqrt{\\frac{2m_e c^2}{E}}"), f("Same Wavelength Ratio", "\\frac{E_{\\text{ph}}}{K_e} = \\frac{2c}{v_e}")],
          trap: "Assuming a photon and an electron with the same energy have the same de Broglie wavelength — an electron has much larger momentum ($\\sqrt{2mE} \\gg E/c$), so its wavelength is MUCH SHORTER!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["de Broglie", "PYQ"]
        }
      ),
      fc(
        "de Broglie Wavelength in Electric, Magnetic & Gravitational Fields",
        "Matter Waves",
        "How does $\\lambda(t)$ evolve when a particle moves in (a) uniform $\\vec{B}$ only, (b) uniform $\\vec{E}$ parallel to $\\vec{v}_0$, or (c) uniform $\\vec{E}$ perpendicular to $\\vec{v}_0$?",
        "(a) Uniform $\\vec{B}$ only: speed is constant $\\implies \\lambda = \\text{CONSTANT}$! (b) $\\vec{E} \\parallel \\vec{v}_0$: $v = v_0 + \\frac{qE}{m}t \\implies \\lambda(t) = \\frac{\\lambda_0}{1 + \\frac{qEt}{mv_0}}$. (c) $\\vec{E} \\perp \\vec{v}_0$: $v = \\sqrt{v_0^2 + (qEt/m)^2} \\implies \\lambda(t) = \\frac{\\lambda_0}{\\sqrt{1 + \\left(\\frac{qEt}{mv_0}\\right)^2}}$.",
        [
          "Rate of change of $\\lambda$ under force $F$ along velocity: $\\frac{d\\lambda}{dt} = -\\frac{h}{p^2}\\frac{dp}{dt} = -\\frac{hF}{p^2} = -\\frac{\\lambda^2 F}{h}$.",
          "For a particle dropped from rest under gravity ($v = gt$): $\\lambda(t) = \\frac{h}{mgt} \\propto \\frac{1}{t}$, and at fallen height $y$: $\\lambda(y) = \\frac{h}{m\\sqrt{2gy}} \\propto y^{-1/2}$.",
          "For an electron in the $n^{\\text{th}}$ Bohr orbit: $2\\pi r_n = n\\lambda_n$ (standing matter wave!), so $\\lambda_n = n\\lambda_1$."
        ],
        {
          formulas: [f("E Parallel to v0", "\\lambda(t) = \\frac{\\lambda_0}{1 + \\frac{qEt}{mv_0}}"), f("E Perpendicular to v0", "\\lambda(t) = \\frac{\\lambda_0}{\\sqrt{1 + \\left(\\frac{qEt}{mv_0}\\right)^2}}"), f("Bohr Quantization", "2\\pi r_n = n\\lambda_n")],
          trap: "Forgetting that a pure magnetic field does zero work, so $\\lambda$ of a particle circling in $\\vec{B}$ NEVER changes!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["de Broglie", "JEE Main"]
        }
      ),
      fc(
        "Davisson-Germer Experiment & Bragg Diffraction",
        "Matter Wave Verification",
        "State the setup, key numbers, and diffraction condition of the Davisson-Germer experiment.",
        "Verified the WAVE nature of electrons via diffraction off a Nickel crystal ($D = 2.15\\,\\text{\\AA}$, atomic plane spacing $d = 0.91\\,\\text{\\AA}$). Sharp intensity peak occurred at accelerating voltage $V = 54\\,\\text{V}$ and scattering angle $\\phi = 50^\\circ$ (glancing angle $\\theta = \\frac{180^\\circ - \\phi}{2} = 65^\\circ$): Bragg's law $2d\\sin\\theta = n\\lambda$ (or $D\\sin\\phi = n\\lambda$) gave $\\lambda = 1.65\\,\\text{\\AA}$, matching de Broglie's $\\frac{12.27}{\\sqrt{54}} = 1.67\\,\\text{\\AA}$!",
        [
          "Memorize the 3 NCERT Davisson-Germer anchor numbers: Nickel crystal, $V = 54\\,\\text{V}$, scattering angle $\\phi = 50^\\circ$ ($\\lambda \\approx 1.67\\,\\text{\\AA}$).",
          "Relation between scattering angle $\\phi$ (angle between incident & diffracted beams) and Bragg glancing angle $\\theta$: $\\theta = 90^\\circ - \\frac{\\phi}{2}$.",
          "G.P. Thomson independently confirmed electron diffraction through thin metal foils."
        ],
        {
          formulas: [f("Bragg's Law", "2d\\sin\\theta = n\\lambda"), f("Surface Grating Form", "D\\sin\\phi = n\\lambda")],
          trap: "Plugging scattering angle $\\phi = 50^\\circ$ directly into $2d\\sin\\theta = n\\lambda$ instead of glancing angle $\\theta = 65^\\circ$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Experiment"]
        }
      ),
      fc(
        "Relativistic de Broglie & Heisenberg Uncertainty",
        "Modern Physics Links",
        "Write the relativistic de Broglie wavelength for a fast particle ($K \\sim m_0 c^2$) and Heisenberg's uncertainty principles.",
        "Relativistic: $p = \\frac{1}{c}\\sqrt{K^2 + 2K m_0 c^2} \\implies \\lambda = \\frac{hc}{\\sqrt{K(K + 2m_0 c^2)}}$. Heisenberg uncertainty: $\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2} = \\frac{h}{4\\pi}$ and $\\Delta E \\cdot \\Delta t \\ge \\frac{\\hbar}{2}$.",
        [
          "Check low-energy limit ($K \\ll m_0 c^2$): $\\sqrt{2K m_0 c^2}$ cancels $c$ to recover classical $\\lambda = \\frac{h}{\\sqrt{2m_0 K}}$!",
          "Check ultra-relativistic limit ($K \\gg m_0 c^2$): $\\lambda \\approx \\frac{hc}{K}$ (photon-like!).",
          "Uncertainty principle explains why an electron cannot be permanently confined inside a nucleus ($\\Delta x \\sim 10^{-14}\\,\\text{m}$ would force $K \\sim 20\\,\\text{MeV}$, far above observed $\\beta$-decay energies!)."
        ],
        {
          formulas: [f("Relativistic de Broglie", "\\lambda = \\frac{hc}{\\sqrt{K(K + 2m_0 c^2)}}"), f("Heisenberg", "\\Delta x\\,\\Delta p \\ge \\frac{h}{4\\pi}")],
          trap: "Using classical $\\lambda = \\frac{h}{\\sqrt{2m_0 K}}$ for a $1\\,\\text{MeV}$ electron (since $m_0 c^2 = 0.511\\,\\text{MeV}$, relativistic correction is huge!).",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Relativity", "JEE Adv"]
        }
      ),
      fc(
        "Photoelectric Cutoff & Two-Wavelength Problems",
        "Photoelectric Problem Solving",
        "When wavelengths $\\lambda_1$ and $\\lambda_2$ give stopping potentials $V_1$ and $V_2$ on the same metal, how do you instantly find $h/e$ and $\\phi_0$?",
        "Subtract the two Einstein equations to eliminate $\\phi_0$: $e(V_1 - V_2) = hc\\left(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2}\\right)$. To eliminate $hc$ and find $\\phi_0$ when $V_1 / V_2 = k$ is known: $e(V_1 - kV_2) = 0$ gives $\\phi_0 = \\frac{hc(\\lambda_2 - k\\lambda_1)}{\\lambda_1\\lambda_2(1 - k)}$!",
        [
          "Check: if $\\lambda_1$ gives $K_1$ and $\\lambda_2$ gives $K_2$, work function is $\\phi_0 = \\frac{K_1\\lambda_1 - K_2\\lambda_2}{\\lambda_2 - \\lambda_1}$ (or simply plug $\\frac{1240}{\\lambda(\\text{nm})}$ in $\\text{eV}$ directly!).",
          "When maximum electron speeds $v_1, v_2$ are given for $f_1, f_2$: $\\frac{1}{2}m(v_2^2 - v_1^2) = h(f_2 - f_1)$.",
          "If a metal is illuminated by TWO wavelengths simultaneously, stopping potential $V_0$ is determined STRICTLY by the SHORTER wavelength (higher energy photon)!"
        ],
        {
          formulas: [f("Two-Wavelength Diff", "e(V_1 - V_2) = hc\\left(\\frac{1}{\\lambda_1} - \\frac{1}{\\lambda_2}\\right)")],
          trap: "Averaging the two wavelengths when bichromatic light hits a photocathode — stopping potential is governed SOLELY by the shorter $\\lambda$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Photoelectric", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Photons & Radiation Force",
        [
          "Photon energy $E = hf = \\frac{hc}{\\lambda} \\approx \\frac{1240}{\\lambda(\\text{nm})}\\,\\text{eV}$; momentum $p = \\frac{E}{c} = \\frac{h}{\\lambda}$; rest mass $= 0$.",
          "Photon flux rate from source of power $P$: $n = \\frac{P\\lambda}{hc}$ (for fixed $P$, red light emits MORE photons/sec than violet!).",
          "Normal radiation force from beam power $P$: absorbing $F = P/c$, reflecting $F = 2P/c$; oblique narrow beam power $P$: $F = \\frac{(1+R)P\\cos\\theta}{c}$ (broad intensity $I$ on area $A$: $\\frac{(1+R)IA\\cos^2\\theta}{c}$).",
          "Recoil KE of stationary atom ($M$) emitting photon $E$: $K_{\\text{recoil}} = \\frac{E^2}{2Mc^2}$."
        ],
        {
          highYield: true,
          values: [v("hc Shortcut", "1240 eV nm = 12400 eV Angstrom"), v("Photon Rest Mass", "0")],
          formulas: [f("Energy", "E\\,(\\text{eV}) = \\frac{1240}{\\lambda\\,(\\text{nm})}"), f("Photon Rate", "n = \\frac{P\\lambda}{hc}")]
        }
      ),
      note(
        "Photoelectric Effect & Einstein's Equation",
        [
          "Instantaneous emission ($< 10^{-9}\\,\\text{s}$) strictly for $f \\ge f_0$ ($\\lambda \\le \\lambda_0 = hc/\\phi_0$).",
          "Einstein's equation: $K_{\\max} = eV_0 = hf - \\phi_0 = hc\\left(\\frac{1}{\\lambda} - \\frac{1}{\\lambda_0}\\right)$.",
          "$V_0$ and $K_{\\max}$ depend ONLY on $f$ and $\\phi_0$ (independent of intensity $I$); saturation current $i_s \\propto I$ (at fixed $f$).",
          "Graph of $V_0$ vs $f$: universal slope $h/e$ (same for all metals!), $y$-intercept $-\\phi_0/e$, $x$-intercept $f_0$.",
          "Doubling $f$ MORE than doubles $K_{\\max}$; bichromatic illumination stopping potential is fixed purely by the SHORTER wavelength; isolated metal sphere charges up to $V_{\\max} = V_0$."
        ],
        {
          highYield: true,
          values: [v("Slope of V_0 vs f", "h / e (universal for all metals)"), v("Lowest Work Function", "Cesium (~2.14 eV)")],
          formulas: [f("Einstein", "eV_0 = hf - \\phi_0"), f("Isolated Sphere N", "N = \\frac{4\\pi\\epsilon_0 R V_0}{e}")]
        }
      ),
      note(
        "de Broglie Matter Waves & Particle Comparisons",
        [
          "$\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}$; electron $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$, proton $\\frac{0.286}{\\sqrt{V}}\\,\\text{\\AA}$, $\\alpha$ $\\frac{0.101}{\\sqrt{V}}\\,\\text{\\AA}$.",
          "Thermal gas molecule/neutron ($K = \\frac{3}{2}k_B T$): $\\lambda = \\frac{h}{\\sqrt{3mk_B T}}$ (neutron $\\approx \\frac{30.8}{\\sqrt{T}}\\,\\text{\\AA}$).",
          "Same $\\lambda$: photon & electron have SAME momentum $p$, while $E_{\\text{ph}}/K_e = 2c/v_e \\gg 1$. Same energy $E$: $\\frac{\\lambda_{\\text{ph}}}{\\lambda_e} = \\sqrt{\\frac{2m_e c^2}{E}}$ ($m_e c^2 = 0.511\\,\\text{MeV}$).",
          "Pure $\\vec{B}$ keeps $\\lambda$ constant; $\\vec{E} \\parallel \\vec{v}_0$ gives $\\frac{\\lambda_0}{1 + qEt/(mv_0)}$; $\\vec{E} \\perp \\vec{v}_0$ gives $\\frac{\\lambda_0}{\\sqrt{1 + (qEt/(mv_0))^2}}$."
        ],
        {
          highYield: true,
          values: [v("Electron Shortcut", "12.27 / sqrt(V) Angstrom"), v("Equal-V Ratio (p:d:alpha)", "2*sqrt(2) : 2 : 1")],
          formulas: [f("de Broglie", "\\lambda = \\frac{h}{\\sqrt{2mqV}}"), f("Photon/Electron (Same E)", "\\frac{\\lambda_{\\text{ph}}}{\\lambda_e} = \\sqrt{\\frac{2m_e c^2}{E}}")]
        }
      ),
      note(
        "Davisson-Germer & Relativistic Limits",
        [
          "Davisson-Germer confirmed electron wave nature using Nickel crystal at $V = 54\\,\\text{V}$, scattering angle $\\phi = 50^\\circ$ (Bragg glancing angle $\\theta = 65^\\circ$, $\\lambda \\approx 1.67\\,\\text{\\AA}$).",
          "Bragg's Law: $2d\\sin\\theta = n\\lambda$ (surface form $D\\sin\\phi = n\\lambda$).",
          "Relativistic de Broglie wavelength: $\\lambda = \\frac{hc}{\\sqrt{K(K + 2m_0 c^2)}}$.",
          "Heisenberg Uncertainty Principle: $\\Delta x\\,\\Delta p \\ge \\frac{h}{4\\pi}$ and $\\Delta E\\,\\Delta t \\ge \\frac{h}{4\\pi}$."
        ],
        {
          highYield: false,
          values: [v("Davisson-Germer Peak", "Ni crystal, 54 V, phi = 50 deg"), v("m_e c^2", "0.511 MeV")],
          formulas: [f("Bragg", "2d\\sin\\theta = n\\lambda"), f("Relativistic", "\\lambda = \\frac{hc}{\\sqrt{K(K + 2m_0 c^2)}}")]
        }
      )
    ],
    mindMap: [
      branch("Photons", "Energy, momentum & flux", [
        ["Energy & Rate", "E = 1240/lambda(nm) eV; red has more photons/W", "n = \\frac{P\\lambda}{hc}", true],
        ["Radiation Force", "Fixed P: (1+R)P cos(theta)/c; recoil E^2/(2Mc^2)", "F = \\frac{(1+R)P\\cos\\theta}{c}", true]
      ]),
      branch("Photoelectric Effect", "Einstein equation & graphs", [
        ["Einstein's Law", "f >= f_0; V_0 independent of I; i_s ~ I (fixed f)", "eV_0 = hf - \\phi_0", true],
        ["Universal Graph", "V_0 vs f has universal slope h/e; double f -> >2x K_max", "\\frac{dV_0}{df} = \\frac{h}{e}", true]
      ]),
      branch("de Broglie Matter Waves", "Particle shortcuts & verification", [
        ["Shortcuts", "e-: 12.27/sqrt(V) A; gas: h/sqrt(3mk_B T)", "\\lambda = \\frac{h}{\\sqrt{2mqV}}", true],
        ["Photon vs Electron", "Same E -> lambda_ph/lambda_e = sqrt(2 m_e c^2/E)", "\\frac{\\lambda_{\\text{ph}}}{\\lambda_e} = \\sqrt{\\frac{2m_e c^2}{E}}", true],
        ["Davisson-Germer", "Ni crystal, 54 V, phi = 50 deg, 2d sin(theta) = n lambda", "2d\\sin\\theta = n\\lambda", false]
      ])
    ]
  }
];

export default PACK;