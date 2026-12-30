import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "conic-sections",
    overview: "General conic identification, parabola standard forms/focal chords/tangents/normals/reflection, ellipse eccentricity/auxiliary circle/tangents/normals, hyperbola/conjugate/asymptotes, and rectangular hyperbola xy = c^2.",
    flashcards: [
      fc(
        "General 2nd-Degree Conic Identification",
        "Parabola Standard Forms & Focal Chords",
        "State the discriminant conditions identifying a circle, parabola, ellipse, hyperbola, and rectangular hyperbola from $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$.",
        "Compute **$\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$**. If $\\Delta = 0$: degenerate (pair of lines/point). If **$\\Delta \\ne 0$**: **Circle** ($a = b \\ne 0,\\; h = 0$); **Parabola** (**$h^2 = ab$**); **Ellipse** (**$h^2 < ab$**); **Hyperbola** (**$h^2 > ab$**); **Rectangular Hyperbola** ($h^2 > ab$ AND **$a + b = 0$**).",
        [
          "Focus-directrix definition ($PS = e \\cdot PM$): **$e = 0$** (circle), **$e = 1$** (parabola), **$0 < e < 1$** (ellipse), **$e > 1$** (hyperbola), **$e = \\sqrt{2}$** (rectangular hyperbola).",
          "Watch the circle condition carefully: $a = b \\ne 0$ and $h = 0$ still needs $g^2 + f^2 > ac$ for a real circle (here $\\Delta \\ne 0$ handles non-zero radius automatically when $g^2+f^2-ac > 0$).",
          "Always read **$h$** as **half** the coefficient of $xy$ ($2hxy$)."
        ],
        {
          formulas: [f("Non-Degenerate Conics", "\\text{Parabola}: h^2 = ab,\\; \\text{Ellipse}: h^2 < ab,\\; \\text{Hyperbola}: h^2 > ab"), f("Eccentricity", "PS = e \\cdot PM")],
          trap: "Checking $h^2 = ab$ without first checking **$\\Delta \\ne 0$** — when $\\Delta = 0$, $h^2 = ab$ gives a pair of **parallel lines**, not a parabola!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conics", "Core"]
        }
      ),
      fc(
        "Parabola: Four Standard Forms & Shifted Vertex",
        "Parabola Standard Forms & Focal Chords",
        "Compare vertex, focus, directrix, axis, latus rectum, and parametric point for $y^2 = 4ax$, $y^2 = -4ax$, $x^2 = 4ay$, and $x^2 = -4ay$.",
        "For **$y^2 = 4ax$** ($a > 0$): vertex $(0,0)$, focus **$(a, 0)$**, directrix **$x = -a$**, axis $y = 0$, LR length **$4a$**, LR ends $(a, \\pm 2a)$, parametric **$(at^2, 2at)$**. Flip sign for $y^2 = -4ax$ (focus $(-a, 0)$, directrix $x = a$). Swap $x \\leftrightarrow y$ for $x^2 = \\pm 4ay$ (focus $(0, \\pm a)$, directrix $y = \\mp a$).",
        [
          "Length of **double ordinate** at parameter $t$ is $4a|t|$; focal distance of point $(x_1, y_1)$ on $y^2 = 4ax$ is **$SP = x_1 + a = a(1 + t^2)$**.",
          "For shifted parabola $(y - k)^2 = 4a(x - h)$: put $Y = y - k, X = x - h$, solve standard formulas in $(X, Y)$, then shift back ($x = X + h, y = Y + k$) — LR stays **$4a$**!",
          "General rotated parabola with focus $(h, k)$ and directrix $lx + my + n = 0$: LR $= 2 \\times (\\text{distance from focus to directrix}) = \\frac{2|lh + mk + n|}{\\sqrt{l^2 + m^2}}$."
        ],
        {
          formulas: [f("Focal Distance", "SP = x_1 + a = a(1 + t^2)"), f("General LR", "L_{\\text{LR}} = 2 \\cdot d(S, \\text{directrix})")],
          trap: "Using $L_{\\text{LR}} = 4a$ without taking $|4a|$ when the parabola opens left/down, or writing focus $(a, 0)$ for $x^2 = 4ay$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Parabola", "Core"]
        }
      ),
      fc(
        "Parabola Focal Chords & Harmonic Mean Property",
        "Parabola Standard Forms & Focal Chords",
        "State the exact parameter relation, chord length, minimum length, and harmonic-mean identity for a focal chord $PQ$ of $y^2 = 4ax$.",
        "If chord joining $P(t_1)$ and $Q(t_2)$ passes through focus $(a, 0)$: **$t_1 t_2 = -1$**! Focal chord length: **$PQ = a(t_1 - t_2)^2 = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha$** ($\\alpha$ = angle with axis; **min length $= 4a$** at LR!). **Harmonic Mean**: $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}$, so **semi-latus rectum ($2a$) is the HM of focal segments $SP$ and $SQ$**!",
        [
          "General chord joining $t_1, t_2$ has equation **$y(t_1 + t_2) = 2x + 2a t_1 t_2$** and slope $\\frac{2}{t_1 + t_2}$.",
          "Circle drawn on ANY **focal chord** as diameter touches the **directrix** ($x = -a$).",
          "Circle drawn on ANY **focal radius** ($SP$) as diameter touches the **tangent at the vertex** ($x = 0$)."
        ],
        {
          formulas: [f("Focal Chord", "t_1 t_2 = -1,\\quad PQ = a\\left(t + \\frac{1}{t}\\right)^2 = 4a\\csc^2\\alpha"), f("HM Property", "\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{a}")],
          trap: "Writing $\\frac{1}{SP} + \\frac{1}{SQ} = \\frac{1}{2a}$ instead of **$\\frac{1}{a}$** (remember $\\text{HM} = \\frac{2}{1/SP + 1/SQ} = 2a$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Focal Chord", "High-Yield"]
        }
      ),
      fc(
        "Parabola Tangents, Intersection & Reflection Property",
        "Parabola Standard Forms & Focal Chords",
        "Write all 3 tangent forms for $y^2 = 4ax$, the intersection of tangents at $t_1, t_2$, and the key tangent-focus theorems.",
        "1) Point ($T=0$): **$yy_1 = 2a(x + x_1)$**. 2) Slope: **$y = mx + \\frac{a}{m}$** (contact **$\\left(\\frac{a}{m^2},\\; \\frac{2a}{m}\\right)$**; condition $c = a/m$!). 3) Parametric: **$ty = x + at^2$**. Intersection of tangents at $t_1, t_2$: **$(a t_1 t_2,\\; a(t_1 + t_2))$** (GM of $x$-coords? Note: $x = \\sqrt{x_1 x_2}$, $y = \\frac{y_1 + y_2}{2}$!).",
        [
          "Tangents at the ends of a **focal chord** ($t_1 t_2 = -1$) intersect **at $90^\\circ$ on the directrix** ($x = -a$ — the directrix is the **director circle** of a parabola!).",
          "The **foot of perpendicular from focus $S$** onto ANY tangent lies on the **tangent at the vertex** ($x = 0$).",
          "Image of focus $S$ in ANY tangent lies on the **directrix** ($x = -a$). **Reflection property**: ray parallel to axis reflects strictly through the focus $S$!"
        ],
        {
          formulas: [f("Slope Tangent", "y = mx + \\frac{a}{m},\\quad \\text{contact }\\left(\\frac{a}{m^2}, \\frac{2a}{m}\\right)"), f("Tangent Meet", "P = (at_1 t_2,\\; a(t_1 + t_2))")],
          trap: "Forgetting the slope tangent condition changes for $x^2 = 4ay$: for $x^2 = 4ay$, $y = mx - am^2$ (NOT $mx + a/m$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tangents", "High-Yield"]
        }
      ),
      fc(
        "Parabola Normals, Co-Normal Points & Re-Intersection",
        "Parabola Standard Forms & Focal Chords",
        "Write the slope & parametric normal equations for $y^2 = 4ax$, the re-intersection rule $t_2(t_1)$, and co-normal point properties.",
        "Slope form: **$y = mx - 2am - am^3$** (foot **$(am^2,\\; -2am)$**). Parametric form: **$y + tx = 2at + at^3$** ($m = -t$). If normal at $t_1$ cuts the parabola again at $t_2$: **$t_2 = -t_1 - \\frac{2}{t_1}$**! Up to **3 normals** pass through a given point $(h, k)$ (**co-normal points**): **$m_1 + m_2 + m_3 = 0$**, **$y_1 + y_2 + y_3 = 0$** (centroid lies on axis!).",
        [
          "Shortest length of a normal chord occurs when **$t_1 = \\pm\\sqrt{2}$** (angle $\\arctan(\\pm\\sqrt{2})$ with axis); minimum length $= 6\\sqrt{3}\\,a$.",
          "For **3 distinct real normals** from $(h, 0)$ on the axis, requires **$h > 2a$**!",
          "Note: a normal chord at $t_1$ subtends **$90^\\circ$ at the vertex** iff **$t_1 = \\pm\\sqrt{2}$**! (Substitute $t_2 = -t_1 - 2/t_1$ into $t_1 t_2 = -4$!)"
        ],
        {
          formulas: [f("Slope Normal", "y = mx - 2am - am^3"), f("Re-Intersection", "t_2 = -t_1 - \\frac{2}{t_1}"), f("Co-Normal Sum", "m_1 + m_2 + m_3 = 0,\\; y_1 + y_2 + y_3 = 0")],
          trap: "Using $t_2 = -t_1 - 1/t_1$ instead of **$-t_1 - 2/t_1$**, or thinking 3 real normals exist from $(a, 0)$ (needs **$h > 2a$**!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Normals", "PYQ"]
        }
      ),
      fc(
        "Ellipse: Standard Parameters, Eccentricity & Focal Radii",
        "Ellipse Eccentricity & Tangents",
        "Write all standard parameters of $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$) and the vertical-ellipse swap rule ($a < b$).",
        "For **$a > b$**: **$b^2 = a^2(1 - e^2)$**, **$e = \\sqrt{1 - \\frac{b^2}{a^2}} \\in (0, 1)$**, foci **$(\\pm ae, 0)$**, directrices **$x = \\pm\\frac{a}{e}$**, major axis $2a$, minor axis $2b$, **LR $= \\frac{2b^2}{a}$**, area $= **\\pi ab**$. **Focal radii** of $(x_1, y_1)$: $SP = a - ex_1$, $S'P = a + ex_1$ (**$SP + S'P = 2a$**!). **Parametric**: **$(a\\cos\\theta,\\; b\\sin\\theta)$** ($\\theta$ = eccentric angle on auxiliary circle $x^2 + y^2 = a^2$).",
        [
          "If **$b > a$** (vertical ellipse): simply swap $a \\leftrightarrow b$ and $x \\leftrightarrow y$ ($a^2 = b^2(1-e^2)$, foci $(0, \\pm be)$, LR $= 2a^2/b$).",
          "Eccentricity from LR and major axis: $\\frac{\\text{LR}}{2a} = 1 - e^2$; distance between foci $= 2ae$; distance between directrices $= 2a/e$.",
          "Wait: eccentric angle $\\theta$ is **NOT** the polar angle $\\phi$ of $P$ from origin — $\\tan\\phi = \\frac{b}{a}\\tan\\theta$!"
        ],
        {
          formulas: [f("Ellipse e & LR", "e = \\sqrt{1 - \\frac{b^2}{a^2}},\\quad L_{\\text{LR}} = \\frac{2b^2}{a}"), f("Focal Sum", "SP + S'P = 2a")],
          trap: "Using $L_{\\text{LR}} = \\frac{2b^2}{a}$ when $b > a$ (vertical ellipse!) or confusing eccentric angle $\\theta$ with $\\arctan(y/x)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ellipse", "Core"]
        }
      ),
      fc(
        "Ellipse Tangents, Director Circle & Optical Properties",
        "Ellipse Eccentricity & Tangents",
        "Write all 3 tangent forms, director circle, and the 3 famous focus-tangent properties of $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$.",
        "1) Point ($T=0$): **$\\frac{xx_1}{a^2} + \\frac{yy_1}{b^2} = 1$**. 2) Slope: **$y = mx \\pm \\sqrt{a^2 m^2 + b^2}$** (condition: **$c^2 = a^2 m^2 + b^2$**!). 3) Parametric: **$\\frac{x}{a}\\cos\\theta + \\frac{y}{b}\\sin\\theta = 1$**. **Director circle** ($90^\\circ$ tangents): **$x^2 + y^2 = a^2 + b^2$**!",
        [
          "**3 Golden Focus-Tangent Properties**: (1) **Product of perpendiculars** from foci $S, S'$ onto ANY tangent $= **b^2**$! (2) **Feet of perpendiculars** from foci onto ANY tangent lie on the **auxiliary circle $x^2 + y^2 = a^2$**! (3) **Image of one focus** in ANY tangent lies on the **circle of radius $2a$ centered at the other focus**!",
          "**Reflection property**: a ray leaving focus $S$ reflects off the ellipse straight through the other focus **$S'$** (whispering-gallery effect!).",
          "Area of triangle formed by tangent at $\\theta$ and coordinate axes $= \\frac{ab}{|\\sin 2\\theta|}$ (min $= ab$ at $\\theta = \\frac{\\pi}{4}$!)."
        ],
        {
          formulas: [f("Slope Tangent", "y = mx \\pm \\sqrt{a^2 m^2 + b^2}"), f("Director Circle", "x^2 + y^2 = a^2 + b^2"), f("Focal Perp Product", "p_1 \\cdot p_2 = b^2")],
          trap: "Writing $x^2 + y^2 = a^2 - b^2$ for the ellipse director circle (that minus sign is for the **hyperbola**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ellipse", "High-Yield"]
        }
      ),
      fc(
        "Ellipse Normals & Chord of Contact / Midpoint",
        "Ellipse Eccentricity & Tangents",
        "Write point & parametric normal equations of an ellipse, normal condition, and angle-bisector property.",
        "Point normal at $(x_1, y_1)$: **$\\frac{a^2 x}{x_1} - \\frac{b^2 y}{y_1} = a^2 - b^2$**. Parametric normal at $\\theta$: **$ax\\sec\\theta - by\\csc\\theta = a^2 - b^2$**. Condition for $y = mx + c$ to be normal: **$c^2 = \\frac{m^2(a^2 - b^2)^2}{a^2 + b^2 m^2}$**.",
        [
          "The normal at $P$ strictly **bisects the internal angle $\\angle SPS'$** between the two focal radii (tangent bisects the external angle!).",
          "Midpoint chord uses **$T = S_1$**; chord of contact from external $P$ uses **$T = 0$**; pair of tangents uses **$SS_1 = T^2$**.",
          "Max inscribed rectangle inside $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ has area **$2ab$** (vertices $(\\pm a/\\sqrt{2}, \\pm b/\\sqrt{2})$); max inscribed triangle has area **$\\frac{3\\sqrt{3}}{4}ab$**!"
        ],
        {
          formulas: [f("Parametric Normal", "ax\\sec\\theta - by\\csc\\theta = a^2 - b^2"), f("Max Inscribed Rect", "A_{\\max} = 2ab")],
          trap: "Putting a $+$ sign instead of a **$-$ sign** between the two terms in the ellipse normal equation!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Ellipse", "Formula"]
        }
      ),
      fc(
        "Hyperbola: Standard Forms, Eccentricity & Conjugate Pair",
        "Hyperbola & Rectangular Hyperbola",
        "Write all parameters of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$, its conjugate hyperbola, and the identity linking $e_1, e_2$.",
        "**$b^2 = a^2(e^2 - 1)$**, **$e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$**, foci **$(\\pm ae, 0)$**, directrices **$x = \\pm\\frac{a}{e}$**, transverse axis $2a$, conjugate axis $2b$, **LR $= \\frac{2b^2}{a}$**, **$|SP - S'P| = 2a$**, parametric **$(a\\sec\\theta,\\; b\\tan\\theta)$**. **Conjugate hyperbola**: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = -1$ ($e_2 = \\sqrt{1 + \\frac{a^2}{b^2}}$) satisfies **$\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$**!",
        [
          "For fixed foci $S, S'$: an ellipse and hyperbola sharing the same foci (**confocal conics**) always intersect **ORTHOGONALLY ($90^\\circ$)**!",
          "Focal distance of $P(x_1, y_1)$: $|ex_1 - a|$ and $|ex_1 + a|$ (watch which branch $P$ lies on!).",
          "Note: $a$ does NOT have to be greater than $b$ in a hyperbola — the positive-coefficient term decides the transverse axis!"
        ],
        {
          formulas: [f("Hyperbola e", "e = \\sqrt{1 + \\frac{b^2}{a^2}}"), f("Conjugate Identity", "\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1"), f("Focal Diff", "|SP - S'P| = 2a")],
          trap: "Assuming transverse axis must be the larger of $a, b$ (only in ellipse!) — in $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$, transverse axis is still along **$x$** with $a = 3, b = 4, e = 5/3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hyperbola", "Core"]
        }
      ),
      fc(
        "Hyperbola Tangents, Normals & Director Circle",
        "Hyperbola & Rectangular Hyperbola",
        "Write all 3 tangent forms, parametric normal, and the exact existence condition for the director circle of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$.",
        "1) Point ($T=0$): **$\\frac{xx_1}{a^2} - \\frac{yy_1}{b^2} = 1$**. 2) Slope: **$y = mx \\pm \\sqrt{a^2 m^2 - b^2}$** (real tangents require **$|m| > \\frac{b}{a}$**!). 3) Parametric: **$\\frac{x}{a}\\sec\\theta - \\frac{y}{b}\\tan\\theta = 1$**. **Normal at $\\theta$**: **$ax\\cos\\theta + by\\cot\\theta = a^2 + b^2$**. **Director circle**: **$x^2 + y^2 = a^2 - b^2$** (real circle iff **$a > b$**; point $(0,0)$ if $a = b$; NO real director circle if **$a < b$**!).",
        [
          "Focus-tangent properties match the ellipse: product of perpendiculars from foci onto any tangent $= **b^2**$, and feet of perpendiculars lie on the **auxiliary circle $x^2 + y^2 = a^2$**!",
          "Normal at $P$ bisects the angle $\\angle SPS'$ (and tangent reflects rays aimed at one focus toward the other focus!).",
          "Note: lines with slope $|m| \\le b/a$ do NOT touch the hyperbola (slopes $\\pm b/a$ are the asymptotes!)."
        ],
        {
          formulas: [f("Slope Tangent", "y = mx \\pm \\sqrt{a^2 m^2 - b^2}\\;(|m| > b/a)"), f("Parametric Normal", "ax\\cos\\theta + by\\cot\\theta = a^2 + b^2"), f("Director Circle", "x^2 + y^2 = a^2 - b^2")],
          trap: "Writing $x^2 + y^2 = a^2 + b^2$ for the hyperbola director circle or forgetting that no real director circle exists when $a < b$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hyperbola", "High-Yield"]
        }
      ),
      fc(
        "Asymptotes of a Hyperbola",
        "Hyperbola & Rectangular Hyperbola",
        "Write the asymptotes equation, angle between asymptotes, and the constant difference rule for hyperbola $H$, asymptotes $A$, and conjugate $C$.",
        "Asymptotes of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$: **$y = \\pm\\frac{b}{a} x$** (combined: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 0$). **Angle between asymptotes**: **$\\theta = 2\\arctan\\left(\\frac{b}{a}\\right) = 2\\sec^{-1}(e)$**! Golden shift rule: if $H = 0$ is hyperbola, $A = 0$ combined asymptotes, and $C = 0$ conjugate hyperbola, then **$H + C = 2A$** (differ only in their constant term!).",
        [
          "For a general hyperbola $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$: find its combined asymptotes by changing ONLY the constant term $c \\to c'$ so that **$\\Delta(c') = 0$**!",
          "Any tangent cut off between the two asymptotes is **bisected at the point of contact** and traps a constant triangle area **$ab$** with the asymptotes!",
          "Hyperbola is rectangular ($e = \\sqrt{2}$) iff its asymptotes are **perpendicular** ($a + b = 0$)."
        ],
        {
          formulas: [f("Asymptote Angle", "\\theta = 2\\arctan\\left(\\frac{b}{a}\\right) = 2\\sec^{-1}(e)"), f("Conjugate Link", "H + C = 2A")],
          trap: "Giving $\\arctan(b/a)$ instead of **$2\\arctan(b/a)$** for the full angle between the two asymptotes!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Asymptotes", "PYQ"]
        }
      ),
      fc(
        "Rectangular Hyperbola ($xy = c^2$)",
        "Hyperbola & Rectangular Hyperbola",
        "Write the eccentricity, vertices, foci, LR, tangent, normal, re-intersection condition, and triangle area property of $xy = c^2$ ($c > 0$).",
        "**$e = \\sqrt{2}$**; asymptotes $x = 0, y = 0$; parametric **$(ct,\\; c/t)$**; vertices **$(c, c), (-c, -c)$**; foci **$(c\\sqrt{2}, c\\sqrt{2}), (-c\\sqrt{2}, -c\\sqrt{2})$**; LR $= 2a = **2c\\sqrt{2}**$. **Tangent at $t$**: **$x + t^2 y = 2ct$** ($\\frac{x}{x_1} + \\frac{y}{y_1} = 2$). **Normal at $t$**: **$t^3 x - ty = c(t^4 - 1)$**. Normal at $t_1$ re-intersects curve at $t_2$: **$t_1^3 t_2 = -1$**!",
        [
          "Triangle formed by ANY tangent to $xy = c^2$ and the coordinate axes has constant area **$2c^2$**!",
          "Chord with midpoint $(x_1, y_1)$: **$T = S_1 \\implies \\frac{x}{x_1} + \\frac{y}{y_1} = 2$** (parallel to tangent at point on same ray!).",
          "**Orthocentric property**: if 3 points on $xy = c^2$ form a triangle, its **orthocenter $H$** ALWAYS lies back **ON the hyperbola $xy = c^2$**! (If $t_1, t_2, t_3$ are vertices, $H$ is at $t_4 = -\\frac{1}{t_1 t_2 t_3}$!)"
        ],
        {
          formulas: [f("Tangent & Normal", "x + t^2 y = 2ct,\\quad t^3 x - ty = c(t^4 - 1)"), f("Re-Intersection & Area", "t_1^3 t_2 = -1,\\quad A = 2c^2"), f("Orthocenter Param", "t_H = -\\frac{1}{t_1 t_2 t_3}")],
          trap: "Writing $xy = c^2$ vertices as $(\\pm c\\sqrt{2}, \\pm c\\sqrt{2})$ — vertices are **$(\\pm c, \\pm c)$**, while **foci** are **$(\\pm c\\sqrt{2}, \\pm c\\sqrt{2})$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rect Hyperbola", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Parabola & General Conic",
        [
          "General conic ($\\Delta \\ne 0$): parabola $h^2=ab$, ellipse $h^2<ab$, hyperbola $h^2>ab$ (rectangular if $a+b=0$).",
          "$y^2=4ax$: parametric $(at^2, 2at)$; focal chord **$t_1 t_2 = -1$**, length $a(t+1/t)^2 = 4a\\csc^2\\alpha$, HM $\\frac{1}{SP}+\\frac{1}{SQ}=\\frac{1}{a}$.",
          "Tangents: $y=mx+a/m$; meet at $(at_1t_2, a(t_1+t_2))$; focal chord tangents meet at $90^\\circ$ on directrix. Normals: $y=mx-2am-am^3$; re-intersects at $t_2 = -t_1 - 2/t_1$; co-normal $\\sum m_i = 0$ (3 real from $(h,0)$ needs $h>2a$)."
        ],
        {
          highYield: true,
          values: [v("Focal Chord Relation", "t1 * t2 = -1"), v("Min Normal Chord", "6 sqrt(3) a at t = +/- sqrt(2)")],
          formulas: [f("Parabola Normal", "y = mx - 2am - am^3"), f("HM Property", "\\frac{1}{SP}+\\frac{1}{SQ}=\\frac{1}{a}")]
        }
      ),
      note(
        "Ellipse, Hyperbola & Rectangular Hyperbola",
        [
          "Ellipse ($a>b$): $b^2=a^2(1-e^2)$, LR $=2b^2/a$, $SP+S'P=2a$, tangent $y=mx\\pm\\sqrt{a^2m^2+b^2}$, director $x^2+y^2=a^2+b^2$, $p_1 p_2 = b^2$, feet on auxiliary circle $x^2+y^2=a^2$.",
          "Hyperbola: $b^2=a^2(e^2-1)$, $|SP-S'P|=2a$, $\\frac{1}{e_1^2}+\\frac{1}{e_2^2}=1$, tangent $y=mx\\pm\\sqrt{a^2m^2-b^2}$ ($|m|>b/a$), director $x^2+y^2=a^2-b^2$ (real if $a>b$), asymptote angle $2\\sec^{-1}(e)$, $H+C=2A$.",
          "Rectangular $xy=c^2$: $e=\\sqrt{2}$, $(ct, c/t)$, foci $(\\pm c\\sqrt{2}, \\pm c\\sqrt{2})$, tangent $x+t^2y=2ct$ (axes area $2c^2$), normal meets again at $t_1^3 t_2=-1$, orthocenter at $t_H = -1/(t_1t_2t_3)$."
        ],
        {
          highYield: true,
          values: [v("Confocal Ellipse & Hyp", "Intersect at 90 deg"), v("xy = c^2 Tangent Area", "2 c^2 (constant)")],
          formulas: [f("Conjugate Hyperbola", "\\frac{1}{e_1^2}+\\frac{1}{e_2^2}=1"), f("xy = c^2 Re-Intersect", "t_1^3 t_2 = -1")]
        }
      )
    ],
    mindMap: [
      branch("Parabola", "Forms, focal chords, tangents & normals", [
        ["Focal Chords", "t1 t2 = -1; 1/SP + 1/SQ = 1/a; min 4a", "PQ = 4a\\csc^2\\alpha", true],
        ["Tangents & Normals", "y=mx+a/m; t2=-t1-2/t1; co-normal sum=0", "y=mx-2am-am^3", true]
      ]),
      branch("Ellipse", "Eccentricity, director & optical rules", [
        ["Parameters", "e<1; SP+S'P=2a; LR=2b^2/a; area=pi ab", "b^2 = a^2(1-e^2)", true],
        ["Tangents & Focus", "Director x^2+y^2=a^2+b^2; p1 p2=b^2", "y=mx\\pm\\sqrt{a^2m^2+b^2}", true]
      ]),
      branch("Hyperbola & xy=c^2", "Conjugate, asymptotes & rectangular", [
        ["Standard & Asymptotes", "1/e1^2+1/e2^2=1; H+C=2A; director a^2-b^2", "\\theta = 2\\sec^{-1}(e)", true],
        ["Rectangular xy=c^2", "t1^3 t2=-1; area 2c^2; orthocenter on curve", "x+t^2 y = 2ct", true]
      ])
    ]
  },

  {
    slug: "limits-and-derivatives",
    overview: "LHL/RHL existence & 7 indeterminate forms, algebraic & x->-infty radical traps, trig/inverse-trig limits & GIF traps, exp/log & 1^infty limits, Maclaurin series, L'Hopital's rule, squeeze theorem, and first-principle derivatives.",
    flashcards: [
      fc(
        "Existence of Limit & 7 Indeterminate Forms",
        "Algebraic & Trigonometric Limits",
        "State when $\\lim_{x\\to a} f(x)$ exists, list all 7 indeterminate forms, and give 4 classic LHL $\\ne$ RHL functions at $x = 0$.",
        "Limit exists iff **$\\text{LHL} = \\text{RHL} = \\text{finite}$**. **7 Indeterminate forms**: **$\\frac{0}{0},\\; \\frac{\\infty}{\\infty},\\; 0\\cdot\\infty,\\; \\infty - \\infty,\\; 1^\\infty,\\; 0^0,\\; \\infty^0$**. Classic split-limit functions at $x = 0$: **$|x|/x$**, **$[x]$**, **$\\{x\\}$**, **$e^{1/x}$** ($0^-$ gives $0$, $0^+$ gives $+\\infty$!), **$\\arctan(1/x)$** ($-\\pi/2$ vs $+\\pi/2$).",
        [
          "Non-indeterminate look-alikes: $0^\\infty = 0$, $\\infty^\\infty = \\infty$, $\\infty + \\infty = \\infty$, $0^{-\\infty} = \\infty$, $2^\\infty = \\infty$, $(1/2)^\\infty = 0$.",
          "Watch **$1^\\infty$ exact vs approaching**: if base is *literally constant* $1$, $\\lim_{x\\to\\infty} 1^x = 1$ (NOT indeterminate!).",
          "Limit existence says nothing about $f(a)$ — $f(a)$ can be undefined or different from $L$."
        ],
        {
          formulas: [f("Limit Existence", "\\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = L\\;(\\text{finite})")],
          trap: "Evaluating $\\lim_{x\\to 0} e^{1/x}$ as $\\infty$ — left limit is **$0$** and right limit is **$+\\infty$**, so the limit **does not exist**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Limits", "Core"]
        }
      ),
      fc(
        "Algebraic Limits, $x \\to -\\infty$ Radical Trap & $\\lim x^n$",
        "Algebraic & Trigonometric Limits",
        "Write the power-difference limit, degree rule at $\\infty$, the $x \\to -\\infty$ square-root trap, and $\\lim_{n\\to\\infty} x^n$.",
        "$\\lim_{x\\to a} \\frac{x^n - a^n}{x - a} = **n a^{n-1}**$ (valid for all $n \\in \\mathbb{Q}$ when $a > 0$). Rational $P(x)/Q(x)$ as $x \\to \\infty$: ratio of leading coeffs if $\\deg P = \\deg Q$, $0$ if $\\deg P < \\deg Q$, $\\pm\\infty$ if $>$. **Watch $x \\to -\\infty$**: **$\\sqrt{x^2} = |x| = -x$**! Power limit $\\lim_{n\\to\\infty} x^n$: $0$ ($|x| < 1$), $1$ ($x = 1$), **DNE** ($x = -1$), $\\infty$ ($x > 1$).",
        [
          "Example of the $x \\to -\\infty$ trap: $\\lim_{x\\to -\\infty} (\\sqrt{x^2 + 4x} + x)$: rationalize $\\frac{4x}{\\sqrt{x^2+4x} - x} = \\frac{4x}{-x\\sqrt{1+4/x} - x} = \\frac{4}{-2} = **-2**$!",
          "For $\\lim_{x\\to\\infty} (\\sqrt{ax^2 + bx + c} - \\sqrt{a}x) = **\\frac{b}{2\\sqrt{a}}**$ ($a > 0$ — instant shortcut!).",
          "For $\\lim_{x\\to 0} \\frac{(1+x)^n - 1}{x} = n$."
        ],
        {
          formulas: [f("Power Limit", "\\lim_{x\\to a}\\frac{x^n - a^n}{x - a} = n a^{n-1}"), f("Sqrt Difference", "\\lim_{x\\to\\infty}\\left(\\sqrt{ax^2+bx+c} - \\sqrt{a}x\\right) = \\frac{b}{2\\sqrt{a}}")],
          trap: "Replacing $\\sqrt{x^2}$ with $+x$ instead of **$-x$** when $x \\to -\\infty$ (flips the sign of the entire limit!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Algebraic", "Trap"]
        }
      ),
      fc(
        "Standard Trigonometric & Inverse-Trig Limits",
        "Algebraic & Trigonometric Limits",
        "List the 8 must-know standard trigonometric and inverse-trig limits as $x \\to 0$ (in radians!).",
        "$\\frac{\\sin x}{x} \\to 1$; $\\frac{\\tan x}{x} \\to 1$; $\\frac{\\arcsin x}{x} \\to 1$; $\\frac{\\arctan x}{x} \\to 1$; **$\\frac{1 - \\cos x}{x^2} \\to \\frac{1}{2}$**; **$\\frac{1 - \\cos(ax)}{x^2} \\to \\frac{a^2}{2}$**; **$\\frac{x - \\sin x}{x^3} \\to \\frac{1}{6}$**; **$\\frac{\\tan x - x}{x^3} \\to \\frac{1}{3}$**; **$\\frac{\\tan x - \\sin x}{x^3} \\to \\frac{1}{2}$**.",
        [
          "Degree trap: $\\lim_{x\\to 0} \\frac{\\sin x^\\circ}{x} = \\lim_{x\\to 0} \\frac{\\sin(\\pi x/180)}{x} = **\\frac{\\pi}{180}**$ (NOT $1$!)!",
          "General argument rule: $\\frac{\\sin f(x)}{f(x)} \\to 1$ only when $f(x) \\to 0$ and $f(x) \\ne 0$ near the point (remember $\\lim_{x\\to\\infty} \\frac{\\sin x}{x} = 0$, NOT $1$!).",
          "Product rule tip: $\\frac{\\sin ax}{\\sin bx} \\to \\frac{a}{b}$ and $\\frac{1 - \\cos ax}{1 - \\cos bx} \\to \\frac{a^2}{b^2}$."
        ],
        {
          formulas: [f("Key Trig Limits", "\\lim_{x\\to 0}\\frac{1-\\cos ax}{x^2}=\\frac{a^2}{2},\\quad \\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3}=\\frac{1}{2}"), f("Degree Trap", "\\lim_{x\\to 0}\\frac{\\sin x^\\circ}{x} = \\frac{\\pi}{180}")],
          trap: "Replacing $\\sin x$ by $x$ inside **$\\sin x - x$** (cancels leading order to $0$, losing the true $x^3$ term **$-\\frac{x^3}{6}$**!) — NEVER cancel differences without series!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Trig Limits", "High-Yield"]
        }
      ),
      fc(
        "GIF $[\\cdot]$ Traps in Standard Limits",
        "Algebraic & Trigonometric Limits",
        "Evaluate $\\lim_{x\\to 0} \\left[\\frac{\\sin x}{x}\\right]$, $\\lim_{x\\to 0} \\left[\\frac{\\tan x}{x}\\right]$, $\\lim_{x\\to 0} \\left[\\frac{x}{\\sin x}\\right]$, and $\\lim_{x\\to 0} \\left[\\frac{\\arcsin x}{x}\\right]$.",
        "Use the strict inequality **$\\sin x < x < \\tan x$** for small $x > 0$ (and all ratios are **even** functions!). 1) $0 < \\frac{\\sin x}{x} < 1 \\implies **\\left[\\frac{\\sin x}{x}\\right] = 0**$! 2) $\\frac{\\tan x}{x} > 1 \\implies **\\left[\\frac{\\tan x}{x}\\right] = 1**$! 3) $\\frac{x}{\\sin x} > 1 \\implies **\\left[\\frac{x}{\\sin x}\\right] = 1**$! 4) $\\frac{\\arcsin x}{x} > 1 \\implies **\\left[\\frac{\\arcsin x}{x}\\right] = 1**$!",
        [
          "Similarly, $\\frac{\\arctan x}{x} < 1 \\implies \\lim_{x\\to 0} \\left[\\frac{\\arctan x}{x}\\right] = **0**$ and $\\lim_{x\\to 0} \\left[\\frac{x}{\\tan x}\\right] = **0**$!",
          "General GIF rule: NEVER pull a limit inside $[\\cdot]$ — determine whether $f(x)$ approaches $L$ from **above ($L^+$ $\\implies [L]$)** or **below ($L^-$ $\\implies [L] - 1$)** when $L \\in \\mathbb{Z}$!",
          "Notice $\\lim_{x\\to 0} \\left[\\frac{100\\sin x}{x}\\right] = 99$ (approaches $100$ from below!)."
        ],
        {
          formulas: [f("Small x Ordering", "\\sin x < x < \\tan x\\quad\\text{and}\\quad \\arctan x < x < \\arcsin x"), f("GIF Limits", "\\lim_{x\\to 0}\\left[\\frac{\\sin x}{x}\\right]=0,\\quad \\lim_{x\\to 0}\\left[\\frac{\\tan x}{x}\\right]=1")],
          trap: "Writing $\\lim_{x\\to 0}\\left[\\frac{\\sin x}{x}\\right] = [1] = 1$ — $\\frac{\\sin x}{x}$ approaches $1$ strictly from **BELOW**, so its floor is **$0$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["GIF Trap", "PYQ"]
        }
      ),
      fc(
        "Exponential & Logarithmic Standard Limits",
        "Exponential & Logarithmic Limits",
        "List the 5 core exponential and logarithmic limits as $x \\to 0$ (plus base-$a$ conversion!).",
        "1) $\\lim_{x\\to 0} \\frac{e^x - 1}{x} = 1$. 2) **$\\lim_{x\\to 0} \\frac{a^x - 1}{x} = \\ln a$** ($a > 0$). 3) $\\lim_{x\\to 0} \\frac{\\ln(1 + x)}{x} = 1$. 4) **$\\lim_{x\\to 0} \\frac{\\log_a(1 + x)}{x} = \\frac{1}{\\ln a} = \\log_a e$** ($a > 0, a \\ne 1$). 5) $\\lim_{x\\to 0} \\frac{e^x - 1 - x}{x^2} = \\frac{1}{2}$.",
        [
          "Quick trick for $\\frac{a^x - b^x}{x}$: add & subtract $1$ $\\implies \\ln a - \\ln b = **\\ln(a/b)**$!",
          "Watch **$\\lim_{x\\to 0^+} x\\ln x = 0$** (and $\\lim_{x\\to\\infty} \\frac{(\\ln x)^p}{x^q} = 0$, $\\lim_{x\\to\\infty} \\frac{x^q}{e^{px}} = 0$ for any $p, q > 0$!).",
          "Growth hierarchy as $x \\to \\infty$: **$\\ln x \\ll x^q \\ll a^x \\ll x! \\ll x^x$** ($a > 1, q > 0$)."
        ],
        {
          formulas: [f("Exp & Log Limits", "\\lim_{x\\to 0}\\frac{a^x-1}{x}=\\ln a,\\quad \\lim_{x\\to 0}\\frac{\\log_a(1+x)}{x}=\\frac{1}{\\ln a}"), f("Growth Order", "\\ln x \\ll x^q \\ll a^x \\ll x! \\ll x^x")],
          trap: "Writing $\\lim_{x\\to 0} \\frac{\\log_{10}(1+x)}{x} = 1$ instead of $\\frac{1}{\\ln 10} = \\log_{10} e$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Exp & Log", "Core"]
        }
      ),
      fc(
        "The $1^\\infty$ Indeterminate Form Shortcut",
        "Exponential & Logarithmic Limits",
        "Write the exact exponential formula for $1^\\infty$ limits and the geometric-mean shortcut for $\\left(\\frac{a^x + b^x + c^x}{3}\\right)^{1/x}$.",
        "If $f(x) \\to 1$ and $g(x) \\to \\pm\\infty$: **$\\lim_{x\\to c} [f(x)]^{g(x)} = \\exp\\left(\\lim_{x\\to c} g(x)\\,[f(x) - 1]\\right)$**! Core anchors: $\\lim_{x\\to 0} (1 + kx)^{1/x} = e^k$, $\\lim_{x\\to\\infty} \\left(1 + \\frac{k}{x}\\right)^x = e^k$. **GM shortcut**: **$\\lim_{x\\to 0} \\left(\\frac{a_1^x + \\dots + a_n^x}{n}\\right)^{1/x} = (a_1 a_2 \\cdots a_n)^{1/n}$** ($a_i > 0$)!",
        [
          "Other exponential indeterminate forms (**$0^0$** and **$\\infty^0$**): take $\\ln$ first ($\\ln L = \\lim g(x)\\ln f(x)$, convert to $0/0$ or $\\infty/\\infty$!), then exponentiate $L = e^{\\ln L}$.",
          "Classic example: $\\lim_{x\\to 0} x^x = e^{\\lim x\\ln x} = e^0 = **1**$ (as $x \\to 0^+$).",
          "Always verify **$f(x) \\to 1$** AND **$g(x) \\to \\pm\\infty$** before applying the $1^\\infty$ formula — e.g. $\\lim_{x\\to\\infty} \\left(\\frac{x+1}{x+3}\\right)^{2x} = e^{-4}$!"
        ],
        {
          formulas: [f("1^infty Formula", "\\lim f(x)^{g(x)} = e^{\\lim g(x)(f(x)-1)}"), f("GM Power Limit", "\\lim_{x\\to 0}\\left(\\frac{a_1^x+\\dots+a_n^x}{n}\\right)^{1/x} = (a_1\\cdots a_n)^{1/n}")],
          trap: "Using $e^{\\lim g(f-1)}$ when $f(x) \\to 2$ or $f(x) \\to 0$ (ONLY valid when $f(x) \\to 1$ and $g(x) \\to \\pm\\infty$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["1^infty", "High-Yield"]
        }
      ),
      fc(
        "Maclaurin Series Expansions (The JEE Limit Super-Weapon!)",
        "Exponential & Logarithmic Limits",
        "Write the first 3 non-zero Maclaurin terms for $e^x, \\ln(1+x), \\sin x, \\cos x, \\tan x, \\arcsin x,$ and $\\arctan x$.",
        "$e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!}$; $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3}$; $\\sin x = x - \\frac{x^3}{6} + \\frac{x^5}{120}$; $\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$; **$\\tan x = x + \\frac{x^3}{3} + \\frac{2}{15}x^5$**; **$\\arcsin x = x + \\frac{x^3}{6} + \\frac{3}{40}x^5$**; **$\\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5}$**.",
        [
          "When solving $\\lim_{x\\to 0} \\frac{\\text{diff}}{x^k}$: expand every term up to degree **$k$** (the degree of the denominator!) — usually $5\\times$ faster and far safer than 3 rounds of L'Hôpital!",
          "Watch **$(1+x)^{1/x}$** expansion (classic JEE Advanced!): $(1+x)^{1/x} = e\\left(1 - \\frac{x}{2} + \\frac{11}{24}x^2 - \\dots\\right)$!",
          "Also handy: $(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2}x^2 + \\dots$ (for $n \\in \\mathbb{R}$, $|x| < 1$)."
        ],
        {
          formulas: [f("tan & arctan", "\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15},\\quad \\arctan x = x - \\frac{x^3}{3} + \\frac{x^5}{5}"), f("(1+x)^(1/x)", "(1+x)^{1/x} = e\\left(1 - \\frac{x}{2} + \\frac{11}{24}x^2 - \\dots\\right)")],
          trap: "Using $3!$ instead of $3$ in the denominator of **$\\tan x$** or **$\\arctan x$** (only $\\sin, \\cos, e^x$ have factorials!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Maclaurin", "High-Yield"]
        }
      ),
      fc(
        "L'Hopital's Rule & When It Fails",
        "Exponential & Logarithmic Limits",
        "State the exact conditions to apply L'Hôpital's rule and list 2 cases where it fails.",
        "For **$\\frac{0}{0}$** or **$\\frac{\\infty}{\\infty}$** ONLY (differentiable near $a$, $g'(x) \\ne 0$ near $a$): $\\lim_{x\\to a} \\frac{f(x)}{g(x)} = \\lim_{x\\to a} \\frac{f'(x)}{g'(x)}$ (provided RHS limit exists or is $\\pm\\infty$). Fails when: (1) expression is **NOT** $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$ (e.g. $\\frac{2}{0}$), (2) derivatives oscillate without limit (e.g. $\\lim_{x\\to\\infty} \\frac{x + \\sin x}{x} = 1$, where $\\frac{1 + \\cos x}{1}$ oscillates!).",
        [
          "CRITICAL: differentiate numerator and denominator **SEPARATELY** — NEVER apply the quotient rule!",
          "Before repeating L'Hôpital, ALWAYS simplify non-zero multiplicative factors (like $\\cos x \\to 1$ or $\\frac{\\sin x}{x} \\to 1$) immediately!",
          "If a problem asks for unknown parameters $(a, b)$ so that $\\lim_{x\\to 0} \\frac{\\text{num}}{x^k} = L$ (finite), force coefficients of $x^0, x^1, \\dots, x^{k-1}$ in the numerator expansion to **$0$**!"
        ],
        {
          formulas: [f("L'Hopital", "\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f'(x)}{g'(x)}\\;\\left(\\frac{0}{0}\\text{ or }\\frac{\\infty}{\\infty}\\right)")],
          trap: "Re-applying L'Hôpital blindly after the fraction stops being $0/0$ (always verify indeterminate form BEFORE every step!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["L'Hopital", "Trap"]
        }
      ),
      fc(
        "Sandwich (Squeeze) Theorem & Floor Sum Limits",
        "Algebraic & Trigonometric Limits",
        "State the Squeeze Theorem and evaluate $\\lim_{x\\to 0} x\\sin(1/x)$ and $\\lim_{n\\to\\infty} \\frac{[x] + [2x] + \\dots + [nx]}{n^2}$.",
        "If **$g(x) \\le f(x) \\le h(x)$** near $a$ and $\\lim_{x\\to a} g(x) = \\lim_{x\\to a} h(x) = L$, then **$\\lim_{x\\to a} f(x) = L$**. 1) $-|x| \\le x\\sin(1/x) \\le |x| \\implies$ limit $= **0**$. 2) Using $kx - 1 < [kx] \\le kx$, summing $k=1\\dots n$ and dividing by $n^2$: $\\frac{x(n+1)}{2n} - \\frac{1}{n} < \\frac{\\sum [kx]}{n^2} \\le \\frac{x(n+1)}{2n} \\implies$ limit $= **\\frac{x}{2}**$!",
        [
          "Same trick works for $\\lim_{n\\to\\infty} \\frac{[1^2 x] + [2^2 x] + \\dots + [n^2 x]}{n^3} = **\\frac{x}{3}**$!",
          "Watch **$\\lim_{x\\to 0} \\frac{\\sin(1/x)}{1/x}$** = $\\lim x\\sin(1/x) = 0$ (bounded $\\times$ zero $= 0$, NOT $1$!).",
          "For sums of roots like $\\lim_{n\\to\\infty} (a_1^n + a_2^n + \\dots + a_k^n)^{1/n}$ ($a_i > 0$): **equals $\\max(a_1, \\dots, a_k)$**!"
        ],
        {
          formulas: [f("Floor Sum Limit", "\\lim_{n\\to\\infty}\\frac{\\sum_{k=1}^n [kx]}{n^2} = \\frac{x}{2}"), f("Max Norm Limit", "\\lim_{n\\to\\infty}\\left(\\sum a_i^n\\right)^{1/n} = \\max(a_i)")],
          trap: "Writing $\\lim_{n\\to\\infty} \\frac{[x] + [2x] + \\dots + [nx]}{n^2} = 0$ by forgetting the sum grows as $n^2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Squeeze", "PYQ"]
        }
      ),
      fc(
        "First-Principle Definition of Derivative",
        "First-Principle Derivatives",
        "Write the first-principle definition of $f'(x)$, and explain why the symmetric quotient $\\frac{f(a+h) - f(a-h)}{2h}$ can exist even when $f'(a)$ does NOT!",
        "**$f'(x) = \\lim_{h\\to 0} \\frac{f(x + h) - f(x)}{h}$** (equivalently $\\lim_{t\\to x} \\frac{f(t) - f(x)}{t - x}$). Derivative exists iff **LHD $=$ RHD $=$ finite**. If $f'(a)$ **IS given to exist**, then **$\\lim_{h\\to 0} \\frac{f(a + ph) - f(a + qh)}{h} = (p - q)f'(a)$**! Caution: for $f(x) = |x|$ at $a = 0$, $\\frac{|h| - |-h|}{2h} = 0$ exists even though $f'(0)$ does NOT exist!",
        [
          "Quick first-principle checks: $\\frac{d}{dx}(x^n) = nx^{n-1}$; $\\frac{d}{dx}(\\sin x) = \\cos x$; $\\frac{d}{dx}(\\cos x) = -\\sin x$; $\\frac{d}{dx}(e^x) = e^x$; $\\frac{d}{dx}(\\ln x) = \\frac{1}{x}$.",
          "To convert a limit like $\\lim_{h\\to 0} \\frac{f(a + 3h) - f(a - h)}{h}$ cleanly when $f$ is differentiable: add/subtract $f(a)$ to split into $(3 - (-1))f'(a) = **4f'(a)**$!",
          "Remember: **$\\lim_{x\\to a} \\frac{x f(a) - a f(x)}{x - a} = f(a) - a f'(a)$** (apply L'Hôpital or add/subtract $a f(a)$!)."
        ],
        {
          formulas: [f("First Principle", "f'(x) = \\lim_{h\\to 0}\\frac{f(x+h) - f(x)}{h}"), f("Difference Shortcut", "\\lim_{h\\to 0}\\frac{f(a+ph)-f(a+qh)}{h} = (p-q)f'(a)")],
          trap: "Concluding $f$ is differentiable at $a$ just because $\\lim_{h\\to 0} \\frac{f(a+h) - f(a-h)}{2h}$ exists (counterexample: $|x|$ at $x = 0$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Derivatives", "High-Yield"]
        }
      ),
      fc(
        "Core Differentiation Rules & Standard Formulas",
        "First-Principle Derivatives",
        "List the product, quotient, and chain rules alongside standard exponential, logarithmic, and trig derivatives.",
        "**Product**: $(uv)' = u'v + uv'$. **Quotient**: $(u/v)' = \\frac{u'v - uv'}{v^2}$. **Chain**: $\\frac{d}{dx}[f(g(x))] = f'(g(x))\\,g'(x)$. Standard: $(a^x)' = **a^x \\ln a**$; $(\\log_a x)' = **\\frac{1}{x\\ln a}**$; $(\\tan x)' = \\sec^2 x$; $(\\cot x)' = -\\csc^2 x$; $(\\sec x)' = \\sec x\\tan x$; $(\\csc x)' = -\\csc x\\cot x$.",
        [
          "Sign memory trick: derivatives of ALL '**co-**' functions ($\\cos, \\cot, \\csc$) carry a **MINUS sign**!",
          "Note **$\\frac{d}{dx}(|x|) = \\frac{x}{|x|} = \\operatorname{sgn}(x)$** for $x \\ne 0$ (undefined at $x = 0$).",
          "Note $\\frac{d}{dx}(\\ln |x|) = \\frac{1}{x}$ for all $x \\ne 0$."
        ],
        {
          formulas: [f("Quotient Rule", "\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}"), f("Exp & Log Base a", "(a^x)' = a^x \\ln a,\\quad (\\log_a x)' = \\frac{1}{x\\ln a}")],
          trap: "Writing $(a^x)' = x a^{x-1}$ (power rule!) or forgetting the **$\\ln a$** factor in $(a^x)'$ and $(\\log_a x)'$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Derivatives", "Core"]
        }
      ),
      fc(
        "Tricky Function Derivatives (Degrees, $|x|$, Polynomials)",
        "First-Principle Derivatives",
        "Differentiate $\\sin(x^\\circ)$, $x^x$, and compute $f'(a)$ for a product polynomial $f(x) = (x - a)g(x)$ instantly.",
        "1) $\\frac{d}{dx}(\\sin x^\\circ) = **\\frac{\\pi}{180}\\cos x^\\circ**$. 2) $\\frac{d}{dx}(x^x) = **x^x(1 + \\ln x)**$ ($x > 0$, logarithmic differentiation!). 3) If $f(x) = (x - a)g(x)$, then **$f'(a) = g(a)$** (just cover $(x - a)$ and plug $x = a$ into everything else!).",
        [
          "Shortcut #3 kills giant product questions like $f(x) = (x - 1)(x - 2)\\cdots(x - 10)$ at $x = 5$: $f'(5) = (5-1)(5-2)(5-3)(5-4)(5-6)\\cdots(5-10) = 4!(-5!) = -2880$!",
          "For $y = [f(x)]^{g(x)}$: $\\frac{dy}{dx} = f^g\\left[g'\\ln f + \\frac{g f'}{f}\\right]$ (treat base constant + treat exponent constant, then add!).",
          "If $f(x) = \\sin x$, $n^{\\text{th}}$ derivative is $\\sin\\left(x + \\frac{n\\pi}{2}\\right)$."
        ],
        {
          formulas: [f("x^x Derivative", "\\frac{d}{dx}(x^x) = x^x(1 + \\ln x)"), f("Cover-Up Rule", "f(x)=(x-a)g(x) \\implies f'(a)=g(a)")],
          trap: "Using $x\\cdot x^{x-1}$ or $x^x\\ln x$ for $(x^x)'$ — must add BOTH terms: **$x^x(1 + \\ln x)$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Derivatives", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Algebraic, Trig, GIF & Exp/Log Limits",
        [
          "7 indeterminate forms: $\\frac{0}{0}, \\frac{\\infty}{\\infty}, 0\\cdot\\infty, \\infty-\\infty, 1^\\infty, 0^0, \\infty^0$. Watch $x \\to -\\infty$: $\\sqrt{x^2} = -x$!",
          "Trig ($x \\to 0$): $\\frac{1-\\cos ax}{x^2} \\to \\frac{a^2}{2}$, $\\frac{x-\\sin x}{x^3} \\to \\frac{1}{6}$, $\\frac{\\tan x - x}{x^3} \\to \\frac{1}{3}$, $\\frac{\\tan x - \\sin x}{x^3} \\to \\frac{1}{2}$, $\\frac{\\sin x^\\circ}{x} \\to \\frac{\\pi}{180}$.",
          "GIF traps: $\\left[\\frac{\\sin x}{x}\\right] \\to 0$, $\\left[\\frac{\\tan x}{x}\\right] \\to 1$, $\\left[\\frac{x}{\\sin x}\\right] \\to 1$, $\\left[\\frac{\\arctan x}{x}\\right] \\to 0$.",
          "$1^\\infty$: $\\lim f^g = e^{\\lim g(f-1)}$; $\\lim_{x\\to 0}(\\frac{a^x+b^x+c^x}{3})^{1/x} = (abc)^{1/3}$; growth $\\ln x \\ll x^q \\ll a^x \\ll x! \\ll x^x$."
        ],
        {
          highYield: true,
          values: [v("[sin x / x] at 0", "0 (NOT 1!)"), v("sin x deg / x at 0", "pi / 180")],
          formulas: [f("1^infty", "\\lim f^g = e^{\\lim g(f-1)}"), f("Sqrt Diff", "\\lim_{x\\to\\infty}(\\sqrt{ax^2+bx+c}-\\sqrt{a}x)=\\frac{b}{2\\sqrt{a}}")]
        }
      ),
      note(
        "Maclaurin Series, Squeeze & First-Principle Derivatives",
        [
          "Maclaurin: $\\sin x = x - \\frac{x^3}{6}$, $\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24}$, $\\tan x = x + \\frac{x^3}{3} + \\frac{2x^5}{15}$, $\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3}$, $\\arctan x = x - \\frac{x^3}{3}$.",
          "Squeeze: $\\lim_{n\\to\\infty}\\frac{\\sum_{k=1}^n [kx]}{n^2} = \\frac{x}{2}$; $\\lim_{n\\to\\infty}(\\sum a_i^n)^{1/n} = \\max(a_i)$.",
          "Derivatives: $f'(a) = \\lim_{h\\to 0}\\frac{f(a+h)-f(a)}{h}$; $(x^x)' = x^x(1+\\ln x)$; cover-up rule $f(x)=(x-a)g(x) \\implies f'(a) = g(a)$."
        ],
        {
          highYield: true,
          values: [v("tan x vs sin x", "x + x^3/3 vs x - x^3/6"), v("Symmetric Quotient", "Exists for |x| at 0 (not diff!)")],
          formulas: [f("(1+x)^(1/x)", "e\\left(1-\\frac{x}{2}+\\frac{11}{24}x^2\\right)"), f("Floor Sum", "\\lim_{n\\to\\infty}\\frac{\\sum [kx]}{n^2}=\\frac{x}{2}")]
        }
      )
    ],
    mindMap: [
      branch("Algebraic & Trig Limits", "Forms, x->-inf & GIF traps", [
        ["Forms & Radicals", "7 indet; x->-inf => sqrt(x^2)=-x", "\\lim_{x\\to a}\\frac{x^n-a^n}{x-a}=na^{n-1}", true],
        ["Trig & GIF", "[sin x/x]->0, [tan x/x]->1; deg pi/180", "\\lim_{x\\to 0}\\frac{\\tan x - \\sin x}{x^3}=\\frac{1}{2}", true]
      ]),
      branch("Exp, Log & Series", "1^inf, Maclaurin & Squeeze", [
        ["Exp, Log & 1^inf", "e^(lim g(f-1)); GM shortcut (abc)^(1/3)", "\\lim f^g = e^{\\lim g(f-1)}", true],
        ["Maclaurin & Squeeze", "tan=x+x^3/3; sum[kx]/n^2 -> x/2", "\\lim\\frac{\\sum [kx]}{n^2}=\\frac{x}{2}", true]
      ]),
      branch("First-Principle Derivatives", "Quotients, chain & shortcuts", [
        ["Definition & Rules", "LHD=RHD; (a^x)'=a^x ln a; co-fns negative", "\\frac{f(a+ph)-f(a+qh)}{h}\\to(p-q)f'(a)", true],
        ["Shortcuts", "(x^x)'=x^x(1+ln x); cover-up f'(a)=g(a)", "(x^x)' = x^x(1+\\ln x)", true]
      ])
    ]
  },

  {
    slug: "statistics",
    overview: "Mean/median/mode (ungrouped & grouped), empirical relation, mean deviation (minimum at median!), variance & SD, change of origin/scale, combined variance, coefficient of variation, AP/natural-number variance shortcuts, and wrong-observation corrections.",
    flashcards: [
      fc(
        "Mean, Combined Mean & Weighted Mean",
        "Mean, Median & Mode",
        "Write the arithmetic mean, step-deviation shortcut, and combined mean of two datasets.",
        "Ungrouped: $\\bar{x} = \\frac{1}{n}\\sum x_i$; Grouped: $\\bar{x} = \\frac{\\sum f_i x_i}{N}$ ($N = \\sum f_i$). Step-deviation ($u_i = \\frac{x_i - A}{h}$): **$\\bar{x} = A + h\\bar{u}$**. Combined mean: **$\\bar{x} = \\frac{n_1 \\bar{x}_1 + n_2 \\bar{x}_2}{n_1 + n_2}$**.",
        [
          "Algebraic sum of deviations about the mean is ALWAYS ZERO: **$\\sum f_i(x_i - \\bar{x}) = 0$**!",
          "Sum of **squared** deviations **$\\sum f_i(x_i - A)^2$** is strictly **MINIMUM when $A = \\bar{x}$**!",
          "Mean is strongly affected by extreme outliers (unlike median and mode!)."
        ],
        {
          formulas: [f("Combined Mean", "\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}"), f("Zero Deviation Sum", "\\sum f_i(x_i - \\bar{x}) = 0")],
          trap: "Averaging two group means as $\\frac{\\bar{x}_1 + \\bar{x}_2}{2}$ when the group sizes $n_1$ and $n_2$ differ!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mean", "Core"]
        }
      ),
      fc(
        "Median, Mode & Empirical Skewness Relation",
        "Mean, Median & Mode",
        "Write the grouped Median & Mode formulas, the empirical relation for moderately skewed data, and mean/median/mode order under skew.",
        "Median (sort data first!): odd $n \\to x_{(n+1)/2}$; even $n \\to \\frac{x_{n/2} + x_{n/2+1}}{2}$. Grouped: **$M = l + \\left(\\frac{N/2 - cf}{f}\\right)h$** ($cf$ = cumulative freq of class *before* median class). Grouped Mode: **$M_o = l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h$**. **Empirical relation**: **$\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}$**!",
        [
          "Skewness order: Symmetric $\\implies \\bar{x} = M = M_o$; **Right (positive) skew** $\\implies \\bar{x} > M > M_o$; **Left (negative) skew** $\\implies \\bar{x} < M < M_o$.",
          "Rewritten empirical relation: $\\text{Mean} - \\text{Mode} = 3(\\text{Mean} - \\text{Median})$.",
          "For grouped classes with discontinuous boundaries (like $10$–$19$, $20$–$29$), convert to continuous boundaries ($9.5$–$19.5$, $19.5$–$29.5$) before reading $l$ and $h$!"
        ],
        {
          formulas: [f("Empirical Relation", "\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}"), f("Grouped Median", "M = l + \\left(\\frac{N/2 - cf}{f}\\right)h")],
          trap: "Writing $\\text{Mode} = 2\\,\\text{Median} - 3\\,\\text{Mean}$ (swapped coefficients!) or forgetting to sort raw data before finding the median!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Median & Mode", "High-Yield"]
        }
      ),
      fc(
        "Mean Deviation (MD) & Median Minimization",
        "Variance & Standard Deviation",
        "Write Mean Deviation about mean & median, and state which central measure strictly minimizes MD.",
        "$\\text{MD}(\\bar{x}) = \\frac{1}{N}\\sum f_i |x_i - \\bar{x}|$; $\\text{MD}(M) = \\frac{1}{N}\\sum f_i |x_i - M|$. **$\\sum f_i |x_i - A|$ is strictly MINIMUM when $A =$ MEDIAN ($M$)!** (Compare: **$\\sum f_i (x_i - A)^2$** is minimum when $A =$ **MEAN ($\\bar{x}$)**!)",
        [
          "MD of first $n$ natural numbers about their mean $\\frac{n+1}{2}$: **$n$ even $\\to \\frac{n}{4}$**; **$n$ odd $\\to \\frac{n^2 - 1}{4n}$**!",
          "Limitation of MD: ignores algebraic signs via $|\\cdot|$, making it algebraically inconvenient for further analysis (unlike variance/SD).",
          "MD is independent of change of origin ($b$), and scales by $|a|$ under $y = ax + b$."
        ],
        {
          formulas: [f("MD About A", "\\text{MD}(A) = \\frac{1}{N}\\sum f_i |x_i - A|"), f("Minimization Split", "\\min \\sum |x_i-A| \\to \\text{Median};\\quad \\min \\sum (x_i-A)^2 \\to \\text{Mean}")],
          trap: "Saying Mean Deviation is minimized about the mean — **MD is minimized about the MEDIAN**, while **Variance** is minimized about the **MEAN**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mean Deviation", "Trap"]
        }
      ),
      fc(
        "Variance ($\\sigma^2$) & Standard Deviation ($\\sigma$)",
        "Variance & Standard Deviation",
        "Write both equivalent formulas for variance $\\sigma^2$, the relation to any assumed mean $A$, and step-deviation scaling.",
        "$\\sigma^2 = \\frac{1}{N}\\sum f_i(x_i - \\bar{x})^2 = **\\frac{1}{N}\\sum f_i x_i^2 - \\bar{x}^2**$; **SD $\\sigma = \\sqrt{\\sigma^2} \\ge 0$**. Parallel-axis identity (about any point $A$): **$\\frac{1}{N}\\sum f_i(x_i - A)^2 = \\sigma^2 + (\\bar{x} - A)^2$**! Step-deviation ($u_i = \\frac{x_i - A}{h}$): **$\\sigma_x^2 = h^2\\left[\\frac{\\sum f_i u_i^2}{N} - \\bar{u}^2\\right]$**.",
        [
          "Always verify $\\sigma^2 \\ge 0$ (i.e. $\\frac{1}{N}\\sum x_i^2 \\ge \\bar{x}^2$ — Cauchy-Schwarz check to catch arithmetic errors instantly!).",
          "If $\\sigma = 0$, ALL observations in the dataset are strictly identical.",
          "Note JEE uses **population variance** (dividing by **$N$**, NOT $N - 1$) unless explicitly stated 'sample variance'."
        ],
        {
          formulas: [f("Variance Shortcut", "\\sigma^2 = \\frac{1}{N}\\sum f_i x_i^2 - \\left(\\frac{1}{N}\\sum f_i x_i\\right)^2"), f("Assumed Mean Link", "\\frac{1}{N}\\sum (x_i - A)^2 = \\sigma^2 + (\\bar{x} - A)^2")],
          trap: "Forgetting to square $h$ (writing $h$ instead of **$h^2$**) in the step-deviation variance formula $\\sigma_x^2 = h^2 \\sigma_u^2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Variance", "High-Yield"]
        }
      ),
      fc(
        "Change of Origin & Scale ($y = ax + b$)",
        "Variance & Standard Deviation",
        "State how Mean, Median, Mode, Range, MD, SD, and Variance transform under $y_i = ax_i + b$ ($a, b \\in \\mathbb{R}$).",
        "**Location** (Mean, Median, Mode): **$a\\bar{x} + b$** (shift + scale!). **Linear Spread** (Range, QD, MD, **SD $\\sigma$**): **$|a| \\times \\text{old}$** (**INDEPENDENT of origin shift $b$**!). **Variance**: **$a^2 \\sigma_x^2$** (**INDEPENDENT of $b$**, always positive!).",
        [
          "Adding/subtracting a constant (e.g. $x_i \\to x_i + 100$) changes mean/median/mode by $+100$ and leaves **MD, SD, and Variance COMPLETELY UNCHANGED**!",
          "Negating data ($y_i = -x_i$, $a = -1$): flips sign of mean, yet **SD and Variance stay identical** (always use **$|a|$**!).",
          "Watch out for **CV** under shift $x_i \\to x_i + b$: $\\sigma$ stays same while $\\bar{x}$ shifts to $\\bar{x} + b$, so **CV DOES CHANGE**!"
        ],
        {
          formulas: [f("Linear Transform", "\\bar{y} = a\\bar{x}+b,\\quad \\sigma_y = |a|\\sigma_x,\\quad \\sigma_y^2 = a^2\\sigma_x^2")],
          trap: "Multiplying variance by $a$ instead of **$a^2$**, or adding $b$ to SD, or claiming CV stays unchanged when a constant is added to every observation!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Scaling", "High-Yield"]
        }
      ),
      fc(
        "Combined Variance of Two Groups",
        "Variance & Standard Deviation",
        "Write BOTH exact forms of the combined variance $\\sigma^2$ of two groups $(n_1, \\bar{x}_1, \\sigma_1)$ and $(n_2, \\bar{x}_2, \\sigma_2)$.",
        "Let combined mean $\\bar{x} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1+n_2}$, $d_1 = \\bar{x}_1 - \\bar{x}$, $d_2 = \\bar{x}_2 - \\bar{x}$. Form 1: **$\\sigma^2 = \\frac{n_1(\\sigma_1^2 + d_1^2) + n_2(\\sigma_2^2 + d_2^2)}{n_1 + n_2}$**. Form 2 (ultra-fast!): **$\\sigma^2 = \\frac{n_1\\sigma_1^2 + n_2\\sigma_2^2}{n_1 + n_2} + \\frac{n_1 n_2 (\\bar{x}_1 - \\bar{x}_2)^2}{(n_1 + n_2)^2}$**!",
        [
          "For **equal sizes** ($n_1 = n_2$): $\\sigma^2 = \\frac{\\sigma_1^2 + \\sigma_2^2}{2} + \\frac{(\\bar{x}_1 - \\bar{x}_2)^2}{4}$!",
          "Notice combined variance is NEVER less than the weighted average of individual variances (it adds the non-negative 'between-group' term!).",
          "When joining $3+$ groups, always use Form 1: $\\sigma^2 = \\frac{\\sum n_i(\\sigma_i^2 + d_i^2)}{\\sum n_i}$."
        ],
        {
          formulas: [f("Combined Variance", "\\sigma^2 = \\frac{n_1\\sigma_1^2 + n_2\\sigma_2^2}{n_1+n_2} + \\frac{n_1 n_2(\\bar{x}_1 - \\bar{x}_2)^2}{(n_1+n_2)^2}")],
          trap: "Using simple weighted average $\\frac{n_1\\sigma_1^2 + n_2\\sigma_2^2}{n_1+n_2}$ while forgetting the between-group mean-difference term ($d_1^2, d_2^2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Combined Variance", "PYQ"]
        }
      ),
      fc(
        "Variance of First $n$ Natural, Odd, Even & AP Terms",
        "Variance & Standard Deviation",
        "Write the instant closed-form mean and variance for: (1) $1, 2, \\dots, n$, (2) first $n$ odds, (3) first $n$ evens, and (4) any $n$-term AP with diff $d$.",
        "1) **$1, 2, \\dots, n$**: $\\bar{x} = \\frac{n+1}{2}$, **$\\sigma^2 = \\frac{n^2 - 1}{12}$**. 2) **First $n$ odds** ($1, 3, \\dots, 2n-1$): $\\bar{x} = n$, **$\\sigma^2 = \\frac{n^2 - 1}{3}$**. 3) **First $n$ evens** ($2, 4, \\dots, 2n$): $\\bar{x} = n+1$, **$\\sigma^2 = \\frac{n^2 - 1}{3}$**. 4) **Any $n$-term AP (step $d$)**: **$\\sigma^2 = \\frac{(n^2 - 1)d^2}{12}$**!",
        [
          "Check first $n$ **multiples of $k$** ($k, 2k, \\dots, nk$): variance $= \\frac{k^2(n^2 - 1)}{12}$.",
          "Classic JEE favorite: variance of $0, 1, 2, \\dots, n$ (that's **$n + 1$** terms, step $1$!) $= \\frac{(n+1)^2 - 1}{12} = **\\frac{n(n+2)}{12}**$!",
          "Verify for $n = 2$ ($\\{1, 2\\}$): $\\sigma^2 = \\frac{4-1}{12} = 0.25$ (matches $(-0.5)^2 + (0.5)^2$ divided by $2$!)."
        ],
        {
          formulas: [f("AP Variance", "\\sigma^2_{\\text{AP}} = \\frac{(n^2 - 1)d^2}{12}"), f("First n Naturals", "\\sigma^2 = \\frac{n^2 - 1}{12}")],
          trap: "Using $\\frac{n^2 - 1}{12}$ for the $(n + 1)$ integers $0, 1, 2, \\dots, n$ instead of **$\\frac{n(n + 2)}{12}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcuts", "High-Yield"]
        }
      ),
      fc(
        "Wrong-Observation Correction & Deletion Algorithm",
        "Variance & Standard Deviation",
        "State the 3-step exact correction for mean and variance when wrong observation(s) are replaced vs deleted.",
        "1) Recover raw totals: $\\sum x = n\\bar{x}_{\\text{old}}$ and **$\\sum x^2 = n(\\sigma_{\\text{old}}^2 + \\bar{x}_{\\text{old}}^2)$**. 2) Adjust: subtract $x_{\\text{wrong}}$ (and $x_{\\text{wrong}}^2$); add $x_{\\text{right}}$ (and $x_{\\text{right}}^2$) if replaced (skip adding if deleted!). 3) Recompute with $n' = n$ (replaced) or **$n' = n - k$ (deleted)**: $\\sigma_{\\text{new}}^2 = \\frac{\\sum x_{\\text{new}}^2}{n'} - (\\bar{x}_{\\text{new}})^2$!",
        [
          "Shortcut trap check: if the wrong observation happened to equal $\\bar{x}_{\\text{old}}$ and is simply **deleted**, mean stays unchanged while **variance increases** to $\\frac{n}{n-1}\\sigma_{\\text{old}}^2$!",
          "Always verify $\\sum x_{\\text{old}}^2 = n(\\sigma^2 + \\bar{x}^2)$ — never forget the $+\\bar{x}^2$ term!",
          "If two wrong values $(a, b)$ were swapped with $(c, d)$ and $a+b = c+d$, the mean stays identical — only $\\sum x^2$ changes by $(c^2+d^2) - (a^2+b^2)$!"
        ],
        {
          formulas: [f("Recover Sum of Squares", "\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)")],
          trap: "Dividing by $n$ instead of **$n - 1$** when an erroneous entry is removed rather than replaced!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Corrections", "PYQ"]
        }
      ),
      fc(
        "Coefficient of Variation (CV) & Consistency",
        "Variance & Standard Deviation",
        "Define Coefficient of Variation (CV) and state how to judge which dataset is more consistent.",
        "**$\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%$** (dimensionless, unit-free — works even to compare datasets measured in different units like height vs weight!). **Smaller CV $\\implies$ MORE consistent / uniform / less variable** (larger CV $\\implies$ greater variability).",
        [
          "Given equal means ($\\bar{x}_1 = \\bar{x}_2$), simply compare SDs: smaller $\\sigma$ is more consistent.",
          "Given different means, NEVER compare raw $\\sigma$ alone — ALWAYS compute $\\text{CV} = \\frac{\\sigma}{\\bar{x}}\\times 100\\%$!",
          "Remember $\\sigma = \\sqrt{\\text{Var}}$ — don't plug raw variance into the CV numerator!"
        ],
        {
          formulas: [f("Coefficient of Variation", "\\text{CV} = \\frac{\\sigma}{\\bar{x}} \\times 100\\%")],
          trap: "Plugging **variance ($\\sigma^2$)** instead of **SD ($\\sigma$)** into the CV formula, or calling higher CV more consistent!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["CV", "NCERT"]
        }
      ),
      fc(
        "Binomial-Weighted Frequencies & Variance Bound",
        "Variance & Standard Deviation",
        "Write the mean and variance when values $x_k = k$ carry binomial weights $f_k = \\binom{n}{k}$, plus Popoviciu's range bound on variance.",
        "If values $0, 1, 2, \\dots, n$ have frequencies $\\binom{n}{0}, \\binom{n}{1}, \\dots, \\binom{n}{n}$ (total $N = 2^n$): **Mean $= \\frac{n}{2}$** and **Variance $= \\frac{n}{4}$**! (Binomial($n, p=1/2$)!) **Popoviciu's bound**: if all observations lie in $[a, b]$, then **$\\sigma^2 \\le \\frac{(b - a)^2}{4}$**!",
        [
          "For values $a + kd$ with weights $\\binom{n}{k}$: Mean $= a + \\frac{nd}{2}$, Variance $= \\frac{n d^2}{4}$!",
          "Equality in Popoviciu's bound $\\sigma^2 = (b - a)^2/4$ occurs iff half the observations equal $a$ and half equal $b$.",
          "For ANY dataset, **$\\text{SD} \\le \\frac{\\text{Range}}{2}$** (useful instant sanity check in MCQ elimination!)."
        ],
        {
          formulas: [f("Binomial Freqs", "\\bar{x} = \\frac{n}{2},\\quad \\sigma^2 = \\frac{n}{4}"), f("Variance Bound", "\\sigma^2 \\le \\frac{(\\text{Range})^2}{4}")],
          trap: "Computing $\\sum k^2\\binom{n}{k}/2^n = n(n+1)/4$ and forgetting to subtract $\\bar{x}^2 = n^2/4$ (leaving **$n/4$**!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Range, Quartiles & Interquartile Range",
        "Mean, Median & Mode",
        "Define Range, Coefficient of Range, Quartiles ($Q_1, Q_2, Q_3$), and Quartile Deviation (semi-interquartile range).",
        "**Range** $= x_{\\max} - x_{\\min}$; coeff. of range $= \\frac{x_{\\max} - x_{\\min}}{x_{\\max} + x_{\\min}}$. Quartiles split sorted data into 4 equal parts ($Q_2 =$ Median). **IQR** $= Q_3 - Q_1$; **Quartile Deviation (QD)** $= \\frac{Q_3 - Q_1}{2}$; coeff. of QD $= \\frac{Q_3 - Q_1}{Q_3 + Q_1}$.",
        [
          "Unlike Range and SD, **QD is NOT distorted by extreme outliers** in the top/bottom 25% of data.",
          "Under $y = ax + b$: Range and QD both scale by **$|a|$** (independent of $b$).",
          "In a roughly normal distribution: $\\text{MD} \\approx \\frac{4}{5}\\sigma$ and $\\text{QD} \\approx \\frac{2}{3}\\sigma$ ($\\text{QD} < \\text{MD} < \\sigma$)."
        ],
        {
          formulas: [f("Quartile Deviation", "\\text{QD} = \\frac{Q_3 - Q_1}{2}"), f("Normal Spread Link", "\\text{QD} : \\text{MD} : \\sigma \\approx 10 : 12 : 15")],
          trap: "Forgetting to divide $Q_3 - Q_1$ by $2$ when asked for **Quartile Deviation** (semi-IQR)!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Dispersion", "Basics"]
        }
      )
    ],
    notes: [
      note(
        "Central Tendency, MD & Empirical Relation",
        [
          "$\\sum f_i(x_i - \\bar{x}) = 0$; **MD** $= \\frac{1}{N}\\sum f_i |x_i - A|$ is **minimized at $A =$ Median**; **Variance** is **minimized at $A =$ Mean**.",
          "Grouped Median: $l + \\left(\\frac{N/2 - cf}{f}\\right)h$; Grouped Mode: $l + \\left(\\frac{f_1 - f_0}{2f_1 - f_0 - f_2}\\right)h$.",
          "**Mode $= 3\\,\\text{Median} - 2\\,\\text{Mean}$**. Right skew: Mean $>$ Median $>$ Mode."
        ],
        {
          highYield: true,
          values: [v("MD / Var Minimizers", "Median / Mean"), v("Empirical Relation", "Mode = 3 Median - 2 Mean")],
          formulas: [f("Empirical", "\\text{Mode} = 3\\,\\text{Median} - 2\\,\\text{Mean}")]
        }
      ),
      note(
        "Variance, Scaling, Combined Variance & Shortcuts",
        [
          "$\\sigma^2 = \\frac{1}{N}\\sum f_i x_i^2 - \\bar{x}^2$; $\\frac{1}{N}\\sum(x_i-A)^2 = \\sigma^2 + (\\bar{x}-A)^2$; CV $= \\frac{\\sigma}{\\bar{x}}\\times 100\\%$ (**smaller = more consistent**).",
          "Under $y = ax + b$: $\\bar{y}=a\\bar{x}+b$, $\\sigma_y = |a|\\sigma_x$, $\\sigma_y^2 = a^2\\sigma_x^2$ (shift $b$ ignored; CV DOES change!).",
          "Combined variance: $\\frac{n_1\\sigma_1^2 + n_2\\sigma_2^2}{n_1+n_2} + \\frac{n_1 n_2(\\bar{x}_1 - \\bar{x}_2)^2}{(n_1+n_2)^2}$.",
          "AP of $n$ terms (step $d$): $\\sigma^2 = \\frac{(n^2-1)d^2}{12}$ (naturals $1..n$: $\\frac{n^2-1}{12}$; odds/evens: $\\frac{n^2-1}{3}$; $0..n$: $\\frac{n(n+2)}{12}$). Wrong observation: recover $\\sum x^2 = n(\\sigma^2 + \\bar{x}^2)$!"
        ],
        {
          highYield: true,
          values: [v("First n Naturals Var", "(n^2 - 1) / 12"), v("0..n Var (n+1 terms)", "n(n + 2) / 12")],
          formulas: [f("Combined Variance", "\\frac{n_1\\sigma_1^2+n_2\\sigma_2^2}{n_1+n_2}+\\frac{n_1 n_2(\\bar{x}_1-\\bar{x}_2)^2}{(n_1+n_2)^2}"), f("CV", "\\text{CV} = \\frac{\\sigma}{\\bar{x}}\\times 100\\%")]
        }
      )
    ],
    mindMap: [
      branch("Central Tendency & MD", "Mean, median, mode & empirical rule", [
        ["Empirical & Skew", "Mode = 3 Med - 2 Mean; right skew Mean>Med>Mode", "\\text{Mode}=3M-2\\bar{x}", true],
        ["MD Minimization", "sum|x-A| min at Median; sum(x-A)^2 min at Mean", "\\text{MD} = \\frac{1}{N}\\sum f_i|x_i-A|", true]
      ]),
      branch("Variance & Scaling", "Origin/scale, combined & CV", [
        ["Transform y=ax+b", "SD *= |a|, Var *= a^2 (ignore b); CV changes", "\\sigma_y^2 = a^2\\sigma_x^2", true],
        ["Combined Var & CV", "Add between-group d^2 term; smaller CV = consistent", "\\text{CV}=\\frac{\\sigma}{\\bar{x}}\\times 100\\%", true]
      ]),
      branch("Shortcuts & Corrections", "AP variance & wrong values", [
        ["AP & Binomial", "AP: (n^2-1)d^2/12; 0..n: n(n+2)/12; binom: n/4", "\\sigma^2 = \\frac{(n^2-1)d^2}{12}", true],
        ["Wrong Entry", "sum x^2 = n(sigma^2 + mean^2); divide n-1 if deleted", "\\sum x^2 = n(\\sigma^2+\\bar{x}^2)", true]
      ])
    ]
  },

  {
    slug: "probability-11",
    overview: "Sample space & axiomatic probability, odds in favor/against, addition theorem (2 & 3 events), De Morgan & exactly-1/2 shortcuts, Boole/Bonferroni bounds, dice sum counts, playing cards, leap/non-leap 53-Sunday trick, and P&C counting probabilities.",
    flashcards: [
      fc(
        "Axiomatic Probability, Complements & Odds",
        "Sample Space & Axiomatic Probability",
        "State Kolmogorov's 3 probability axioms, the complement rule, and convert odds in favor vs odds against into $P(A)$.",
        "Axioms: (1) $0 \\le P(E) \\le 1$, (2) $P(S) = 1$, (3) For pairwise mutually exclusive $E_i$, $P(\\bigcup E_i) = \\sum P(E_i)$. Complement: **$P(A') = 1 - P(A)$**. **Odds in favor** $m : n$ $\\implies P(A) = **\\frac{m}{m + n}**$. **Odds against** $m : n$ $\\implies P(A) = **\\frac{n}{m + n}**$!",
        [
          "Always check **at least one** problems via complement: $P(\\text{at least one}) = 1 - P(\\text{none})$!",
          "Watch probability assignment validity: sum of all elementary outcome probabilities in $S$ must equal **$1$**, with each $p_i \\in [0, 1]$.",
          "Note: $P(A) = 0$ does not always mean $A = \\emptyset$ in continuous sample spaces (e.g. picking an exact point on $[0, 1]$ has $P = 0$), though for finite equally-likely spaces it does."
        ],
        {
          formulas: [f("Odds Conversion", "\\text{In favor } m:n \\Rightarrow \\frac{m}{m+n},\\quad \\text{Against } m:n \\Rightarrow \\frac{n}{m+n}")],
          trap: "Writing $\\frac{m}{m+n}$ for **odds against** $m : n$ instead of **$\\frac{n}{m+n}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Axioms", "Core"]
        }
      ),
      fc(
        "Event Types: Mutually Exclusive vs Exhaustive",
        "Sample Space & Axiomatic Probability",
        "Distinguish mutually exclusive, exhaustive, and complementary events with their exact set and probability conditions.",
        "**Mutually exclusive** (disjoint): $A_i \\cap A_j = \\emptyset$ ($i \\ne j$) $\\implies P(A \\cup B) = P(A) + P(B)$ (so $P(A) + P(B) \\le 1$). **Exhaustive**: $A_1 \\cup \\dots \\cup A_k = S \\implies P(\\bigcup A_i) = 1$ (so $\\sum P(A_i) \\ge 1$). **Complementary** (both mutually exclusive AND exhaustive): $A \\cap B = \\emptyset$ and $A \\cup B = S \\implies P(A) + P(B) = 1$.",
        [
          "Watch out: two mutually exclusive events with $P(A) > 0, P(B) > 0$ are **never** independent (since $P(A\\cap B) = 0 \\ne P(A)P(B)$!).",
          "In a partition of $S$ (pairwise mutually exclusive + exhaustive), $\\sum P(A_i) = 1$ identically.",
          "An elementary (simple) event contains exactly 1 outcome; a compound event contains $\\ge 2$ outcomes."
        ],
        {
          formulas: [f("Exclusive vs Exhaustive", "\\text{Excl}: P(A)+P(B) \\le 1,\\quad \\text{Exh}: P(A)+P(B) \\ge 1")],
          trap: "Saying mutually exclusive events must satisfy $P(A) + P(B) = 1$ — that requires them to be **exhaustive as well**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Events", "Trap"]
        }
      ),
      fc(
        "Addition Theorem (2 & 3 Events) & De Morgan Laws",
        "Addition Theorem of Probability",
        "Write the 2- and 3-event addition theorems plus exact formulas for 'neither', 'only A', and 'exactly one of A, B'.",
        "$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. **Neither**: $P(A' \\cap B') = 1 - P(A \\cup B)$. **Only A**: $P(A \\cap B') = P(A) - P(A \\cap B)$. **Exactly one of A, B**: **$P(A) + P(B) - 2P(A \\cap B)$**. **3 events**: $P(A\\cup B\\cup C) = \\sum P(A) - \\sum P(A\\cap B) + P(A\\cap B\\cap C)$.",
        [
          "De Morgan in probability: $P(A' \\cup B') = 1 - P(A \\cap B)$ ('at least one does NOT occur').",
          "**3-event exact counts**: **Exactly 1** $= \\sum P(A) - 2\\sum P(A\\cap B) + 3P(A\\cap B\\cap C)$; **Exactly 2** $= \\sum P(A\\cap B) - 3P(A\\cap B\\cap C)$; **At least 2** $= \\sum P(A\\cap B) - 2P(A\\cap B\\cap C)$!",
          "Always sketch a 2- or 3-circle Venn diagram to eliminate sign errors on verbal problems."
        ],
        {
          formulas: [f("Exactly One (2 Events)", "P(A\\Delta B) = P(A) + P(B) - 2P(A\\cap B)"), f("Exactly Two (3 Events)", "\\sum P(A\\cap B) - 3P(A\\cap B\\cap C)")],
          trap: "Writing $P(A) + P(B) - P(A \\cap B)$ for 'exactly one of $A, B$' — must subtract **$2P(A \\cap B)$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Addition Theorem", "High-Yield"]
        }
      ),
      fc(
        "Probability Bounds (Boole's & Bonferroni Inequalities)",
        "Addition Theorem of Probability",
        "State the tightest possible minimum and maximum values of $P(A \\cap B)$ and $P(A \\cup B)$ given $P(A)$ and $P(B)$.",
        "**$\\max(0,\\; P(A) + P(B) - 1) \\le P(A \\cap B) \\le \\min(P(A),\\; P(B))$** and **$\\max(P(A),\\; P(B)) \\le P(A \\cup B) \\le \\min(1,\\; P(A) + P(B))$**.",
        [
          "General Bonferroni lower bound for $n$ events: $P(A_1 \\cap \\dots \\cap A_n) \\ge P(A_1) + \\dots + P(A_n) - (n - 1)$!",
          "General Boole upper bound: $P(A_1 \\cup \\dots \\cup A_n) \\le P(A_1) + \\dots + P(A_n)$.",
          "Quick check: if $P(A) = 0.7$ and $P(B) = 0.8$, then $0.5 \\le P(A \\cap B) \\le 0.7$ and $0.8 \\le P(A \\cup B) \\le 1.0$."
        ],
        {
          formulas: [f("Intersection Bounds", "\\max(0, P(A)+P(B)-1) \\le P(A\\cap B) \\le \\min(P(A), P(B))")],
          trap: "Saying $\\min P(A \\cap B) = 0$ when $P(A) + P(B) > 1$ (impossible by Pigeonhole/Boole — overlap must be at least $P(A) + P(B) - 1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bounds", "PYQ"]
        }
      ),
      fc(
        "Dice Sum Distribution & Counting Shortcuts",
        "Sample Space & Axiomatic Probability",
        "State the exact count of outcomes giving sum $s$ when rolling 2 fair dice (36 outcomes) and 3-dice quick symmetry.",
        "2 fair dice ($36$ outcomes), sum $s \\in [2, 12]$: **count $= s - 1$** for $2 \\le s \\le 7$; **count $= 13 - s$** for $7 \\le s \\le 12$! (Pyramid: $1, 2, 3, 4, 5, \\mathbf{6}, 5, 4, 3, 2, 1$ — most probable sum is **$7$**, $P = 6/36 = 1/6$!)",
        [
          "For **3 fair dice** ($216$ outcomes): sum is symmetric around **$10.5$** ($P(s) = P(21 - s)$; sums $10$ and $11$ tie for max with $27/216 = 1/8$ each!).",
          "Using Stars & Bars for 3-dice sum $s$: coeff of $x^s$ in $(x + x^2 + \\dots + x^6)^3 = x^3(1 - x^6)^3 (1 - x)^{-3}$!",
          "For 2 dice: $P(\\text{doublet}) = 6/36 = 1/6$; $P(\\text{sum } > 9) = (3 + 2 + 1)/36 = 1/6$."
        ],
        {
          formulas: [f("2-Dice Sum Count", "N(s) = \\begin{cases} s - 1, & 2 \\le s \\le 7 \\\\ 13 - s, & 7 \\le s \\le 12 \\end{cases}")],
          trap: "Counting $(3, 4)$ and $(4, 3)$ as only 1 outcome — two dice are **always distinguishable** (all 36 pairs are equally likely)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dice", "High-Yield"]
        }
      ),
      fc(
        "Playing Cards & Drawing With vs Without Replacement",
        "Sample Space & Axiomatic Probability",
        "Break down a standard 52-card deck and state the exact rule for counting 'drawing $r$ cards together' vs 'one by one without replacement'.",
        "**52 cards**: 26 Red (13 Hearts, 13 Diamonds), 26 Black (13 Spades, 13 Clubs). **12 Face cards** (J, Q, K $\\times 4$). **16 Honor cards** (A, K, Q, J $\\times 4$). **4** of each rank (2 to 10, J, Q, K, A). Drawing $r$ cards **simultaneously** uses **combinations ${}^{52}C_r$** (gives the exact same probability as drawing one by one **without replacement** for symmetric events!).",
        [
          "Drawing 2 cards of same suit: $\\frac{4 \\times {}^{13}C_2}{{}^{52}C_2} = \\frac{12}{51} = \\frac{4}{17}$.",
          "Drawing 2 cards of same rank (a pair): $\\frac{13 \\times {}^{4}C_2}{{}^{52}C_2} = \\frac{3}{51} = \\frac{1}{17}$.",
          "Drawing 1 King and 1 Queen (unordered!): $\\frac{4 \\times 4}{{}^{52}C_2} = \\frac{8}{663}$ (watch order: if asked 'King FIRST, then Queen', divide by $2$: $\\frac{4}{52}\\cdot\\frac{4}{51} = \\frac{4}{663}$!)."
        ],
        {
          formulas: [f("Deck Counts", "52 = 26\\text{R}+26\\text{B},\\; 12\\text{ Face},\\; 16\\text{ Honor}")],
          trap: "Including **Aces** in the count of face cards — Aces are **honor** cards (16 total), NOT **face** cards (12 total: J, Q, K only)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cards", "Trap"]
        }
      ),
      fc(
        "Leap Year vs Non-Leap Year (53-Weekday Shortcut)",
        "Sample Space & Axiomatic Probability",
        "State the exact probabilities of 53 Sundays, 53 Sundays OR Mondays, and 53 Sundays AND Mondays in both non-leap and leap years.",
        "**Non-leap year** ($365 = 52\\times 7 + 1 \\implies$ **1 odd day**): $P(53\\text{ Sun}) = **1/7**$; $P(53\\text{ Sun OR Mon}) = 2/7$; $P(53\\text{ Sun AND Mon}) = **0**$. **Leap year** ($366 = 52\\times 7 + 2 \\implies$ **2 consecutive odd days**, 7 equally likely pairs): $P(53\\text{ Sun}) = **2/7**$; $P(53\\text{ Sun OR Mon}) = **3/7**$ (Sat-Sun, Sun-Mon, Mon-Tue); $P(53\\text{ Sun AND Mon}) = **1/7**$ (Sun-Mon)!",
        [
          "Century leap-year rule: divisible by $400$ (e.g. $2000$ IS a leap year, **$1900, 2100$ are NOT** leap years!).",
          "For **February in a leap year** ($29 = 4\\times 7 + 1$): $P(5\\text{ Sundays}) = 1/7$; non-leap Feb ($28$ days): $P(5\\text{ Sundays}) = 0$.",
          "For a 31-day month ($31 = 4\\times 7 + 3$): $P(5\\text{ Sundays}) = 3/7$."
        ],
        {
          formulas: [f("Leap Year 53 Days", "P(\\text{Sun})=\\frac{2}{7},\\; P(\\text{Sun}\\cup\\text{Mon})=\\frac{3}{7},\\; P(\\text{Sun}\\cap\\text{Mon})=\\frac{1}{7}")],
          trap: "Writing $P(53\\text{ Sun OR Mon}) = 4/7$ in a leap year by forgetting the overlap **Sun-Mon** (double-counted!) — correct answer is **$\\frac{2}{7} + \\frac{2}{7} - \\frac{1}{7} = \\frac{3}{7}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Calendar", "PYQ"]
        }
      ),
      fc(
        "Equally-Likely Trap: Identical Balls & Coins",
        "Sample Space & Axiomatic Probability",
        "Explain why identical balls MUST be treated as distinct when calculating probability, and give the coin-toss binomial formula.",
        "If a bag has 3 identical red and 2 identical blue balls, treating outcomes as indistinguishable violates equal likelihood! **ALWAYS treat identical balls of the same color as DISTINCT** ($R_1, R_2, R_3, B_1, B_2$) and use ${}^5C_2 = 10$ in the denominator! For $n$ fair coins ($2^n$ equally likely outcomes): $P(\\text{exact } k\\text{ heads}) = **\\frac{{}^nC_k}{2^n}**$.",
        [
          "Example: probability of **at least 2 heads** in 4 fair coin tosses: $1 - \\frac{{}^4C_0 + {}^4C_1}{16} = 1 - \\frac{5}{16} = **\\frac{11}{16}**$.",
          "Same rule for letters in a word (like 'ASSASSINATION'): distinguish identical letters when setting up the sample space (the $p!q!$ cancels in numerator & denominator when checking positions — **both give the same probability** only if counted consistently!).",
          "Check: probability that two particular letters (say two 'S's) are adjacent in a word of $n$ letters with $p$ identical 'S's is easily computed by treating all letters as distinct and dividing by $n!$!"
        ],
        {
          formulas: [f("Fair Coin Exact k", "P(X = k) = \\frac{{}^nC_k}{2^n}")],
          trap: "Saying $P(\\text{2 heads in 2 coins}) = 1/3$ using $\\{0H, 1H, 2H\\}$ — outcomes HH, HT, TH, TT are equally likely, so $P(2H) = **1/4**$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equally Likely", "Trap"]
        }
      ),
      fc(
        "Word, Digit & Gap-Method Probabilities",
        "Sample Space & Axiomatic Probability",
        "Solve classic arrangement probabilities: 'all vowels together', 'no two vowels together', and 'A always before B'.",
        "Among $n$ distinct letters with $k$ vowels: **All vowels together**: $\\frac{(n-k+1)!\\,k!}{n!}$. **No two vowels together** (gap method): $\\frac{(n-k)!\\cdot {}^{n-k+1}P_k}{n!} = \\frac{{}^{n-k+1}C_k}{{}^{n}C_k}$! **Specific letter $A$ precedes $B$** (not necessarily adjacent): **$1/2$** (and $k$ specified letters in exact fixed order: **$1/k!$**!).",
        [
          "Watch the gorgeous simplification for 'no two vowels together': $\\frac{{}^{n-k+1}C_k}{{}^{n}C_k}$ works even when vowels are identical!",
          "For **random 4-letter word from 'MATHEMATICS'** or **10 people in a row with $A, B$ adjacent**: $A, B$ adjacent in a **line** $= \\frac{2(n-1)!}{n!} = \\mathbf{\\frac{2}{n}}$; in a **circle** $= \\frac{2(n-2)!}{(n-1)!} = \\mathbf{\\frac{2}{n - 1}}$!",
          "Notice the circle probability of 2 people sitting next to each other is **$\\frac{2}{n - 1}$** (NOT $\\frac{2}{n}$!)!"
        ],
        {
          formulas: [f("A & B Adjacent", "\\text{Line}: \\frac{2}{n},\\quad \\text{Circle}: \\frac{2}{n - 1}"), f("Fixed Relative Order", "P = \\frac{1}{k!}")],
          trap: "Giving $\\frac{2}{n}$ instead of **$\\frac{2}{n - 1}$** for the probability that two specific people sit adjacent at a round table!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["P&C Probability", "PYQ"]
        }
      ),
      fc(
        "Number-Theory & Modular Residue Probability",
        "Sample Space & Axiomatic Probability",
        "How do you quickly find the probability that $a + b$, $ab$, or $a^2 + b^2$ is divisible by 3 (or 4, 5) when picking from $\\{1, \\dots, 3n\\}$?",
        "Partition the set into **residue classes mod $m$** ($R_0, R_1, \\dots, R_{m-1}$)! Example for **$3$** ($n$ numbers each in $0, 1, 2 \\bmod 3$): (1) **$3 \\mid (a + b)$**: both from $R_0$, OR one from $R_1$ & one from $R_2$. (2) **$3 \\mid ab$**: at least one from $R_0$ ($= 1 - P(\\text{both from } R_1 \\cup R_2)$!). (3) **$3 \\mid (a^2 + b^2)$**: since $x^2 \\equiv 0, 1 \\pmod 3$, requires **both from $R_0$**!",
        [
          "Check **quadratic residues**: mod $3$: $x^2 \\equiv 0, 1$; mod $4$: $x^2 \\equiv 0, 1$; mod $5$: $x^2 \\equiv 0, 1, 4$.",
          "Classic **divisible by $3$** for 2 distinct numbers picked from $\\{1, \\dots, 30\\}$ ($10$ in each class): $P(3 \\mid a^3 + b^3) = P(3 \\mid a + b) = \\frac{\\binom{10}{2} + 10\\cdot 10}{\\binom{30}{2}} = \\frac{145}{435} = \\mathbf{1/3}$!",
          "Watch **with replacement** vs **without replacement** wording carefully (determines $n^2$ vs $\\binom{n}{2}$!)."
        ],
        {
          formulas: [f("Residue Split (mod 3)", "x^2 \\equiv 0, 1\\;(\\bmod\\,3),\\quad x^3 \\equiv x\\;(\\bmod\\,3)")],
          trap: "Using $P(a^2 + b^2 \\text{ div by } 3) = 1/3$ instead of checking squares mod 3 (since $1 + 1 = 2 \\not\\equiv 0$, both MUST be multiples of 3!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Divisibility", "PYQ"]
        }
      ),
      fc(
        "Geometric Probability (1D & 2D Continuous Sample Space)",
        "Sample Space & Axiomatic Probability",
        "State the formula for geometric probability and solve the classic 'meeting in a 1-hour window' problem.",
        "$P(E) = \\frac{\\text{Measure of favorable region}}{\\text{Measure of total sample space}}$ (length in 1D, area in 2D, volume in 3D). **Meeting problem**: two people arrive uniformly in $[0, T]$ and wait time $w$: $|x - y| \\le w$ cuts off two corner triangles of side $(T - w)$, giving **$P = 1 - \\left(1 - \\frac{w}{T}\\right)^2$**!",
        [
          "Check $T = 60\\,\\text{min}, w = 15\\,\\text{min}$: $P = 1 - (45/60)^2 = 1 - 9/16 = **7/16**$!",
          "Random point in a circle of radius $R$: probability it is closer to the **center** than to the **circumference** ($r < R/2$) is $\\frac{\\pi(R/2)^2}{\\pi R^2} = **1/4**$ (NOT $1/2$!)!",
          "Breaking a stick of length $L$ at 2 random points into a triangle: area ratio $= **1/4**$!"
        ],
        {
          formulas: [f("Meeting Window", "P(|x-y| \\le w) = 1 - \\left(1 - \\frac{w}{T}\\right)^2"), f("Closer to Center", "P = \\frac{\\pi(R/2)^2}{\\pi R^2} = \\frac{1}{4}")],
          trap: "Answering $1/2$ instead of **$1/4$** for 'point in a circle closer to center than boundary' (probability scales with **AREA**, $\\propto r^2$!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Geometric", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Axioms, Odds, Addition Theorem & Bounds",
        [
          "Odds in favor $m:n \\implies P = \\frac{m}{m+n}$; Odds against $m:n \\implies P = \\frac{n}{m+n}$. At least one $= 1 - P(\\text{none})$.",
          "Mutually exclusive: $P(A\\cap B) = 0, P(A)+P(B)\\le 1$. Exhaustive: $P(A\\cup B) = 1, P(A)+P(B)\\ge 1$.",
          "Exactly 1 of 2: $P(A)+P(B)-2P(A\\cap B)$. 3 events: Exactly 2 $= \\sum P(A\\cap B) - 3P(A\\cap B\\cap C)$.",
          "Bounds: $\\max(0, P(A)+P(B)-1) \\le P(A\\cap B) \\le \\min(P(A), P(B))$."
        ],
        {
          highYield: true,
          values: [v("Odds Against m:n", "P(A) = n / (m + n)"), v("Circle: A, B Adjacent", "2 / (n - 1)")],
          formulas: [f("Boole Bound", "P(A\\cap B) \\ge P(A)+P(B)-1"), f("Exactly One", "P(A)+P(B)-2P(A\\cap B)")]
        }
      ),
      note(
        "Dice, Cards, Calendars & Classic Shortcuts",
        [
          "2 dice sum $s$: count $= s - 1$ ($2\\le s\\le 7$) or $13 - s$ ($7\\le s\\le 12$). Cards: 52 total, **12 face** (J,Q,K), **16 honor** (A,K,Q,J).",
          "Leap year: $P(53\\text{ Sun}) = 2/7$, $P(53\\text{ Sun}\\cup\\text{Mon}) = 3/7$, $P(53\\text{ Sun}\\cap\\text{Mon}) = 1/7$.",
          "Always treat identical balls as distinct; $A$ & $B$ adjacent in line $= 2/n$, in circle $= 2/(n-1)$; meeting window $P = 1 - (1 - w/T)^2$."
        ],
        {
          highYield: true,
          values: [v("Leap Year 53 Sun or Mon", "3 / 7"), v("Face vs Honor Cards", "12 vs 16")],
          formulas: [f("Meeting Prob", "P = 1 - \\left(1 - \\frac{w}{T}\\right)^2")]
        }
      )
    ],
    mindMap: [
      branch("Axioms & Addition", "Odds, events & Boole bounds", [
        ["Odds & Events", "Against m:n => n/(m+n); excl != exhaustive", "P(A)+P(B)-2P(A\\cap B)", true],
        ["Bounds", "max(0, P+Q-1) <= P(A&B) <= min(P,Q)", "\\max(0, P(A)+P(B)-1)", true]
      ]),
      branch("Classic Setups", "Dice, cards, calendars & P&C", [
        ["Dice, Cards & Year", "Sum 7 max 6/36; 12 face; leap 53 Sun=2/7, Sun|Mon=3/7", "", true],
        ["P&C & Geometric", "Adjacent line 2/n, circle 2/(n-1); meeting 1-(1-w/T)^2", "1-\\left(1-\\frac{w}{T}\\right)^2", true]
      ])
    ]
  }
];

export default PACK;