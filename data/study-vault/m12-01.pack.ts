import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "relations-and-functions-12",
    overview: "Identity vs reflexive/symmetric/transitive checks, equivalence relations & classes/partitions, minimum pairs & Bell numbers, injective/surjective/bijective tests (monotonicity, polynomial degree, rational range), composition domain & inheritance rules, inverse functions & f(x) = f^-1(x) intersection trap, and binary operations.",
    flashcards: [
      fc(
        "Reflexive, Identity, Symmetric & Transitive Traps",
        "Equivalence Relations",
        "Distinguish **Identity** vs **Reflexive** relations, and test $a \\le b^2$ and $a \\le b^3$ on $\\mathbb{R}$ for reflexivity, symmetry, and transitivity.",
        "**Identity** $I_A = \\{(a, a) : a \\in A\\}$ contains *only* diagonal pairs; **Reflexive** contains *at least* all $(a, a)$ plus possibly other pairs! On $\\mathbb{R}$: **$a \\le b^2$** is **neither reflexive** ($1/2 > 1/4$), **nor symmetric** ($1 \\le 4$ but $4 > 1$), **nor transitive** ($5 \\le 3^2, 3 \\le 2^2$ yet $5 > 2^2$)! **$a \\le b^3$** is also **neither reflexive** ($1/2 > 1/8$), **nor symmetric**, **nor transitive** ($10 \\le 3^3, 3 \\le 2^3$ yet $10 > 2^3$)!",
        [
          "On $\\mathbb{Z}$ or $\\mathbb{N}$, $a \\le b^2$ IS reflexive (since $n \\le n^2$ for all integers $n$!), whereas on $\\mathbb{R}$ fractions in $(0, 1)$ break it!",
          "Watch the **empty transitivity** trap: $R = \\{(1, 2)\\}$ on $\\{1, 2, 3\\}$ IS **vacuously transitive** (no $(a, b), (b, c)$ chain exists to violate it!).",
          "To prove a relation is NOT transitive, you only need one concrete counterexample triple $(a, b), (b, c) \\in R$ with $(a, c) \\notin R$."
        ],
        {
          formulas: [f("Domain Sensitivity", "\\frac{1}{2} > \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}")],
          trap: "Assuming $a \\le b^2$ is reflexive on $\\mathbb{R}$ by testing only integers — fractions in **$(0, 1)$** break reflexivity for both $a \\le b^2$ and $a \\le b^3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Relations", "Trap"]
        }
      ),
      fc(
        "Classic Equivalence-Relation Proof Trap ($R \\cap S$ vs $R \\cup S$)",
        "Equivalence Relations",
        "If $R$ and $S$ are equivalence relations on set $A$, check whether $R \\cap S$, $R \\cup S$, and $R^{-1}$ are always equivalence relations.",
        "**$R \\cap S$**: **ALWAYS** an equivalence relation (preserves reflexivity, symmetry, and transitivity!). **$R^{-1}$**: **ALWAYS** an equivalence relation (in fact, $R^{-1} = R$ by symmetry!). **$R \\cup S$**: reflexive and symmetric, but **generally NOT transitive**!",
        [
          "Counterexample for $R \\cup S$: let $(1, 2) \\in R$ and $(2, 3) \\in S$ (with $(1, 3)$ in neither) — then $(1, 2), (2, 3) \\in R \\cup S$ yet $(1, 3) \\notin R \\cup S$!",
          "Wait: **symmetric + transitive does NOT imply reflexive!** Counterexample: $R = \\emptyset$ on a non-empty set $A$ (or $R = \\{(1, 1)\\}$ on $\\{1, 2\\}$)!",
          "The classic textbook 'false proof' claims $(a, b) \\in R \\implies (b, a) \\in R \\implies (a, a) \\in R$ — this fails for any element $a$ that is NOT paired with anything in $R$!"
        ],
        {
          formulas: [f("Algebra of Equiv", "R \\cap S\\;\\text{and}\\; R^{-1}\\;\\text{always equiv;}\\; R \\cup S\\;\\text{need not be}")],
          trap: "Claiming $R \\cup S$ is an equivalence relation, or claiming 'symmetric + transitive $\\implies$ reflexive'!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equivalence", "High-Yield"]
        }
      ),
      fc(
        "Equivalence Classes, Partitions & Bell Numbers",
        "Equivalence Relations",
        "State the 3 partition properties of equivalence classes $[a]$ and count total equivalence relations on sets of size $n = 1$ to $5$.",
        "An equivalence relation $R$ on $A$ partitions $A$ into **equivalence classes** $[a] = \\{x \\in A : (x, a) \\in R\\}$ such that: (1) every $[a]$ is non-empty, (2) any two classes are either **identical or completely disjoint** ($[a] = [b]$ or $[a] \\cap [b] = \\emptyset$), and (3) $\\bigcup [a] = A$. Total equivalence relations = **number of partitions = Bell number $B_n$**: **$B_1 = 1,\\; B_2 = 2,\\; B_3 = 5,\\; B_4 = 15,\\; B_5 = 52$**!",
        [
          "On $\\mathbb{Z}$, relation '$a - b$ is divisible by $n$' creates exactly **$n$** equivalence classes: $[0], [1], \\dots, [n - 1]$ (modulo $n$ residue classes).",
          "Finding the **smallest equivalence relation** containing given pairs on $\\{1, 2, 3\\}$: e.g. containing $(1, 2)$ and $(2, 3)$ forces ALL $9$ pairs (universal relation $A \\times A$!), leaving only $2$ equivalence relations containing $(1, 2)$ alone: $\\{1, 2\\}|\\{3\\}$ (5 pairs) and $\\{1, 2, 3\\}$ (9 pairs)!",
          "Equivalence relations with **largest class size** or containing a specific pair are counted directly by listing valid set partitions!"
        ],
        {
          formulas: [f("Bell Anchors", "B_1=1,\\; B_2=2,\\; B_3=5,\\; B_4=15,\\; B_5=52")],
          trap: "Using $2^{n(n-1)/2}$ (counts reflexive + symmetric relations, NOT equivalence relations!) — for $n = 3$, $2^3 = 8$ reflexive+symmetric relations exist, but only **$5$** are equivalence relations!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Partitions", "High-Yield"]
        }
      ),
      fc(
        "Product-Set Equivalence ($A \\times A$) & Cross-Multiplication",
        "Equivalence Relations",
        "Explain how to handle JEE's favorite relation on $\\mathbb{N} \\times \\mathbb{N}$: $(a, b) R (c, d) \\iff ad = bc$ vs $ad(b + c) = bc(a + d)$.",
        "Always **separate variables** so $(a, b)$ sits on LHS and $(c, d)$ sits on RHS! For **$ad = bc$**: rewrite as **$\\frac{a}{b} = \\frac{c}{d}$** (immediately an equivalence relation!). For **$ad(b + c) = bc(a + d)$**: divide both sides by $abcd$ $\\implies \\frac{1}{c} + \\frac{1}{b} = \\frac{1}{a} + \\frac{1}{d} \\implies **\\frac{1}{a} - \\frac{1}{b} = \\frac{1}{d} - \\frac{1}{c}**$ (Wait: check signs! $\\frac{1}{a} + \\frac{1}{d} = \\frac{1}{b} + \\frac{1}{c} \\implies **\\frac{1}{a} - \\frac{1}{b} = \\frac{1}{c} - \\frac{1}{d}**$ — immediately equivalence!).",
        [
          "Whenever a relation takes the form $f(x) = f(y)$ for ANY function $f$, it is **automatically an equivalence relation** (and equivalence classes are the level sets of $f$!).",
          "Watch zero-division before dividing: on $\\mathbb{N} \\times \\mathbb{N}$ ($0$ excluded), dividing by $abcd$ is safe; on $\\mathbb{Z} \\times \\mathbb{Z}$, test $0$ pairs separately!",
          "For $(a, b) R (c, d) \\iff a + d = b + c$: rewrite as $a - b = c - d$ (integers construction!)."
        ],
        {
          formulas: [f("Separation Trick", "(a,b)R(c,d) \\iff f(a,b) = f(c,d) \\implies \\text{Equivalence}")],
          trap: "Dividing by $abcd$ when $0$ is included in the domain $\\mathbb{W}$ (for $(0, 0)$ and $(0, 1)$, check transitivity explicitly — often fails at $0$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equivalence", "PYQ"]
        }
      ),
      fc(
        "Testing One-One (Injective) Functions: 3 Methods",
        "One-One, Onto & Inverse Functions",
        "State the algebraic, horizontal-line, and calculus (monotonicity) tests for injectivity — including the stationary-point note!",
        "1) **Algebraic**: $f(x_1) = f(x_2) \\implies x_1 = x_2$ (only!). 2) **Graphical (H-line test)**: every horizontal line cuts the graph **at most once**. 3) **Calculus** (continuous & differentiable on an **interval**): **$f'(x) \\ge 0$ everywhere** (or $\\le 0$ everywhere) with **$f'(x) = 0$ only at isolated points** (no flat interval!) $\\implies$ **strictly monotonic $\\implies$ ONE-ONE**!",
        [
          "Example: $f(x) = x^3$ has $f'(0) = 0$ (an isolated point!), yet IS strictly increasing and **one-one**!",
          "Notice: **EVEN functions** on a symmetric domain containing $x \\ne 0$ are **always MANY-ONE** ($f(-x) = f(x)$!).",
          "For a **cubic** $f(x) = ax^3 + bx^2 + cx + d$ ($a \\ne 0$) on $\\mathbb{R}$: **one-one iff $D(f') \\le 0 \\iff b^2 - 3ac \\le 0$**!"
        ],
        {
          formulas: [f("Cubic Injectivity", "f(x)=ax^3+bx^2+cx+d\\text{ is 1-1} \\iff b^2 - 3ac \\le 0")],
          trap: "Requiring strict $f'(x) > 0$ for injectivity (misses $x^3$!), or applying the derivative test across a **disconnected** domain (like $1/x$ on $\\mathbb{R} \\setminus \\{0\\}$ — $f' < 0$ on both pieces, though $1/x$ happens to be 1-1; test $\\tan x$ or $\\operatorname{sgn}$ separately!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Injective", "High-Yield"]
        }
      ),
      fc(
        "Testing Onto (Surjective) Functions & Polynomial Rules",
        "One-One, Onto & Inverse Functions",
        "State the exact condition for a function to be Onto, plus instant rules for odd- vs even-degree polynomials and rational functions.",
        "$f : A \\to B$ is **onto** iff **Range$(f) =$ Codomain$(B)$**. **Polynomials on $\\mathbb{R} \\to \\mathbb{R}$**: every **ODD-degree** polynomial is **ALWAYS ONTO** (goes $-\\infty$ to $+\\infty$!); every **EVEN-degree** polynomial is **always INTO** (bounded on one side!). For rational $f(x) = \\frac{ax + b}{cx + d}$ ($c \\ne 0$, $ad \\ne bc$): **1-1 on its domain**, and range is **$\\mathbb{R} \\setminus \\{\\frac{a}{c}\\}$**!",
        [
          "For $f(x) = \\frac{ax^2 + bx + c}{px^2 + qx + r}$ on $\\mathbb{R}$: cancel common factors first, set $= y$, enforce $D \\ge 0$ (check leading coeff $= 0$ separately!) to find exact range.",
          "Remember **into** means Range $\\subsetneq$ Codomain (at least one element of $B$ has no pre-image).",
          "Check **bounded** functions like $\\sin x$ or $e^x$ on $\\mathbb{R} \\to \\mathbb{R}$: immediately **INTO**!"
        ],
        {
          formulas: [f("Odd vs Even Degree", "\\deg\\text{ odd}: \\text{always onto }\\mathbb{R};\\quad \\deg\\text{ even}: \\text{always into }\\mathbb{R}"), f("Mobius Range", "\\text{Range}\\left(\\frac{ax+b}{cx+d}\\right) = \\mathbb{R} \\setminus \\left\\{\\frac{a}{c}\\right\\}")],
          trap: "Forgetting that changing **only the codomain** (e.g. $x^2 : \\mathbb{R} \\to [0, \\infty)$ vs $\\mathbb{R} \\to \\mathbb{R}$) flips a function between **onto** and **into**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Surjective", "High-Yield"]
        }
      ),
      fc(
        "Domain & Piecewise Rules for Composition ($g \\circ f$)",
        "Composition of Functions",
        "Write the exact domain of $(g \\circ f)(x) = g(f(x))$ and state its algebraic properties (associativity, commutativity, even/odd).",
        "**Domain$(g \\circ f) = \\{x \\in D_f : f(x) \\in D_g\\}$**! Composition is **ALWAYS associative** ($h \\circ (g \\circ f) = (h \\circ g) \\circ f$), **NOT commutative** ($g \\circ f \\ne f \\circ g$ generally), and preserves identity ($f \\circ I_A = I_B \\circ f = f$). **Parity**: $g(f(x))$ is **even** if *either* $f$ is even *or* ($f$ is odd and $g$ is even); **odd** only when *both* $f$ and $g$ are odd!",
        [
          "For **piecewise** $g(f(x))$: write $g(t)$ with its $t$-conditions, replace every $t$ by $f(x)$, then solve the resulting inequalities in $x$ (intersected with $D_f$!)!",
          "Watch domain trap: do NOT simplify $g(f(x))$ before finding the domain (e.g. $f(x) = \\sqrt{x}, g(x) = x^2$: $(g \\circ f)(x) = x$ has domain **$[0, \\infty)$**, NOT $\\mathbb{R}$!).",
          "Periodicity: if $f(x)$ has period $T$, then $g(f(x))$ is periodic with period $T$ (its fundamental period can be a divisor of $T$, e.g. $|\\sin x|$ has period $\\pi$, not $2\\pi$!)."
        ],
        {
          formulas: [f("Composite Domain", "D_{g\\circ f} = \\{x \\in D_f : f(x) \\in D_g\\}")],
          trap: "Simplifying $(\\sqrt{x})^2$ to $x$ and reporting domain $\\mathbb{R}$ instead of **$[0, \\infty)$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Composition", "Core"]
        }
      ),
      fc(
        "Inheritance Theorems for $g \\circ f$ (Injective / Surjective)",
        "Composition of Functions",
        "Given $f : A \\to B$ and $g : B \\to C$, state what injectivity, surjectivity, and bijectivity of $g \\circ f$ force on $f$ and $g$.",
        "1) **$g \\circ f$ is ONE-ONE** $\\implies$ **$f$ (inner) MUST be ONE-ONE** ($g$ need NOT be!). 2) **$g \\circ f$ is ONTO** $\\implies$ **$g$ (outer) MUST be ONTO** ($f$ need NOT be!). 3) **$g \\circ f$ is BIJECTIVE** $\\implies$ $f$ is one-one AND $g$ is onto (if $A, B, C$ are finite of equal size, both are bijective!).",
        [
          "Converse holds together: if BOTH $f$ and $g$ are 1-1 $\\implies g \\circ f$ is 1-1; if BOTH are onto $\\implies g \\circ f$ is onto; if BOTH are bijective $\\implies g \\circ f$ is bijective with **$(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$**!",
          "Memory check ('Inner 1-1, Outer Onto'): if $f$ merges two inputs, $g$ can never split them back apart; if $g$ misses an output, $f$ can never force $g$ to hit it!",
          "Notice: if $f : A \\to B$ is bijective, then $f^{-1} \\circ f = I_A$ and $f \\circ f^{-1} = I_B$."
        ],
        {
          formulas: [f("Inverse of Composition", "(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}")],
          trap: "Saying '$g \\circ f$ is onto $\\implies f$ is onto' — it forces the **outer function $g$** to be onto, NOT $f$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Composition", "PYQ"]
        }
      ),
      fc(
        "Inverse Functions & The $f(x) = f^{-1}(x)$ Trap!",
        "One-One, Onto & Inverse Functions",
        "State when $f^{-1}$ exists, the reflection symmetry of its graph, and the critical **decreasing-function trap** when solving $f(x) = f^{-1}(x)$!",
        "$f : A \\to B$ is **invertible iff it is BIJECTIVE** (1-1 and onto); $f^{-1}$ is unique and **$(f^{-1})^{-1} = f$**. Graphs of $y = f(x)$ and $y = f^{-1}(x)$ are **mirror images across $y = x$**. **Solving $f(x) = f^{-1}(x)$**: if $f$ is **strictly INCREASING**, ALL roots satisfy **$f(x) = x$**! If $f$ is **strictly DECREASING**, intersections can occur **OFF the line $y = x$** (in symmetric pairs $(a, b)$ and $(b, a)$ where $f(a) = b$ and $f(b) = a$!)!",
        [
          "Classic JEE counterexample: **$f(x) = 1 - x^3$** (strictly decreasing, self-inverse $f^{-1}(x) = (1 - x)^{1/3}$): $f(x) = f^{-1}(x)$ has **3 solutions**: $(0, 1)$, $(1, 0)$, AND the root on $y = x$! Solving only $f(x) = x$ misses $(0, 1)$ and $(1, 0)$!",
          "Derivative of inverse: if $g = f^{-1}$, then **$g'(f(x)) = \\frac{1}{f'(x)}$** (and **$g''(f(x)) = -\\frac{f''(x)}{[f'(x)]^3}$**!).",
          "Note that if $f(x) = f^{-1}(x)$ identically, $f$ is an **involution** (e.g. $1/x$, $a - x$, $\\frac{ax + b}{cx - a}$ — trace $= 0$!)."
        ],
        {
          formulas: [f("Inverse Derivative", "(f^{-1})'(y) = \\frac{1}{f'(x)},\\quad (f^{-1})''(y) = -\\frac{f''(x)}{[f'(x)]^3}"), f("Self-Inverse Mobius", "f(x) = \\frac{ax+b}{cx-a}\\;(\\text{trace } a+(-a)=0)")],
          trap: "Replacing $f(x) = f^{-1}(x)$ with $f(x) = x$ for a **DECREASING** function — misses off-diagonal pairs where $f(a) = b$ and $f(b) = a$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inverse", "High-Yield"]
        }
      ),
      fc(
        "Finding Inverse of Quadratics, Exponentials & Piecewise",
        "One-One, Onto & Inverse Functions",
        "How do you choose the right $\\pm$ sign when inverting a restricted quadratic like $f(x) = x^2 - 4x + 7$ on $[2, \\infty)$?",
        "Step 1: complete the square $y = (x - 2)^2 + 3$. Step 2: solve for $x$: $x = 2 \\pm \\sqrt{y - 3}$. Step 3: match the sign using the **domain of $f$** (which becomes the **range of $f^{-1}$**!) — since $x \\ge 2$, choose **$+$**: **$f^{-1}(x) = 2 + \\sqrt{x - 3}$** (domain $[3, \\infty)$)!",
        [
          "If the restricted domain had been $(-\\infty, 2]$, then $x \\le 2$ would force the **$-$** sign: $2 - \\sqrt{x - 3}$.",
          "Always swap variable names ($x \\leftrightarrow y$) at the end AND state the exact domain of $f^{-1}$ (= range of $f$!).",
          "For $f(x) = \\frac{e^x - e^{-x}}{2}$ ($\\sinh x$): solve quadratic in $e^x$ keeping only **$e^x > 0$** $\\implies f^{-1}(x) = \\ln(x + \\sqrt{x^2 + 1})$!"
        ],
        {
          formulas: [f("sinh Inverse", "(\\sinh)^{-1}(x) = \\ln\\left(x + \\sqrt{x^2 + 1}\\right)"), f("Domain Swap", "D_{f^{-1}} = R_f,\\quad R_{f^{-1}} = D_f")],
          trap: "Keeping both $\\pm$ signs in $f^{-1}(x)$ or picking the negative quadratic root when $e^x$ must be strictly positive!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inverse", "Core"]
        }
      ),
      fc(
        "Counting Bijections, Involutions & Deranged Functions",
        "One-One, Onto & Inverse Functions",
        "Count: (a) bijections $A \\to A$ ($|A| = n$), (b) bijections with $f(i) \\ne i$ for all $i$, and (c) functions with $f(x) = x$ count or $f(f(x)) = x$.",
        "For $|A| = n$: total bijections $= **n!**$. **No fixed points** ($f(i) \\ne i\\;\\forall i$): **derangement $D_n$** ($D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$). **Exactly $k$ fixed points**: **${}^nC_k \\cdot D_{n - k}$**. **Involutions** ($f(f(x)) = x$): pair elements into 2-cycles or 1-cycles ($n=1 \\to 1,\\; n=2 \\to 2,\\; n=3 \\to 4,\\; n=4 \\to 10$ via $a_n = a_{n-1} + (n-1)a_{n-2}$!).",
        [
          "Check involutions for $n = 3$: identity ($1$) + 3 single swaps ($3$) $= 4$!",
          "Strictly increasing functions from $\\{1,\\dots,m\\}$ to $\\{1,\\dots,n\\}$: **${}^nC_m$** (pick any $m$ outputs and arrange strictly increasing in **1** unique way!).",
          "Non-decreasing functions from $\\{1,\\dots,m\\}$ to $\\{1,\\dots,n\\}$: **${}^{n + m - 1}C_m$** (Stars & Bars with repeats allowed!)."
        ],
        {
          formulas: [f("Strictly Increasing", "N = {}^nC_m"), f("Non-Decreasing", "N = {}^{n+m-1}C_m"), f("Involution Recurrence", "a_n = a_{n-1} + (n-1)a_{n-2}")],
          trap: "Using ${}^nP_m$ instead of **${}^nC_m$** for strictly increasing functions (order is forced automatically once the subset is chosen!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Counting", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Equivalence Relations & Partitions",
        [
          "$a \\le b^2$ and $a \\le b^3$ are NOT reflexive on $\\mathbb{R}$ (check $x = 1/2$). Symmetric + transitive does NOT imply reflexive.",
          "$R \\cap S$ and $R^{-1}$ preserve equivalence; $R \\cup S$ generally fails transitivity.",
          "Equivalence relations partition $A$ into disjoint non-empty classes; total count = Bell numbers **$B_1=1, B_2=2, B_3=5, B_4=15, B_5=52$**.",
          "On $\\mathbb{N} \\times \\mathbb{N}$, separate variables into $f(a, b) = f(c, d)$ to prove equivalence in one step."
        ],
        {
          highYield: true,
          values: [v("R U S Equiv?", "Generally NO (fails transitivity)"), v("Bell Numbers B1..B5", "1, 2, 5, 15, 52")],
          formulas: [f("Separation Test", "(a,b)R(c,d) \\iff f(a,b)=f(c,d)")]
        }
      ),
      note(
        "Injective, Surjective, Composition & Inverse",
        [
          "1-1: $f'(x) \\ge 0$ (or $\\le 0$) with isolated zeros only; cubic $ax^3+bx^2+cx+d$ is 1-1 iff **$b^2 - 3ac \\le 0$**. Odd-degree polynomials are always onto $\\mathbb{R}$.",
          "Composition: $D_{g\\circ f} = \\{x \\in D_f : f(x) \\in D_g\\}$; $g \\circ f$ 1-1 $\\implies f$ 1-1; $g \\circ f$ onto $\\implies g$ onto; $(g \\circ f)^{-1} = f^{-1} \\circ g^{-1}$.",
          "Inverse: bijective iff invertible; $(f^{-1})'(y) = 1/f'(x)$. For $f(x) = f^{-1}(x)$, **decreasing $f$ can intersect OFF $y = x$**!",
          "Strictly increasing counts: ${}^nC_m$; non-decreasing: ${}^{n+m-1}C_m$; involutions: $a_n = a_{n-1}+(n-1)a_{n-2}$."
        ],
        {
          highYield: true,
          values: [v("Cubic 1-1 Condition", "b^2 - 3ac <= 0"), v("f(x) = f^-1(x) Trap", "Check off y = x if f decreasing")],
          formulas: [f("Inverse Derivative", "(f^{-1})''(y) = -\\frac{f''(x)}{[f'(x)]^3}"), f("Non-Decreasing Count", "{}^{n+m-1}C_m")]
        }
      )
    ],
    mindMap: [
      branch("Equivalence Relations", "Checks, intersections & Bell numbers", [
        ["Traps & Algebra", "a<=b^2 fails on R; R cap S equiv, R cup S no", "", true],
        ["Classes & Counts", "Disjoint partition; Bell 1,2,5,15,52", "B_4=15,\\; B_5=52", true]
      ]),
      branch("One-One & Onto", "Monotonicity, degree & counts", [
        ["Tests", "Cubic 1-1: b^2-3ac<=0; odd deg onto R", "b^2 - 3ac \\le 0", true],
        ["Counting", "Inc C(n,m); non-dec C(n+m-1,m); involutions", "a_n=a_{n-1}+(n-1)a_{n-2}", false]
      ]),
      branch("Composition & Inverse", "Domains, inheritance & y=x trap", [
        ["Composition", "gof 1-1 => f 1-1; gof onto => g onto", "(g\\circ f)^{-1}=f^{-1}\\circ g^{-1}", true],
        ["Inverse", "Dec f meets f^-1 off y=x; (f^-1)' = 1/f'", "(f^{-1})'(y)=\\frac{1}{f'(x)}", true]
      ])
    ]
  },

  {
    slug: "inverse-trigonometric-functions",
    overview: "Principal value branches (all 6 domains/ranges), negative & complementary identities, reciprocal & arccot(1/x) trap, sawtooth cancellation graphs f^-1(f(x)), triangle conversions, arctan(x)+-arctan(y) piecewise laws, arcsin/arccos sums, 2x & 3x ITF identities, telescoping series, and ITF equations.",
    flashcards: [
      fc(
        "Principal Value Branches of All 6 Inverse Trig Functions",
        "Principal Value Branches",
        "State the exact domain and principal value range (watch open vs closed brackets & excluded points!) of all 6 ITF.",
        "1) **$\\arcsin x$**: $[-1, 1] \\to **[-\\frac{\\pi}{2},\\, \\frac{\\pi}{2}]**$. 2) **$\\arccos x$**: $[-1, 1] \\to **[0,\\, \\pi]**$. 3) **$\\arctan x$**: $\\mathbb{R} \\to **(-\\frac{\\pi}{2},\\, \\frac{\\pi}{2})**$. 4) **$\\operatorname{arccot} x$**: $\\mathbb{R} \\to **(0,\\, \\pi)**$. 5) **$\\operatorname{arcsec} x$**: $|x| \\ge 1 \\to **[0, \\pi] \\setminus \\{\\frac{\\pi}{2}\\}**$. 6) **$\\operatorname{arccsc} x$**: $|x| \\ge 1 \\to **[-\\frac{\\pi}{2}, \\frac{\\pi}{2}] \\setminus \\{0\\}**$.",
        [
          "Group them into two families: **Sine family** ($\\arcsin, \\arctan, \\operatorname{arccsc}$) lives in **Q1 & Q4** ($[-\\pi/2, \\pi/2]$); **Cosine family** ($\\arccos, \\operatorname{arccot}, \\operatorname{arcsec}$) lives in **Q1 & Q2** ($[0, \\pi]$)!",
          "Notice: **$\\arctan x$** and **$\\operatorname{arccot} x$** have strictly **OPEN** endpoints (cannot hit $\\pm\\pi/2$ or $0, \\pi$!).",
          "Increasing functions: $\\arcsin, \\arctan, \\operatorname{arcsec}$. Decreasing functions: $\\arccos, \\operatorname{arccot}, \\operatorname{arccsc}$."
        ],
        {
          formulas: [f("Sine Family", "[-\\pi/2,\\,\\pi/2]"), f("Cosine Family", "[0,\\,\\pi]")],
          trap: "Using closed brackets for $\\arctan x$ or $\\operatorname{arccot} x$, or forgetting to exclude $\\pi/2$ from $\\operatorname{arcsec}$ and $0$ from $\\operatorname{arccsc}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["PVB", "Core"]
        }
      ),
      fc(
        "Negative-Argument & Complementary Identities",
        "Principal Value Branches",
        "Write the 6 negative-argument identities ($f^{-1}(-x)$) and the 3 complementary sum-to-$\\frac{\\pi}{2}$ identities with exact domains.",
        "**Odd trio** (pull $-$ out): $\\arcsin(-x) = -\\arcsin x$, $\\arctan(-x) = -\\arctan x$, $\\operatorname{arccsc}(-x) = -\\operatorname{arccsc} x$. **$\\pi -$ trio**: **$\\arccos(-x) = \\pi - \\arccos x$**, **$\\operatorname{arccot}(-x) = \\pi - \\operatorname{arccot} x$**, **$\\operatorname{arcsec}(-x) = \\pi - \\operatorname{arcsec} x$**! **Complementary**: $\\arcsin x + \\arccos x = \\frac{\\pi}{2}$ ($|x| \\le 1$); $\\arctan x + \\operatorname{arccot} x = \\frac{\\pi}{2}$ ($x \\in \\mathbb{R}$); $\\operatorname{arcsec} x + \\operatorname{arccsc} x = \\frac{\\pi}{2}$ ($|x| \\ge 1$).",
        [
          "Remember **$\\arccos x, \\operatorname{arccot} x, \\operatorname{arcsec} x$** are **neither even nor odd** (because they subtract from $\\pi$!).",
          "Classic domain trap: $\\arcsin(2) + \\arccos(2)$ is **UNDEFINED** (does NOT equal $\\pi/2$!).",
          "Shortcut: $(\\arcsin x)^2 + (\\arccos x)^2 = (\\frac{\\pi}{2})^2 - 2\\arcsin x\\arccos x$ — completes the square to find range $[\\frac{\\pi^2}{8},\\, \\frac{5\\pi^2}{4}]$ (min at $x = \\frac{1}{\\sqrt{2}}$, max at $x = -1$!)!"
        ],
        {
          formulas: [f("pi - Trio", "\\arccos(-x)=\\pi-\\arccos x,\\quad \\operatorname{arccot}(-x)=\\pi-\\operatorname{arccot} x"), f("Complementary", "\\arcsin x+\\arccos x = \\frac{\\pi}{2}\\;(|x|\\le 1)")],
          trap: "Writing $\\operatorname{arccot}(-x) = -\\operatorname{arccot} x$ instead of **$\\pi - \\operatorname{arccot} x$** (remember $\\operatorname{arccot}$ is always strictly positive in $(0, \\pi)$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Negative Args", "High-Yield"]
        }
      ),
      fc(
        "Reciprocal Identities & The $\\operatorname{arccot}(1/x)$ Trap!",
        "Identities & Simplification of ITF",
        "Write the reciprocal identities for $\\arcsin(1/x)$, $\\arccos(1/x)$, and **$\\operatorname{arccot}(1/x)$** for BOTH $x > 0$ and $x < 0$!",
        "1) $\\arcsin(1/x) = \\operatorname{arccsc} x$ ($|x| \\ge 1$). 2) $\\arccos(1/x) = \\operatorname{arcsec} x$ ($|x| \\ge 1$). 3) **$\\operatorname{arccot}(1/x)$**: **$= \\arctan x$** if **$x > 0$**; **$= \\pi + \\arctan x$** if **$x < 0$**! (Equivalently, $\\arctan(1/x) = \\operatorname{arccot} x$ for $x > 0$, and **$\\operatorname{arccot} x - \\pi$** for $x < 0$!)",
        [
          "Sanity check at $x = -1$: $\\operatorname{arccot}(-1) = \\frac{3\\pi}{4}$, while $\\arctan(-1) = -\\frac{\\pi}{4}$ — indeed $\\pi + (-\\frac{\\pi}{4}) = \\frac{3\\pi}{4}$!",
          "Proof of $x < 0$ case: $\\operatorname{arccot}(1/x) = \\frac{\\pi}{2} - \\arctan(1/x) = \\frac{\\pi}{2} - (-\\arctan(-1/x)) = \\frac{\\pi}{2} + \\operatorname{arccot}(-x) = \\frac{\\pi}{2} + \\frac{\\pi}{2} + \\arctan x = \\pi + \\arctan x$!",
          "Because $\\arctan x$ and $\\operatorname{arccot} x$ have *different* principal ranges ($(-\\pi/2, \\pi/2)$ vs $(0, \\pi)$), ALWAYS split $x > 0$ vs $x < 0$!"
        ],
        {
          formulas: [f("arccot Reciprocal", "\\operatorname{arccot}\\left(\\frac{1}{x}\\right) = \\begin{cases} \\arctan x, & x > 0 \\\\ \\pi + \\arctan x, & x < 0 \\end{cases}")],
          trap: "Using $\\arctan(1/x) = \\operatorname{arccot} x$ or $\\operatorname{arccot}(1/x) = \\arctan x$ for **negative $x$** — off by $\\pi$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Reciprocal", "Trap"]
        }
      ),
      fc(
        "Cancellation Laws: $f(f^{-1}(x))$ vs Sawtooth $f^{-1}(f(x))$",
        "Identities & Simplification of ITF",
        "Explain the difference between $\\sin(\\arcsin x)$ and $\\arcsin(\\sin x)$, and evaluate $\\arcsin(\\sin 10)$, $\\arccos(\\cos 10)$, and $\\arctan(\\tan 10)$!",
        "**Outer trig**: $\\sin(\\arcsin x) = x$ (for ALL $|x| \\le 1$), same for all 6 inside their domains. **Outer ITF (sawtooth/periodic!)**: shifts $x$ by $2k\\pi$ (or $k\\pi$) into the **principal range**! For $x = 10$ (note $3\\pi \\approx 9.42 < 10 < 3.5\\pi \\approx 10.99$): (1) **$\\arcsin(\\sin 10) = 3\\pi - 10$**! (2) **$\\arccos(\\cos 10) = 4\\pi - 10$**! (3) **$\\arctan(\\tan 10) = 10 - 3\\pi$**!",
        [
          "Verify $\\arcsin(\\sin 10)$: $\\sin 10 = \\sin(3\\pi - 10)$ (since $\\sin(3\\pi - \\theta) = \\sin\\theta$!), and $3\\pi - 10 \\approx -0.58 \\in [-\\pi/2, \\pi/2]$!",
          "Verify $\\arccos(\\cos 10)$: $\\cos(4\\pi - 10) = \\cos 10$, and $4\\pi - 10 \\approx 2.57 \\in [0, \\pi]$!",
          "Verify $\\arctan(\\tan 10)$: $\\tan(10 - 3\\pi) = \\tan 10$, and $10 - 3\\pi \\approx +0.58 \\in (-\\pi/2, \\pi/2)$!"
        ],
        {
          formulas: [f("At x = 10 rad", "\\arcsin(\\sin 10) = 3\\pi - 10,\\; \\arccos(\\cos 10) = 4\\pi - 10"), f("arctan(tan 10)", "\\arctan(\\tan 10) = 10 - 3\\pi")],
          trap: "Writing $\\arcsin(\\sin 10) = 10 - 3\\pi$ (wrong sign — $\\sin(3\\pi - 10) = +\\sin 10$, whereas $\\sin(10 - 3\\pi) = -\\sin 10$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sawtooth", "High-Yield"]
        }
      ),
      fc(
        "Branch Formulas for $\\arcsin(\\sin x)$ & $\\arccos(\\cos x)$",
        "Identities & Simplification of ITF",
        "State the exact period and piecewise linear expressions of $\\arcsin(\\sin x)$, $\\arccos(\\cos x)$, and $\\arctan(\\tan x)$ across $[0, 2\\pi]$.",
        "All 3 are periodic ($2\\pi, 2\\pi, \\pi$). On **$[0, 2\\pi]$**: **$\\arcsin(\\sin x)$**: $x$ on $[0, \\frac{\\pi}{2}]$; **$\\pi - x$** on $[\\frac{\\pi}{2}, \\frac{3\\pi}{2}]$; **$x - 2\\pi$** on $[\\frac{3\\pi}{2}, 2\\pi]$. **$\\arccos(\\cos x)$**: $x$ on $[0, \\pi]$; **$2\\pi - x$** on $[\\pi, 2\\pi]$. **$\\arctan(\\tan x)$**: $x$ on $[0, \\frac{\\pi}{2})$; **$x - \\pi$** on $(\\frac{\\pi}{2}, \\frac{3\\pi}{2})$; $x - 2\\pi$ on $(\\frac{3\\pi}{2}, 2\\pi]$.",
        [
          "Remember **$\\arctan(\\tan x)$** is **strictly undefined** at $x = (2n+1)\\frac{\\pi}{2}$ (open circles!) and has constant slope **$+1$** on every piece!",
          "By contrast, $\\arcsin(\\sin x)$ and $\\arccos(\\cos x)$ are continuous triangle waves alternating slopes **$+1$ and $-1$**!",
          "Check $\\arccos(\\cos(-x)) = \\arccos(\\cos x)$ (even!), whereas $\\arcsin(\\sin(-x)) = -\\arcsin(\\sin x)$ (odd!)."
        ],
        {
          formulas: [f("arccos(cos x)", "\\arccos(\\cos x) = \\begin{cases} x, & x \\in [0, \\pi] \\\\ 2\\pi - x, & x \\in [\\pi, 2\\pi] \\end{cases}")],
          trap: "Using $x - \\pi$ instead of **$\\pi - x$** for $\\arcsin(\\sin x)$ on $[\\frac{\\pi}{2}, \\frac{3\\pi}{2}]$ (check $x = \\pi$: $\\pi - \\pi = 0$ works; slope must be **$-1$**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "High-Yield"]
        }
      ),
      fc(
        "$\\arctan x + \\arctan y$ (All 3 Exact Branches!)",
        "Identities & Simplification of ITF",
        "Write all branches of $\\arctan x + \\arctan y$ based on $xy$ and the signs of $x, y$.",
        "1) **$xy < 1$**: **$\\arctan\\frac{x + y}{1 - xy}$**. 2) **$xy > 1$ and $x > 0, y > 0$**: **$\\pi + \\arctan\\frac{x + y}{1 - xy}$**. 3) **$xy > 1$ and $x < 0, y < 0$**: **$-\\pi + \\arctan\\frac{x + y}{1 - xy}$**. 4) **$xy = 1$**: **$\\frac{\\pi}{2}$** ($x > 0$) or **$-\\frac{\\pi}{2}$** ($x < 0$).",
        [
          "Sanity check **$x = 1, y = 2, z = 3$**: $\\arctan 1 + \\arctan 2 + \\arctan 3 = \\mathbf{\\pi}$! (Check $\\arctan 2 + \\arctan 3$: $xy = 6 > 1$, so $\\pi + \\arctan(-1) = \\frac{3\\pi}{4}$; add $\\frac{\\pi}{4} \\to \\mathbf{\\pi}$!)",
          "Triangle shortcut: in any acute/general $\\triangle ABC$, if $A, B, C$ are angles, $\\arctan x + \\arctan y + \\arctan z = \\pi \\iff x + y + z = xyz$ (for $x, y, z > 0$)!",
          "Always compute the product **$xy$** *first* before touching $\\frac{x + y}{1 - xy}$!"
        ],
        {
          formulas: [f("arctan Sum", "\\arctan x + \\arctan y = \\begin{cases} \\arctan\\frac{x+y}{1-xy}, & xy < 1 \\\\ \\pi + \\arctan\\frac{x+y}{1-xy}, & xy > 1,\\; x > 0 \\\\ -\\pi + \\arctan\\frac{x+y}{1-xy}, & xy > 1,\\; x < 0 \\end{cases}"), f("Famous Sum", "\\arctan 1 + \\arctan 2 + \\arctan 3 = \\pi")],
          trap: "Evaluating $\\arctan 2 + \\arctan 3$ as $\\arctan(-1) = -\\frac{\\pi}{4}$ — both angles are positive, so it MUST be **$\\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["arctan Sum", "High-Yield"]
        }
      ),
      fc(
        "$\\arctan x - \\arctan y$ (Exact Branches!)",
        "Identities & Simplification of ITF",
        "Write all 3 branches of $\\arctan x - \\arctan y$ based on $xy$ and the signs of $x, y$.",
        "1) **$xy > -1$**: **$\\arctan\\frac{x - y}{1 + xy}$**. 2) **$xy < -1$ and $x > 0, y < 0$**: **$\\pi + \\arctan\\frac{x - y}{1 + xy}$**. 3) **$xy < -1$ and $x < 0, y > 0$**: **$-\\pi + \\arctan\\frac{x - y}{1 + xy}$**. 4) **$xy = -1$**: $\\frac{\\pi}{2}$ ($x > 0$) or $-\\frac{\\pi}{2}$ ($x < 0$).",
        [
          "Derivation: simply substitute $y \\to -y$ into the $\\arctan x + \\arctan y$ branches!",
          "For all **positive** $x, y > 0$, we automatically have $xy > 0 > -1$, so $\\arctan x - \\arctan y = \\arctan\\frac{x - y}{1 + xy}$ holds **unconditionally**!",
          "That is why $\\arctan$ telescoping series almost always work cleanly on positive terms!"
        ],
        {
          formulas: [f("arctan Diff", "\\arctan x - \\arctan y = \\arctan\\frac{x - y}{1 + xy}\\;(xy > -1)")],
          trap: "Using $\\arctan\\frac{x - y}{1 + xy}$ when $x = 2, y = -3$ ($xy = -6 < -1$) — misses the **$+\\pi$** shift!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["arctan Diff", "PYQ"]
        }
      ),
      fc(
        "$\\arcsin x \\pm \\arcsin y$ & $\\arccos x \\pm \\arccos y$",
        "Identities & Simplification of ITF",
        "Write the exact formulas for $\\arcsin x + \\arcsin y$ (including $x^2 + y^2 > 1$!) and $\\arccos x + \\arccos y$ (including $x + y < 0$!).",
        "For $x, y \\in [0, 1]$: **$\\arcsin x + \\arcsin y$** $= \\arcsin(x\\sqrt{1-y^2} + y\\sqrt{1-x^2})$ if **$x^2 + y^2 \\le 1$**, else **$\\pi - \\arcsin(x\\sqrt{1-y^2} + y\\sqrt{1-x^2})$**! For $x, y \\in [-1, 1]$: **$\\arccos x + \\arccos y$** $= \\arccos(xy - \\sqrt{1-x^2}\\sqrt{1-y^2})$ if **$x + y \\ge 0$**, else **$2\\pi - \\arccos(xy - \\sqrt{1-x^2}\\sqrt{1-y^2})$**!",
        [
          "For $\\arcsin x - \\arcsin y$ ($x, y \\in [0, 1]$): $\\arcsin(x\\sqrt{1-y^2} - y\\sqrt{1-x^2})$ holds **unconditionally** (stays in $[-\\pi/2, \\pi/2]$!).",
          "For $\\arccos x - \\arccos y$ ($x, y \\in [-1, 1]$): if **$x \\le y$**, $\\arccos(xy + \\sqrt{1-x^2}\\sqrt{1-y^2})$; if **$x > y$**, **$-\\arccos(xy + \\sqrt{1-x^2}\\sqrt{1-y^2})$**!",
          "Fastest JEE safety tactic: convert every term to **$\\arctan$** (using right triangles!) and keep track of quadrants, or check whether the angle exceeds $\\pi/2$!"
        ],
        {
          formulas: [f("arcsin Sum", "\\pi - \\arcsin\\left(x\\sqrt{1-y^2}+y\\sqrt{1-x^2}\\right)\\;(x,y>0,\\;x^2+y^2>1)"), f("arccos Sum", "2\\pi - \\arccos\\left(xy-\\sqrt{1-x^2}\\sqrt{1-y^2}\\right)\\;(x+y<0)")],
          trap: "Ignoring the $\\pi -$ correction for $\\arcsin(4/5) + \\arcsin(5/13)$ ($16/25 + 25/169 < 1$ okay, but $\\arcsin(4/5) + \\arcsin(4/5)$ has $32/25 > 1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sums", "High-Yield"]
        }
      ),
      fc(
        "Double-Angle ITF: $2\\arctan x$ in Terms of $\\arctan, \\arcsin, \\arccos$",
        "Identities & Simplification of ITF",
        "Write all 3 exact piecewise conversions of $2\\arctan x$ into $\\arctan$, $\\arcsin$, and $\\arccos$.",
        "1) **$\\arcsin$**: $\\arcsin\\frac{2x}{1+x^2}$ ($|x| \\le 1$); **$\\pi - \\arcsin\\frac{2x}{1+x^2}$** ($x > 1$); **$-\\pi - \\arcsin\\frac{2x}{1+x^2}$** ($x < -1$). 2) **$\\arccos$**: **$\\arccos\\frac{1-x^2}{1+x^2}$** ($x \\ge 0$); **$-\\arccos\\frac{1-x^2}{1+x^2}$** ($x < 0$). 3) **$\\arctan$**: $\\arctan\\frac{2x}{1-x^2}$ ($|x| < 1$); **$\\pi + \\arctan\\frac{2x}{1-x^2}$** ($x > 1$); **$-\\pi + \\arctan\\frac{2x}{1-x^2}$** ($x < -1$).",
        [
          "Check the famous calculus derivative trap: $\\frac{d}{dx}\\left(\\arcsin\\frac{2x}{1+x^2}\\right)$ is **$+\\frac{2}{1+x^2}$** for **$|x| < 1$**, yet **$-\\frac{2}{1+x^2}$** for **$|x| > 1$**!",
          "Check derivative of $\\arccos\\frac{1-x^2}{1+x^2}$: **$+\\frac{2}{1+x^2}$** ($x > 0$), **$-\\frac{2}{1+x^2}$** ($x < 0$)!",
          "Always simplify via $x = \\tan\\theta$ with $\\theta \\in (-\\pi/2, \\pi/2)$ and reduce $\\arcsin(\\sin 2\\theta)$ / $\\arccos(\\cos 2\\theta)$ carefully!"
        ],
        {
          formulas: [f("2 arctan via arcsin", "\\arcsin\\frac{2x}{1+x^2} = \\begin{cases} 2\\arctan x, & |x|\\le 1 \\\\ \\pi - 2\\arctan x, & x > 1 \\\\ -\\pi - 2\\arctan x, & x < -1 \\end{cases}")],
          trap: "Writing $\\frac{d}{dx}\\arcsin\\frac{2x}{1+x^2} = \\frac{2}{1+x^2}$ for $x = 2$ — since $2 > 1$, the derivative is **$-\\frac{2}{1+x^2} = -\\frac{2}{5}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Double Angle", "High-Yield"]
        }
      ),
      fc(
        "Triple-Angle ITF ($3\\arcsin x, 3\\arccos x, 3\\arctan x$)",
        "Identities & Simplification of ITF",
        "State the exact central validity intervals and outer branches of $3\\arcsin x$, $3\\arccos x$, and $3\\arctan x$.",
        "1) **$\\arcsin(3x - 4x^3)$**: **$3\\arcsin x$** for $|x| \\le \\frac{1}{2}$; **$\\pi - 3\\arcsin x$** for $\\frac{1}{2} < x \\le 1$; **$-\\pi - 3\\arcsin x$** for $-1 \\le x < -\\frac{1}{2}$. 2) **$\\arccos(4x^3 - 3x)$**: **$3\\arccos x$** for $\\frac{1}{2} \\le x \\le 1$; **$2\\pi - 3\\arccos x$** for $-\\frac{1}{2} \\le x < \\frac{1}{2}$; **$3\\arccos x - 2\\pi$** for $-1 \\le x < -\\frac{1}{2}$. 3) **$\\arctan\\frac{3x - x^3}{1 - 3x^2}$**: **$3\\arctan x$** for $|x| < \\frac{1}{\\sqrt{3}}$; **$3\\arctan x - \\pi$** ($x > \\frac{1}{\\sqrt{3}}$); **$3\\arctan x + \\pi$** ($x < -\\frac{1}{\\sqrt{3}}$).",
        [
          "Quick check of $\\arccos(4x^3 - 3x)$ at $x = -1$: $4(-1) - 3(-1) = -1 \\implies \\arccos(-1) = \\pi$; check $3\\arccos(-1) - 2\\pi = 3\\pi - 2\\pi = \\pi$! Exact!",
          "Memory anchor: substitute $x = \\sin\\theta$ ($\theta \\in [-\\pi/2, \\pi/2]$); $3\\theta$ stays inside $[-\\pi/2, \\pi/2]$ iff $|\\theta| \\le \\pi/6 \\iff |x| \\le 1/2$!",
          "Same check for $\\arccos$: $3\\theta \\in [0, \\pi] \\iff \\theta \\in [0, \\pi/3] \\iff x \\in [\\frac{1}{2}, 1]$!"
        ],
        {
          formulas: [f("Central Intervals", "\\arcsin:\\;|x|\\le\\frac{1}{2},\\quad \\arccos:\\;x\\in\\left[\\frac{1}{2},1\\right],\\quad \\arctan:\\;|x|<\\frac{1}{\\sqrt{3}}")],
          trap: "Using $3\\arccos x$ for $x = 0$ — since $0 < \\frac{1}{2}$, $\\arccos(0) = \\frac{\\pi}{2} = 2\\pi - 3(\\frac{\\pi}{2})$ (NOT $3\\cdot\\frac{\\pi}{2}$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Triple Angle", "PYQ"]
        }
      ),
      fc(
        "Standard Trigonometric Substitutions for Simplifying ITF",
        "Identities & Simplification of ITF",
        "List the 4 standard substitutions for $\\sqrt{a^2 - x^2}, \\sqrt{a^2 + x^2}, \\sqrt{x^2 - a^2},$ and $\\sqrt{\\frac{a-x}{a+x}}$, including domain checks.",
        "1) **$\\sqrt{a^2 - x^2}$**: $x = a\\sin\\theta$ or $a\\cos\\theta$. 2) **$\\sqrt{a^2 + x^2}$**: $x = a\\tan\\theta$ or $a\\cot\\theta$. 3) **$\\sqrt{x^2 - a^2}$**: $x = a\\sec\\theta$ or $a\\csc\\theta$. 4) **$\\sqrt{\\frac{a - x}{a + x}}$**: **$x = a\\cos 2\\theta$** (simplifies to $|\\tan\\theta|$!).",
        [
          "Sign check on $\\arctan\\left(\\frac{\\cos x - \\sin x}{\\cos x + \\sin x}\\right)$: divide by $\\cos x \\to \\arctan\\left(\\tan(\\frac{\\pi}{4} - x)\\right)$ — always check if $\\frac{\\pi}{4} - x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$!",
          "Watch **$\\sqrt{1 + x^2} - 1$** inside $\\arctan$: put $x = \\tan\\theta \\implies \\frac{\\sec\\theta - 1}{\\tan\\theta} = \\frac{1 - \\cos\\theta}{\\sin\\theta} = \\tan\\frac{\\theta}{2}$ (works for BOTH $x > 0$ and $x < 0$!).",
          "For **$\frac{\\sqrt{1 + x} - \\sqrt{1 - x}}{\\sqrt{1 + x} + \\sqrt{1 - x}}$**: put $x = \\cos 2\\theta$ $\\implies \\tan(\\frac{\\pi}{4} - \\theta)$!"
        ],
        {
          formulas: [f("Substitution Map", "\\sqrt{a^2-x^2}\\to a\\sin\\theta,\\; \\sqrt{a^2+x^2}\\to a\\tan\\theta,\\; \\sqrt{x^2-a^2}\\to a\\sec\\theta")],
          trap: "Writing $\\sqrt{\\tan^2\\theta} = \\tan\\theta$ without absolute value bars when $x < 0$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Simplification", "Core"]
        }
      ),
      fc(
        "ITF Telescoping Series & Equation Extraneous-Root Trap",
        "Identities & Simplification of ITF",
        "Show the standard telescoping rewrite for $\\sum \\arctan\\left(\\frac{1}{2k^2}\\right)$ and the mandatory final check when solving ITF equations.",
        "Rewrite argument as $\\frac{b_k - a_k}{1 + a_k b_k}$! For **$\\sum_{k=1}^n \\arctan\\frac{1}{2k^2}$**: multiply top & bottom by $2 \\implies \\arctan\\frac{2}{4k^2} = \\arctan\\frac{(2k+1) - (2k-1)}{1 + (2k+1)(2k-1)} = **\\arctan(2k + 1) - \\arctan(2k - 1)**$! Sum $= \\arctan(2n + 1) - \\frac{\\pi}{4}$ (**$\\to \\frac{\\pi}{4}$ as $n \\to \\infty$**!). **Equation Rule**: taking $\\tan$ or $\\sin$ of both sides introduces **extraneous roots** — ALWAYS plug every candidate root back into the **ORIGINAL** ITF equation!",
        [
          "Check $\\sum_{k=1}^\\infty \\arctan\\frac{1}{k^2 + k + 1}$: $\\frac{(k+1) - k}{1 + k(k+1)} \\implies \\frac{\\pi}{2} - \\frac{\\pi}{4} = **\\frac{\\pi}{4}**$!",
          "For **$\\text{arccot}$** series like $\\sum \\operatorname{arccot}(2k^2)$: convert each term to $\\arctan\\left(\\frac{1}{2k^2}\\right)$ (valid since $2k^2 > 0$!).",
          "Classic extraneous root example: $\\arctan(2x) + \\arctan(3x) = \\frac{\\pi}{4}$ gives $6x^2 + 5x - 1 = 0 \\implies x = \\frac{1}{6}$ or $x = -1$; discard **$x = -1$** (sum of two negative angles cannot be $+\\pi/4$!)."
        ],
        {
          formulas: [f("2k^2 Telescope", "\\arctan\\frac{1}{2k^2} = \\arctan(2k+1) - \\arctan(2k-1)"), f("k^2+k+1 Sum", "\\sum_{k=1}^\\infty \\arctan\\frac{1}{k^2+k+1} = \\frac{\\pi}{4}")],
          trap: "Accepting $x = -1$ in $\\arctan(2x) + \\arctan(3x) = \\frac{\\pi}{4}$ without verifying $xy < 1$ and the sign of the sum!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Telescoping", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Principal Branches, Negative & Reciprocal Traps",
        [
          "Sine family ($[-\\pi/2, \\pi/2]$): $\\arcsin$ (closed), $\\arctan$ (open), $\\operatorname{arccsc}$ (minus $0$). Cosine family ($[0, \\pi]$): $\\arccos$ (closed), $\\operatorname{arccot}$ (open), $\\operatorname{arcsec}$ (minus $\\pi/2$).",
          "Negative args: $\\arccos(-x), \\operatorname{arccot}(-x), \\operatorname{arcsec}(-x)$ all equal **$\\pi - f^{-1}(x)$**.",
          "Reciprocal trap: **$\\operatorname{arccot}(1/x) = \\arctan x$** ($x > 0$), **$= \\pi + \\arctan x$** ($x < 0$).",
          "Sawtooth at $x = 10$: $\\arcsin(\\sin 10) = 3\\pi - 10$; $\\arccos(\\cos 10) = 4\\pi - 10$; $\\arctan(\\tan 10) = 10 - 3\\pi$."
        ],
        {
          highYield: true,
          values: [v("arccot(1/x) for x < 0", "pi + arctan(x)"), v("arcsin(sin 10)", "3 pi - 10")],
          formulas: [f("arccot Neg", "\\operatorname{arccot}(-x) = \\pi - \\operatorname{arccot} x"), f("Comp Sum", "\\arcsin x + \\arccos x = \\frac{\\pi}{2}")]
        }
      ),
      note(
        "Addition, Multiple Angles & Telescoping Series",
        [
          "$\\arctan x + \\arctan y$: add **$+\\pi$** if $xy > 1, x > 0$; add **$-\\pi$** if $xy > 1, x < 0$. Remember **$\\arctan 1 + \\arctan 2 + \\arctan 3 = \\pi$**.",
          "$\\arcsin x + \\arcsin y$ ($x, y > 0$): **$\\pi -$** if $x^2 + y^2 > 1$. $\\arccos x + \\arccos y$: **$2\\pi -$** if $x + y < 0$.",
          "$\\arcsin\\frac{2x}{1+x^2}$ equals $2\\arctan x$ ($|x|\\le 1$), $\\pi - 2\\arctan x$ ($x > 1$), $-\\pi - 2\\arctan x$ ($x < -1$).",
          "Series: $\\sum_{k=1}^\\infty \\arctan\\frac{1}{2k^2} = \\frac{\\pi}{4}$; always verify $xy$ conditions when solving ITF equations!"
        ],
        {
          highYield: true,
          values: [v("arctan 1+2+3", "pi"), v("d/dx arcsin(2x/(1+x^2)) |x|>1", "-2 / (1 + x^2)")],
          formulas: [f("2k^2 Sum", "\\arctan\\frac{1}{2k^2}=\\arctan(2k+1)-\\arctan(2k-1)"), f("arctan x+y", "\\pi+\\arctan\\frac{x+y}{1-xy}\\;(xy>1,x>0)")]
        }
      )
    ],
    mindMap: [
      branch("Branches & Sawtooth", "PVB, negative, reciprocal & f^-1(f)", [
        ["PVB & Negatives", "Cosine family [0,pi] uses pi - f^-1(x)", "\\operatorname{arccot}(-x)=\\pi-\\operatorname{arccot} x", true],
        ["Reciprocal & Sawtooth", "arccot(1/x)=pi+arctan x (x<0); sin(10)->3pi-10", "\\arcsin(\\sin 10)=3\\pi-10", true]
      ]),
      branch("Addition & Multiple Angles", "Piecewise branches & derivatives", [
        ["arctan & arcsin Sums", "xy>1 adds +-pi; x^2+y^2>1 uses pi-", "\\arctan 1+\\arctan 2+\\arctan 3=\\pi", true],
        ["2x & 3x Formulas", "Check |x|<=1, x in [1/2,1], |x|<1/sqrt(3)", "\\arcsin\\frac{2x}{1+x^2}", true]
      ]),
      branch("Series & Equations", "Telescoping & extraneous roots", [
        ["Telescoping", "1/(2k^2) & 1/(k^2+k+1) both sum to pi/4", "\\sum_{k=1}^\\infty\\arctan\\frac{1}{2k^2}=\\frac{\\pi}{4}", true],
        ["Equation Checks", "Always substitute roots into original ITF", "", true]
      ])
    ]
  },

  {
    slug: "matrices",
    overview: "Matrix types & trace, non-commutative multiplication & zero divisors, transpose/conjugate, symmetric & skew-symmetric decomposition & counting, orthogonal/idempotent/involutory/nilpotent matrices, matrix power templates, adjoint identities, inverse, Cayley-Hamilton theorem, and eigenvalues.",
    flashcards: [
      fc(
        "Matrix Types, Trace & Multiplication Properties",
        "Matrix Algebra & Transpose",
        "State the trace properties of $n \\times n$ matrices and the 3 algebraic failures of matrix multiplication ($AB$).",
        "**Trace** $\\operatorname{tr}(A) = \\sum a_{ii}$: $\\operatorname{tr}(A + B) = \\operatorname{tr} A + \\operatorname{tr} B$; $\\operatorname{tr}(kA) = k\\operatorname{tr} A$; **$\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$** (cyclic: $\\operatorname{tr}(ABC) = \\operatorname{tr}(BCA)$!); $\\operatorname{tr}(A^T) = \\operatorname{tr} A$. **Multiplication failures**: (1) $AB \\ne BA$ generally; (2) **$AB = O$ does NOT imply $A = O$ or $B = O$** (zero divisors!); (3) $AB = AC$ ($A \\ne O$) does NOT imply $B = C$ (unless $|A| \\ne 0$!).",
        [
          "Algebraic expansion: **$(A + B)^2 = A^2 + AB + BA + B^2$** (equals $A^2 + 2AB + B^2$ ONLY when $AB = BA$!).",
          "Note **scalar matrix** $kI$ commutes with EVERY $n \\times n$ matrix; **$A - B$** factors $(A^2 - B^2) = (A-B)(A+B)$ iff $AB = BA$!",
          "Watch trace inequality trap: generally $\\operatorname{tr}(AB) \\ne \\operatorname{tr}(A)\\operatorname{tr}(B)$."
        ],
        {
          formulas: [f("Cyclic Trace", "\\operatorname{tr}(AB) = \\operatorname{tr}(BA),\\quad \\operatorname{tr}(ABC) = \\operatorname{tr}(BCA)"), f("(A+B)^2 Expansion", "(A+B)^2 = A^2 + AB + BA + B^2")],
          trap: "Writing $(A + B)^2 = A^2 + 2AB + B^2$ or cancelling $A$ from $AB = AC$ without verifying $A$ is invertible ($|A| \\ne 0$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Algebra", "Core"]
        }
      ),
      fc(
        "Transpose & Conjugate Transpose Rules",
        "Matrix Algebra & Transpose",
        "List the reversal laws for transpose $A^T$ and conjugate transpose $A^\\theta = (\\bar{A})^T$, plus Hermitian & Unitary definitions.",
        "**$(A^T)^T = A$**; $(kA)^T = kA^T$; $(A + B)^T = A^T + B^T$; **$(AB)^T = B^T A^T$** (socks-shoes reversal!); $(A^k)^T = (A^T)^k$. **Hermitian**: $A^\\theta = A$ (diagonal entries strictly **real**!). **Skew-Hermitian**: $A^\\theta = -A$ (diagonal entries **purely imaginary or $0$**!). **Unitary**: $A A^\\theta = I$ ($|\\det A| = 1$).",
        [
          "For real matrices, Hermitian = Symmetric and Unitary = Orthogonal.",
          "Notice: for any matrix $A$, $(A^\\theta)^\\theta = A$, $(kA)^\\theta = \\bar{k}A^\\theta$, and $(AB)^\\theta = B^\\theta A^\\theta$.",
          "Reversal applies to $3+$ products: $(ABC)^T = C^T B^T A^T$."
        ],
        {
          formulas: [f("Reversal Law", "(AB)^T = B^T A^T,\\quad (ABC)^T = C^T B^T A^T"), f("Hermitian", "A^\\theta = A\\;(\\text{diag} \\in \\mathbb{R})")],
          trap: "Writing $(AB)^T = A^T B^T$ instead of **$B^T A^T$**, or forgetting to conjugate scalar $k$ in $(kA)^\\theta = \\bar{k}A^\\theta$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Transpose", "Core"]
        }
      ),
      fc(
        "Symmetric & Skew-Symmetric Matrices (All Key Facts)",
        "Symmetric & Skew-Symmetric Matrices",
        "List the defining rules, diagonal/determinant facts, unique decomposition, and $AB \\pm BA$ symmetry theorems.",
        "**Symmetric**: $A^T = A$. **Skew-symmetric**: $A^T = -A$ (**ALL diagonal elements are strictly $0$**; **odd-order determinant is ALWAYS $0$**; even-order determinant is a **perfect square**!). **Unique split**: **$A = \\frac{A + A^T}{2}\\text{ (sym)} + \\frac{A - A^T}{2}\\text{ (skew)}$**. For any $A, B$ symmetric: **$AB + BA$ is symmetric**; **$AB - BA$ is skew-symmetric**; **$AB$ is symmetric iff $AB = BA$**!",
        [
          "Congruence invariance: for **ANY** matrix $B$, **$B^T A B$** is **symmetric** if $A$ is symmetric, and **skew-symmetric** if $A$ is skew-symmetric!",
          "Powers of skew-symmetric $A$: **even powers ($A^{2k}$) are symmetric**; **odd powers ($A^{2k+1}$) are skew-symmetric**!",
          "Only the **zero matrix $O$** is simultaneously symmetric AND skew-symmetric."
        ],
        {
          formulas: [f("Unique Split", "A = \\frac{A + A^T}{2} + \\frac{A - A^T}{2}"), f("Odd Skew Det", "|A| = 0\\;(\\text{skew-sym, } n\\text{ odd})")],
          trap: "Saying the product $AB$ of two symmetric matrices is always symmetric — it is symmetric **IFF $AB = BA$** (they commute!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Symmetric", "High-Yield"]
        }
      ),
      fc(
        "Counting Symmetric & Skew-Symmetric Matrices",
        "Symmetric & Skew-Symmetric Matrices",
        "Count the number of independent entries (and total matrices over an $m$-element set) for $n \\times n$ symmetric and skew-symmetric matrices.",
        "Independent entries in **symmetric $n \\times n$**: **$\\frac{n(n + 1)}{2}$** $\\implies$ total matrices from $m$ choices $= **m^{n(n+1)/2}**$. Independent entries in **skew-symmetric $n \\times n$**: **$\\frac{n(n - 1)}{2}$** (diagonal fixed to $0$!) $\\implies$ total matrices (when $0$ and $-x$ are in the choice set, e.g. $\\{-1, 0, 1\\}$) $= **m^{n(n-1)/2}**$.",
        [
          "Watch **skew-symmetric over $\\{0, 1, 2\\}$** (no negative numbers!): every off-diagonal pair must satisfy $a_{ij} = -a_{ji}$, forcing ALL entries to $0$ (only **1** matrix!)!",
          "Check trace of any skew-symmetric matrix: always **$0$**.",
          "Check $3 \\times 3$ symmetric with entries from $\\{0, 1\\}$: $2^{3(4)/2} = 2^6 = 64$ matrices!"
        ],
        {
          formulas: [f("Symmetric Count", "m^{n(n+1)/2}"), f("Skew Count", "m^{n(n-1)/2}\\;(\\text{symmetric set with }0)")],
          trap: "Using $m^{n(n-1)/2}$ for skew-symmetric matrices over $\\{0, 1\\}$ (no $-1$ exists, so only the zero matrix works!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Counting", "PYQ"]
        }
      ),
      fc(
        "Special Matrices: Orthogonal, Idempotent, Involutory & Nilpotent",
        "Matrix Algebra & Transpose",
        "Define Orthogonal, Idempotent, Involutory, Nilpotent, and Periodic matrices along with their determinant/trace constraints.",
        "1) **Orthogonal**: $AA^T = A^T A = I$ ($A^{-1} = A^T$, **$|A| = \\pm 1$**, preserves lengths & dot products; rows/cols are orthonormal!). 2) **Idempotent**: **$A^2 = A$** ($A^n = A$, $|A| = 0$ or $1$, $\\operatorname{tr} A = \\operatorname{rank} A$, eigenvalues $\\in \\{0, 1\\}$!). 3) **Involutory**: **$A^2 = I$** ($A^{-1} = A$, $|A| = \\pm 1$, eigenvalues $\\in \\{\\pm 1\\}$!). 4) **Nilpotent** (index $k$): **$A^k = O$** ($|A| = 0$, $\\operatorname{tr} A = 0$, all eigenvalues $= 0$!). 5) **Periodic** (period $k$): $A^{k+1} = A$.",
        [
          "If $A$ is **idempotent** ($A^2 = A$), then **$I - A$** is ALSO idempotent (and $(I + A)^n = I + (2^n - 1)A$!).",
          "Classic orthogonal $2 \\times 2$ rotation matrix: $R(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ satisfies **$R(\\theta)^n = R(n\\theta)$** and $R(\\alpha)R(\\beta) = R(\\alpha + \\beta)$!",
          "Note: if $A$ is orthogonal, so are $A^T, A^{-1},$ and any product $AB$ of two orthogonal matrices!"
        ],
        {
          formulas: [f("Rotation Power", "R(\\theta)^n = \\begin{pmatrix} \\cos n\\theta & -\\sin n\\theta \\\\ \\sin n\\theta & \\cos n\\theta \\end{pmatrix}"), f("Idempotent Power", "(I + A)^n = I + (2^n - 1)A")],
          trap: "Assuming an orthogonal matrix must have $|A| = +1$ (reflection matrices are orthogonal with **$|A| = -1$**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Special Matrices", "High-Yield"]
        }
      ),
      fc(
        "Matrix Power $A^n$ Shortcuts (4 Classic JEE Templates)",
        "Matrix Algebra & Transpose",
        "Write the instant $A^n$ formula for: (1) diagonal, (2) $I + N$ (strictly upper triangular), (3) $uv^T$ (rank-1), and (4) rotation matrix.",
        "1) **Diagonal**: $\\operatorname{diag}(d_1, \\dots, d_m)^n = \\operatorname{diag}(d_1^n, \\dots, d_m^n)$. 2) **Jordan / $A = I + N$** ($N$ nilpotent, $IN = NI$): expand by **Binomial Theorem** — terminates in 2–3 terms! E.g. $\\begin{pmatrix} 1 & a \\\\ 0 & 1 \\end{pmatrix}^n = \\begin{pmatrix} 1 & na \\\\ 0 & 1 \\end{pmatrix}$! 3) **Rank-1 ($A = uv^T$)**: **$A^n = (v^T u)^{n - 1} A = (\\operatorname{tr} A)^{n - 1} A$**! 4) **3x3 unit upper-triangular**: $\\begin{pmatrix} 1 & a & b \\\\ 0 & 1 & c \\\\ 0 & 0 & 1 \\end{pmatrix}^n = \\begin{pmatrix} 1 & na & nb + \\frac{n(n-1)}{2}ac \\\\ 0 & 1 & nc \\\\ 0 & 0 & 1 \\end{pmatrix}$!",
        [
          "Check Template #2: write $A = \\lambda I + N$ (where $N = A - \\lambda I$ is nilpotent) — since $\\lambda I$ and $N$ commute, Binomial expansion ALWAYS works!",
          "Template #3 kills huge rank-1 powers in 2 seconds: e.g. $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 6 \\end{pmatrix}$ has $\\det = 0$ and $\\operatorname{tr} = 7 \\implies A^n = 7^{n-1} A$!",
          "Watch out: if $A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}$, then $A^n = 3^{n-1} A$!"
        ],
        {
          formulas: [f("Rank-1 Power", "A^n = (\\operatorname{tr} A)^{n - 1} A\\;(|A|=0\\text{ rank 1})"), f("Jordan 3x3", "(I+N)^n = I + nN + \\frac{n(n-1)}{2}N^2")],
          trap: "Using $A^n = (\\operatorname{tr} A)^{n-1} A$ on a matrix that is NOT rank-1 (always verify all rows are proportional / rank $= 1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Powers", "Shortcut"]
        }
      ),
      fc(
        "Adjoint of a Matrix: Complete Identity Suite",
        "Adjoint & Inverse of a Matrix",
        "Write all 8 golden adjoint identities for an $n \\times n$ matrix $A$ (including scalar, double-adjoint, and determinant forms!).",
        "1) **$A(\\operatorname{adj} A) = (\\operatorname{adj} A)A = |A|I$**. 2) **$|\\operatorname{adj} A| = |A|^{n - 1}$**. 3) **$\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n - 2} A$** ($|A| \\ne 0, n \\ge 2$). 4) **$|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n - 1)^2}$** (for $k$ adjoints: **$|A|^{(n - 1)^k}$**!). 5) **$\\operatorname{adj}(kA) = k^{n - 1}\\operatorname{adj} A$**. 6) **$\\operatorname{adj}(AB) = (\\operatorname{adj} B)(\\operatorname{adj} A)$**. 7) **$\\operatorname{adj}(A^T) = (\\operatorname{adj} A)^T$**. 8) **$\\operatorname{adj}(A^{-1}) = (\\operatorname{adj} A)^{-1} = \\frac{A}{|A|}$**.",
        [
          "Check the #1 JEE Main numerical favorite ($n = 3$): $|\\operatorname{adj}(kA)| = |k^{2}\\operatorname{adj} A| = (k^2)^3 |A|^2 = k^6 |A|^2 = (k^3 |A|)^2$ (matches $|kA|^{n-1}$!).",
          "Shortcut for $|\\operatorname{adj}(2\\operatorname{adj}(3A))|$ ($n = 3$): peel from the **OUTSIDE IN**! $|2\\operatorname{adj}(3A)|^2 = [2^3 |\\operatorname{adj}(3A)|]^2 = 2^6 (|3A|^2)^2 = 2^6 (3^3 |A|)^4 = 2^6 \\cdot 3^{12} |A|^4$!",
          "For $2 \\times 2$ matrix $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$: swap diagonal $(a \\leftrightarrow d)$, negate off-diagonal $(-b, -c)$!"
        ],
        {
          formulas: [f("Core Adjoint Laws", "|\\operatorname{adj} A| = |A|^{n-1},\\quad \\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A"), f("Nested Det", "|\\operatorname{adj}^k A| = |A|^{(n-1)^k}"), f("Scalar Adjoint", "\\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj} A")],
          trap: "Writing $\\operatorname{adj}(kA) = k\\operatorname{adj} A$ instead of **$k^{n-1}\\operatorname{adj} A$**, or confusing $|\\operatorname{adj}(\\operatorname{adj} A)| = |A|^{(n-1)^2}$ with $|A|^{n(n-2)}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Adjoint", "High-Yield"]
        }
      ),
      fc(
        "Inverse of a Matrix ($A^{-1}$) & Properties",
        "Adjoint & Inverse of a Matrix",
        "State when $A^{-1}$ exists, the adjoint formula, $2 \\times 2$ shortcut, and key inverse properties.",
        "Square matrix $A$ is invertible (**non-singular**) iff **$|A| \\ne 0$**; then **$A^{-1} = \\frac{\\operatorname{adj} A}{|A|}$**. **Properties**: $(A^{-1})^{-1} = A$; **$(AB)^{-1} = B^{-1} A^{-1}$**; $(A^T)^{-1} = (A^{-1})^T$; **$(kA)^{-1} = \\frac{1}{k} A^{-1}$** ($k \\ne 0$); **$|A^{-1}| = \\frac{1}{|A|}$**; $(A^m)^{-1} = (A^{-1})^m$.",
        [
          "$2 \\times 2$ shortcut: $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.",
          "To verify if $B$ is the inverse of $A$, checking just **$AB = I$** suffices for square matrices (automatically guarantees $BA = I$!).",
          "Note: inverse of a **symmetric** matrix is symmetric; inverse of a **diagonal** matrix $\\operatorname{diag}(d_i)$ is $\\operatorname{diag}(1/d_i)$ (if all $d_i \\ne 0$!)."
        ],
        {
          formulas: [f("Inverse Formula", "A^{-1} = \\frac{\\operatorname{adj} A}{|A|}\\;(|A| \\ne 0)"), f("Reversal", "(AB)^{-1} = B^{-1} A^{-1},\\quad |A^{-1}| = \\frac{1}{|A|}")],
          trap: "Writing $(AB)^{-1} = A^{-1} B^{-1}$ or $(kA)^{-1} = k^{-n} A^{-1}$ (scalar pulls out as **$1/k$**, NOT $1/k^n$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inverse", "Core"]
        }
      ),
      fc(
        "Cayley-Hamilton Theorem (2x2 & 3x3 Fast Formula!)",
        "Adjoint & Inverse of a Matrix",
        "State Cayley-Hamilton theorem and write the exact characteristic equations for $2 \\times 2$ and $3 \\times 3$ matrices.",
        "Every square matrix $A$ satisfies its own characteristic equation **$|A - \\lambda I| = 0$**! **$2 \\times 2$**: **$A^2 - (\\operatorname{tr} A)A + (\\det A)I = O$**! **$3 \\times 3$**: **$A^3 - (\\operatorname{tr} A)A^2 + S_2 A - (\\det A)I = O$**, where $S_2 =$ sum of principal $2 \\times 2$ diagonal minors $= \\frac{1}{2}[(\\operatorname{tr} A)^2 - \\operatorname{tr}(A^2)]$!",
        [
          "Finding $A^{-1}$ from $A^3 - pA^2 + qA - rI = O$ ($r = |A| \\ne 0$): multiply by $A^{-1}$ $\\implies A^{-1} = \\frac{1}{r}(A^2 - pA + qI)$!",
          "Also gives $\\operatorname{adj} A = A^2 - pA + qI$ directly (works even if $|A| = 0$!).",
          "Watch the alternating signs in $3 \\times 3$: **$(+A^3,\\; -\\operatorname{tr} A^2,\\; +S_2 A,\\; -|A|I)$**!"
        ],
        {
          formulas: [f("2x2 Cayley-Hamilton", "A^2 - (\\operatorname{tr} A)A + (\\det A)I = O"), f("3x3 Cayley-Hamilton", "A^3 - (\\operatorname{tr} A)A^2 + S_2 A - (\\det A)I = O")],
          trap: "Writing $+(\\det A)I$ instead of **$-(\\det A)I$** in the **$3 \\times 3$** Cayley-Hamilton equation!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cayley-Hamilton", "High-Yield"]
        }
      ),
      fc(
        "Eigenvalues & Trace / Determinant Shortcuts",
        "Adjoint & Inverse of a Matrix",
        "State how eigenvalues relate to trace, determinant, $A^k$, $A^{-1}$, and any polynomial $f(A)$.",
        "If $\\lambda_1, \\dots, \\lambda_n$ are eigenvalues of $A$: **$\\sum \\lambda_i = \\operatorname{tr}(A)$** and **$\\prod \\lambda_i = \\det(A)$**. Eigenvalues of **$A^k$** are $\\lambda_i^k$; of **$A^{-1}$** are $1/\\lambda_i$; of **$f(A)$** are $f(\\lambda_i)$; of **$\\operatorname{adj} A$** are $|A|/\\lambda_i$!",
        [
          "If $A$ has a row sum equal to constant $c$ for every row, then **$c$ is automatically an eigenvalue** (eigenvector $(1, 1, \\dots, 1)^T$!)!",
          "Eigenvalues of a **triangular or diagonal** matrix are simply its **main diagonal entries**!",
          "For real **symmetric** matrices, all eigenvalues are strictly **REAL**; for real skew-symmetric, purely imaginary or $0$."
        ],
        {
          formulas: [f("Eigenvalue Sums", "\\sum \\lambda_i = \\operatorname{tr}(A),\\quad \\prod \\lambda_i = \\det(A)")],
          trap: "Thinking eigenvalues of $A + B$ equal $\\lambda_i(A) + \\lambda_i(B)$ — only guaranteed if $A$ and $B$ share eigenvectors (e.g. $B = kI$)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Eigenvalues", "Shortcut"]
        }
      ),
      fc(
        "Rank of a Matrix & Linear Independence",
        "Adjoint & Inverse of a Matrix",
        "Define matrix rank $\\rho(A)$ and list its key properties for $m \\times n$ and square matrices.",
        "Rank $\\rho(A)$ is the order of the largest **non-zero minor** (equivalently, number of non-zero rows in row-echelon form). Bounds: $0 \\le \\rho(A) \\le \\min(m, n)$ ($\\rho(O) = 0$). For square $n \\times n$: **$\\rho(A) = n \\iff |A| \\ne 0$**; if $A$ is singular with at least one non-zero $(n-1) \\times (n-1)$ minor, $\\rho(A) = n - 1$!",
        [
          "Elementary row/column operations **never change** the rank of a matrix.",
          "Rank of $\\operatorname{adj} A$ (for $n \\times n$): **$n$** if $\\rho(A) = n$; **$1$** if $\\rho(A) = n - 1$; **$0$** if $\\rho(A) \\le n - 2$!",
          "Check $\\rho(AB) \\le \\min(\\rho(A), \\rho(B))$."
        ],
        {
          formulas: [f("Rank of adj(A)", "\\rho(\\operatorname{adj} A) = \\begin{cases} n, & \\rho(A)=n \\\\ 1, & \\rho(A)=n-1 \\\\ 0, & \\rho(A)\\le n-2 \\end{cases}")],
          trap: "Assuming $\\rho(\\operatorname{adj} A) = 0$ whenever $|A| = 0$ — if $\\rho(A) = n - 1$, then **$\\rho(\\operatorname{adj} A) = 1$** (non-zero!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Rank", "PYQ"]
        }
      ),
      fc(
        "Linear Matrix Equations & Commuting Matrices",
        "Matrix Algebra & Transpose",
        "Solve $AXB = C$ for $X$ and state which matrices commute with a diagonal matrix with distinct diagonal entries.",
        "If $|A| \\ne 0$ and $|B| \\ne 0$: multiply left by $A^{-1}$ and right by $B^{-1}$ $\\implies **X = A^{-1} C B^{-1}**$ (watch exact order!). Any matrix $M$ commuting with a diagonal matrix having **ALL distinct diagonal entries** MUST itself be a **diagonal matrix**!",
        [
          "If $P = \\begin{pmatrix} \\sqrt{3}/2 & 1/2 \\\\ -1/2 & \\sqrt{3}/2 \\end{pmatrix}$ (orthogonal!) and $A = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, $Q = PAP^T$: then **$Q^n = P A^n P^T$**, and **$P^T Q^{2005} P = A^{2005}$** (classic JEE cancellation!)!",
          "Always verify whether the unknown matrix multiplies on the **LEFT** or **RIGHT** before inverting.",
          "If $AB = BA$, then $A$ and $B$ can be manipulated like ordinary scalar polynomials (Binomial Theorem applies to $(A + B)^n$!)."
        ],
        {
          formulas: [f("Similarity Power", "Q = PAP^{-1} \\implies Q^n = P A^n P^{-1}"), f("Solve AXB = C", "X = A^{-1} C B^{-1}")],
          trap: "Writing $X = A^{-1} B^{-1} C$ instead of **$A^{-1} C B^{-1}$** when solving $AXB = C$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equations", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Algebra, Transpose, Symmetric & Special Matrices",
        [
          "$(A+B)^2 = A^2 + AB + BA + B^2$; $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$; $(AB)^T = B^T A^T$.",
          "Skew-symmetric: $A^T = -A$, diagonal $= 0$, **odd-order $|A| = 0$**, $A^{2k}$ symmetric, $A^{2k+1}$ skew-symmetric; $A = \\frac{A+A^T}{2} + \\frac{A-A^T}{2}$.",
          "Orthogonal ($AA^T = I, |A| = \\pm 1$); Idempotent ($A^2 = A$); Involutory ($A^2 = I$); Nilpotent ($A^k = O, |A|=0, \\operatorname{tr}=0$).",
          "Power shortcuts: $R(\\theta)^n = R(n\\theta)$; rank-1 $A^n = (\\operatorname{tr} A)^{n-1} A$; $(I + N)^n$ via Binomial theorem."
        ],
        {
          highYield: true,
          values: [v("Symmetric AB?", "IFF AB = BA"), v("Skew-Sym Odd Order Det", "0")],
          formulas: [f("Unique Split", "A = \\frac{A+A^T}{2}+\\frac{A-A^T}{2}"), f("Rank-1 Power", "A^n = (\\operatorname{tr} A)^{n-1} A")]
        }
      ),
      note(
        "Adjoint, Inverse & Cayley-Hamilton",
        [
          "$A(\\operatorname{adj} A) = |A|I$; $|\\operatorname{adj} A| = |A|^{n-1}$; $\\operatorname{adj}(\\operatorname{adj} A) = |A|^{n-2} A$; $|\\operatorname{adj}^k A| = |A|^{(n-1)^k}$; $\\operatorname{adj}(kA) = k^{n-1}\\operatorname{adj} A$.",
          "$A^{-1} = \\frac{\\operatorname{adj} A}{|A|}$; $(AB)^{-1} = B^{-1}A^{-1}$; $(kA)^{-1} = \\frac{1}{k}A^{-1}$.",
          "Cayley-Hamilton: $2\\times 2 \\to A^2 - (\\operatorname{tr} A)A + |A|I = O$; $3\\times 3 \\to A^3 - (\\operatorname{tr} A)A^2 + S_2 A - |A|I = O$ ($S_2 = \\frac{1}{2}[(\\operatorname{tr} A)^2 - \\operatorname{tr}(A^2)]$)."
        ],
        {
          highYield: true,
          values: [v("Peel Nested Det", "Work strictly OUTSIDE IN"), v("Solve AXB = C", "X = A^-1 C B^-1")],
          formulas: [f("Nested Adj Det", "|\\operatorname{adj}^k A| = |A|^{(n-1)^k}"), f("3x3 CH", "A^3-(\\operatorname{tr} A)A^2+S_2 A-|A|I=O")]
        }
      )
    ],
    mindMap: [
      branch("Algebra & Special", "Trace, symmetry & powers", [
        ["Sym & Skew", "Odd skew det=0; B^T A B preserves type", "A=\\frac{A+A^T}{2}+\\frac{A-A^T}{2}", true],
        ["Special & Powers", "Orthogonal AA^T=I; R(t)^n=R(nt); rank-1", "A^n=(\\operatorname{tr} A)^{n-1}A", true]
      ]),
      branch("Adjoint & Inverse", "Determinant & scalar laws", [
        ["Adjoint Suite", "|adj^k A|=|A|^(n-1)^k; adj(kA)=k^(n-1)adj A", "\\operatorname{adj}(\\operatorname{adj} A)=|A|^{n-2}A", true],
        ["Inverse & Rank", "(AB)^-1=B^-1 A^-1; (kA)^-1=A^-1/k", "A^{-1}=\\frac{\\operatorname{adj} A}{|A|}", true]
      ]),
      branch("Cayley-Hamilton & Eigen", "Characteristic eq & similarity", [
        ["Cayley-Hamilton", "Alt signs: + - + - for 3x3; gives A^-1", "A^2-(\\operatorname{tr} A)A+|A|I=O", true],
        ["Eigen & Similarity", "sum=tr, prod=det; (PAP^-1)^n = PA^nP^-1", "Q^n = P A^n P^{-1}", true]
      ])
    ]
  },

  {
    slug: "determinants",
    overview: "Cofactors & wrong-row zero sum, core properties & scalar scaling |kA| = k^n |A|, multiplicative rules, Vandermonde & circulant factorizations, differentiation & summation of determinants, product of determinants, triangle area, Cramer's rule, homogeneous systems, and consistency traps.",
    flashcards: [
      fc(
        "Minors, Cofactors & Wrong-Row Zero-Sum Property",
        "Properties & Evaluation of Determinants",
        "Define cofactor $C_{ij}$ in terms of minor $M_{ij}$ and state the exact row-cofactor expansion identity (same row vs different row).",
        "**$C_{ij} = (-1)^{i + j} M_{ij}$**. Expanding along row $i$ with **its own** cofactors gives $|A|$; multiplying elements of row $i$ by cofactors of **a DIFFERENT row $k \\ne i$** gives **$0$**: **$\\sum_{j=1}^n a_{ij} C_{kj} = |A|\\,\\delta_{ik}$**! Determinant of the **cofactor matrix** equals **$|A|^{n - 1}$** (same as $|\\operatorname{adj} A|$, since $\\operatorname{adj} A = C^T$!).",
        [
          "Sign checkerboard for $3 \\times 3$: $+,-,+ \\,/\\, -,+,- \\,/\\, +,-,+$.",
          "Note: swapping any two rows or columns changes only the **sign** of $|A|$ (if $2$ identical rows/cols exist, $|A| = 0$!).",
          "If $|A| = 0$, the matrix is **singular**; if $|A| \\ne 0$, **non-singular**."
        ],
        {
          formulas: [f("Cofactor Expansion", "\\sum_{j=1}^{n} a_{ij} C_{kj} = \\begin{cases} |A|, & i = k \\\\ 0, & i \\ne k \\end{cases}")],
          trap: "Forgetting the checkerboard $(-1)^{i+j}$ sign on $C_{12}, C_{21}, C_{23}, C_{32}$ when computing cofactors of a $3 \\times 3$ matrix!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cofactors", "Core"]
        }
      ),
      fc(
        "Core Determinant Properties & Scalar Scaling $|kA|$",
        "Properties & Evaluation of Determinants",
        "List the 6 essential row/column rules for determinants, highlighting how scalar scaling differs from matrices!",
        "1) **$|A^T| = |A|$**. 2) **$|kA| = k^n |A|$** (a scalar $k$ pulls out **once per row**, so $k^n$ for $n \\times n$!). 3) Swapping 2 rows/cols flips sign ($-|A|$). 4) Two proportional rows/cols $\\implies |A| = 0$. 5) **Row-sum split**: split **ONE** row/col at a time (NOT all rows together!). 6) Elementary op **$R_i \\to R_i + \\lambda R_j$** ($i \\ne j$) leaves **$|A|$ unchanged**!",
        [
          "Factor-theorem trick: if plugging $x = a$ makes two rows/cols identical (or a row zero), then **$(x - a)$** is a factor of the determinant polynomial!",
          "Watch **simultaneous op trap**: NEVER do $R_1 \\to R_1 - R_2$ AND $R_2 \\to R_2 - R_1$ in the same step (makes rows identical and falsely zeroes the determinant!).",
          "Always remember **$|A + B| \\ne |A| + |B|$** in general!"
        ],
        {
          formulas: [f("Scalar Scaling", "|kA| = k^n |A|"), f("Product Rule", "|AB| = |A|\\,|B|,\\quad |A^m| = |A|^m")],
          trap: "Writing $|2A| = 2|A|$ instead of **$2^3 |A| = 8|A|$** for a $3 \\times 3$ matrix, or writing $|R_1 \\to 2R_1 + R_2|$ without dividing the determinant by **$2$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Properties", "High-Yield"]
        }
      ),
      fc(
        "Key Determinant Facts: Skew-Symmetric, Triangular & Orthogonal",
        "Properties & Evaluation of Determinants",
        "State $|A|$ immediately for diagonal/triangular, odd-order skew-symmetric, orthogonal, and idempotent matrices.",
        "1) **Triangular / diagonal**: product of main diagonal entries. 2) **Odd-order skew-symmetric**: **$|A| = 0$** (since $|A| = |A^T| = |-A| = (-1)^n |A| = -|A|$!). 3) **Even-order skew-symmetric**: non-negative **perfect square** (Pfaffian squared!). 4) **Orthogonal ($AA^T = I$)**: **$|A| = \\pm 1$**. 5) **Idempotent ($A^2 = A$)**: **$|A| = 0$ or $1$**. 6) **Nilpotent ($A^k = O$)**: **$|A| = 0$**.",
        [
          "For **$2 \\times 2$ skew-symmetric** $\\begin{pmatrix} 0 & b \\\\ -b & 0 \\end{pmatrix}$: $|A| = b^2$ (perfect square!).",
          "For any matrix over $\\mathbb{C}$ with $A A^\\theta = I$ (unitary): $|A| \\cdot \\overline{|A|} = 1 \\implies ||A|| = 1$.",
          "Remember **$|A^{-1}| = \\frac{1}{|A|}$** and **$|\\operatorname{adj} A| = |A|^{n - 1}$**."
        ],
        {
          formulas: [f("Odd Skew-Sym", "|A| = (-1)^n |A| \\implies |A| = 0\\;(n\\text{ odd})"), f("Orthogonal Det", "|A| = \\pm 1")],
          trap: "Assuming a **$4 \\times 4$** skew-symmetric matrix also has $|A| = 0$ — ONLY **odd-order** skew-symmetric matrices are forced to zero!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Special Dets", "PYQ"]
        }
      ),
      fc(
        "Vandermonde & Classic Cyclic Determinants (Memorize!)",
        "Properties & Evaluation of Determinants",
        "Write the exact factored forms of the 4 most-repeated $3 \\times 3$ cyclic/Vandermonde determinants in JEE.",
        "1) $\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2 \\end{vmatrix} = **(a - b)(b - c)(c - a)**$. 2) $\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^3 & b^3 & c^3 \\end{vmatrix} = **(a - b)(b - c)(c - a)(a + b + c)**$. 3) $\\begin{vmatrix} 1 & 1 & 1 \\\\ a^2 & b^2 & c^2 \\\\ a^3 & b^3 & c^3 \\end{vmatrix} = **(a - b)(b - c)(c - a)(ab + bc + ca)**$. 4) **Circulant**: $\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix} = **-(a^3 + b^3 + c^3 - 3abc)** = -(a+b+c)(a^2+b^2+c^2-ab-bc-ca)$!",
        [
          "For positive distinct $a, b, c > 0$, the **circulant determinant is ALWAYS STRICTLY NEGATIVE** (since $a^3+b^3+c^3-3abc > 0$ by AM-GM!)!",
          "Watch cyclic sign: $(a - b)(b - c)(c - a)$ is **positive** for cyclic order, while $(a - b)(b - c)(a - c)$ flips the sign!",
          "Shortcut for symmetric determinants: test a quick triple like $(a, b, c) = (0, 1, 2)$ to verify constant & sign in 5 seconds!"
        ],
        {
          formulas: [f("Vandermonde", "\\begin{vmatrix} 1 & 1 & 1 \\\\ a & b & c \\\\ a^2 & b^2 & c^2 \\end{vmatrix} = (a-b)(b-c)(c-a)"), f("Circulant", "\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix} = -(a^3+b^3+c^3-3abc)")],
          trap: "Dropping the **leading minus sign** in the circulant determinant $\\begin{vmatrix} a & b & c \\\\ b & c & a \\\\ c & a & b \\end{vmatrix}$ (check $a=1,b=c=0$: det $= -1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Factorization", "High-Yield"]
        }
      ),
      fc(
        "Differentiation & Integration of a Determinant",
        "Properties & Evaluation of Determinants",
        "State the exact row-by-row differentiation rule and the single-variable-row summation / integration rule.",
        "**Differentiation**: for $D(x)$ with $n$ rows $R_1(x), \\dots, R_n(x)$, **$D'(x)$** is the **SUM of $n$ determinants**, differentiating **ONE row (or column) at a time** while holding the other $(n - 1)$ rows constant! **Summation / Integration**: if **only ONE row (or column)** depends on $r$ (or $x$) and all others are constant, pull **$\\sum$** (or **$\\int$**) directly **inside that single row**!",
        [
          "Shortcut for finding coefficient of $x$ in $D(x)$: simply evaluate **$D'(0)$** using row-by-row differentiation — vastly faster than expanding a cubic!",
          "If **TWO or MORE rows** depend on $r$ (or $x$), you **CANNOT** push $\\sum$ or $\\int$ into every row — expand first or reduce via row ops so only 1 row varies!",
          "Constant term of $D(x)$ is just $D(0)$."
        ],
        {
          formulas: [f("Single-Row Sum", "\\sum_{r=1}^{n} \\begin{vmatrix} f(r) & g(r) \\\\ a & b \\end{vmatrix} = \\begin{vmatrix} \\sum f(r) & \\sum g(r) \\\\ a & b \\end{vmatrix}")],
          trap: "Pushing $\\sum$ or $\\int$ into **two different rows simultaneously** (violates multilinearity!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Calculus", "High-Yield"]
        }
      ),
      fc(
        "Triangle Area, Collinearity & Equation of a Line",
        "Properties & Evaluation of Determinants",
        "Write the determinant formulas for area of $\\triangle ABC$, collinearity, and line through two points — noting the $\\pm$ trap!",
        "Area of $\\triangle$ with vertices $(x_1, y_1), (x_2, y_2), (x_3, y_3)$: **$\\Delta = \\frac{1}{2}\\left|\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix}\\right|$**. **Inverse problem**: if area $A$ is given, set the raw determinant equal to **$+2A$ AND $-2A$**! Collinearity: raw det $= 0$. Line through $(x_1, y_1), (x_2, y_2)$: $\\begin{vmatrix} x & y & 1 \\\\ x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\end{vmatrix} = 0$.",
        [
          "If an unknown coordinate $k$ is asked given area $A$, solving only $+2A$ misses half the valid solutions — ALWAYS solve **both $\\pm 2A$**!",
          "Area of a quadrilateral = split into 2 triangles along a diagonal (in cyclic vertex order!).",
          "Area is always non-negative."
        ],
        {
          formulas: [f("Given Area A", "\\begin{vmatrix} x_1 & y_1 & 1 \\\\ x_2 & y_2 & 1 \\\\ x_3 & y_3 & 1 \\end{vmatrix} = \\pm 2A")],
          trap: "Taking only $+2A$ instead of **$\\pm 2A$** when solving for an unknown vertex coordinate given the triangle's area!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Area", "Trap"]
        }
      ),
      fc(
        "Cramer's Rule: 3-Variable System & Determinant Definitions",
        "Cramer's Rule & System of Linear Equations",
        "Write the exact Cramer's rule solution formulas for $AX = B$ ($3 \\times 3$) when $D \\ne 0$.",
        "Let $D = |A|$; form **$D_1, D_2, D_3$** by replacing the **1st, 2nd, or 3rd COLUMN** of $D$ with the RHS constant column **$B = (d_1, d_2, d_3)^T$** (moving all constants to the RHS first!). If **$D \\ne 0$**: **unique solution** (**consistent**): **$x = \\frac{D_1}{D},\\; y = \\frac{D_2}{D},\\; z = \\frac{D_3}{D}$**.",
        [
          "ALWAYS move constant terms to the **RHS** ($a_i x + b_i y + c_i z = d_i$) before writing $D_1, D_2, D_3$!",
          "If $d_1, d_2, d_3$ are proportional to column 1 of $D$, then $D_1 = kD, D_2 = D_3 = 0 \\implies (x, y, z) = (k, 0, 0)$ instantly!",
          "When coefficients are missing in an equation (e.g. $2x - z = 3$), put $0$ in the $y$-column."
        ],
        {
          formulas: [f("Cramer's Rule", "x = \\frac{D_1}{D},\\quad y = \\frac{D_2}{D},\\quad z = \\frac{D_3}{D}\\;(D \\ne 0)")],
          trap: "Replacing **rows** instead of **columns** to build $D_1, D_2, D_3$, or keeping constants on the LHS (flips all signs!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cramer", "Core"]
        }
      ),
      fc(
        "Consistency Classification & Parallel-Planes Trap ($D = D_i = 0$!)",
        "Cramer's Rule & System of Linear Equations",
        "Classify $AX = B$ across $D \\ne 0$, ($D = 0$, some $D_i \\ne 0$), and ($D = D_1 = D_2 = D_3 = 0$) — highlighting the parallel-planes trap!",
        "1) **$D \\ne 0$**: **Unique solution** (consistent). 2) **$D = 0$ and at least one of $D_1, D_2, D_3 \\ne 0$**: **NO solution** (**inconsistent**). 3) **$D = D_1 = D_2 = D_3 = 0$**: **EITHER infinitely many solutions OR NO solution (parallel/coincident planes!)** — MUST verify directly by eliminating a variable (or comparing ranks $\\rho(A)$ vs $\\rho([A|B])$)!",
        [
          "CLASSIC JEE TRAP: $x + y + z = 1,\\; x + y + z = 2,\\; x + y + z = 3$ has **$D = D_1 = D_2 = D_3 = 0$**, yet is **INCONSISTENT (NO solution)**!",
          "In 2 variables ($a_1 x + b_1 y = c_1$, $a_2 x + b_2 y = c_2$), $D = D_1 = D_2 = 0$ gives **infinite** solutions (unless both rows are $0x + 0y = c$ with $c \\ne 0$).",
          "Fastest 3-equation check when $D = 0$: multiply/add two equations to eliminate $z$ (or check if equations are parallel planes $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2} \\ne \\frac{d_1}{d_2}$!)."
        ],
        {
          formulas: [f("Inconsistent Guaranteed", "D = 0\\;\\text{and}\\;\\text{some } D_i \\ne 0 \\implies \\text{No Solution}"), f("Rank Criterion", "\\text{Consistent} \\iff \\rho(A) = \\rho([A|B])")],
          trap: "Blindly claiming '$D = D_1 = D_2 = D_3 = 0 \\implies$ infinitely many solutions' — **3 parallel planes** also satisfy $D = D_1 = D_2 = D_3 = 0$ with **ZERO solutions**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Consistency", "High-Yield"]
        }
      ),
      fc(
        "Homogeneous Linear Systems ($AX = O$)",
        "Cramer's Rule & System of Linear Equations",
        "State the solution cases of a homogeneous system $AX = O$ ($n$ equations, $n$ unknowns) and why it can never be inconsistent.",
        "Every homogeneous system **$AX = O$** has at least the **trivial solution** $x = y = z = 0$ (**ALWAYS consistent**!). 1) If **$D = |A| \\ne 0$**: **ONLY the trivial solution** $(0, 0, 0)$. 2) If **$D = |A| = 0$**: **infinitely many NON-TRIVIAL solutions** (parametrized by $t$: e.g. $z = t$, solve first two equations!).",
        [
          "If a problem says 'has a non-zero / non-trivial solution', immediately set **$|A| = 0$**!",
          "If there are fewer equations than unknowns ($m < n$), a homogeneous system **always** has infinitely many non-trivial solutions.",
          "Notice: for any $AX = O$, if $(x_0, y_0, z_0)$ is a solution, so is $(kx_0, ky_0, kz_0)$ for all $k \\in \\mathbb{R}$."
        ],
        {
          formulas: [f("Non-Trivial Condition", "\\text{Non-trivial soln to } AX = O \\iff |A| = 0")],
          trap: "Thinking a homogeneous system can have 'no solution' — $(0, 0, 0)$ always satisfies $AX = O$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Homogeneous", "High-Yield"]
        }
      ),
      fc(
        "Matrix Method ($X = A^{-1}B$) & Adjoint Consistency Link",
        "Cramer's Rule & System of Linear Equations",
        "Express the consistency test of $AX = B$ using $(\\operatorname{adj} A) B$ (NCERT matrix method!).",
        "If **$|A| \\ne 0$**: unique solution **$X = A^{-1} B$**. If **$|A| = 0$**: compute **$(\\operatorname{adj} A) B$**! (1) If **$(\\operatorname{adj} A) B \\ne O$**: **NO solution (inconsistent)**! (2) If **$(\\operatorname{adj} A) B = O$**: **either infinitely many solutions OR no solution** (same check as $D_i = 0$!).",
        [
          "Note that the entries of the column vector $(\\operatorname{adj} A) B$ are literally **$(D_1, D_2, D_3)^T$**!",
          "Useful trick for a **system in $1/x, 1/y, 1/z$** or **$2^x, 3^y, 5^z$**: substitute $u = 1/x, v = 1/y, w = 1/z$ and check $u, v, w \\ne 0$ (or $> 0$ for exponentials!).",
          "Remember $X = A^{-1}B$ multiplies on the **LEFT** (never $BA^{-1}$!)."
        ],
        {
          formulas: [f("Adjoint Vector", "(\\operatorname{adj} A)B = \\begin{pmatrix} D_1 \\\\ D_2 \\\\ D_3 \\end{pmatrix}")],
          trap: "Solving $AX = B$ as $X = B A^{-1}$ instead of **$X = A^{-1} B$**, or forgetting positivity when substituting $u = e^x > 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Matrix Method", "NCERT"]
        }
      ),
      fc(
        "Product of Two Determinants (Row-by-Row Multiplication)",
        "Properties & Evaluation of Determinants",
        "State how two $n \\times n$ determinants multiply (row-by-row vs row-by-column) and recognize symmetric Gram determinants.",
        "Because $|A^T| = |A|$ and $|AB| = |A||B|$, you can multiply determinants **row-by-row**, row-by-column, OR column-by-column! Classic Gram pattern: **$\\begin{vmatrix} 1 & \\cos(\\alpha-\\beta) & \\cos(\\alpha-\\gamma) \\\\ \\cos(\\beta-\\alpha) & 1 & \\cos(\\beta-\\gamma) \\\\ \\cos(\\gamma-\\alpha) & \\cos(\\gamma-\\beta) & 1 \\end{vmatrix} = 0$** because it factors as $\\begin{vmatrix} \\cos\\alpha & \\sin\\alpha & 0 \\\\ \\cos\\beta & \\sin\\beta & 0 \\\\ \\cos\\gamma & \\sin\\gamma & 0 \\end{vmatrix}^2 = 0^2 = **0**$!",
        [
          "Same instant zero proof for $\\begin{vmatrix} (a_1 - b_1)^2 & (a_1 - b_2)^2 & (a_1 - b_3)^2 \\\\ \\dots & \\dots & \\dots \\end{vmatrix}$: factors as $3 \\times 3$ product with $(a_i^2, -2a_i, 1)$ and $(1, b_j, b_j^2)$, giving Vandermonde product **$2\\prod(a_i-a_j)\\prod(b_i-b_j)$**!",
          "Watch **Gram determinant of 3 vectors $\\vec{a}, \\vec{b}, \\vec{c}$**: $\\begin{vmatrix} \\vec{a}\\cdot\\vec{a} & \\vec{a}\\cdot\\vec{b} & \\vec{a}\\cdot\\vec{c} \\\\ \\vec{b}\\cdot\\vec{a} & \\vec{b}\\cdot\\vec{b} & \\vec{b}\\cdot\\vec{c} \\\\ \\vec{c}\\cdot\\vec{a} & \\vec{c}\\cdot\\vec{b} & \\vec{c}\\cdot\\vec{c} \\end{vmatrix} = **[\\vec{a}\\;\\vec{b}\\;\\vec{c}]^2**$!",
          "Spotting a zero column in a factored $3 \\times 3$ product turns brutal trigonometry into a 3-second zero!"
        ],
        {
          formulas: [f("Gram Identity", "\\det(\\vec{v}_i \\cdot \\vec{v}_j) = [\\vec{v}_1\\;\\vec{v}_2\\;\\vec{v}_3]^2"), f("cos(a-b) Det", "\\det[\\cos(\\alpha_i - \\alpha_j)]_{3\\times 3} = 0")],
          trap: "Trying to expand $\\det[\\cos(\\alpha_i - \\alpha_j)]_{3\\times 3}$ algebraically instead of splitting it as a product of two matrices with a zero column!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Product", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Properties, Factorizations & Calculus of Determinants",
        [
          "Wrong-row cofactor sum $\\sum a_{ij} C_{kj} = 0$ ($i \\ne k$). $|kA| = k^n |A|$; $|AB| = |A||B|$; odd skew-symmetric $|A| = 0$; orthogonal $|A| = \\pm 1$.",
          "Vandermonde: $(a-b)(b-c)(c-a)$; with $a^3$: times $(a+b+c)$; with $a^2, a^3$: times $(ab+bc+ca)$. **Circulant**: **$-(a^3+b^3+c^3-3abc)$**.",
          "Differentiate 1 row at a time; pull $\\sum$ or $\\int$ into **1 variable row ONLY**. Triangle area $= \\pm 2A$ when solving for an unknown vertex."
        ],
        {
          highYield: true,
          values: [v("|kA| (n x n)", "k^n * |A|"), v("Circulant Sign", "MINUS (a^3+b^3+c^3-3abc)")],
          formulas: [f("Vandermonde", "(a-b)(b-c)(c-a)"), f("Gram Det", "\\det(\\vec{v}_i\\cdot\\vec{v}_j)=[\\vec{v}_1\\;\\vec{v}_2\\;\\vec{v}_3]^2")]
        }
      ),
      note(
        "Cramer's Rule & Systems of Linear Equations",
        [
          "Put constants on RHS; replace **columns** for $D_1, D_2, D_3$. $D \\ne 0$: unique solution $x_i = D_i/D$.",
          "$D = 0$, some $D_i \\ne 0$: **NO solution (inconsistent)**.",
          "**$D = D_1 = D_2 = D_3 = 0$**: can be **infinitely many OR NO solution (parallel planes!)** — always check directly!",
          "Homogeneous $AX = O$: always consistent; non-trivial solution $\\iff |A| = 0$. Note $(\\operatorname{adj} A)B = (D_1, D_2, D_3)^T$."
        ],
        {
          highYield: true,
          values: [v("D = D1 = D2 = D3 = 0", "Infinite OR No soln (check!)"), v("AX = O Non-Trivial", "IFF |A| = 0")],
          formulas: [f("Cramer", "x = \\frac{D_1}{D},\\; y = \\frac{D_2}{D},\\; z = \\frac{D_3}{D}")]
        }
      )
    ],
    mindMap: [
      branch("Properties & Factorizations", "Cofactors, scaling & cyclic dets", [
        ["Core Laws", "|kA|=k^n|A|; wrong-row sum=0; odd skew=0", "\\sum a_{ij} C_{kj}=|A|\\delta_{ik}", true],
        ["Vandermonde & Circulant", "(a-b)(b-c)(c-a); circulant -(a^3+b^3+c^3-3abc)", "-(a^3+b^3+c^3-3abc)", true]
      ]),
      branch("Calculus & Products", "Row diff, sum & Gram dets", [
        ["Diff & Sum", "1 row at a time; area uses +-2A", "\\sum \\text{into 1 row only}", true],
        ["Product Dets", "cos(alpha_i - alpha_j) = 0; Gram = [a b c]^2", "\\det(\\vec{v}_i\\cdot\\vec{v}_j)=[\\vec{v}_1\\;\\vec{v}_2\\;\\vec{v}_3]^2", true]
      ]),
      branch("Linear Systems", "Cramer's rule & consistency", [
        ["Non-Homogeneous", "D!=0 unique; D=0 & Di!=0 none; all 0 check parallel!", "(\\operatorname{adj} A)B = (D_1,D_2,D_3)^T", true],
        ["Homogeneous AX=O", "Always consistent; non-trivial <=> |A|=0", "|A| = 0", true]
      ])
    ]
  }
];

export default PACK;