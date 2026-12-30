import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "vector-algebra",
    overview: "Vector algebra, collinearity & section/centroid/incenter vectors, dot product & projections/work, cross product & torque/areas, scalar triple product (box product & volume/coplanarity), and vector triple product & Lagrange's identity.",
    flashcards: [
      fc(
        "Position Vectors, Section Formula & Collinearity",
        "Scalar (Dot) & Vector (Cross) Products",
        "Write the internal/external section vector formula, triangle/tetrahedron centroid & incenter vectors, and the 3-point collinearity test.",
        "Point $P$ dividing $AB$ internally in $m:n$: $\\vec{r}_P = \\frac{m\\vec{b} + n\\vec{a}}{m + n}$ (externally: $\\frac{m\\vec{b} - n\\vec{a}}{m - n}$). Triangle centroid: $\\frac{\\vec{a} + \\vec{b} + \\vec{c}}{3}$; incenter: $\\frac{a\\vec{a} + b\\vec{b} + c\\vec{c}}{a + b + c}$ ($a = |\\vec{BC}|$). **Collinearity** of $A, B, C$: $\\exists\\, x, y, z$ (not all zero) with $x\\vec{a} + y\\vec{b} + z\\vec{c} = \\vec{0}$ AND $x + y + z = 0$ (equivalently $(\\vec{b} - \\vec{a}) \\times (\\vec{c} - \\vec{a}) = \\vec{0}$).",
        [
          "Remember $\\vec{AB} = \\vec{b} - \\vec{a}$ (head minus tail) — the single most common sign slip in vector problems.",
          "Unit vector along $\\vec{a}$: $\\hat{a} = \\frac{\\vec{a}}{|\\vec{a}|}$; internal angle bisector of $\\vec{a}, \\vec{b}$ is along $\\lambda(\\hat{a} + \\hat{b})$, NOT $\\vec{a} + \\vec{b}$ unless $|\\vec{a}| = |\\vec{b}|$.",
          "Four points $A, B, C, D$ are coplanar iff $\\exists\\, x, y, z, w$ (not all zero) with $\\sum x\\vec{a} = \\vec{0}$ AND $\\sum x = 0$."
        ],
        {
          formulas: [f("Internal Section", "\\vec{r}_P = \\frac{m\\vec{b} + n\\vec{a}}{m + n}"), f("Collinear Condition", "x\\vec{a}+y\\vec{b}+z\\vec{c}=\\vec{0},\\; x+y+z=0")],
          trap: "Writing $\\vec{a} + \\vec{b}$ as the angle-bisector direction of two vectors of different magnitudes (must normalize to $\\hat{a} + \\hat{b}$ first).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vectors", "Core"]
        }
      ),
      fc(
        "Dot Product: Projections, Work & Angle Traps",
        "Scalar (Dot) & Vector (Cross) Products",
        "Write $\\vec{a}\\cdot\\vec{b}$, scalar & vector projection of $\\vec{a}$ on $\\vec{b}$, work done, and the unit-sum identity.",
        "$\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta$ ($\\theta \\in [0, \\pi]$). **Scalar projection of $\\vec{a}$ on $\\vec{b}$**: $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\vec{a}\\cdot\\hat{b}$. **Vector projection of $\\vec{a}$ on $\\vec{b}$**: $(\\vec{a}\\cdot\\hat{b})\\hat{b} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$. Work: $W = \\vec{F}\\cdot\\vec{d}$. For unit vectors $\\hat{a}, \\hat{b}$ at angle $\\theta$: $|\\hat{a} - \\hat{b}| = 2\\sin(\\theta/2)$ and $|\\hat{a} + \\hat{b}| = 2\\cos(\\theta/2)$.",
        [
          "Denominator in projection of $\\vec{a}$ on $\\vec{b}$ is $|\\vec{b}|$ (the target vector you project onto).",
          "Orthogonal vectors ($\\theta = 90^\\circ$): $\\vec{a}\\cdot\\vec{b} = 0$ (for non-zero vectors).",
          "For $\\vec{d}_1 = \\vec{a} + \\vec{b}$ and $\\vec{d}_2 = \\vec{a} - \\vec{b}$: perpendicular iff $|\\vec{a}| = |\\vec{b}|$; equal magnitude iff $\\vec{a}\\cdot\\vec{b} = 0$."
        ],
        {
          formulas: [f("Vector Projection", "\\text{Proj}_{\\vec{b}}\\vec{a} = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}"), f("Unit Diff / Sum", "|\\hat{a} - \\hat{b}| = 2\\sin\\frac{\\theta}{2},\\quad |\\hat{a} + \\hat{b}| = 2\\cos\\frac{\\theta}{2}")],
          trap: "Dividing by $|\\vec{a}|$ instead of $|\\vec{b}|$ when projecting $\\vec{a}$ on $\\vec{b}$, or writing $|\\hat{a} - \\hat{b}| = 2\\sin\\theta$ instead of $2\\sin(\\theta/2)$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dot Product", "High-Yield"]
        }
      ),
      fc(
        "Cross Product: Non-Commutativity, Torque & Areas",
        "Scalar (Dot) & Vector (Cross) Products",
        "State $\\vec{a}\\times\\vec{b}$, torque/moment formulas, and exact area formulas for triangles and parallelograms (sides vs diagonals).",
        "$\\vec{a}\\times\\vec{b} = |\\vec{a}||\\vec{b}|\\sin\\theta\\,\\hat{n}$ (right-hand rule; $\\vec{b}\\times\\vec{a} = -\\vec{a}\\times\\vec{b}$). Torque about origin: $\\vec{\\tau} = \\vec{r} \\times \\vec{F}$; moment of $\\vec{F}$ at $\\vec{r}$ about $\\vec{a}$: $(\\vec{r} - \\vec{a}) \\times \\vec{F}$. **Areas**: $\\triangle ABC$ with sides $\\vec{AB}, \\vec{AC}$: $\\frac{1}{2}|\\vec{AB}\\times\\vec{AC}|$; parallelogram with **sides** $\\vec{a}, \\vec{b}$: $|\\vec{a}\\times\\vec{b}|$; parallelogram with **diagonals** $\\vec{d}_1, \\vec{d}_2$: $\\frac{1}{2}|\\vec{d}_1 \\times \\vec{d}_2|$.",
        [
          "Basis cyclic order: $\\hat{i}\\times\\hat{j} = \\hat{k}$, $\\hat{j}\\times\\hat{k} = \\hat{i}$, $\\hat{k}\\times\\hat{i} = \\hat{j}$ (reverse order flips sign).",
          "Lagrange identity: $|\\vec{a} \\times \\vec{b}|^2 = |\\vec{a}|^2 |\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2$.",
          "Unit vector perpendicular to both $\\vec{a}$ and $\\vec{b}$: $\\pm\\frac{\\vec{a} \\times \\vec{b}}{|\\vec{a} \\times \\vec{b}|}$."
        ],
        {
          formulas: [f("Side Parallelogram Area", "A_{\\text{sides}} = |\\vec{a}\\times\\vec{b}|"), f("Diag Parallelogram Area", "A_{\\text{diags}} = \\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|"), f("Lagrange Square", "|\\vec{a}\\times\\vec{b}|^2 = a^2 b^2 - (\\vec{a}\\cdot\\vec{b})^2")],
          trap: "Using $|\\vec{d}_1 \\times \\vec{d}_2|$ without $\\frac{1}{2}$ for diagonals of a parallelogram, or writing $\\vec{F} \\times \\vec{r}$ instead of $\\vec{r} \\times \\vec{F}$ for torque.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cross Product", "High-Yield"]
        }
      ),
      fc(
        "Scalar Triple Product (Box Product): Volume & Coplanarity",
        "Scalar Triple Product & Vector Triple Product",
        "Write $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$, cyclic rules, volume of parallelepiped vs tetrahedron, and coplanarity.",
        "Box product: $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})$. **Cyclic**: $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = [\\vec{b}\\;\\vec{c}\\;\\vec{a}] = [\\vec{c}\\;\\vec{a}\\;\\vec{b}]$; swapping any two flips sign ($-[\\vec{a}\\;\\vec{c}\\;\\vec{b}]$). **Parallelepiped volume** (coterminous edges $\\vec{a}, \\vec{b}, \\vec{c}$): $|\\,[\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\,|$; **Tetrahedron volume**: $\\frac{1}{6}|\\,[\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\,|$. **Coplanar vectors**: $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = 0$.",
        [
          "For 4 points $A, B, C, D$ to be coplanar: set $[\\vec{AB}\\;\\vec{AC}\\;\\vec{AD}] = 0$ (using edge vectors, NOT position vectors).",
          "Scalar scaling: $[k\\vec{a}\\;\\vec{b}\\;\\vec{c}] = k[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$; sum split: $[(\\vec{a}+\\vec{d})\\;\\vec{b}\\;\\vec{c}] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}] + [\\vec{d}\\;\\vec{b}\\;\\vec{c}]$.",
          "Any box product with two equal or collinear vectors equals $0$."
        ],
        {
          formulas: [f("Parallelepiped Vol", "V_{\\text{para}} = |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|"), f("Tetrahedron Vol", "V_{\\text{tet}} = \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|"), f("Coplanar 4 Points", "[\\vec{AB}\\;\\vec{AC}\\;\\vec{AD}] = 0")],
          trap: "Forgetting the $\\frac{1}{6}$ factor for a tetrahedron, or testing coplanarity of 4 points using position vectors instead of $\\vec{AB}, \\vec{AC}, \\vec{AD}$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["STP", "High-Yield"]
        }
      ),
      fc(
        "Vector Triple Product (BAC-CAB Rule) & Quadruple Products",
        "Scalar Triple Product & Vector Triple Product",
        "Write the BAC-CAB expansion of $\\vec{a} \\times (\\vec{b} \\times \\vec{c})$, highlight bracket grouping, and state $(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d})$.",
        "**BAC-CAB**: $\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$ (lies in the plane of $\\vec{b}$ and $\\vec{c}$). **Right-grouped**: $(\\vec{a}\\times\\vec{b})\\times\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$. **Dot of two cross products**: $(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$.",
        [
          "Cross product is NOT associative: $\\vec{a} \\times (\\vec{b} \\times \\vec{c}) \\ne (\\vec{a} \\times \\vec{b}) \\times \\vec{c}$ in general.",
          "Jacobi identity: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) + \\vec{b}\\times(\\vec{c}\\times\\vec{a}) + \\vec{c}\\times(\\vec{a}\\times\\vec{b}) = \\vec{0}$.",
          "Cross of two cross products: $(\\vec{a}\\times\\vec{b})\\times(\\vec{c}\\times\\vec{d}) = [\\vec{a}\\;\\vec{b}\\;\\vec{d}]\\vec{c} - [\\vec{a}\\;\\vec{b}\\;\\vec{c}]\\vec{d}$."
        ],
        {
          formulas: [f("BAC-CAB", "\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}"), f("Dot Quadruple", "(\\vec{a}\\times\\vec{b})\\cdot(\\vec{c}\\times\\vec{d}) = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})")],
          trap: "Pairing the outer vector with the middle vector instead of the far vector in $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["VTP", "High-Yield"]
        }
      ),
      fc(
        "STP Identities & Orthogonal Vector Resolution",
        "Scalar Triple Product & Vector Triple Product",
        "State $[(\\vec{a}\\times\\vec{b})\\;(\\vec{b}\\times\\vec{c})\\;(\\vec{c}\\times\\vec{a})]$ and the orthogonal resolution of a vector along $\\hat{n}$.",
        "$[(\\vec{a}\\times\\vec{b})\\;(\\vec{b}\\times\\vec{c})\\;(\\vec{c}\\times\\vec{a})] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$. Orthogonal decomposition of any vector $\\vec{r}$ relative to unit vector $\\hat{n}$: $\\vec{r} = (\\vec{r}\\cdot\\hat{n})\\hat{n} + \\hat{n} \\times (\\vec{r} \\times \\hat{n})$ (parallel part plus perpendicular part).",
        [
          "By BAC-CAB, $\\hat{n} \\times (\\vec{r} \\times \\hat{n}) = (\\hat{n}\\cdot\\hat{n})\\vec{r} - (\\hat{n}\\cdot\\vec{r})\\hat{n} = \\vec{r} - (\\vec{r}\\cdot\\hat{n})\\hat{n}$.",
          "For three mutually orthogonal vectors $\\vec{a}, \\vec{b}, \\vec{c}$ of equal magnitude $k$: $[\\vec{a}\\;\\vec{b}\\;\\vec{c}] = \\pm k^3$.",
          "Also $[\\vec{a}+\\vec{b}\\; \\vec{b}+\\vec{c}\\; \\vec{c}+\\vec{a}] = 2[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$."
        ],
        {
          formulas: [f("Box Square", "[(\\vec{a}\\times\\vec{b})\\;(\\vec{b}\\times\\vec{c})\\;(\\vec{c}\\times\\vec{a})] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2"), f("Orthogonal Split", "\\vec{r} = (\\vec{r}\\cdot\\hat{n})\\hat{n} + \\hat{n}\\times(\\vec{r}\\times\\hat{n})")],
          trap: "Writing $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$ instead of $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$ for the box product of $(\\vec{a}\\times\\vec{b}), (\\vec{b}\\times\\vec{c}), (\\vec{c}\\times\\vec{a})$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["STP Identities", "PYQ"]
        }
      ),
      fc(
        "Vector Equations & System Solving in 3D Space",
        "Scalar (Dot) & Vector (Cross) Products",
        "How do you solve $\\vec{r} \\times \\vec{a} = \\vec{b}$ given $\\vec{r}\\cdot\\vec{a} = m$?",
        "Taking dot product with $\\vec{a}$ gives $(\\vec{r}\\times\\vec{a})\\cdot\\vec{a} = 0 \\implies \\vec{b}\\cdot\\vec{a} = 0$ (necessary consistency). Crossing $\\vec{a}$ with $\\vec{r} \\times \\vec{a} = \\vec{b}$ gives $|\\vec{a}|^2\\vec{r} - (\\vec{a}\\cdot\\vec{r})\\vec{a} = \\vec{a}\\times\\vec{b}$, so $\\vec{r} = \\frac{(\\vec{r}\\cdot\\vec{a})\\vec{a} + \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$.",
        [
          "When $\\vec{r}\\cdot\\vec{a} = 0$, this simplifies to $\\vec{r} = \\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$.",
          "General solution of $\\vec{r} \\times \\vec{a} = \\vec{b}$ (with $\\vec{a}\\cdot\\vec{b} = 0$) is $\\vec{r} = t\\vec{a} + \\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$ ($t \\in \\mathbb{R}$).",
          "Always verify consistency $\\vec{a}\\cdot\\vec{b} = 0$ before assuming a solution exists."
        ],
        {
          formulas: [f("Solve r x a = b", "\\vec{r} = \\frac{(\\vec{r}\\cdot\\vec{a})\\vec{a} + \\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}")],
          trap: "Writing $\\frac{\\vec{b}\\times\\vec{a}}{|\\vec{a}|^2}$ instead of $\\frac{\\vec{a}\\times\\vec{b}}{|\\vec{a}|^2}$ (sign flips in BAC-CAB).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vector Eq", "PYQ"]
        }
      ),
      fc(
        "Angle Between Vectors & Dot/Cross Ratio Shortcuts",
        "Scalar (Dot) & Vector (Cross) Products",
        "Write $\\cos\\theta$ and $\\sin\\theta$ formulas for angle $\\theta \\in [0, \\pi]$ between $\\vec{a}$ and $\\vec{b}$.",
        "$\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$; $\\sin\\theta = \\frac{|\\vec{a}\\times\\vec{b}|}{|\\vec{a}||\\vec{b}|}$ (non-negative on $[0, \\pi]$). Also $\\tan\\theta = \\frac{|\\vec{a}\\times\\vec{b}|}{\\vec{a}\\cdot\\vec{b}}$ (signed).",
        [
          "Acute angle ($0 \\le \\theta < \\pi/2$): $\\vec{a}\\cdot\\vec{b} > 0$; obtuse angle ($\\pi/2 < \\theta \\le \\pi$): $\\vec{a}\\cdot\\vec{b} < 0$.",
          "Law of cosines in vector form: $|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos\\theta$.",
          "Angle between $\\vec{a}$ and $-\\vec{b}$ is $\\pi - \\theta$, NOT $\\theta$."
        ],
        {
          formulas: [f("Angle Cos & Sin", "\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|},\\quad \\sin\\theta = \\frac{|\\vec{a}\\times\\vec{b}|}{|\\vec{a}||\\vec{b}|}")],
          trap: "Using $\\theta$ instead of $\\pi - \\theta$ for the angle between $\\vec{a}$ and $-\\vec{b}$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Angles", "Core"]
        }
      ),
      fc(
        "Basis Expansion in Non-Coplanar 3D Vectors",
        "Scalar Triple Product & Vector Triple Product",
        "For non-coplanar $\\vec{a}, \\vec{b}, \\vec{c}$ ($[\\vec{a}\\;\\vec{b}\\;\\vec{c}] \\ne 0$), write $x, y, z$ in $\\vec{r} = x\\vec{a} + y\\vec{b} + z\\vec{c}$.",
        "Using Cramer's rule in box products: $x = \\frac{[\\vec{r}\\;\\vec{b}\\;\\vec{c}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]} = \\frac{\\vec{r}\\cdot(\\vec{b}\\times\\vec{c})}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}",
        [
          "Similarly, $y = \\frac{[\\vec{a}\\;\\vec{r}\\;\\vec{c}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$ and $z = \\frac{[\\vec{a}\\;\\vec{b}\\;\\vec{r}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}$.",
          "If $\\vec{a}, \\vec{b}, \\vec{c}$ are mutually orthogonal non-zero vectors, $\\vec{r} = \\frac{\\vec{r}\\cdot\\vec{a}}{|\\vec{a}|^2}\\vec{a} + \\frac{\\vec{r}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b} + \\frac{\\vec{r}\\cdot\\vec{c}}{|\\vec{c}|^2}\\vec{c}$.",
          "Two non-collinear vectors span only a 2D plane, not all of 3D space."
        ],
        {
          formulas: [f("Basis Coeff x", "x = \\frac{[\\vec{r}\\;\\vec{b}\\;\\vec{c}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}"), f("Basis Coeff y,z", "y = \\frac{[\\vec{a}\\;\\vec{r}\\;\\vec{c}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]},\\; z = \\frac{[\\vec{a}\\;\\vec{b}\\;\\vec{r}]}{[\\vec{a}\\;\\vec{b}\\;\\vec{c}]}")],
          trap: "Assuming two non-collinear vectors span all of 3D space instead of a single plane.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Coplanarity", "Core"]
        }
      ),
      fc(
        "Magnitude of Sum/Difference of Two Vectors",
        "Scalar (Dot) & Vector (Cross) Products",
        "Write $|\\vec{a} \\pm \\vec{b}|$, its bounds, when $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}|$, and the 3-unit-vector zero-sum identity.",
        "$|\\vec{a} \\pm \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 \\pm 2|\\vec{a}||\\vec{b}|\\cos\\theta}$. Bounds: $||\\vec{a}| - |\\vec{b}|| \\le |\\vec{a} \\pm \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$. $|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| \\iff \\vec{a}\\cdot\\vec{b} = 0$. For unit vectors with $\\hat{a} + \\hat{b} + \\hat{c} = \\vec{0}$: $\\hat{a}\\cdot\\hat{b} + \\hat{b}\\cdot\\hat{c} + \\hat{c}\\cdot\\hat{a} = -\\frac{3}{2}$.",
        [
          "Squaring $|\\hat{a} + \\hat{b} + \\hat{c}|^2 = 0$ gives $3 + 2(\\hat{a}\\cdot\\hat{b} + \\hat{b}\\cdot\\hat{c} + \\hat{c}\\cdot\\hat{a}) = 0$.",
          "For two unit vectors at $60^\\circ$: $|\\hat{a} + \\hat{b}| = \\sqrt{3}$ and $|\\hat{a} - \\hat{b}| = 1$.",
          "Always square both sides when working with vector norms."
        ],
        {
          formulas: [f("Equal Sum/Diff", "|\\vec{a} + \\vec{b}| = |\\vec{a} - \\vec{b}| \\iff \\vec{a}\\cdot\\vec{b} = 0"), f("3-Unit Sum Zero", "\\hat{a}+\\hat{b}+\\hat{c}=\\vec{0} \\implies \\sum \\hat{a}\\cdot\\hat{b} = -\\frac{3}{2}")],
          trap: "Writing $+\\frac{3}{2}$ instead of $-\\frac{3}{2}$ when three unit vectors sum to $\\vec{0}$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Norms", "High-Yield"]
        }
      ),
      fc(
        "Vector & Scalar Triple Product Sign-Care Checklist",
        "Scalar Triple Product & Vector Triple Product",
        "List the 3 quickest checks to avoid sign or type slips in mixed dot, cross, and triple-product vector expressions.",
        "1) $(\\vec{a}\\cdot\\vec{b})\\vec{c}$ is a scalar multiple of $\\vec{c}$, whereas $\\vec{a} \\times (\\vec{b}\\times\\vec{c})$ is a vector. 2) $(\\vec{a}\\cdot\\vec{b}) \\times \\vec{c}$ is meaningless (scalar cross vector is undefined). 3) Swapping two adjacent entries in $[\\vec{a}\\;\\vec{b}\\;\\vec{c}]$ flips sign once; cyclic shifts preserve sign.",
        [
          "Inside an STP, dot and cross swap freely: $(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c}) = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]$.",
          "Expand inner brackets first in nested cross products.",
          "Test on $\\hat{i}, \\hat{j}, \\hat{k}$ when verifying a complicated vector identity."
        ],
        {
          formulas: [f("Swap Dot & Cross", "(\\vec{a}\\times\\vec{b})\\cdot\\vec{c} = \\vec{a}\\cdot(\\vec{b}\\times\\vec{c})")],
          trap: "Treating $(\\vec{a}\\cdot\\vec{b})\\vec{c}$ as a cross product or forgetting that a single adjacent swap flips the STP sign.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["VTP", "Checklist"]
        }
      )
    ],
    notes: [
      note(
        "Dot, Cross, STP & VTP Essentials",
        [
          "Section: $\\frac{m\\vec{b}+n\\vec{a}}{m+n}$; collinear: $\\sum x\\vec{a}=\\vec{0}$ with $\\sum x=0$. Vector proj of $\\vec{a}$ on $\\vec{b}$: $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}$; $|\\hat{a}-\\hat{b}| = 2\\sin(\\theta/2)$.",
          "Parallelogram area: $|\\vec{a}\\times\\vec{b}|$ (sides) or $\\frac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$ (diagonals). $|\\vec{a}+\\vec{b}| = |\\vec{a}-\\vec{b}| \\iff \\vec{a}\\cdot\\vec{b} = 0$.",
          "STP: parallelepiped $= |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$, tetrahedron $= \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$; 4 coplanar points: $[\\vec{AB}\\;\\vec{AC}\\;\\vec{AD}] = 0$; $[(\\vec{a}\\times\\vec{b})\\;(\\vec{b}\\times\\vec{c})\\;(\\vec{c}\\times\\vec{a})] = [\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2$.",
          "VTP: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$."
        ],
        {
          highYield: true,
          values: [v("Tetrahedron Volume", "(1/6) |[a b c]|"), v("Diag Parallelogram Area", "(1/2) |d1 x d2|")],
          formulas: [f("BAC-CAB", "\\vec{a}\\times(\\vec{b}\\times\\vec{c})=(\\vec{a}\\cdot\\vec{c})\\vec{b}-(\\vec{a}\\cdot\\vec{b})\\vec{c}"), f("Box Square", "[(\\vec{a}\\times\\vec{b})\\;(\\vec{b}\\times\\vec{c})\\;(\\vec{c}\\times\\vec{a})]=[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2")]
        }
      )
    ],
    mindMap: [
      branch("Dot & Cross", "Projections, norms & areas", [
        ["Dot & Projections", "Proj on b uses |b|; |a^- - b^-| = 2 sin(t/2)", "\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}\\vec{b}", true],
        ["Cross & Areas", "Diags area 1/2 |d1 x d2|; |a+b|=|a-b| => perp", "|\\vec{a}\\times\\vec{b}|^2=a^2b^2-(\\vec{a}\\cdot\\vec{b})^2", true]
      ]),
      branch("STP & VTP", "Volumes, coplanarity & BAC-CAB", [
        ["STP & Volumes", "Tet 1/6; 4 pts [AB AC AD]=0; box^2", "\\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|", true],
        ["VTP & Equations", "BAC-CAB; solve r x a = b via a x (r x a)", "\\vec{a}\\times(\\vec{b}\\times\\vec{c})=(\\vec{a}\\cdot\\vec{c})\\vec{b}-(\\vec{a}\\cdot\\vec{b})\\vec{c}", true]
      ])
    ]
  },

  {
    slug: "three-dimensional-geometry",
    overview: "Direction cosines & ratios (l^2+m^2+n^2=1), line equations (vector & Cartesian, normalize signs first), angle & skew vs parallel shortest distance, plane equations (normal, intercept, 3-point, family), point-to-plane distance, foot/image in plane, line-plane angle & intersection, and coplanarity of two lines.",
    flashcards: [
      fc(
        "Direction Cosines (l, m, n) & Direction Ratios (a, b, c)",
        "Direction Cosines & Ratios",
        "Write $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma$, $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma$, and convert DRs $(a, b, c)$ to DCs $(l, m, n)$.",
        "Direction cosines satisfy $l^2 + m^2 + n^2 = 1$ ($\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$), so $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$. From DRs $(a, b, c)$: $(l, m, n) = \\pm\\frac{(a, b, c)}{\\sqrt{a^2+b^2+c^2}}$ (same sign choice for all three). Line equally inclined to axes ($\\alpha = \\beta = \\gamma$): $\\cos\\alpha = \\pm\\frac{1}{\\sqrt{3}}$ ($4$ lines in space).",
        [
          "A line has infinitely many DRs (any non-zero multiple $k(a, b, c)$), but only two sets of DCs: $\\pm(l, m, n)$.",
          "Joining $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$: DRs are $(x_2 - x_1,\\; y_2 - y_1,\\; z_2 - z_1)$.",
          "Angles $\\alpha, \\beta, \\gamma$ are measured with the positive $x, y, z$ axes."
        ],
        {
          formulas: [f("DC Identity", "l^2 + m^2 + n^2 = 1,\\quad \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2"), f("DR to DC", "(l, m, n) = \\pm\\frac{(a, b, c)}{\\sqrt{a^2+b^2+c^2}}")],
          trap: "Writing $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 1$ instead of $2$ (since $3 - 1 = 2$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["DC & DR", "High-Yield"]
        }
      ),
      fc(
        "Vector & Cartesian Equations of a Line (Sign Trap)",
        "Equation of Line & Shortest Distance",
        "Write vector and Cartesian equations of a line through $\\vec{a}(x_1,y_1,z_1)$ along $\\vec{b}(a,b,c)$, and state the mandatory Cartesian sign check.",
        "Vector: $\\vec{r} = \\vec{a} + \\lambda\\vec{b}$. Cartesian: $\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}$ (DRs are $(a, b, c)$, not $(x_1, y_1, z_1)$). **Mandatory sign check**: make coefficients of $x, y, z$ strictly $+1$ before reading $(x_1, y_1, z_1)$ and $(a, b, c)$. For example, $\\frac{1 - x}{2} = \\frac{2y - 4}{6} = \\frac{z + 1}{-3}$ becomes $\\frac{x - 1}{-2} = \\frac{y - 2}{3} = \\frac{z + 1}{-3}$ (point $(1, 2, -1)$, DRs $(-2, 3, -3)$).",
        [
          "If a DR is $0$, such as $\\frac{x - 1}{2} = \\frac{y - 2}{0} = \\frac{z - 3}{1}$, then $y = 2$ is constant (line lies parallel to the $XZ$-plane).",
          "Angle between two lines with DRs $(a_1,b_1,c_1)$ and $(a_2,b_2,c_2)$: $\\cos\\theta = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}$ (perpendicular iff $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$; parallel iff $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$).",
          "General point on line: $(x_1 + \\lambda a,\\; y_1 + \\lambda b,\\; z_1 + \\lambda c)$."
        ],
        {
          formulas: [f("Cartesian Line", "\\frac{x - x_1}{a} = \\frac{y - y_1}{b} = \\frac{z - z_1}{c}"), f("Perpendicular Lines", "a_1 a_2 + b_1 b_2 + c_1 c_2 = 0")],
          trap: "Reading DRs as $(2, 6, -3)$ directly from $\\frac{1 - x}{2} = \\frac{2y - 4}{6} = \\frac{z + 1}{-3}$ without normalizing $x, y, z$ coefficients to $+1$ first.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Line 3D", "Trap"]
        }
      ),
      fc(
        "Shortest Distance Between Skew Lines vs Parallel Lines",
        "Equation of Line & Shortest Distance",
        "Write the shortest-distance formulas for skew lines $\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}_1$, $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}_2$ and for parallel lines ($\\vec{b}_1 = \\vec{b}_2 = \\vec{b}$).",
        "**Skew lines**: $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$ (lines intersect iff numerator $= 0$ and denominator $\\ne 0$). **Parallel lines** ($\\vec{r} = \\vec{a}_1 + \\lambda\\vec{b}$ and $\\vec{r} = \\vec{a}_2 + \\mu\\vec{b}$): $d = \\frac{|(\\vec{a}_2 - \\vec{a}_1) \\times \\vec{b}|}{|\\vec{b}|}$.",
        [
          "Skew lines use a dot product in the numerator and a cross product in the denominator; parallel lines use a cross product in the numerator and a norm in the denominator.",
          "Two lines in 3D are either intersecting, parallel, or skew (non-intersecting and non-parallel).",
          "Always verify $\\vec{b}_1 \\times \\vec{b}_2 \\ne \\vec{0}$ before using the skew formula."
        ],
        {
          formulas: [f("Skew Distance", "d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}"), f("Parallel Lines Dist", "d = \\frac{|(\\vec{a}_2 - \\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}")],
          trap: "Applying the skew-line formula when $\\vec{b}_1$ and $\\vec{b}_2$ are parallel ($\\vec{b}_1 \\times \\vec{b}_2 = \\vec{0}$ gives $0/0$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortest Distance", "High-Yield"]
        }
      ),
      fc(
        "Plane Equations: Normal, Intercept, 3-Point & Family",
        "Planes, Angles & Foot of Perpendicular",
        "Write the normal form, intercept form, 3-point/coplanarity determinant, and family-of-planes equation.",
        "Cartesian plane: $ax + by + cz + d = 0$ (normal DRs $(a, b, c)$). Normal form: $\\vec{r}\\cdot\\hat{n} = p$ ($lx + my + nz = p$, $p \\ge 0$). Intercept form (axes intercepts $a, b, c$): $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$. Family through $\\Pi_1 \\cap \\Pi_2$: $\\Pi_1 + \\lambda \\Pi_2 = 0$.",
        [
          "Plane through $(x_1, y_1, z_1)$ with normal DRs $(a, b, c)$: $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$.",
          "Plane through $(x_1,y_1,z_1), (x_2,y_2,z_2), (x_3,y_3,z_3)$: $\\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\\\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ x_3-x_1 & y_3-y_1 & z_3-z_1 \\end{vmatrix} = 0$.",
          "Angle between two planes uses normal vectors: $\\cos\\theta = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{\\sum a_1^2}\\sqrt{\\sum a_2^2}}$ (perpendicular iff $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$)."
        ],
        {
          formulas: [f("Intercept Plane", "\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1"), f("Plane Family", "\\Pi_1 + \\lambda \\Pi_2 = 0")],
          trap: "Using $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$ for parallel planes instead of perpendicular planes (parallel planes have $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Planes", "Core"]
        }
      ),
      fc(
        "Point-to-Plane Distance, Foot & Image in a Plane",
        "Planes, Angles & Foot of Perpendicular",
        "Write distance from $P(x_1,y_1,z_1)$ to $ax+by+cz+d=0$, parallel-plane gap, and the foot/image ratio formula in a plane.",
        "Distance: $D = \\frac{|ax_1 + by_1 + cz_1 + d|}{\\sqrt{a^2 + b^2 + c^2}}$. Parallel planes gap ($a, b, c$ matched): $\\frac{|d_1 - d_2|}{\\sqrt{a^2 + b^2 + c^2}}$. **Foot $(h, k, l)$** ($k_s = 1$) & **Image $(h, k, l)$** ($k_s = 2$): $\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = \\frac{l - z_1}{c} = -k_s\\frac{ax_1 + by_1 + cz_1 + d}{a^2 + b^2 + c^2}$.",
        [
          "Same-side test for $A$ and $B$ w.r.t. plane $\\Pi$: same side iff $\\Pi(A)\\cdot\\Pi(B) > 0$; opposite sides iff $< 0$.",
          "Volume of tetrahedron with 3 concurrent edges $\\vec{a}, \\vec{b}, \\vec{c}$ from origin is $\\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.",
          "Always verify $a, b, c$ are identical before applying the parallel-plane distance formula."
        ],
        {
          formulas: [f("Point-Plane Dist", "D = \\frac{|ax_1+by_1+cz_1+d|}{\\sqrt{a^2+b^2+c^2}}"), f("Foot / Image Plane", "\\frac{h-x_1}{a}=\\frac{k-y_1}{b}=\\frac{l-z_1}{c}=-k_s\\frac{\\Pi(P)}{a^2+b^2+c^2}")],
          trap: "Using $k_s = 1$ instead of $k_s = 2$ when finding the mirror image in a plane, or forgetting the minus sign.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Plane Distance", "High-Yield"]
        }
      ),
      fc(
        "Line-Plane Angle (sin theta, NOT cos theta) & Coplanarity",
        "Planes, Angles & Foot of Perpendicular",
        "State the angle $\\theta$ between line $(\\vec{b})$ and plane $(\\vec{n})$, line-in-plane conditions, and coplanarity of two lines.",
        "**Line-Plane Angle**: $\\sin\\theta = \\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}$ (**SINE**, because $\\theta$ is between the line and its projection on the plane). Line $(\\vec{r} = \\vec{a} + \\lambda\\vec{b})$ **lies in plane** $(\\vec{r}\\cdot\\vec{n} = d)$ iff $\\vec{b}\\cdot\\vec{n} = 0$ AND $\\vec{a}\\cdot\\vec{n} = d$. Two lines are **coplanar** iff $(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2) = 0$.",
        [
          "Line parallel to plane (not necessarily in it): $\\vec{b}\\cdot\\vec{n} = 0$ (and $\\vec{a}\\cdot\\vec{n} \\ne d$). Line perpendicular to plane: $\\vec{b} \\parallel \\vec{n}$ ($\\frac{a}{l} = \\frac{b}{m} = \\frac{c}{n}$).",
          "To intersect line $\\frac{x-x_1}{l} = \\frac{y-y_1}{m} = \\frac{z-z_1}{n} = \\lambda$ and plane $ax+by+cz+d=0$: substitute $(x_1+l\\lambda, y_1+m\\lambda, z_1+n\\lambda)$ into the plane and solve for $\\lambda$.",
          "Cartesian coplanarity of two lines: $\\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\end{vmatrix} = 0$."
        ],
        {
          formulas: [f("Line-Plane Angle", "\\sin\\theta = \\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}"), f("Coplanar Lines", "(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2) = 0")],
          trap: "Writing $\\cos\\theta$ instead of $\\sin\\theta$ for the angle between a line and a plane.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Line & Plane", "Trap"]
        }
      ),
      fc(
        "Angle Between Two Planes & Bisecting Planes",
        "Planes, Angles & Foot of Perpendicular",
        "Write the angle between planes $a_1x+b_1y+c_1z+d_1=0$ and $a_2x+b_2y+c_2z+d_2=0$, and the bisecting-plane equations.",
        "Angle $\\theta$ between normals $\\vec{n}_1, \\vec{n}_2$: $\\cos\\theta = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{a_1^2+b_1^2+c_1^2}\\sqrt{a_2^2+b_2^2+c_2^2}}$. Bisecting planes: $\\frac{a_1x+b_1y+c_1z+d_1}{\\sqrt{a_1^2+b_1^2+c_1^2}} = \\pm \\frac{a_2x+b_2y+c_2z+d_2}{\\sqrt{a_2^2+b_2^2+c_2^2}}$ (with $d_1, d_2 > 0$, '+' contains origin).",
        [
          "Two planes are perpendicular iff $a_1 a_2 + b_1 b_2 + c_1 c_2 = 0$.",
          "Two planes are parallel iff $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$ (coincident if ratio also equals $\\frac{d_1}{d_2}$).",
          "Angle between two planes equals the angle between their normal vectors."
        ],
        {
          formulas: [f("Angle of Planes", "\\cos\\theta = \\frac{|a_1 a_2 + b_1 b_2 + c_1 c_2|}{\\sqrt{\\sum a_1^2}\\sqrt{\\sum a_2^2}}"), f("Bisecting Planes", "\\frac{\\Pi_1}{|\\vec{n}_1|} = \\pm \\frac{\\Pi_2}{|\\vec{n}_2|}")],
          trap: "Applying $\\sin\\theta$ (line-plane rule) instead of $\\cos\\theta$ to find the angle between two planes.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Planes", "Core"]
        }
      ),
      fc(
        "3-Point Plane Equation & Intercept Sum Shortcuts",
        "Planes, Angles & Foot of Perpendicular",
        "Write the plane through three non-collinear points and the plane whose intercepts on axes have given sum or reciprocal sum.",
        "Plane through $A(x_1,y_1,z_1), B(x_2,y_2,z_2), C(x_3,y_3,z_3)$: $\\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\\\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ x_3-x_1 & y_3-y_1 & z_3-z_1 \\end{vmatrix} = 0$. If centroid of axis-intercept triangle $ABC$ is $(\\alpha, \\beta, \\gamma)$, intercepts are $3\\alpha, 3\\beta, 3\\gamma$ so the plane is $\\frac{x}{\\alpha} + \\frac{y}{\\beta} + \\frac{z}{\\gamma} = 3$.",
        [
          "Volume of tetrahedron formed by coordinate planes and $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$ is $\\frac{1}{6}|abc|$.",
          "Plane parallel to $ax + by + cz + d = 0$ at distance $k$ is $ax + by + cz + (d \\pm k\\sqrt{a^2+b^2+c^2}) = 0$.",
          "Always verify the 3 points are not collinear before forming a unique plane."
        ],
        {
          formulas: [f("3-Point Plane", "\\begin{vmatrix} x-x_1 & y-y_1 & z-z_1 \\\\ x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ x_3-x_1 & y_3-y_1 & z_3-z_1 \\end{vmatrix} = 0"), f("Parallel at Dist k", "ax+by+cz+d \\pm k\\sqrt{a^2+b^2+c^2} = 0")],
          trap: "Forgetting to multiply the plane equation by $3$ when substituting $a = 3\\alpha, b = 3\\beta, c = 3\\gamma$ into $\\frac{x}{a} + \\frac{y}{b} + \\frac{z}{c} = 1$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Planes", "PYQ"]
        }
      ),
      fc(
        "Projection of a Point or Line Segment onto a Plane",
        "Planes, Angles & Foot of Perpendicular",
        "How do you find the projection of point $P$ on plane $\\Pi$, and the length of projection of segment $PQ$ on plane $\\Pi$?",
        "Projection of point $P$ on plane $\\Pi$ is simply the **foot of perpendicular** from $P$ to $\\Pi$. For a segment $PQ$ of length $L$ making angle $\\theta$ with plane $\\Pi$, its projected length on $\\Pi$ is $L\\cos\\theta$.",
        [
          "Angle $\\theta$ of line $(\\vec{b})$ with plane $(\\vec{n})$ satisfies $\\sin\\theta = \\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}$, so $\\cos\\theta = \\sqrt{1 - \\sin^2\\theta}$.",
          "If $PQ$ is parallel to $\\Pi$ ($\\theta = 0$), projected length equals $L$.",
          "If $PQ$ is perpendicular to $\\Pi$ ($\\theta = 90^\\circ$), projected length is $0$ (both endpoints project to the same foot)."
        ],
        {
          formulas: [f("Projected Length", "L_{\\text{proj}} = L\\cos\\theta"), f("cos theta via Normal", "\\cos\\theta = \\sqrt{1 - \\frac{(\\vec{b}\\cdot\\vec{n})^2}{|\\vec{b}|^2|\\vec{n}|^2}}")],
          trap: "Multiplying segment length $L$ by $\\sin\\theta$ instead of $\\cos\\theta$ when projecting onto a plane.",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Projection", "Core"]
        }
      ),
      fc(
        "Point of Intersection of Two Lines in 3D",
        "Equation of Line & Shortest Distance",
        "Outline how to test whether two 3D lines intersect and find their intersection point if they do.",
        "Write general points on both lines with separate parameters $\\lambda$ and $\\mu$: $(x_1 + \\lambda a_1,\\; y_1 + \\lambda b_1,\\; z_1 + \\lambda c_1)$ and $(x_2 + \\mu a_2,\\; y_2 + \\mu b_2,\\; z_2 + \\mu c_2)$. Solve $\\lambda, \\mu$ from two coordinate equations and plug into the **third** — they intersect iff the third equation holds.",
        [
          "If the third equation fails, the lines are skew (assuming non-parallel DRs).",
          "Once valid $\\lambda$ (or $\\mu$) is found, substitute into its line to read the exact $(x, y, z)$ coordinates.",
          "Use distinct parameter letters $\\lambda$ and $\\mu$ so you do not force a single time/distance value on both lines."
        ],
        {
          formulas: [f("Intersection Check", "\\text{Solve }\\lambda,\\mu\\text{ from 2 coords} \\to \\text{verify 3rd coord}")],
          trap: "Using the same parameter $\\lambda$ for both lines (assumes they reach the intersection at the same parameter value).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Lines", "Core"]
        }
      ),
      fc(
        "Volume of Tetrahedron with Given Vertices or Edges",
        "Planes, Angles & Foot of Perpendicular",
        "Write the volume of a tetrahedron given 4 vertices $A, B, C, D$ or 3 concurrent edges from origin.",
        "For vertices $A, B, C, D$: $V = \\frac{1}{6}|[\\vec{AB}\\;\\vec{AC}\\;\\vec{AD}]| = \\frac{1}{6}\\left|\\begin{vmatrix} x_2-x_1 & y_2-y_1 & z_2-z_1 \\\\ x_3-x_1 & y_3-y_1 & z_3-z_1 \\\\ x_4-x_1 & y_4-y_1 & z_4-z_1 \\end{vmatrix}\\right|$. With 3 concurrent edges $\\vec{a}, \\vec{b}, \\vec{c}$ from origin: $V = \\frac{1}{6}|[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.",
        [
          "Parallelepiped volume on the same 3 edges is $6V = |[\\vec{a}\\;\\vec{b}\\;\\vec{c}]|$.",
          "Four points are coplanar iff $V = 0$.",
          "Volume is always non-negative."
        ],
        {
          formulas: [f("Tetrahedron Vol", "V = \\frac{1}{6}|[\\vec{AB}\\;\\vec{AC}\\;\\vec{AD}]|")],
          trap: "Forgetting the $\\frac{1}{6}$ factor (gives parallelepiped volume instead of tetrahedron volume).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Volume", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Lines, Planes, Angles & Distances in 3D",
        [
          "$l^2+m^2+n^2=1$; $\\sin^2\\alpha+\\sin^2\\beta+\\sin^2\\gamma=2$; equal-angle line has $\\cos\\alpha = \\pm 1/\\sqrt{3}$.",
          "Normalize $x, y, z$ coeffs to $+1$ in Cartesian line equations before reading point & DRs.",
          "Skew distance: $\\frac{|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}$; parallel lines: $\\frac{|(\\vec{a}_2-\\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$.",
          "Line-plane angle uses $\\sin\\theta = \\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}$; foot ($k_s=1$) vs image ($k_s=2$) in plane: $-k_s\\frac{\\Pi(P)}{a^2+b^2+c^2}$."
        ],
        {
          highYield: true,
          values: [v("sin^2 a + sin^2 b + sin^2 g", "2"), v("Line-Plane Angle", "sin(theta) (NOT cos!)")],
          formulas: [f("Skew Dist", "d = \\frac{|(\\vec{a}_2-\\vec{a}_1)\\cdot(\\vec{b}_1\\times\\vec{b}_2)|}{|\\vec{b}_1\\times\\vec{b}_2|}"), f("Line-Plane", "\\sin\\theta = \\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}")]
        }
      )
    ],
    mindMap: [
      branch("DC, DR & Lines", "Direction cosines, line forms & distance", [
        ["DC & Line Forms", "l^2+m^2+n^2=1; normalize x,y,z coeffs first", "l^2+m^2+n^2=1", true],
        ["Skew & Parallel Dist", "Dot in num for skew; cross in num for parallel", "d=\\frac{|(\\vec{a}_2-\\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}", true]
      ]),
      branch("Planes & Angles", "Plane equations, foot/image & sin theta", [
        ["Plane & Foot/Image", "Pi1+lambda Pi2=0; foot -1, image -2", "\\frac{h-x_1}{a}=-2\\frac{\\Pi(P)}{a^2+b^2+c^2}", true],
        ["Line-Plane & Coplanar", "sin(theta) for line-plane; [a2-a1 b1 b2]=0", "\\sin\\theta=\\frac{|\\vec{b}\\cdot\\vec{n}|}{|\\vec{b}||\\vec{n}|}", true]
      ])
    ]
  },

  {
    slug: "probability-12",
    overview: "Conditional probability & multiplication rule, independence vs mutual exclusivity, Law of Total Probability & Bayes' theorem, discrete PMF/CDF & expectation/variance/linear scaling, and Binomial distribution (mean/variance/mode/traps).",
    flashcards: [
      fc(
        "Conditional Probability & General Multiplication Rule",
        "Conditional Probability & Independent Events",
        "Write $P(A \\mid B)$, both forms of the multiplication rule for $P(A \\cap B)$, and the 3-event chain rule.",
        "$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$ ($P(B) > 0$). Multiplication rule: $P(A \\cap B) = P(B)\\,P(A \\mid B) = P(A)\\,P(B \\mid A)$. Three events: $P(A \\cap B \\cap C) = P(A)\\,P(B \\mid A)\\,P(C \\mid A \\cap B)$.",
        [
          "Useful property: $P(A' \\mid B) = 1 - P(A \\mid B)$ (holding conditioning event $B$ fixed).",
          "Careful: $P(A' \\mid B')$ is NOT $1 - P(A \\mid B)$ (the conditioning event changed from $B$ to $B'$).",
          "For equally-likely sample spaces, $P(A \\mid B) = \\frac{n(A \\cap B)}{n(B)}$."
        ],
        {
          formulas: [f("Conditional Prob", "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}"), f("Complement Given B", "P(A' \\mid B) = 1 - P(A \\mid B)")],
          trap: "Writing $P(A' \\mid B') = 1 - P(A \\mid B)$ (conditioning event must stay $B$ for the complement rule).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conditional", "Core"]
        }
      ),
      fc(
        "Independent Events vs Mutually Exclusive Events",
        "Conditional Probability & Independent Events",
        "State the product definition of independence (for 2 and 3 events) and explain why non-zero mutually exclusive events are never independent.",
        "$A$ and $B$ are **independent** iff $P(A \\cap B) = P(A)\\,P(B)$. If $A, B$ are independent, then $A$ & $B'$, $A'$ & $B$, and $A'$ & $B'$ are all independent. **Three events** $A, B, C$ are mutually independent iff $P(AB)=P(A)P(B)$, $P(BC)=P(B)P(C)$, $P(CA)=P(C)P(A)$, AND $P(ABC) = P(A)P(B)P(C)$.",
        [
          "If $P(A) > 0$ and $P(B) > 0$ and $A \\cap B = \\emptyset$ (mutually exclusive), then $P(A \\cap B) = 0 \\ne P(A)P(B)$ — NOT independent.",
          "If $P(A) = 0$ or $P(B) = 0$, $A$ is trivially independent of every event.",
          "Pairwise independence of 3 events does NOT imply mutual independence."
        ],
        {
          formulas: [f("Independence", "P(A \\cap B) = P(A)\\,P(B)"), f("Mutual Indep (3)", "P(A\\cap B\\cap C) = P(A)P(B)P(C)")],
          trap: "Assuming pairwise independence of $A, B, C$ suffices for $P(A \\cap B \\cap C) = P(A)P(B)P(C)$, or calling mutually exclusive events independent.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Independence", "High-Yield"]
        }
      ),
      fc(
        "Law of Total Probability & Bayes' Theorem",
        "Total Probability & Bayes' Theorem",
        "Write the Law of Total Probability and Bayes' Theorem for a partition $E_1, \\dots, E_n$ of sample space $S$ and observed event $A$.",
        "Let $E_1, \\dots, E_n$ be pairwise disjoint with $\\bigcup E_i = S$ and $P(E_i) > 0$. **Total Probability**: $P(A) = \\sum_{i=1}^n P(E_i)\\,P(A \\mid E_i)$. **Bayes' Theorem**: $P(E_k \\mid A) = \\frac{P(E_k)\\,P(A \\mid E_k)}{\\sum_{i=1}^n P(E_i)\\,P(A \\mid E_i)}$.",
        [
          "In two-bag/urn problems, include choosing the bag $P(E_1) = P(E_2) = \\frac{1}{2}$ unless a biased selection rule is stated.",
          "Check $\\sum_{k=1}^n P(E_k \\mid A) = 1$ as a fast arithmetic sanity check.",
          "Verify that $E_1, \\dots, E_n$ truly partition the entire sample space."
        ],
        {
          formulas: [f("Total Probability", "P(A) = \\sum_{i=1}^{n} P(E_i)\\,P(A \\mid E_i)"), f("Bayes' Theorem", "P(E_k \\mid A) = \\frac{P(E_k)\\,P(A \\mid E_k)}{\\sum_{i=1}^{n} P(E_i)\\,P(A \\mid E_i)}")],
          trap: "Putting $P(E_k \\mid A)$ in the numerator instead of $P(E_k)\\,P(A \\mid E_k)$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bayes", "High-Yield"]
        }
      ),
      fc(
        "Discrete Random Variable: Mean, Variance & Linear Scaling",
        "Random Variables & Binomial Distribution",
        "Write $E(X)$, $\\operatorname{Var}(X)$, SD, and how $E(aX + b)$ and $\\operatorname{Var}(aX + b)$ transform under linear scaling.",
        "For PMF $P(X = x_i) = p_i$ ($\\sum p_i = 1, p_i \\ge 0$): **Mean** $E(X) = \\mu = \\sum x_i p_i$; **Variance** $\\operatorname{Var}(X) = E(X^2) - [E(X)]^2 = \\sum x_i^2 p_i - \\mu^2$; SD $= \\sqrt{\\operatorname{Var}(X)}$. **Linear transform**: $E(aX + b) = a E(X) + b$; $\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)$ (shift $b$ vanishes).",
        [
          "Linearity of expectation holds even when $X$ and $Y$ are dependent: $E(X + Y) = E(X) + E(Y)$ always.",
          "$\\operatorname{Var}(X + Y) = \\operatorname{Var}(X) + \\operatorname{Var}(Y)$ holds ONLY when $X$ and $Y$ are independent.",
          "For any function $g(X)$: $E[g(X)] = \\sum g(x_i) p_i$."
        ],
        {
          formulas: [f("Variance Formula", "\\operatorname{Var}(X) = E(X^2) - [E(X)]^2"), f("Linear Variance", "\\operatorname{Var}(aX + b) = a^2 \\operatorname{Var}(X)")],
          trap: "Writing $\\operatorname{Var}(aX + b) = a^2\\operatorname{Var}(X) + b^2$ or adding variances of dependent random variables.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Random Variable", "High-Yield"]
        }
      ),
      fc(
        "Binomial Distribution: PMF, Mean, Variance & Traps",
        "Random Variables & Binomial Distribution",
        "Write $P(X = r)$, $E(X)$, $\\operatorname{Var}(X)$ for $X \\sim B(n, p)$, and state the 3 conditions where Binomial fails.",
        "For $n$ independent Bernoulli trials with success prob $p$ and failure $q = 1 - p$: $P(X = r) = \\binom{n}{r} p^r q^{n-r}$ ($r = 0, 1, \\dots, n$). **Mean $= np$**; **Variance $= npq$**; **SD $= \\sqrt{npq}$**. Since $0 < q < 1$, $\\operatorname{Var}(X) < E(X)$ always. Fails if trials are not independent (e.g. without replacement), $p$ varies, or $n$ is infinite.",
        [
          "If a Binomial distribution has Mean $= 4$ and Variance $= 2$: solve $np = 4$ and $npq = 2 \\implies q = \\frac{1}{2}, p = \\frac{1}{2}, n = 8$.",
          "Mode of $B(n, p)$: largest integer $\\le (n + 1)p$ (if $(n + 1)p$ is an integer $m$, both $m - 1$ and $m$ tie).",
          "Sum of independent $B(n_1, p)$ and $B(n_2, p)$ (same $p$) is $B(n_1 + n_2, p)$."
        ],
        {
          formulas: [f("Binomial PMF", "P(X = r) = \\binom{n}{r} p^r q^{n-r}"), f("Mean & Variance", "E(X) = np,\\quad \\operatorname{Var}(X) = npq")],
          trap: "Applying Binomial directly to card/ball draws without replacement, or claiming $\\operatorname{Var}(X) > E(X)$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Binomial", "High-Yield"]
        }
      ),
      fc(
        "Independent Trials: At Least One Success & Geometric Waiting",
        "Conditional Probability & Independent Events",
        "Write $P(\\text{at least one success in } n\\text{ trials})$ and $P(\\text{first success on } k^{\\text{th}}\\text{ trial})$.",
        "With success probability $p$ ($q = 1 - p$) across $n$ independent trials: $P(\\ge 1\\text{ success}) = 1 - q^n$. First success on the exact $k^{\\text{th}}$ trial ($k - 1$ failures followed by $1$ success): $P(T = k) = q^{k-1} p$.",
        [
          "Always compute 'at least one' via complement $1 - P(\\text{none})$ when direct cases are many.",
          "Check independence carefully: 'at least one boy in 3 children' (assuming independent $1/2$ each) is $1 - (1/2)^3 = 7/8$.",
          "Never confuse $P(T = k) = q^{k-1}p$ (exact $k^{\\text{th}}$ trial) with Binomial $P(X = 1)$ in $k$ trials."
        ],
        {
          formulas: [f("At Least One", "P(\\ge 1) = 1 - (1 - p)^n"), f("First on k-th", "P(T = k) = (1 - p)^{k-1} p")],
          trap: "Writing $1 - p^n$ instead of $1 - (1 - p)^n$ for at least one success.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Independence", "Core"]
        }
      ),
      fc(
        "PMF Normalization & Cumulative Distribution Function (CDF)",
        "Random Variables & Binomial Distribution",
        "State the two validity conditions of a discrete PMF and how to compute $P(a < X \\le b)$ from a CDF $F(x) = P(X \\le x)$.",
        "A discrete PMF $p_i = P(X = x_i)$ is valid iff $p_i \\ge 0$ for all $i$ and $\\sum_i p_i = 1$. For any real $a < b$: $P(a < X \\le b) = F(b) - F(a)$, and $P(X = x_k) = F(x_k) - F(x_{k-1})$.",
        [
          "Be careful with strict vs non-strict inequalities on discrete random variables: $P(a < X < b) = F(b^-) - F(a)$.",
          "Use $\\sum p_i = 1$ first to solve for any unknown normalizing constant $k$.",
          "CDF $F(x)$ is non-decreasing with $\\lim_{x\\to -\\infty} F(x) = 0$ and $\\lim_{x\\to +\\infty} F(x) = 1$."
        ],
        {
          formulas: [f("PMF Sum", "\\sum_{i} p_i = 1,\\quad p_i \\ge 0"), f("CDF Interval", "P(a < X \\le b) = F(b) - F(a)")],
          trap: "Forgetting to check $p_i \\ge 0$ when solving $\\sum p_i = 1$ for a parameter $k$ (a negative $p_i$ makes the PMF invalid even if the sum equals $1$).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["PMF & CDF", "Core"]
        }
      ),
      fc(
        "Conditional Independence & Partitioning via $A = (A \\cap B) \\cup (A \\cap B')$",
        "Conditional Probability & Independent Events",
        "Write the partition identity $P(A) = P(A \\cap B) + P(A \\cap B')$ and how it converts into conditional probabilities.",
        "For any events $A, B$: $P(A) = P(A \\cap B) + P(A \\cap B') = P(B)\\,P(A \\mid B) + P(B')\\,P(A \\mid B')$ (whenever $0 < P(B) < 1$).",
        [
          "This is the two-event form of the Law of Total Probability.",
          "Also useful: $P(A \\cap B') = P(A) - P(A \\cap B)$.",
          "Check that $B$ and $B'$ are mutually exclusive and exhaustive."
        ],
        {
          formulas: [f("2-Event Partition", "P(A) = P(B)\\,P(A \\mid B) + P(B')\\,P(A \\mid B')")],
          trap: "Adding $P(A \\mid B) + P(A \\mid B')$ without multiplying each by its prior $P(B)$ and $P(B')$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Total Prob", "Core"]
        }
      ),
      fc(
        "Bayes' Theorem with Diagnostic / False-Positive Traps",
        "Total Probability & Bayes' Theorem",
        "State how to set up prior, sensitivity, and false-positive probabilities in medical/quality-control Bayes problems.",
        "Let $D$ be having a condition (prior $P(D)$) and $T^+$ be a positive test: true positive is $P(T^+ \\mid D)$ (sensitivity), and false positive is $P(T^+ \\mid D')$ (probability of positive test given NO condition). Then $P(D \\mid T^+) = \\frac{P(D)P(T^+ \\mid D)}{P(D)P(T^+ \\mid D) + P(D')P(T^+ \\mid D')}$.",
        [
          "When disease prevalence $P(D)$ is small, even a small false-positive rate $P(T^+ \\mid D')$ can make $P(D \\mid T^+)$ surprisingly modest.",
          "Read problem wording carefully to distinguish $P(T^+ \\mid D)$ from $P(D \\mid T^+)$.",
          "Always check that $P(D') = 1 - P(D)$."
        ],
        {
          formulas: [f("Posterior Positive", "P(D \\mid T^+) = \\frac{P(D)P(T^+ \\mid D)}{P(D)P(T^+ \\mid D) + P(D')P(T^+ \\mid D')}")],
          trap: "Confusing false positive $P(T^+ \\mid D')$ with $1 - P(T^+ \\mid D)$ (the latter is false negative $P(T^- \\mid D)$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bayes", "Trap"]
        }
      ),
      fc(
        "Expectation of $X^2$ & Variance Shortcut on Discrete Tables",
        "Random Variables & Binomial Distribution",
        "Show the exact sequence to compute $E(X)$, $E(X^2)$, and $\\operatorname{Var}(X)$ from a discrete table without sign or squaring slips.",
        "1) Compute $E(X) = \\sum x_i p_i$. 2) Compute $E(X^2) = \\sum x_i^2 p_i$ (square each value $x_i$ first, multiply by $p_i$, then sum). 3) Compute $\\operatorname{Var}(X) = E(X^2) - [E(X)]^2$.",
        [
          "Never square $E(X)$ inside the sum before taking the expectation: $E(X^2) \\ne [E(X)]^2$ in general.",
          "If all $p_i = \\frac{1}{n}$ (uniform on $n$ values), $E(X) = \\frac{1}{n}\\sum x_i$ and $E(X^2) = \\frac{1}{n}\\sum x_i^2$.",
          "Variance is always $\\ge 0$."
        ],
        {
          formulas: [f("Second Moment", "E(X^2) = \\sum x_i^2 p_i"), f("Var via Moments", "\\operatorname{Var}(X) = E(X^2) - [E(X)]^2")],
          trap: "Writing $\\operatorname{Var}(X) = [E(X^2) - E(X)]^2$ instead of $E(X^2) - [E(X)]^2$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Expectation", "Core"]
        }
      ),
      fc(
        "Binomial Tail Probabilities (At Least 1 & Symmetric $p = 1/2$)",
        "Random Variables & Binomial Distribution",
        "Write $P(X \\ge 1)$ for $X \\sim B(n, p)$ and simplify $P(X = r)$ when $p = q = \\frac{1}{2}$.",
        "For $X \\sim B(n, p)$: $P(X \\ge 1) = 1 - P(X = 0) = 1 - q^n$. When $p = q = \\frac{1}{2}$: $P(X = r) = \\frac{\\binom{n}{r}}{2^n}$, Mean $= \\frac{n}{2}$, and Variance $= \\frac{n}{4}$.",
        [
          "At $p = \\frac{1}{2}$, the distribution is symmetric: $P(X = r) = P(X = n - r)$.",
          "For $p = \\frac{1}{2}$ and even $n$, the single peak is at $r = \\frac{n}{2}$.",
          "Always verify $p + q = 1$ before plugging into $\\binom{n}{r} p^r q^{n-r}$."
        ],
        {
          formulas: [f("At Least One Binomial", "P(X \\ge 1) = 1 - q^n"), f("Symmetric p = 1/2", "P(X = r) = \\frac{\\binom{n}{r}}{2^n},\\; \\mu = \\frac{n}{2},\\; \\sigma^2 = \\frac{n}{4}")],
          trap: "Forgetting that for $X \\sim B(n, 1/2)$, variance is $\\frac{n}{4}$, NOT $\\frac{n}{2}$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Binomial", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Conditional, Bayes, Expectation & Binomial",
        [
          "$P(A \\mid B) = \\frac{P(A\\cap B)}{P(B)}$; $P(A' \\mid B) = 1 - P(A \\mid B)$. Independence: $P(A\\cap B) = P(A)P(B)$ (non-zero mutually exclusive events are NOT independent).",
          "Total probability: $P(A) = \\sum P(E_i)P(A \\mid E_i)$; Bayes: $P(E_k \\mid A) = \\frac{P(E_k)P(A \\mid E_k)}{\\sum P(E_i)P(A \\mid E_i)}$.",
          "$\\operatorname{Var}(X) = E(X^2) - [E(X)]^2$; $\\operatorname{Var}(aX+b) = a^2\\operatorname{Var}(X)$; $\\operatorname{Var}(X+Y) = \\operatorname{Var}(X)+\\operatorname{Var}(Y)$ only if independent.",
          "Binomial $B(n, p)$: $P(X=r) = \\binom{n}{r}p^r q^{n-r}$, mean $= np$, variance $= npq$ (requires independent trials with constant $p$)."
        ],
        {
          highYield: true,
          values: [v("Binomial Mean / Var", "np / npq"), v("Var(aX + b)", "a^2 * Var(X)")],
          formulas: [f("Bayes", "P(E_k\\mid A)=\\frac{P(E_k)P(A\\mid E_k)}{\\sum P(E_i)P(A\\mid E_i)}"), f("Binomial", "P(X=r)=\\binom{n}{r}p^r q^{n-r}")]
        }
      )
    ],
    mindMap: [
      branch("Conditional & Bayes", "Independence, total prob & Bayes", [
        ["Conditional & Indep", "P(A|B)=P(AnB)/P(B); excl != indep", "P(A\\cap B)=P(A)P(B)", true],
        ["Total Prob & Bayes", "Partition E_i; prior * likelihood / total", "P(E_k\\mid A)=\\frac{P(E_k)P(A\\mid E_k)}{\\sum P(E_i)P(A\\mid E_i)}", true]
      ]),
      branch("Random Vars & Binomial", "Expectation, variance & B(n,p)", [
        ["Expectation & Var", "E(X^2)-[E(X)]^2; Var(aX+b)=a^2 Var(X)", "\\operatorname{Var}(X)=E(X^2)-[E(X)]^2", true],
        ["Binomial B(n,p)", "C(n,r)p^r q^(n-r); mean np, var npq", "E(X)=np,\\;\\operatorname{Var}(X)=npq", true]
      ])
    ]
  }
];

export default PACK;