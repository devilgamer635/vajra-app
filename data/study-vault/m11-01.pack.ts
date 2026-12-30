import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "sets-relations-and-functions",
    overview: "Set operations, De Morgan & inclusion-exclusion, Cartesian products, types & counts of relations, domain/range shortcuts, GIF/fractional-part/modulus/signum functions, periodicity, functional equations, and injective/surjective counts.",
    flashcards: [
      fc(
        "Set Operations, Subsets & Power Set",
        "Set Operations & Venn Diagrams",
        "Write the subset/power-set counts, De Morgan's laws, and symmetric difference formula for sets $A$ and $B$.",
        "If $n(A) = n$: total subsets $= 2^n$, proper subsets $= 2^n - 1$ (non-empty proper $= 2^n - 2$), $|P(A)| = 2^n$, $|P(P(A))| = 2^{2^n}$. **De Morgan**: $(A \\cup B)' = A' \\cap B'$, $(A \\cap B)' = A' \\cup B'$. **Symmetric difference**: $A \\Delta B = (A - B) \\cup (B - A) = (A \\cup B) - (A \\cap B)$.",
        [
          "Distributive laws: $A \\cup (B \\cap C) = (A \\cup B) \\cap (A \\cup C)$ and $A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$.",
          "Set difference rule: $A - (B \\cup C) = (A - B) \\cap (A - C)$ and $A - (B \\cap C) = (A - B) \\cup (A - C)$.",
          "Remember $\\emptyset$ has $0$ elements, while $\\{\\emptyset\\}$ has $1$ element (so $|P(\\emptyset)| = 1$, $|P(P(\\emptyset))| = 2$, $|P(P(P(\\emptyset)))| = 4$)."
        ],
        {
          formulas: [f("De Morgan", "(A \\cup B)' = A' \\cap B',\\quad (A \\cap B)' = A' \\cup B'"), f("Symmetric Diff", "A \\Delta B = (A \\cup B) - (A \\cap B)")],
          trap: "Confusing $\\emptyset$ ($0$ elements) with $\\{\\emptyset\\}$ ($1$ element), or confusing element membership ($a \\in A$) with subset inclusion ($\\{a\\} \\subseteq A$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sets", "Core"]
        }
      ),
      fc(
        "Inclusion-Exclusion & Venn Diagram Counts",
        "Set Operations & Venn Diagrams",
        "Write the 2-set and 3-set inclusion-exclusion formulas, plus exact counts for 'exactly one', 'exactly two', and 'at least two' of $A, B, C$.",
        "$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$; $n(A \\cup B \\cup C) = \\sum n(A) - \\sum n(A \\cap B) + n(A \\cap B \\cap C)$. **Exactly 1**: $\\sum n(A) - 2\\sum n(A \\cap B) + 3n(A \\cap B \\cap C)$. **Exactly 2**: $\\sum n(A \\cap B) - 3n(A \\cap B \\cap C)$. **At least 2**: $\\sum n(A \\cap B) - 2n(A \\cap B \\cap C)$.",
        [
          "Bounds on intersection inside universal set $U$: $\\max(0,\\, n(A) + n(B) - n(U)) \\le n(A \\cap B) \\le \\min(n(A),\\, n(B))$.",
          "Neither $A$ nor $B$: $n(A' \\cap B') = n(U) - n(A \\cup B)$.",
          "In percentage Venn problems, take $n(U) = 100$ and draw the 3-circle diagram starting from the innermost intersection $A \\cap B \\cap C$."
        ],
        {
          formulas: [f("Exactly One", "\\sum n(A) - 2\\sum n(A \\cap B) + 3n(A \\cap B \\cap C)"), f("Exactly Two", "\\sum n(A \\cap B) - 3n(A \\cap B \\cap C)"), f("At Least Two", "\\sum n(A \\cap B) - 2n(A \\cap B \\cap C)")],
          trap: "Using coefficient $-1$ instead of $-3$ for 'exactly two' (each triple-overlap element gets counted $3$ times inside $\\sum n(A \\cap B)$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Venn", "High-Yield"]
        }
      ),
      fc(
        "Cartesian Product & Overlap Trick",
        "Types of Relations",
        "State $|A \\times B|$, total relations from $A$ to $B$, and the exact size of $(A \\times B) \\cap (B \\times A)$.",
        "If $|A| = m$ and $|B| = n$: $|A \\times B| = mn$, and total relations from $A$ to $B$ $= 2^{mn}$. Distributive rule: $(A \\times B) \\cap (C \\times D) = (A \\cap C) \\times (B \\cap D)$. If $A$ and $B$ share $k$ common elements, then **$(A \\times B)$ and $(B \\times A)$ share exactly $k^2$ elements**!",
        [
          "Check: $(A \\times B) \\cap (B \\times A) = (A \\cap B) \\times (B \\cap A)$, which has cardinality $k \\cdot k = k^2$.",
          "Ordered pairs $(a, b) = (c, d) \\iff a = c$ and $b = d$; generally $A \\times B \\ne B \\times A$ unless $A = B$ or one is empty.",
          "$A \\times (B \\cup C) = (A \\times B) \\cup (A \\times C)$ and $A \\times (B - C) = (A \\times B) - (A \\times C)$."
        ],
        {
          formulas: [f("Total Relations", "N = 2^{mn}"), f("Common Ordered Pairs", "|(A \\times B) \\cap (B \\times A)| = |A \\cap B|^2 = k^2")],
          trap: "Answering $k$ instead of $k^2$ for the number of common elements between $A \\times B$ and $B \\times A$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Relations", "PYQ"]
        }
      ),
      fc(
        "Types of Relations & Exact Counts on $n$ Elements",
        "Types of Relations",
        "State the exact count formulas for Reflexive, Symmetric, Reflexive-and-Symmetric, Anti-symmetric, and Equivalence relations on an $n$-element set.",
        "**Reflexive** ($(a,a) \\in R\\; \\forall a$): **$2^{n(n-1)}$**. **Symmetric**: **$2^{n(n+1)/2}$**. **Reflexive + Symmetric**: **$2^{n(n-1)/2}$**. **Anti-symmetric** ($(a,b),(b,a) \\in R \\implies a=b$): **$2^n \\cdot 3^{n(n-1)/2}$**. **Equivalence** (reflexive + symmetric + transitive): Bell number $B_n$ ($B_1=1, B_2=2, B_3=5, B_4=15, B_5=52$).",
        [
          "On a non-empty set $A$, the **empty relation $\\emptyset$** is vacuously symmetric and transitive, NOT reflexive!",
          "The **identity relation** $I_A = \\{(a, a) : a \\in A\\}$ is simultaneously reflexive, symmetric, anti-symmetric, AND transitive.",
          "Remember: **asymmetric** differs from anti-symmetric — asymmetric forbids $(a, a)$, whereas anti-symmetric allows $(a, a)$."
        ],
        {
          formulas: [f("Reflexive Count", "2^{n(n-1)}"), f("Symmetric Count", "2^{n(n+1)/2}"), f("Anti-symmetric", "2^n \\cdot 3^{n(n-1)/2}")],
          trap: "Thinking the opposite of symmetric is anti-symmetric — a relation like $I_A$ is **BOTH symmetric AND anti-symmetric**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Relations", "High-Yield"]
        }
      ),
      fc(
        "Domain Rules & Identical Functions",
        "Domain, Range & Types of Functions",
        "List the core domain restrictions for algebraic, logarithmic, and inverse-trig functions, and state when two functions are identical.",
        "1) $\\frac{1}{g(x)} \\implies g(x) \\ne 0$. 2) $\\sqrt[2k]{f(x)} \\implies f(x) \\ge 0$. 3) $\\log_{g(x)} f(x) \\implies f(x) > 0$, $g(x) > 0$, **$g(x) \\ne 1$**. 4) $\\arcsin/\\arccos(f(x)) \\implies -1 \\le f(x) \\le 1$. 5) $D(f \\pm g) = D_f \\cap D_g$. Two functions are identical iff they share the **exact same domain, codomain, and rule**.",
        [
          "Watch $\\tan x$ and $\\sec x$: exclude $x = (2n+1)\\frac{\\pi}{2}$; watch $\\cot x$ and $\\csc x$: exclude $x = n\\pi$.",
          "Classic non-identical pair: $f(x) = \\ln(x^2)$ (domain $\\mathbb{R} - \\{0\\}$) vs $g(x) = 2\\ln x$ (domain $(0, \\infty)$)!",
          "For factorial / ${}^{n}C_{r}$ domain problems: $n \\in \\mathbb{Z}^+$, $r \\in \\mathbb{W}$ (non-negative integers), and $n \\ge r$."
        ],
        {
          formulas: [f("Log Domain", "f(x) > 0,\\quad g(x) > 0,\\quad g(x) \\ne 1")],
          trap: "Forgetting the base restriction **$g(x) \\ne 1$** inside $\\log_{g(x)} f(x)$, or simplifying $\\frac{x^2-1}{x-1}$ to $x+1$ without excluding $x = 1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Domain", "Core"]
        }
      ),
      fc(
        "Range Shortcuts (Quadratic, Rational & Trig)",
        "Domain, Range & Types of Functions",
        "State the exact range formulas for $a\\sin x + b\\cos x$, $a\\sin^2 x + b\\csc^2 x$, $a\\sec^2 x + b\\csc^2 x$, and rational quadratics.",
        "1) $a\\sin x + b\\cos x \\in [-\\sqrt{a^2+b^2},\\, \\sqrt{a^2+b^2}]$. 2) $a\\sin^2 x + b\\cos^2 x$: lies between $\\min(a,b)$ and $\\max(a,b)$. 3) $a\\sin^2 x + b\\csc^2 x$ ($a,b > 0$): min $= **2\\sqrt{ab}**$ if **$b \\le a$**, else **$a + b$**! 4) $a\\sec^2 x + b\\csc^2 x$ ($a,b > 0$): min $= **(\\sqrt{a} + \\sqrt{b})^2**$! 5) $a\\tan^2 x + b\\cot^2 x$ ($a,b > 0$): min $= 2\\sqrt{ab}$.",
        [
          "Rational quadratic method: set $y = \\frac{a_1 x^2 + b_1 x + c_1}{a_2 x^2 + b_2 x + c_2}$, rearrange into a quadratic in $x$, and impose $D \\ge 0$ (ALWAYS check the leading coefficient $= 0$ case AND cancel any common linear factors first!).",
          "For quadratic $f(x) = ax^2 + bx + c$ on $\\mathbb{R}$: vertex value is $-D/(4a)$ (min if $a > 0$, max if $a < 0$).",
          "For $a\\sin^2 x + b\\csc^2 x$, naive AM-GM gives $2\\sqrt{ab}$ assuming $\\sin^2 x = \\sqrt{b/a}$, which fails when $b > a$ because $\\sin^2 x \\le 1$!"
        ],
        {
          formulas: [f("a sin2 + b csc2", "\\min = 2\\sqrt{ab}\\;(b \\le a),\\quad a + b\\;(b > a)"), f("a sec2 + b csc2", "\\min = (\\sqrt{a} + \\sqrt{b})^2")],
          trap: "Blindly applying AM-GM to $4\\sin^2 x + 9\\csc^2 x$ and answering $12$ — since $9 > 4$, equality needs $\\sin^2 x = 3/2 > 1$, so true minimum is $4 + 9 = \\mathbf{13}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Range", "High-Yield"]
        }
      ),
      fc(
        "Greatest Integer Function (GIF) $[x]$ Identities",
        "Domain, Range & Types of Functions",
        "State the core inequalities, integer shift, negation rule, and Hermite's identity for the Greatest Integer Function $[x]$.",
        "Definition: largest integer $\\le x$, so **$x - 1 < [x] \\le x$**. Integer shift ($n \\in \\mathbb{Z}$): $[x + n] = [x] + n$. Negation: **$[x] + [-x] = 0$ if $x \\in \\mathbb{Z}$, else $-1$**. Triangle: $[x] + [y] \\le [x + y] \\le [x] + [y] + 1$. **Hermite's Identity**: $[x] + [x + \\frac{1}{n}] + \\dots + [x + \\frac{n-1}{n}] = [nx]$.",
        [
          "Watch negative decimals: $[-2.3] = -3$ (NOT $-2$!), because $-3$ is the greatest integer less than or equal to $-2.3$.",
          "Inequality solving: $[x] \\ge n \\iff x \\ge n$; $[x] > n \\iff x \\ge n + 1$; $[x] \\le n \\iff x < n + 1$; $[x] < n \\iff x < n$ (for $n \\in \\mathbb{Z}$!).",
          "If $[x] = k$ ($k \\in \\mathbb{Z}$), then $x \\in [k,\\, k + 1)$."
        ],
        {
          formulas: [f("Negation Rule", "[x] + [-x] = \\begin{cases} 0, & x \\in \\mathbb{Z} \\\\ -1, & x \\notin \\mathbb{Z} \\end{cases}"), f("Hermite Identity", "\\sum_{k=0}^{n-1} \\left[x + \\frac{k}{n}\\right] = [nx]")],
          trap: "Writing $[x] \\le 3 \\implies x \\le 3$ instead of $x < 4$, or writing $[-2.3] = -2$ instead of $-3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["GIF", "PYQ"]
        }
      ),
      fc(
        "Fractional Part $\\{x\\}$ & Signum Function",
        "Domain, Range & Types of Functions",
        "State the definition, range, period, and negation rule of $\\{x\\}$, plus the properties of $\\operatorname{sgn}(x)$.",
        "$\\{x\\} = x - [x] \\in **[0,\\, 1)**$, strictly periodic with period $1$. Shift ($n \\in \\mathbb{Z}$): $\\{x + n\\} = \\{x\\}$. Negation: **$\\{x\\} + \\{-x\\} = 0$ if $x \\in \\mathbb{Z}$, else $1$**. Signum: $\\operatorname{sgn}(x) = |x|/x$ ($x \\ne 0$), $0$ ($x = 0$); range $\\{-1, 0, 1\\}$.",
        [
          "Watch negative decimals: $\\{-2.3\\} = -2.3 - (-3) = **+0.7**$ (never negative!).",
          "Quick identities: $[\\{x\\}] = 0$ and $\\{[x]\\} = 0$ always; $\\{\\{x\\}\\} = \\{x\\}$.",
          "Note $\\operatorname{sgn}(x)$ is an **odd** function and $x = |x|\\operatorname{sgn}(x)$, $|x| = x\\operatorname{sgn}(x)$."
        ],
        {
          formulas: [f("Fractional Part", "\\{x\\} = x - [x] \\in [0, 1)"), f("Negation", "\\{x\\} + \\{-x\\} = 1\\;(x \\notin \\mathbb{Z})")],
          trap: "Writing $\\{-2.3\\} = -0.3$ or $\\{-2.3\\} = 0.3$ instead of $1 - 0.3 = \\mathbf{0.7}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Fractional Part", "Trap"]
        }
      ),
      fc(
        "Modulus $|x|$ & Median Minimum Trick",
        "Domain, Range & Types of Functions",
        "Write the triangle inequalities (with exact equality conditions!) and the minimum point of $\\sum_{i=1}^n |x - a_i|$.",
        "$|x| = \\sqrt{x^2}$. **Triangle**: $||x| - |y|| \\le |x \\pm y| \\le |x| + |y|$. Equality in $|x + y| = |x| + |y|$ iff **$xy \\ge 0$**; in $|x - y| = |x| + |y|$ iff **$xy \\le 0$**. Minimum of $\\sum_{i=1}^n |x - a_i|$ ($a_1 \\le \\dots \\le a_n$) occurs at the **median** of $a_1, \\dots, a_n$!",
        [
          "If $n$ is odd, unique minimum point is the middle term $a_{(n+1)/2}$.",
          "If $n$ is even, the minimum value is achieved across the ENTIRE closed interval $[a_{n/2},\\, a_{n/2 + 1}]$!",
          "For weighted sums $\\sum w_i |x - a_i|$ ($w_i > 0$), use the weighted median (where cumulative weight crosses $\\frac{1}{2}\\sum w_i$)."
        ],
        {
          formulas: [f("Equality Conditions", "|x+y|=|x|+|y| \\iff xy \\ge 0,\\quad |x-y|=|x|+|y| \\iff xy \\le 0")],
          trap: "Minimizing $|x - 1| + |x - 2| + |x - 9|$ at the mean $x = 4$ instead of the **median $x = 2$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Modulus", "Shortcut"]
        }
      ),
      fc(
        "Even, Odd & Periodic Functions",
        "Domain, Range & Types of Functions",
        "State symmetry/decomposition rules for even & odd functions and fundamental period rules (including LCM traps!).",
        "**Even**: $f(-x) = f(x)$ ($y$-axis symmetry). **Odd**: $f(-x) = -f(x)$ (origin symmetry; if $0 \\in D_f$, $f(0) = 0$). Every function on a symmetric domain splits uniquely: $f(x) = \\frac{f(x)+f(-x)}{2} + \\frac{f(x)-f(-x)}{2}$. Period of $f(ax + b)$ is **$T/|a|$**.",
        [
          "Key periods: $\\sin x, \\cos x, \\sec x, \\csc x \\to 2\\pi$; $\\tan x, \\cot x, |\\sin x|, |\\cos x|, \\sin^{2n}x \\to \\pi$; **$|\\sin x| + |\\cos x| \\to \\frac{\\pi}{2}$**; $\\{x\\} \\to 1$; constant function is periodic with **NO fundamental period**!",
          "LCM rule: $\\operatorname{LCM}(a/b, c/d) = \\frac{\\operatorname{LCM}(a, c)}{\\operatorname{HCF}(b, d)}$ (works only when the ratio of periods is **rational**; $\\sin x + \\cos(\\pi x)$ is non-periodic!).",
          "Watch **LCM shortcut trap**: LCM gives *a* period, not always the *fundamental* period (check $T/2$ for even symmetric combos like $\\sin^4 x + \\cos^4 x \\to \\frac{\\pi}{2}$!)."
        ],
        {
          formulas: [f("Period Scaling", "T(f(ax+b)) = \\frac{T}{|a|}"), f("Fraction LCM", "\\operatorname{LCM}\\left(\\frac{a}{b},\\frac{c}{d}\\right) = \\frac{\\operatorname{LCM}(a,c)}{\\operatorname{HCF}(b,d)}")],
          trap: "Giving $\\pi$ instead of $\\frac{\\pi}{2}$ as the fundamental period of $|\\sin x| + |\\cos x|$ or $\\sin^4 x + \\cos^4 x$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Periodicity", "Trap"]
        }
      ),
      fc(
        "Standard Functional Equations (Cauchy's 4 Forms)",
        "Domain, Range & Types of Functions",
        "List the 4 standard Cauchy functional equations (for continuous/non-zero solutions) plus the polynomial $f(x)f(1/x)$ shortcut.",
        "1) $f(x + y) = f(x) + f(y) \\implies **f(x) = kx**$. 2) $f(x + y) = f(x)f(y) \\implies **f(x) = a^x**$ (or $0$). 3) $f(xy) = f(x) + f(y) \\implies **f(x) = k\\ln x**$ ($x > 0$). 4) $f(xy) = f(x)f(y) \\implies **f(x) = x^n**$ (or $0$). Polynomial shortcut: if $f(x)f(1/x) = f(x) + f(1/x)$, then **$f(x) = 1 \\pm x^n$**!",
        [
          "For $f(x + y) = f(x) + f(y)$, knowing $f(1) = k$ immediately gives $f(n) = kn$ for all integers/rationals (and all reals if continuous).",
          "In JEE problems with $a f(x) + b f(1/x) = g(x)$, replace $x$ with $1/x$ to get a second linear equation and solve simultaneously for $f(x)$!",
          "For $f(x + a) = \\frac{1 + f(x)}{1 - f(x)}$, repeating twice gives $f(x + 2a) = -1/f(x)$, and repeating four times gives period **$4a$**!"
        ],
        {
          formulas: [f("Polynomial Rule", "f(x)f(1/x) = f(x) + f(1/x) \\implies f(x) = 1 \\pm x^n")],
          trap: "Forgetting the minus sign option ($1 - x^n$) when solving $f(x)f(1/x) = f(x) + f(1/x)$ — check the extra condition like $f(3) = 28$ vs $f(3) = -26$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Functional Eq", "PYQ"]
        }
      ),
      fc(
        "Counting Functions: One-One, Onto & Bijective",
        "Domain, Range & Types of Functions",
        "State exact counts of total, injective, surjective, and bijective functions from set $A$ ($m$) to set $B$ ($n$).",
        "Total functions: **$n^m$**. **One-one (injective)**: **${}^nP_m = \\frac{n!}{(n-m)!}$** if $n \\ge m$ (else $0$). **Onto (surjective)**: **$\\sum_{r=0}^n (-1)^r \\binom{n}{r}(n - r)^m$** if $m \\ge n$ (else $0$; for $n = 2$: $2^m - 2$!). **Bijective**: **$n!$** if $m = n$ (else $0$).",
        [
          "Many-one functions $= n^m - {}^nP_m$; Into functions $= n^m - (\\text{onto count})$.",
          "Check onto for $m = 4, n = 2$: $2^4 - 2 = 14$ (only the 2 constant functions fail to be onto!).",
          "Check onto for $m = 4, n = 3$: $\\binom{3}{0}3^4 - \\binom{3}{1}2^4 + \\binom{3}{2}1^4 = 81 - 48 + 3 = 36$."
        ],
        {
          formulas: [f("Injective Count", "{}^nP_m = \\frac{n!}{(n-m)!}\\;(n \\ge m)"), f("Surjective Count", "\\sum_{r=0}^{n} (-1)^r \\binom{n}{r}(n-r)^m\\;(m \\ge n)")],
          trap: "Swapping $m$ and $n$ in $n^m$ — the **codomain size $n$ is always the BASE**, and the **domain size $m$ is always the EXPONENT**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Counting", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Sets, Venn Diagrams & Types of Relations",
        [
          "Subsets $= 2^n$, $|P(A)| = 2^n$, De Morgan $(A \\cup B)' = A' \\cap B'$, $A \\Delta B = (A \\cup B) - (A \\cap B)$.",
          "3-set counts: **Exactly 1** $= \\sum n(A) - 2\\sum n(A\\cap B) + 3n(A\\cap B\\cap C)$; **Exactly 2** $= \\sum n(A\\cap B) - 3n(A\\cap B\\cap C)$; **At least 2** $= \\sum n(A\\cap B) - 2n(A\\cap B\\cap C)$.",
          "If $|A \\cap B| = k$, then $|(A \\times B) \\cap (B \\times A)| = k^2$. Total relations $= 2^{mn}$.",
          "On $n$-element set: Reflexive $= 2^{n(n-1)}$; Symmetric $= 2^{n(n+1)/2}$; Refl+Sym $= 2^{n(n-1)/2}$; Anti-sym $= 2^n 3^{n(n-1)/2}$; Equivalence $= B_n$ ($1, 2, 5, 15, 52$)."
        ],
        {
          highYield: true,
          values: [v("Common Pairs (AxB)&(BxA)", "k^2"), v("Bell Numbers B1..B5", "1, 2, 5, 15, 52")],
          formulas: [f("Reflexive / Symmetric", "2^{n(n-1)},\\quad 2^{n(n+1)/2}")]
        }
      ),
      note(
        "Domain, Range & Special Functions",
        [
          "$\\log_{g(x)} f(x)$ requires $f > 0, g > 0, g \\ne 1$. Identical functions must share exact domain, codomain, and rule.",
          "$a\\sin^2 x + b\\csc^2 x$ min $= 2\\sqrt{ab}$ if $b \\le a$, else $a + b$. $a\\sec^2 x + b\\csc^2 x$ min $= (\\sqrt{a} + \\sqrt{b})^2$.",
          "GIF: $[x] + [-x] = -1$ ($x \\notin \\mathbb{Z}$), Hermite $\\sum_{k=0}^{n-1}[x + k/n] = [nx]$. Fractional part $\\{x\\} \\in [0, 1)$, $\\{-2.3\\} = 0.7$.",
          "Modulus: $\\sum |x - a_i|$ is minimized at the **median** of $a_i$."
        ],
        {
          highYield: true,
          values: [v("[-2.3] / {-2.3}", "-3 / +0.7"), v("Min of sum |x - a_i|", "At median of a_i")],
          formulas: [f("a sin2 + b csc2", "\\min = 2\\sqrt{ab}\\;(b\\le a),\\; a+b\\;(b>a)"), f("Hermite", "\\sum_{k=0}^{n-1}\\left[x+\\frac{k}{n}\\right] = [nx]")]
        }
      ),
      note(
        "Periodicity, Functional Equations & Function Counts",
        [
          "Period of $f(ax + b) = T/|a|$; $|\\sin x| + |\\cos x|$ and $\\sin^4 x + \\cos^4 x$ have fundamental period **$\\pi/2$**.",
          "Cauchy forms: $f(x+y)=f(x)+f(y) \\to kx$; $f(x+y)=f(x)f(y) \\to a^x$; $f(xy)=f(x)+f(y) \\to k\\ln x$; $f(xy)=f(x)f(y) \\to x^n$. If $f(x)f(1/x)=f(x)+f(1/x)$, then $f(x)=1 \\pm x^n$.",
          "From $A(m)$ to $B(n)$: total $n^m$, injective ${}^nP_m$ ($n\\ge m$), surjective $\\sum_{r=0}^n (-1)^r \\binom{n}{r}(n-r)^m$ ($m\\ge n$), bijective $n!$ ($m=n$)."
        ],
        {
          highYield: true,
          values: [v("Total Functions A(m)->B(n)", "n^m (codomain is base!)"), v("Onto for n = 2", "2^m - 2")],
          formulas: [f("Surjective", "\\sum_{r=0}^{n}(-1)^r\\binom{n}{r}(n-r)^m")]
        }
      )
    ],
    mindMap: [
      branch("Sets & Relations", "De Morgan, Venn & relation counts", [
        ["Venn & De Morgan", "Exactly 1/2/at least 2; |(AxB)&(BxA)| = k^2", "A \\Delta B = (A\\cup B)-(A\\cap B)", true],
        ["Relation Counts", "Refl 2^(n(n-1)), Sym 2^(n(n+1)/2), Equiv B_n", "2^n \\cdot 3^{n(n-1)/2}", true]
      ]),
      branch("Domain & Range", "Log traps, trig minima & rational quads", [
        ["Domain Traps", "g(x) != 1 in log; same domain for identical fns", "f>0,\\; g>0,\\; g\\ne 1", true],
        ["Range Shortcuts", "a sin2 + b csc2; a sec2 + b csc2 >= (sqrt a + sqrt b)^2", "(\\sqrt{a}+\\sqrt{b})^2", true]
      ]),
      branch("Special Functions & Counts", "GIF, mod, period & bijections", [
        ["GIF, Frac & Mod", "[-2.3]=-3, {-2.3}=0.7; sum|x-a_i| min at median", "\\sum_{k=0}^{n-1}[x+k/n]=[nx]", true],
        ["Periods & Counts", "|sin|+|cos| period pi/2; total n^m, onto inc-excl", "\\sum_{r=0}^n (-1)^r\\binom{n}{r}(n-r)^m", true]
      ])
    ]
  },

  {
    slug: "complex-numbers-and-quadratic-equations",
    overview: "Algebra of i & square root, modulus/conjugate/argument, De Moivre's theorem & nth roots of unity, cube roots of unity, rotation (Coni), Argand loci, quadratic discriminant/Newton sums/common roots, location of roots, and Vieta's relations.",
    flashcards: [
      fc(
        "Powers of $i$, $\\sqrt{a}\\sqrt{b}$ Trap & Square Root of $z$",
        "Algebra, Modulus & Argument of Complex Numbers",
        "State the cyclic rule for $i^n$, when $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ fails, and the closed-form square root of $a + ib$.",
        "$i^4 = 1$, and the sum of any **4 consecutive powers of $i$ is $0$**. Identity $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$ is **FALSE when both $a < 0$ and $b < 0$** (e.g. $\\sqrt{-2}\\sqrt{-3} = (i\\sqrt{2})(i\\sqrt{3}) = **-\\sqrt{6}**$!). Square root of $z = a + ib$ ($b \\ne 0$): **$\\pm\\left(\\sqrt{\\frac{|z| + a}{2}} + i\\,\\operatorname{sgn}(b)\\sqrt{\\frac{|z| - a}{2}}\\right)$**.",
        [
          "Standard quick values: $(1 + i)^2 = 2i$, $(1 - i)^2 = -2i$, $\\frac{1+i}{1-i} = i$, $\\frac{1-i}{1+i} = -i$.",
          "Always verify $\\sqrt{z}$ quickly by squaring your answer back to check both real and imaginary signs!",
          "For real $a, b$: $a + ib = 0 \\iff a = 0$ and $b = 0$. Inequalities ($z_1 > z_2$) are **meaningless** in $\\mathbb{C}$ unless both are purely real."
        ],
        {
          formulas: [f("Square Root", "\\sqrt{a+ib} = \\pm\\left(\\sqrt{\\frac{|z|+a}{2}} + i\\,\\operatorname{sgn}(b)\\sqrt{\\frac{|z|-a}{2}}\\right)"), f("Quick Ratios", "\\frac{1+i}{1-i} = i,\\quad \\frac{1-i}{1+i} = -i")],
          trap: "Writing $\\sqrt{-4}\\cdot\\sqrt{-9} = \\sqrt{36} = +6$ — both radicands are negative, so $(2i)(3i) = \\mathbf{-6}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Algebra", "Trap"]
        }
      ),
      fc(
        "Modulus, Conjugate & Triangle Inequalities",
        "Algebra, Modulus & Argument of Complex Numbers",
        "Write the key conjugate/modulus identities, Parallelogram law, and max/min modulus bounds for $|z - z_0| \\le r$ and $|z + 1/z| = a$.",
        "$z\\bar{z} = |z|^2$; $|z_1 \\pm z_2|^2 = |z_1|^2 + |z_2|^2 \\pm 2\\operatorname{Re}(z_1\\bar{z}_2)$. **Parallelogram law**: $|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)$. **Triangle**: $||z_1| - |z_2|| \\le |z_1 + z_2| \\le |z_1| + |z_2|$. If $|z + 1/z| = a$ ($a > 0$), then **$|z|_{\\max} = \\frac{a + \\sqrt{a^2 + 4}}{2}$** and **$|z|_{\\min} = \\frac{-a + \\sqrt{a^2 + 4}}{2}$**!",
        [
          "Purely real $\\iff z = \\bar{z}$; purely imaginary (non-zero) $\\iff z + \\bar{z} = 0$ ($z \\ne 0$).",
          "For $|z - z_0| = r$ (circle): $|z|_{\\max} = |z_0| + r$ and $|z|_{\\min} = ||z_0| - r|$. (For closed disc $|z - z_0| \\le r$, if $|z_0| \\le r$, $|z|_{\\min} = 0$!)",
          "Equality $|z_1 + z_2| = |z_1| + |z_2|$ holds iff $\\arg(z_1) = \\arg(z_2)$ (same ray from origin, or one is $0$)."
        ],
        {
          formulas: [f("Parallelogram Law", "|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)"), f("|z + 1/z| = a Bounds", "|z|_{\\max,\\min} = \\frac{\\pm a + \\sqrt{a^2+4}}{2}")],
          trap: "Writing $|z|_{\\min} = |z_0| - r$ when $|z_0| < r$ on a circle (must take absolute value **$||z_0| - r|$** on the circle, or $0$ inside the disc!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Modulus", "High-Yield"]
        }
      ),
      fc(
        "Principal Argument & Quadrant Rules",
        "Algebra, Modulus & Argument of Complex Numbers",
        "State the principal value range of $\\arg(z)$, quadrant formulas, and the exact $2k\\pi$ correction rule for products/quotients.",
        "Principal **$\\arg(z) \\in (-\\pi,\\, \\pi]$** (note: **$\\arg(-1) = +\\pi$**, NOT $-\\pi$; $\\arg(0)$ undefined!). Let $\\alpha = \\arctan|y/x|$: Q1 $\\to \\alpha$; Q2 $\\to \\pi - \\alpha$; Q3 $\\to -(\\pi - \\alpha)$; Q4 $\\to -\\alpha$. **Product/Quotient**: $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) + 2k\\pi$ and $\\arg(z_1/z_2) = \\arg(z_1) - \\arg(z_2) + 2k\\pi$ ($k \\in \\{-1, 0, 1\\}$ to bring into $(-\\pi, \\pi]$!).",
        [
          "Quick check: $\\arg(\\bar{z}) = -\\arg(z)$ (except negative real axis where both are $+\\pi$!).",
          "Note $\\arg(-z) = \\arg(z) \\pm \\pi$ (choose sign keeping result in $(-\\pi, \\pi]$).",
          "In polar form $z = r(\\cos\\theta + i\\sin\\theta)$, ensure $r > 0$ AND the cosine/sine sign is $+$; e.g. $-(\\cos\\theta + i\\sin\\theta) = \\cos(\\theta + \\pi) + i\\sin(\\theta + \\pi)$!"
        ],
        {
          formulas: [f("Product Argument", "\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) + 2k\\pi"), f("Range", "\\arg(z) \\in (-\\pi, \\pi]")],
          trap: "Using $\\arg(x + iy) = \\arctan(y/x)$ blindly in Q2 or Q3 (gives Q4/Q1 angle, off by $\\pi$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Argument", "Trap"]
        }
      ),
      fc(
        "De Moivre's Theorem & $n^{\\text{th}}$ Roots of Unity",
        "De Moivre's Theorem & Cube Roots of Unity",
        "Write Euler's form, De Moivre's theorem, and the sum, product, and power-sum identities for the $n^{\\text{th}}$ roots of unity.",
        "$z = re^{i\\theta}$; **De Moivre**: $(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta$ ($n \\in \\mathbb{Z}$). $n^{\\text{th}}$ roots of unity: $\\alpha_k = e^{2\\pi i k/n}$ ($k = 0, \\dots, n-1$), forming a **regular $n$-gon** on $|z| = 1$. **Sum $= 0$** ($n \\ge 2$); **Product $= (-1)^{n-1}$**; $\\prod_{k=1}^{n-1}(1 - \\alpha_k) = **n**$; $\\sum_{k=0}^{n-1} \\alpha_k^p = **n$ if $n \\mid p$, else $0$**!",
        [
          "Check cosine/sine product identity from $\\prod_{k=1}^{n-1}(1 - \\alpha_k) = n$: $\\sin\\frac{\\pi}{n}\\sin\\frac{2\\pi}{n}\\cdots\\sin\\frac{(n-1)\\pi}{n} = \\frac{n}{2^{n-1}}$!",
          "Watch non-standard De Moivre trap: $(\\sin\\theta + i\\cos\\theta)^n$ is NOT $\\sin n\\theta + i\\cos n\\theta$! Convert first: $\\cos(\\frac{\\pi}{2} - \\theta) + i\\sin(\\frac{\\pi}{2} - \\theta)$!",
          "Helpful identity: $1 + e^{i\\theta} = 2\\cos(\\frac{\\theta}{2})e^{i\\theta/2}$ and $1 - e^{i\\theta} = -2i\\sin(\\frac{\\theta}{2})e^{i\\theta/2}$."
        ],
        {
          formulas: [f("nth Roots Product", "\\prod_{k=0}^{n-1} \\alpha_k = (-1)^{n-1}"), f("Power Sum", "\\sum_{k=0}^{n-1} \\alpha_k^p = \\begin{cases} n, & n \\mid p \\\\ 0, & n \\nmid p \\end{cases}")],
          trap: "Applying De Moivre directly to $(\\sin\\theta + i\\cos\\theta)^n$ or forgetting the $(-1)^{n-1}$ sign on the product of $n^{\\text{th}}$ roots of unity!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["De Moivre", "High-Yield"]
        }
      ),
      fc(
        "Cube Roots of Unity ($1, \\omega, \\omega^2$) & Factorizations",
        "De Moivre's Theorem & Cube Roots of Unity",
        "List the exact properties of $\\omega$, the 4 key $\\omega$-factorizations, and the equilateral triangle criterion.",
        "$\\omega = \\frac{-1 + i\\sqrt{3}}{2} = e^{i2\\pi/3}$, $\\omega^2 = \\bar{\\omega} = 1/\\omega$. **$1 + \\omega + \\omega^2 = 0$**, **$\\omega^3 = 1$**, **$1 + \\omega^r + \\omega^{2r} = 3$ if $3 \\mid r$, else $0$**. Key factorizations: $a^2 + ab + b^2 = (a - b\\omega)(a - b\\omega^2)$; $a^2 - ab + b^2 = (a + b\\omega)(a + b\\omega^2)$; $a^3 + b^3 + c^3 - 3abc = (a+b+c)(a+b\\omega+c\\omega^2)(a+b\\omega^2+c\\omega)$.",
        [
          "**Equilateral triangle** ($z_1, z_2, z_3$): **$z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$** (also $\\frac{1}{z_1-z_2} + \\frac{1}{z_2-z_3} + \\frac{1}{z_3-z_1} = 0$).",
          "Note: if $z_0$ is the circumcenter of equilateral $\\triangle ABC$, then $z_1^2 + z_2^2 + z_3^2 = 3z_0^2$ and $z_1 + z_2 + z_3 = 3z_0$.",
          "Recognize $x^2 + x + 1 = 0$ immediately as roots $\\omega, \\omega^2$ and $x^2 - x + 1 = 0$ as roots $-\\omega, -\\omega^2$!"
        ],
        {
          formulas: [f("Equilateral Condition", "z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1"), f("Cubic Identity", "a^3+b^3+c^3-3abc = (a+b+c)(a+b\\omega+c\\omega^2)(a+b\\omega^2+c\\omega)")],
          trap: "Mixing up the roots of $x^2 - x + 1 = 0$ (**$-\\omega, -\\omega^2$**, period 6!) with $x^2 + x + 1 = 0$ (**$\\omega, \\omega^2$**, period 3!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Omega", "High-Yield"]
        }
      ),
      fc(
        "Coni Rotation Theorem (Geometry in $\\mathbb{C}$)",
        "Algebra, Modulus & Argument of Complex Numbers",
        "Write the Coni rotation formula moving segment $z_0 z_1$ onto $z_0 z_2$ counter-clockwise by angle $\\theta$.",
        "$\\frac{z_2 - z_0}{z_1 - z_0} = \\frac{|z_2 - z_0|}{|z_1 - z_0|} e^{i\\theta}$ (always rotate **counter-clockwise** from the **denominator** vector to the **numerator** vector!).",
        [
          "Perpendicularity test: $\\frac{z_2 - z_0}{z_1 - z_0}$ is purely imaginary $\\iff \\angle z_1 z_0 z_2 = 90^\\circ$.",
          "Collinearity test: $\\frac{z_2 - z_0}{z_1 - z_0} \\in \\mathbb{R}$ (and area $= \\frac{1}{2}|\\operatorname{Im}(\\bar{z}_1 z_2 + \\bar{z}_2 z_3 + \\bar{z}_3 z_1)|$).",
          "Multiplying a vector by $i$ rotates it $+90^\\circ$; multiplying by $e^{i\\pi/3} = -\\omega^2$ rotates it $+60^\\circ$ (instant square & equilateral vertices!)."
        ],
        {
          formulas: [f("Coni Rotation", "\\frac{z_2 - z_0}{z_1 - z_0} = \\frac{|z_2 - z_0|}{|z_1 - z_0|} e^{i\\theta}")],
          trap: "Putting the pivot $z_0$ second or rotating clockwise without using $-\\theta$ in $e^{-i\\theta}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Geometry", "PYQ"]
        }
      ),
      fc(
        "Standard Loci in the Argand Plane",
        "Algebra, Modulus & Argument of Complex Numbers",
        "Identify the exact locus for $|z-z_1|=|z-z_2|$, $|z-z_1|+|z-z_2|=2a$, $||z-z_1|-|z-z_2||=2a$, $|z-z_1|=k|z-z_2|$, and $\\arg(\\frac{z-z_1}{z-z_2})=\\alpha$.",
        "1) $|z-z_0|=r$: circle. 2) $|z-z_1|=|z-z_2|$: **perpendicular bisector**. 3) $|z-z_1|=k|z-z_2|$ ($k \\ne 1$): **Apollonius circle**. 4) $|z-z_1|+|z-z_2|=2a$: **ellipse** ($2a > |z_1-z_2|$), **line segment** ($2a = |z_1-z_2|$), empty ($<$). 5) $||z-z_1|-|z-z_2||=2a$: **hyperbola** ($0 < 2a < |z_1-z_2|$), **two rays** ($2a = |z_1-z_2|$). 6) $\\arg(\\frac{z-z_1}{z-z_2})=\\alpha$ ($0<|\\alpha|<\\pi$): **minor/major circular arc** (excluding $z_1, z_2$!).",
        [
          "General circle equation: **$z\\bar{z} + a\\bar{z} + \\bar{a}z + b = 0$** ($b \\in \\mathbb{R}$) has center **$-a$** and radius **$\\sqrt{|a|^2 - b}$** (real circle iff $|a|^2 \\ge b$).",
          "General straight line equation: $\\bar{a}z + a\\bar{z} + b = 0$ ($b \\in \\mathbb{R}$), perpendicular to vector $a$.",
          "Special semicircle trap: $\\arg(\\frac{z-z_1}{z-z_2}) = \\frac{\\pi}{2}$ is ONLY a **semicircle** (excluding $z_1, z_2$), whereas $\\operatorname{Re}(\\frac{z-z_1}{z-z_2}) = 0$ is the **FULL circle** (excluding $z_2$)!"
        ],
        {
          formulas: [f("Circle Equation", "z\\bar{z} + a\\bar{z} + \\bar{a}z + b = 0,\\quad C = -a,\\; R = \\sqrt{|a|^2 - b}")],
          trap: "Drawing a full circle for $\\arg\\left(\\frac{z - z_1}{z - z_2}\\right) = \\frac{\\pi}{2}$ — positive $+\\pi/2$ covers ONLY **one semicircle** (the other semicircle corresponds to $-\\pi/2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Loci", "High-Yield"]
        }
      ),
      fc(
        "Quadratic Roots, Discriminant & Conjugate Traps",
        "Roots, Nature & Location of Roots",
        "State Vieta's formulas, the exact coefficient assumptions for conjugate root pairs, and Newton's sum recurrence.",
        "For $ax^2 + bx + c = 0$ ($a \\ne 0$): $\\alpha + \\beta = -\\frac{b}{a}$, $\\alpha\\beta = \\frac{c}{a}$, $|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}$ ($D = b^2 - 4ac$). **Conjugate pairs**: $p \\pm iq$ iff **$a, b, c \\in \\mathbb{R}$**; $p \\pm \\sqrt{q}$ ($q$ non-square) iff **$a, b, c \\in \\mathbb{Q}$**. **Newton's sum**: for $S_n = \\alpha^n + \\beta^n$ (or $p\\alpha^n + q\\beta^n$), **$aS_n + bS_{n-1} + cS_{n-2} = 0$**!",
        [
          "Rational roots with $a = 1$ and $b, c \\in \\mathbb{Z}$ require $D$ to be a perfect square of an integer, making both roots **integers**!",
          "Identity rule: if $ax^2 + bx + c = 0$ is satisfied by **more than $2$ distinct values of $x$**, then $a = b = c = 0$ identically!",
          "Check Newton's sum utility: for $x^2 - 6x - 2 = 0$, $a_n = \\alpha^n - \\beta^n$ satisfies $a_{10} - 2a_8 = 6a_9$ instantly (huge JEE Main shortcut!)."
        ],
        {
          formulas: [f("Root Difference", "|\\alpha - \\beta| = \\frac{\\sqrt{D}}{|a|}"), f("Newton Recurrence", "aS_n + bS_{n-1} + cS_{n-2} = 0")],
          trap: "Assuming $2 + \\sqrt{3}$ must have partner $2 - \\sqrt{3}$ when coefficients are real-irrational, or assuming $1 + i$ must have partner $1 - i$ when coefficients are complex!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Quadratic", "High-Yield"]
        }
      ),
      fc(
        "Conditions for One & Both Common Roots",
        "Roots, Nature & Location of Roots",
        "Write the exact conditions for two quadratics $a_1 x^2 + b_1 x + c_1 = 0$ and $a_2 x^2 + b_2 x + c_2 = 0$ to share (a) both roots and (b) one root.",
        "**Both roots common**: **$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$**. **One common root $\\alpha$** (cross-multiplication): $\\frac{\\alpha^2}{b_1 c_2 - b_2 c_1} = \\frac{\\alpha}{c_1 a_2 - c_2 a_1} = \\frac{1}{a_1 b_2 - a_2 b_1}$, giving **$(c_1 a_2 - c_2 a_1)^2 = (b_1 c_2 - b_2 c_1)(a_1 b_2 - a_2 b_1)$** and $\\alpha = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}$.",
        [
          "If two quadratics with **REAL** coefficients share ONE **non-real** root (or with $\\mathbb{Q}$ coeffs share one irrational root), they automatically share **BOTH** roots!",
          "Fastest practical method in exams: subtract the equations (after matching $x^2$ coefficients) to find the linear candidate $\\alpha$, then plug $\\alpha$ back into one quadratic!",
          "Always verify $a_1 b_2 - a_2 b_1 \\ne 0$ (if $= 0$, both equations are proportional or share no finite common root)."
        ],
        {
          formulas: [f("Common Root Condition", "(c_1 a_2 - c_2 a_1)^2 = (b_1 c_2 - b_2 c_1)(a_1 b_2 - a_2 b_1)"), f("Common Root alpha", "\\alpha = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}")],
          trap: "Writing $\\alpha = \\frac{b_1 c_2 - b_2 c_1}{a_1 b_2 - a_2 b_1}$ — that fraction equals **$\\alpha^2$**, NOT $\\alpha$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Common Roots", "Trap"]
        }
      ),
      fc(
        "Sign of Quadratic Expression & Vertex Range",
        "Roots, Nature & Location of Roots",
        "State the exact conditions for $f(x) = ax^2 + bx + c$ to be strictly positive (or negative) for ALL real $x$.",
        "1) **$f(x) > 0\\; \\forall x \\in \\mathbb{R} \\iff a > 0$ AND $D < 0$** (also check $a = b = 0, c > 0$ if $a$ contains a parameter!). 2) **$f(x) < 0\\; \\forall x \\in \\mathbb{R} \\iff a < 0$ AND $D < 0$**. 3) Vertex lies at **$\\left(-\\frac{b}{2a},\\; -\\frac{D}{4a}\\right)$**.",
        [
          "For non-negative $f(x) \\ge 0\\; \\forall x \\in \\mathbb{R}$: $a > 0$ AND $D \\le 0$ (touches $x$-axis at most once).",
          "Parameter trap: in $(m - 1)x^2 + 2(m - 1)x + 3 > 0\\; \\forall x \\in \\mathbb{R}$, check **$m = 1$ separately** ($0 + 0 + 3 = 3 > 0$ holds, so $m = 1$ IS included in the answer!).",
          "Range of $f(x)$ on closed interval $[p, q]$: take min/max among $f(p), f(q)$, and $f(-b/(2a))$ (include vertex ONLY if $-b/(2a) \\in [p, q]$!)."
        ],
        {
          formulas: [f("Always Positive", "a > 0\\;\\text{ and }\\; D < 0"), f("Vertex", "\\left(-\\frac{b}{2a},\\; -\\frac{D}{4a}\\right)")],
          trap: "Forgetting to check the degenerate case **$a = 0$** when the leading coefficient depends on an unknown parameter $m$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Quadratic", "High-Yield"]
        }
      ),
      fc(
        "Location of Roots: Complete 6-Case Checklist",
        "Roots, Nature & Location of Roots",
        "State the necessary & sufficient conditions for all 6 classic location-of-roots cases of $f(x) = ax^2 + bx + c$ ($a,b,c \\in \\mathbb{R}$).",
        "1) **Both $> k$**: $D \\ge 0,\\; -\\frac{b}{2a} > k,\\; a f(k) > 0$. 2) **Both $< k$**: $D \\ge 0,\\; -\\frac{b}{2a} < k,\\; a f(k) > 0$. 3) **$k$ between roots**: **$a f(k) < 0$** (alone!). 4) **Both in $(k_1, k_2)$**: $D \\ge 0,\\; k_1 < -\\frac{b}{2a} < k_2,\\; a f(k_1) > 0,\\; a f(k_2) > 0$. 5) **Exactly one in $(k_1, k_2)$**: $f(k_1)f(k_2) < 0$ (check $f(k_i) = 0$ separately!). 6) **Both $k_1, k_2$ between roots**: $a f(k_1) < 0$ AND $a f(k_2) < 0$.",
        [
          "Why Case 3 ($a f(k) < 0$) needs NO $D > 0$ check: if a continuous parabola opens up ($a > 0$) and sits below the $x$-axis at $k$, it is guaranteed to cross the axis twice!",
          "For 'both roots $> 0$ (positive)': use $D \\ge 0$, $\\alpha + \\beta > 0$, $\\alpha\\beta > 0$. For 'opposite signs': just $\\alpha\\beta < 0$!",
          "If the question says 'distinct' roots, replace $D \\ge 0$ with strict **$D > 0$**."
        ],
        {
          formulas: [f("k Between Roots", "a\\,f(k) < 0"), f("Both in (k1, k2)", "D \\ge 0,\\; k_1 < -\\frac{b}{2a} < k_2,\\; af(k_1)>0,\\; af(k_2)>0")],
          trap: "Forgetting the factor **$a$** in $a f(k) > 0$ when $a < 0$, or forgetting to test $f(k_1) = 0$ / $f(k_2) = 0$ in 'exactly one root in $(k_1, k_2)$'!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Location of Roots", "High-Yield"]
        }
      ),
      fc(
        "Vieta's Relations (Cubic & Higher) & Root Transformations",
        "Roots, Nature & Location of Roots",
        "Write Vieta's relations for a cubic $ax^3 + bx^2 + cx + d = 0$ and the substitution trick for transforming equations.",
        "$\\alpha + \\beta + \\gamma = -\\frac{b}{a}$; $\\alpha\\beta + \\beta\\gamma + \\gamma\\alpha = +\\frac{c}{a}$; $\\alpha\\beta\\gamma = -\\frac{d}{a}$. Signs alternate: $(-, +, -, + \\dots)$ for general degree $n$: $\\sum \\alpha_1\\cdots\\alpha_k = (-1)^k \\frac{a_k}{a_0}$. **Transform** roots to $g(\\alpha)$: set $y = g(x)$, solve for $x = g^{-1}(y)$, and substitute into $P(x) = 0$!",
        [
          "Symmetric cubic root setups: AP $\\to (a-d, a, a+d)$; GP $\\to (a/r, a, ar)$; HP $\\to$ substitute $x \\to 1/x$ to convert to AP roots!",
          "Quick transforms: roots $-\\alpha \\implies P(-x) = 0$; roots $1/\\alpha \\implies P(1/x) = 0$ (reverse coefficients!); roots $\\alpha + k \\implies P(x - k) = 0$; roots $k\\alpha \\implies P(x/k) = 0$.",
          "Notice: for $P(x) = x^3 + bx^2 + cx + d$, sum of squares $\\alpha^2 + \\beta^2 + \\gamma^2 = b^2 - 2c$."
        ],
        {
          formulas: [f("Vieta Cubic", "\\sum \\alpha = -\\frac{b}{a},\\; \\sum \\alpha\\beta = \\frac{c}{a},\\; \\alpha\\beta\\gamma = -\\frac{d}{a}")],
          trap: "Replacing $x$ with $x + k$ instead of **$x - k$** to form an equation whose roots are $\\alpha + k$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Vieta", "PYQ"]
        }
      ),
      fc(
        "Modulus & Argument Regions in the Complex Plane",
        "Algebra, Modulus & Argument of Complex Numbers",
        "Identify standard inequalities $|z - z_0| \\le r$, $r_1 \\le |z - z_0| \\le r_2$, and $\\theta_1 \\le \\arg(z - z_0) \\le \\theta_2$, plus min distance between two circles.",
        "$|z - z_0| \\le r$ = closed disc; $r_1 \\le |z - z_0| \\le r_2$ = annulus; $\\operatorname{Re}(z) \\ge c$ = right half-plane; $\\theta_1 \\le \\arg(z - z_0) \\le \\theta_2$ = angular sector originating at $z_0$. Shortest/longest distance between disjoint circles $(C_1, r_1)$ and $(C_2, r_2)$ ($d = |C_1 - C_2| > r_1 + r_2$): **$d_{\\min} = d - (r_1 + r_2)$**, **$d_{\\max} = d + (r_1 + r_2)$**!",
        [
          "If $|z - z_1| \\le r_1$ and $|z - z_2| = r_2$ intersect, shortest distance between them is $0$!",
          "Always sketch the Argand plane first — geometric distance beats pages of $x + iy$ algebra in JEE Main!",
          "Check $\\arg(z) = \\theta$ is a **RAY** starting at origin (NOT a full straight line, and excludes the origin!)."
        ],
        {
          formulas: [f("Disjoint Circles", "d_{\\min} = d - (r_1+r_2),\\quad d_{\\max} = d + (r_1+r_2)")],
          trap: "Treating $\\arg(z) = \\frac{\\pi}{4}$ as the full line $y = x$ instead of the **first-quadrant ray** ($x > 0, y > 0$ only)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Argand", "Geometry"]
        }
      )
    ],
    notes: [
      note(
        "Complex Algebra, Modulus & Argument",
        [
          "Sum of 4 consecutive powers of $i$ is $0$; $\\sqrt{-2}\\sqrt{-3} = -\\sqrt{6}$; $\\frac{1+i}{1-i} = i$.",
          "Parallelogram law: $|z_1+z_2|^2 + |z_1-z_2|^2 = 2(|z_1|^2 + |z_2|^2)$. If $|z + 1/z| = a$, $|z|_{\\max,\\min} = \\frac{\\pm a + \\sqrt{a^2+4}}{2}$.",
          "Principal $\\arg(z) \\in (-\\pi, \\pi]$ ($\\arg(-1) = \\pi$); adjust $\\arg(z_1 z_2) = \\arg(z_1) + \\arg(z_2) + 2k\\pi$."
        ],
        {
          highYield: true,
          values: [v("sqrt(-4) * sqrt(-9)", "-6 (NOT +6!)"), v("Principal arg(-1)", "+pi")],
          formulas: [f("Parallelogram", "|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)"), f("Max/Min |z|", "|z|_{\\max,\\min} = \\frac{\\pm a + \\sqrt{a^2+4}}{2}")]
        }
      ),
      note(
        "De Moivre, Unity Roots, Rotation & Loci",
        [
          "$n^{\\text{th}}$ roots of unity: sum $= 0$, product $= (-1)^{n-1}$, $\\sum \\alpha_k^p = n$ if $n \\mid p$ else $0$, $\\prod_{k=1}^{n-1}(1 - \\alpha_k) = n$.",
          "Cube roots: $1 + \\omega + \\omega^2 = 0$, $\\omega^3 = 1$; equilateral $\\triangle$: $z_1^2 + z_2^2 + z_3^2 = z_1 z_2 + z_2 z_3 + z_3 z_1$.",
          "Coni rotation: $\\frac{z_2 - z_0}{z_1 - z_0} = \\frac{|z_2 - z_0|}{|z_1 - z_0|} e^{i\\theta}$. Circle: $z\\bar{z} + a\\bar{z} + \\bar{a}z + b = 0$ ($C=-a, R=\\sqrt{|a|^2 - b}$).",
          "$\\arg(\\frac{z-z_1}{z-z_2}) = \\frac{\\pi}{2}$ is a **semicircle** (excluding $z_1, z_2$); $|z-z_1|+|z-z_2|=2a$ is ellipse ($2a > d$) or segment ($2a = d$)."
        ],
        {
          highYield: true,
          values: [v("x^2 - x + 1 = 0 Roots", "-omega, -omega^2 (NOT omega!)"), v("arg((z-z1)/(z-z2))=pi/2", "Semicircle only")],
          formulas: [f("Equilateral", "z_1^2+z_2^2+z_3^2 = z_1 z_2+z_2 z_3+z_3 z_1"), f("Coni", "\\frac{z_2-z_0}{z_1-z_0}=\\frac{|z_2-z_0|}{|z_1-z_0|}e^{i\\theta}")]
        }
      ),
      note(
        "Quadratic Equations & Location of Roots",
        [
          "Non-real conjugate pairs need $a,b,c \\in \\mathbb{R}$; irrational pairs need $a,b,c \\in \\mathbb{Q}$. Newton sum: $aS_n + bS_{n-1} + cS_{n-2} = 0$.",
          "One common root: $(c_1 a_2 - c_2 a_1)^2 = (b_1 c_2 - b_2 c_1)(a_1 b_2 - a_2 b_1)$, $\\alpha = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}$.",
          "Always positive: $a > 0$ & $D < 0$ (check degenerate $a = 0$ separately!).",
          "Location: $k$ between roots $\\iff af(k) < 0$; both $> k \\iff D \\ge 0, -b/(2a) > k, af(k) > 0$; both in $(k_1, k_2) \\iff D \\ge 0, k_1 < -b/(2a) < k_2, af(k_1) > 0, af(k_2) > 0$."
        ],
        {
          highYield: true,
          values: [v("Degenerate Check", "Always test leading coeff a = 0"), v("Root Transform a+k", "Substitute x -> x - k")],
          formulas: [f("Newton Sum", "aS_n + bS_{n-1} + cS_{n-2} = 0"), f("Common Root", "\\alpha = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}")]
        }
      )
    ],
    mindMap: [
      branch("Complex Algebra & Arg", "Powers of i, modulus & argument", [
        ["Algebra & Modulus", "sqrt(-a)sqrt(-b) = -sqrt(ab); Parallelogram law", "|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)", true],
        ["Argument", "(-pi, pi]; arg(z1 z2) = arg1 + arg2 + 2k pi", "\\arg(z) \\in (-\\pi, \\pi]", true]
      ]),
      branch("Unity Roots & Geometry", "De Moivre, omega, Coni & loci", [
        ["De Moivre & Omega", "1+w+w^2=0; prod alpha_k = (-1)^(n-1)", "z_1^2+z_2^2+z_3^2 = z_1 z_2+z_2 z_3+z_3 z_1", true],
        ["Coni & Loci", "Rotation by e^(i theta); circle/ellipse/semicircle", "z\\bar{z}+a\\bar{z}+\\bar{a}z+b=0", true]
      ]),
      branch("Quadratic Equations", "Discriminant, Newton & common roots", [
        ["Vieta & Newton", "Real coeffs for i-pairs; aSn+bSn-1+cSn-2=0", "aS_n+bS_{n-1}+cS_{n-2}=0", true],
        ["Common & Location", "af(k)<0 between; check a=0 for all-x > 0", "\\alpha = \\frac{c_1 a_2 - c_2 a_1}{a_1 b_2 - a_2 b_1}", true]
      ])
    ]
  },

  {
    slug: "permutations-and-combinations",
    overview: "FPC & Legendre's prime exponent, linear/alike/circular permutations, string & gap methods, dictionary rank, selections & divisors, sum of formed numbers, grouping & distribution, beggar's method (stars & bars), derangements, and geometric counting.",
    flashcards: [
      fc(
        "FPC & Legendre's Prime Exponent in $n!$",
        "Fundamental Principle of Counting",
        "State Addition vs Multiplication rules and Legendre's formula for the highest power of prime $p$ dividing $n!$.",
        "Addition rule: mutually exclusive **OR** cases. Multiplication rule: sequential **AND** steps. **Legendre's Formula**: $E_p(n!) = \\left\\lfloor \\frac{n}{p} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^2} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^3} \\right\\rfloor + \\dots$. Trailing zeros in $n!$ $= **E_5(n!)**$.",
        [
          "For composite divisor $c = p^a q^b$: highest power of $c$ dividing $n!$ is $\\min\\left(\\left\\lfloor\\frac{E_p(n!)}{a}\\right\\rfloor,\\; \\left\\lfloor\\frac{E_q(n!)}{b}\\right\\rfloor\\right)$.",
          "Example: highest power of $12 = 2^2 \\cdot 3$ in $50!$: $E_2(50!) = 47 \\implies \\lfloor 47/2 \\rfloor = 23$; $E_3(50!) = 22 \\implies \\min(23, 22) = \\mathbf{22}$!",
          "Watch $E_2(n!) = n - s_2(n)$, where $s_2(n)$ is the count of $1$s in binary representation of $n$."
        ],
        {
          formulas: [f("Legendre's Formula", "E_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor")],
          trap: "Applying Legendre's formula directly to a composite base like $6$ or $10$ without factoring into primes first!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["FPC", "Shortcut"]
        }
      ),
      fc(
        "Linear Permutations (Distinct, Alike & Repetitions)",
        "Fundamental Principle of Counting",
        "Give the arrangement counts for $r$ of $n$ distinct objects, alike objects, and no-two-adjacent string coloring.",
        "Distinct (no repeat): ${}^nP_r = \\frac{n!}{(n-r)!}$; with repetition: **$n^r$**. Alike objects ($p, q, r$ identical): **$\\frac{n!}{p!q!r!}$**. Length-$n$ word from $k$ letters with **no two adjacent letters identical**: **$k(k - 1)^{n-1}$**.",
        [
          "When $r$ particular items must stay in a **fixed relative order** among $n$ distinct items, treat them as identical: count $= \\frac{n!}{r!}$!",
          "Quick check: ways to arrange $n$ objects so $A$ always precedes $B$ (not necessarily adjacent!) $= \\frac{n!}{2}$.",
          "Note $0! = 1$, ${}^nP_n = n!$, and ${}^nP_0 = 1$."
        ],
        {
          formulas: [f("With Alike Items", "\\frac{n!}{p!\\,q!\\,r!}"), f("No Adjacent Repeat", "k(k - 1)^{n-1}")],
          trap: "Multiplying by $k!$ when items must stay in a fixed relative order — divide by $k!$ instead!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Permutations", "Core"]
        }
      ),
      fc(
        "String (Tie) Method vs Gap Method",
        "Fundamental Principle of Counting",
        "Contrast 'all together', 'not all together', and 'no two together' for placing $k$ special objects among $n$ total objects.",
        "1) **All $k$ together (String method)**: bundle as 1 block $\\implies (n - k + 1)! \\times k!$. 2) **Not all $k$ together**: Total $-$ (All together) $= n! - (n - k + 1)!k!$. 3) **NO two of the $k$ together (Gap method)**: arrange the other $(n - k)$ first creating **$(n - k + 1)$ gaps**, then insert $k$ items: **$(n - k)! \\times {}^{n - k + 1}P_k$**!",
        [
          "If the $k$ items to keep separated are **identical**, replace ${}^{n-k+1}P_k$ by **${}^{n-k+1}C_k$**!",
          "For $k = 2$, 'not all together' and 'no two together' coincide; for **$k \\ge 3$**, they are completely DIFFERENT!",
          "Always place the **more numerous / unrestricted** objects first when using the gap method."
        ],
        {
          formulas: [f("Tie Method", "(n - k + 1)!\\,k!"), f("Gap Method (No 2 Together)", "(n - k)!\\cdot {}^{n - k + 1}P_k")],
          trap: "Subtracting 'all $k$ together' from $n!$ when the question asks for **no two** of $k \\ge 3$ items together — that still leaves pairs together! Use the **Gap Method**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gap Method", "High-Yield"]
        }
      ),
      fc(
        "Dictionary Rank Shortcut (With & Without Repeats)",
        "Fundamental Principle of Counting",
        "State the fast step-by-step algorithm to compute the exact alphabetical dictionary rank of a word (including repeated letters).",
        "Sort the letters alphabetically. Move left-to-right across positions $i = 1 \\dots n$: count how many **unused** letters strictly **smaller** than current letter $L_i$ remain, multiply by $\\frac{(n - i)!}{\\text{repeat factorials of remaining pool (including } L_i \\text{!)}}$, sum all contributions, and add **$+1$** at the end!",
        [
          "Careful with repeated letters! If $L_i$ is 'S' and there are 2 unused 'S's, and 'A' is smaller than 'S', count each distinct smaller letter once and divide by the repeat factorials of the entire remaining pool (Wait: simpler foolproof rule: for each smaller distinct choice $c$, divide $(n-i)!$ by repeat factorials of the pool *after* placing $c$!).",
          "Always check **unique-letter** rank on a tiny example: 'CAB' (sorted A,B,C): before C ($2$ smaller: A,B) $\\to 2\\cdot 2! = 4$; before A ($0$ smaller) $\\to 0$; before B ($0$) $\\to 0$; add $+1 \\implies$ rank $= 5$!",
          "Check reversed order for 'rank from the end': subtract from total unique permutations $+1$."
        ],
        {
          formulas: [f("Rank (Distinct)", "\\text{Rank} = 1 + \\sum_{i=1}^{n} c_i\\,(n - i)!")],
          trap: "Forgetting the final **$+1$** (counts words *before* the target word instead of its rank!) or forgetting to update repeated-letter counts in the denominator!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rank", "PYQ"]
        }
      ),
      fc(
        "Combinations (${}^nC_r$), Pascal's & Hockey-Stick Identities",
        "Circular Permutations & Selections",
        "Write the symmetry rule, Pascal's identity, Hockey-Stick identity, and maximum of ${}^nC_r$.",
        "${}^nC_r = {}^nC_{n-r}$. ${}^nC_x = {}^nC_y \\implies x = y$ or **$x + y = n$**. **Pascal**: ${}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r$. **Hockey-Stick**: ${}^rC_r + {}^{r+1}C_r + \\dots + {}^nC_r = {}^{n+1}C_{r+1}$. Maximum value of ${}^nC_r$ occurs at $r = n/2$ (even $n$) or $r = (n \\pm 1)/2$ (odd $n$).",
        [
          "Note ${}^nC_r = \\frac{n}{r} {}^{n-1}C_{r-1}$ (great for algebraic cancellations!).",
          "Number of ways to select at least 1 from $n$ distinct objects $= 2^n - 1$.",
          "Quick check of Hockey-Stick: ${}^2C_2 + {}^3C_2 + {}^4C_2 = 1 + 3 + 6 = 10 = {}^5C_3$!"
        ],
        {
          formulas: [f("Pascal Identity", "{}^nC_r + {}^nC_{r-1} = {}^{n+1}C_r"), f("Hockey-Stick", "\\sum_{k=r}^{n} {}^kC_r = {}^{n+1}C_{r+1}")],
          trap: "Forgetting the second branch $x + y = n$ when solving ${}^nC_x = {}^nC_y$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Combinations", "Core"]
        }
      ),
      fc(
        "Selections from Identical & Mixed Objects",
        "Circular Permutations & Selections",
        "State the exact count of non-empty selections from $p$ identical A, $q$ identical B, $r$ identical C, and $k$ distinct items.",
        "For identical objects of type A ($p$ copies), you have **$(p + 1)$** choices ($0, 1, 2, \\dots, p$ copies — NOT $2^p$!). Total selections (including empty) $= (p + 1)(q + 1)(r + 1)\\cdot 2^k$. **At least one object**: **$(p + 1)(q + 1)(r + 1)\\cdot 2^k - 1$**!",
        [
          "If the condition says 'at least one of EACH identical type' (keep $k$ distinct free): $p \\cdot q \\cdot r \\cdot 2^k$.",
          "For 'at least one of A, at least one of B, and at least one distinct': $p \\cdot q \\cdot (2^k - 1)$.",
          "Notice: for identical items, selecting $r$ copies counts as **1 way** regardless of which copies are picked!"
        ],
        {
          formulas: [f("At Least One Selection", "(p+1)(q+1)(r+1)2^k - 1")],
          trap: "Using $2^p - 1$ instead of $(p + 1)$ for selecting from $p$ **identical** objects!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Selection", "PYQ"]
        }
      ),
      fc(
        "Divisors: Count, Sum, Product & Coprime Factorizations",
        "Circular Permutations & Selections",
        "For $N = p_1^{a_1} p_2^{a_2} \\cdots p_k^{a_k}$, write the count, sum, product, and 2-factor / coprime-factor split formulas.",
        "**Total divisors**: $\\tau(N) = \\prod (a_i + 1)$. **Sum**: $\\sigma(N) = \\prod \\frac{p_i^{a_i+1} - 1}{p_i - 1}$. **Product of all divisors**: **$N^{\\tau(N)/2}$**. **Unordered 2-factor splits**: $\\frac{\\tau(N)}{2}$ (non-square) or $\\frac{\\tau(N)+1}{2}$ (perfect square). **Unordered coprime 2-factor splits**: **$2^{k - 1}$** ($k =$ distinct prime count)!",
        [
          "Proper divisors (excluding $1$ and $N$): $\\tau(N) - 2$.",
          "Divisors of the form $4m + 2$ (divisible by $2$ exactly once): fix exponent of $2$ as $1$ (only $1$ choice!), multiply $(a_2+1)\\cdots(a_k+1)$.",
          "Odd divisors: ignore $2^{a_1}$ completely; Even divisors: multiply $a_1(a_2+1)\\cdots(a_k+1)$!"
        ],
        {
          formulas: [f("Divisor Count & Product", "\\tau(N) = \\prod (a_i+1),\\quad P = N^{\\tau(N)/2}"), f("Coprime Splits", "\\text{Ways} = 2^{k-1}")],
          trap: "Using $2^k$ instead of $2^{k-1}$ for **unordered** coprime 2-factor products (e.g. $6 = 2\\times 3 = 1\\times 6$ has $2$ ways, NOT $4$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Divisors", "High-Yield"]
        }
      ),
      fc(
        "Sum of All Numbers Formed by Digits",
        "Fundamental Principle of Counting",
        "Write the exact formula for the sum of all $n$-digit numbers formed from $n$ distinct digits (both without $0$ and WITH $0$).",
        "**Without $0$**: $(n - 1)! \\cdot (\\sum a_i) \\cdot (\\underbrace{11\\cdots 1}_{n\\text{ ones}})$. **With $0$ included**: subtract numbers with leading $0$: **$(n - 1)!(\\sum a_i)(11\\cdots 1)_n - (n - 2)!(\\sum a_i)(11\\cdots 1)_{n-1}$**!",
        [
          "Quick check for $\\{0, 1, 2\\}$: $2!(3)(111) - 1!(3)(11) = 666 - 33 = 633$ (matches $102+120+201+210 = 633$!).",
          "If **repetition is allowed** (no $0$): $n^{n-1}(\\sum a_i)(11\\cdots 1)_n$.",
          "If digits repeat in a multiset, count how many times each digit lands in a given place value (total arrangements fixing that digit at units place)."
        ],
        {
          formulas: [f("Distinct Non-Zero Digits", "S = (n-1)!\\left(\\sum a_i\\right)\\cdot\\frac{10^n - 1}{9}")],
          trap: "Ignoring the subtracted $(n - 2)!(\\sum a_i)\\frac{10^{n-1}-1}{9}$ term when $0$ is one of the digits!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Digits", "Shortcut"]
        }
      ),
      fc(
        "Circular Permutations (Table vs Necklace)",
        "Circular Permutations & Selections",
        "Distinguish round-table seating, necklace/garland arrangements, numbered circular seats, and selecting $r$ of $n$ to sit in a circle.",
        "1) Round table (CW $\\ne$ ACW): **$(n - 1)!$**. 2) Necklace / garland / beads (can flip, CW $=$ ACW): **$\\frac{(n - 1)!}{2}$** ($n \\ge 3$). 3) Selecting $r$ of $n$ into a circle: **$\\frac{{}^nP_r}{r} = {}^nC_r(r - 1)!$** (divide by $2r$ if necklace!). 4) **Numbered** circular seats: **$n!$** (no rotational symmetry!).",
        [
          "Wait: $n$ men and $n$ women alternating around a round table: seat men first in **$(n - 1)!$**, then women in the $n$ fixed gaps in **$n!$** $\\implies (n - 1)!\\,n!$ (NOT $(n-1)!(n-1)!$!).",
          "After even **1 single person** is seated around an unnumbered round table, all remaining $(n - 1)$ seats become **distinct/fixed**!",
          "For $n = 1$ or $2$ beads, there is only $1$ necklace (don't divide $1!/2 = 1/2$!)."
        ],
        {
          formulas: [f("Table vs Necklace", "\\text{Table}: (n-1)!,\\quad \\text{Necklace}: \\frac{(n-1)!}{2}\\;(n\\ge 3)"), f("Alternating Circle", "(n-1)!\\,n!")],
          trap: "Writing $(n - 1)!(n - 1)!$ for alternating men & women around a round table — once the men sit down, all $n$ gaps are distinct, so women arrange in **$n!$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Circular", "High-Yield"]
        }
      ),
      fc(
        "Grouping & Distribution of Distinct Objects",
        "Distribution into Groups & Derangements",
        "Distinguish unlabeled groups vs labeled groups (people!) for equal sizes, and give the no-empty-box onto count.",
        "Splitting **$kn$ distinct objects** into $k$ groups of equal size $n$: **UNLABELED groups** $= \\mathbf{\\frac{(kn)!}{(n!)^k\\,k!}}$; **LABELED/distinct groups (people)** $= \\mathbf{\\frac{(kn)!}{(n!)^k}}$! Splitting $m+n+p$ distinct (all unequal) into 3 groups: $\\frac{(m+n+p)!}{m!n!p!}$ (unlabeled; $\\times 3!$ if distributed to 3 distinct people!). **$n$ distinct into $r$ distinct boxes**: empty allowed $= **r^n**$; **no box empty** $= \\sum_{j=0}^r (-1)^j \\binom{r}{j}(r - j)^n$!",
        [
          "Mixed equal sizes (e.g. sizes $2, 2, 3$ of $7$ distinct objects): divide ONLY by $2!$ (for the two groups of size $2$!) $\\implies \\frac{7!}{2!2!3!\\cdot 2!}$.",
          "Classic pack-of-52-cards split: $4$ unlabeled piles of $13 = \\frac{52!}{(13!)^4\\,4!}$; dealt to **$4$ players** $= \\frac{52!}{(13!)^4}$.",
          "Notice: 'no box empty' for distinct into distinct equals the exact count of **surjective (onto) functions**!"
        ],
        {
          formulas: [f("k Equal Unlabeled", "\\frac{(kn)!}{(n!)^k\\,k!}"), f("k Equal Labeled", "\\frac{(kn)!}{(n!)^k}")],
          trap: "Forgetting the extra $k!$ in the denominator for **unlabeled** equal-size groups, or mistakenly keeping $k!$ when dealing to $k$ **distinct players**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Grouping", "High-Yield"]
        }
      ),
      fc(
        "Beggar's Method (Stars & Bars — Identical Objects)",
        "Distribution into Groups & Derangements",
        "Write the exact Stars & Bars formulas for $x_1 + x_2 + \\dots + x_r = n$ under $x_i \\ge 0$, $x_i \\ge 1$, lower bounds, and inequality $\\le n$.",
        "Distributing **$n$ IDENTICAL objects** into **$r$ DISTINCT boxes**: 1) **$x_i \\ge 0$** (empty allowed): **${}^{n + r - 1}C_{r - 1}$**. 2) **$x_i \\ge 1$** (no empty box, $n \\ge r$): **${}^{n - 1}C_{r - 1}$**. 3) **Inequality $x_1 + \\dots + x_r \\le n$** ($x_i \\ge 0$): add dummy $x_{r+1} \\ge 0 \\implies **{}^{n + r}C_r**$. 4) Lower bounds $x_i \\ge a_i$: set $y_i = x_i - a_i \\ge 0$, new sum $n' = n - \\sum a_i$.",
        [
          "Upper-bound constraint (e.g. $0 \\le x_i \\le u$): use **Inclusion-Exclusion** (violate one upper bound by shifting $x_i \\ge u + 1$, subtract, add back pairs!).",
          "Watch distinct vs identical! **$n$ identical into $r$ distinct** = Stars & Bars; **$n$ distinct into $r$ distinct** = $r^n$ (or onto!).",
          "Odd/even integer constraints (e.g. $x_i$ positive odd): substitute $x_i = 2y_i + 1$ ($y_i \\ge 0$)."
        ],
        {
          formulas: [f("Non-Negative Solutions", "{}^{n+r-1}C_{r-1}"), f("Positive Solutions", "{}^{n-1}C_{r-1}"), f("Sum <= n", "{}^{n+r}C_r")],
          trap: "Using $r^n$ for identical balls into distinct boxes, or using ${}^{n+r-1}C_{r-1}$ when balls are **distinct**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Stars & Bars", "High-Yield"]
        }
      ),
      fc(
        "Derangements ($D_n$) & Geometric Counting",
        "Distribution into Groups & Derangements",
        "Write the derangement formula, anchor values $D_1$ to $D_6$, and the 4 classic polygon/grid counting formulas.",
        "**Derangements**: $D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\frac{1}{3!} + \\dots + \\frac{(-1)^n}{n!}\\right)$. Anchors: **$D_1 = 0,\\; D_2 = 1,\\; D_3 = 2,\\; D_4 = 9,\\; D_5 = 44,\\; D_6 = 265$**. **Geometry**: Diagonals of $n$-gon $= \\frac{n(n-3)}{2}$; Lines ($m$ collinear of $n$) $= {}^nC_2 - {}^mC_2 + 1$; Triangles ($m$ collinear) $= {}^nC_3 - {}^mC_3$; Rectangles in $m \\times n$ grid $= {}^{m+1}C_2 \\cdot {}^{n+1}C_2$.",
        [
          "Exact $k$ items in their own box out of $n$: **${}^nC_k \\cdot D_{n - k}$**!",
          "Squares inside an $m \\times n$ unit grid ($m \\le n$): $\\sum_{k=0}^{m-1}(m - k)(n - k)$ (on an $8 \\times 8$ chessboard: $204$ squares vs $1296$ rectangles!).",
          "Parallelograms from $m$ parallel lines intersecting $n$ parallel lines: ${}^mC_2 \\cdot {}^nC_2$."
        ],
        {
          formulas: [f("Derangement", "D_n = n!\\sum_{k=0}^{n}\\frac{(-1)^k}{k!}"), f("Grid Rectangles", "{}^{m+1}C_2 \\cdot {}^{n+1}C_2")],
          trap: "Forgetting the **$+1$** in lines from $n$ points with $m$ collinear (${}^nC_2 - {}^mC_2 + 1$), or counting only $m$ instead of $m+1$ lines bounding an $m \\times n$ grid!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Derangements", "Geometry"]
        }
      )
    ],
    notes: [
      note(
        "FPC, Permutations, Gap Method & Rank",
        [
          "Legendre: $E_p(n!) = \\sum \\lfloor n/p^k \\rfloor$; trailing zeros $= E_5(n!)$; composite uses min over prime powers.",
          "Tie method (all $k$ together): $(n-k+1)!k!$. **Gap method (no two of $k$ together)**: $(n-k)!\\cdot {}^{n-k+1}P_k$.",
          "Dictionary rank: count smaller unused letters left-to-right, multiply by remaining perms, add **$+1$**.",
          "Circular: round table $(n-1)!$, necklace $(n-1)!/2$, alternating $n$ men & $n$ women $(n-1)!n!$."
        ],
        {
          highYield: true,
          values: [v("No 2 Together (k >= 3)", "Always use Gap Method"), v("Alternating Circle", "(n-1)! * n!")],
          formulas: [f("Legendre", "E_p(n!) = \\sum_{k\\ge 1}\\lfloor n/p^k\\rfloor"), f("Gap Method", "(n-k)!\\cdot {}^{n-k+1}P_k")]
        }
      ),
      note(
        "Selections, Divisors, Grouping, Stars & Bars & Derangements",
        [
          "Non-empty selections from $p, q, r$ alike + $k$ distinct: $(p+1)(q+1)(r+1)2^k - 1$.",
          "Divisors of $\\prod p_i^{a_i}$: count $\\prod(a_i+1)$, product $N^{\\tau/2}$, unordered coprime pairs $2^{k-1}$.",
          "Equal groups ($kn$ distinct): unlabeled $\\frac{(kn)!}{(n!)^k k!}$, labeled $\\frac{(kn)!}{(n!)^k}$.",
          "Stars & Bars ($n$ identical, $r$ distinct): $x_i\\ge 0 \\to {}^{n+r-1}C_{r-1}$; $x_i\\ge 1 \\to {}^{n-1}C_{r-1}$; $\\le n \\to {}^{n+r}C_r$.",
          "Derangements: **$D_1=0, D_2=1, D_3=2, D_4=9, D_5=44, D_6=265$**. Rectangles in $m\\times n$ grid: ${}^{m+1}C_2{}^{n+1}C_2$."
        ],
        {
          highYield: true,
          values: [v("D2, D3, D4, D5", "1, 2, 9, 44"), v("8x8 Chessboard", "204 squares, 1296 rectangles")],
          formulas: [f("Stars & Bars", "{}^{n+r-1}C_{r-1}"), f("Unlabeled Equal", "\\frac{(kn)!}{(n!)^k k!}")]
        }
      )
    ],
    mindMap: [
      branch("Permutations & Rank", "Legendre, tie/gap & circular", [
        ["Tie vs Gap & Rank", "No 2 together -> Gap; rank adds +1", "(n-k)!\\cdot{}^{n-k+1}P_k", true],
        ["Circular", "Table (n-1)!, necklace (n-1)!/2, alt (n-1)!n!", "(n-1)!\\,n!", true]
      ]),
      branch("Selections & Divisors", "Alike items, factors & digits", [
        ["Selections", "(p+1)(q+1)2^k - 1; coprime pairs 2^(k-1)", "N^{\\tau(N)/2}", true],
        ["Digit Sum", "Subtract leading-0 block when 0 included", "(n-1)!(\\sum a_i)(11..1)_n", false]
      ]),
      branch("Distribution & Derangements", "Grouping, stars-bars & geometry", [
        ["Grouping & Stars-Bars", "Unlabeled divides k!; x_i>=0 -> C(n+r-1, r-1)", "{}^{n+r-1}C_{r-1}", true],
        ["Derangements & Grids", "0,1,2,9,44,265; rect C(m+1,2)C(n+1,2)", "D_n = n!\\sum (-1)^k/k!", true]
      ])
    ]
  },

  {
    slug: "binomial-theorem",
    overview: "General/middle/end terms, independent term, numerically greatest term, rational/irrational terms, binomial coefficient identities (sums, weighted, Vandermonde), multinomial theorem, remainder/divisibility, integral/fractional part, any-index expansion, and comparison shortcuts.",
    flashcards: [
      fc(
        "General Term, Term from End & Sum/Diff Term Counts",
        "General & Middle Terms",
        "Write $T_{r+1}$, the $k^{\\text{th}}$ term from the end, and the number of terms in $(x + y)^n \\pm (x - y)^n$.",
        "$(x + y)^n = \\sum_{r=0}^n \\binom{n}{r} x^{n-r} y^r$ ($n + 1$ terms). General term: **$T_{r+1} = \\binom{n}{r} x^{n-r} y^r$**. **$k^{\\text{th}}$ term from end** $= (n - k + 2)^{\\text{th}}$ term from start (or swap $x \\leftrightarrow y$ and take $T_k$). Term counts: **$(x+y)^n + (x-y)^n$** $\\to \\frac{n}{2} + 1$ ($n$ even), $\\frac{n+1}{2}$ ($n$ odd). **$(x+y)^n - (x-y)^n$** $\\to \\frac{n}{2}$ ($n$ even), $\\frac{n+1}{2}$ ($n$ odd).",
        [
          "Notice: $(x + y)^n + (x - y)^n = 2(T_1 + T_3 + T_5 + \\dots)$; $(x + y)^n - (x - y)^n = 2(T_2 + T_4 + T_6 + \\dots)$.",
          "Don't confuse the **coefficient of $x^k$** (excludes $x^k$) with the **term containing $x^k$** (includes $x^k$).",
          "Always watch signs on $(-y)^r = (-1)^r y^r$."
        ],
        {
          formulas: [f("General Term", "T_{r+1} = \\binom{n}{r} x^{n-r} y^r"), f("k-th From End", "T_k(\\text{end}) = T_{n-k+2}(\\text{start})")],
          trap: "Writing $T_r = \\binom{n}{r} x^{n-r} y^r$ instead of **$T_{r+1}$**, causing an off-by-1 error in every problem!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Middle Term(s) & Term Independent of $x$",
        "General & Middle Terms",
        "State the middle term index(es) for even vs odd $n$, and the shortcut for the term independent of $x$ in $(ax^p + b/x^q)^n$.",
        "**Even $n$**: 1 middle term, **$T_{\\frac{n}{2} + 1}$**. **Odd $n$**: 2 middle terms, **$T_{\\frac{n+1}{2}}$ and $T_{\\frac{n+3}{2}}$** (equal binomial coefficients). In $(ax^p + b x^{-q})^n$, term containing **$x^m$** has **$r = \\frac{np - m}{p + q}$**; independent of $x$ ($m = 0$): **$r = \\frac{np}{p + q}$** (exists iff $r \\in \\{0, 1, \\dots, n\\}$!).",
        [
          "Check $(x + 1/x)^{2n}$: independent term is the middle term $T_{n+1} = \\binom{2n}{n}$.",
          "If $r$ comes out fractional or negative or $> n$, then **NO such term exists** (its coefficient is $0$!).",
          "Watch trinomial expansions like $(1 + x)(a + bx + c/x)^n$: expand carefully by picking matching powers from the outer factor."
        ],
        {
          formulas: [f("x^m Index", "r = \\frac{np - m}{p + q}"), f("Independent Term", "r = \\frac{np}{p + q}")],
          trap: "Giving $T_{n/2}$ instead of $T_{n/2 + 1}$ for the middle term when $n$ is even!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Middle Term", "High-Yield"]
        }
      ),
      fc(
        "Numerically Greatest Term (NGT)",
        "General & Middle Terms",
        "State the exact 2-step formula to find the Numerically Greatest Term (and Greatest Coefficient!) of $(x + y)^n$.",
        "Compute **$m = \\frac{(n + 1)|y|}{|x| + |y|} = \\frac{n + 1}{1 + |x/y|}$**. If **$m \\notin \\mathbb{Z}$**: single NGT is **$T_{\\lfloor m \\rfloor + 1}$**. If **$m \\in \\mathbb{Z}$**: **TWO equal NGTs**, **$T_m$ and $T_{m+1}$**! (Remember: always take $|x|$ and $|y|$ — ignore minus signs inside $(x - y)^n$!)",
        [
          "Check greatest **binomial coefficient** ($x = y = 1$): occurs at the middle term(s) ($C_{n/2}$ if even, $C_{(n\\pm 1)/2}$ if odd).",
          "Check greatest **numerical coefficient** of $(a + bx)^n$: plug $x = 1$ into the NGT formula!",
          "Verification on $(2 + 3x)^9$ at $x = 1$: $m = \\frac{10 \\times 3}{2 + 3} = 6 \\in \\mathbb{Z} \\implies T_6$ and $T_7$ tie!"
        ],
        {
          formulas: [f("NGT Threshold", "m = \\frac{(n + 1)|y|}{|x| + |y|}")],
          trap: "Choosing $T_{\\lfloor m \\rfloor}$ instead of $T_{\\lfloor m \\rfloor + 1}$ when $m$ is non-integer, or keeping a negative sign on $y$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["NGT", "High-Yield"]
        }
      ),
      fc(
        "Rational & Irrational Terms in $(\\sqrt[p]{a} + \\sqrt[q]{b})^n$",
        "General & Middle Terms",
        "Find the exact condition for a term in $(a^{1/p} + b^{1/q})^n$ to be rational (for distinct primes $a, b$).",
        "$T_{r+1} = \\binom{n}{r} a^{(n-r)/p} b^{r/q}$ is rational iff **BOTH $\\frac{n - r}{p} \\in \\mathbb{Z}$ AND $\\frac{r}{q} \\in \\mathbb{Z}$** ($0 \\le r \\le n$). Find the first valid $r_0$, then generate all others in an AP with common difference **$\operatorname{LCM}(p, q)$**! Number of **irrational terms** $= (n + 1) - (\\text{rational terms})$.",
        [
          "ALWAYS simplify bases into prime powers first! E.g. $(4^{1/4} + 3^{1/6})^{120}$: rewrite $4^{1/4} = 2^{1/2}$ ($p = 2$, NOT $4$!), then $\\operatorname{LCM}(2, 6) = 6$!",
          "If $a$ and $b$ are the SAME prime (e.g. $2^{1/2} + 2^{1/3}$), check integrality of $\\frac{n-r}{p} + \\frac{r}{q}$ instead!",
          "Always verify the endpoint $r = n$ explicitly."
        ],
        {
          formulas: [f("Rationality", "p \\mid (n - r)\\quad\\text{and}\\quad q \\mid r"), f("AP Step", "d = \\operatorname{LCM}(p, q)")],
          trap: "Forgetting to reduce $4^{1/4} = 2^{1/2}$ or $9^{1/4} = 3^{1/2}$ before applying divisibility!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rational Terms", "PYQ"]
        }
      ),
      fc(
        "Core Sums & Roots-of-Unity Coefficient Filters",
        "Properties of Binomial Coefficients",
        "Write the sums of all, alternating, even/odd, and every-4th binomial coefficients.",
        "$\\sum_{r=0}^n C_r = **2^n**$; $\\sum_{r=0}^n (-1)^r C_r = 0$. Even = Odd: **$C_0 + C_2 + \\dots = C_1 + C_3 + \\dots = 2^{n-1}$** ($n \\ge 1$). **Every 4th**: $C_0 + C_4 + C_8 + \\dots = \\mathbf{2^{n-2} + 2^{(n/2)-1}\\cos\\left(\\frac{n\\pi}{4}\\right)}$!",
        [
          "Derivation of every-4th sum: average $(1+x)^n$ evaluated at the 4th roots of unity $x = 1, -1, i, -i$!",
          "Every-3rd sum ($C_0 + C_3 + C_6 + \\dots$): average $(1+x)^n$ at $x = 1, \\omega, \\omega^2 \\implies \\frac{1}{3}\\left[2^n + 2\\cos\\left(\\frac{n\\pi}{3}\\right)\\right]$!",
          "Check sum of coefficients of any polynomial $P(x)$: put $x = 1$; sum of even-power coeffs $= \\frac{P(1) + P(-1)}{2}$."
        ],
        {
          formulas: [f("Even / Odd Sum", "C_0 + C_2 + \\dots = C_1 + C_3 + \\dots = 2^{n-1}"), f("Every 4th Sum", "2^{n-2} + 2^{(n/2)-1}\\cos\\left(\\frac{n\\pi}{4}\\right)")],
          trap: "Using $C_0 + C_4 + \\dots = 2^{n-2}$ without the $\\cos(n\\pi/4)$ oscillation correction term!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Coefficients", "Shortcut"]
        }
      ),
      fc(
        "Weighted Sums: $r C_r$, $r^2 C_r$ & $\\frac{C_r}{r + 1}$",
        "Properties of Binomial Coefficients",
        "Write the exact closed forms for $\\sum r C_r$, $\\sum r^2 C_r$, $\\sum \\frac{C_r}{r+1}$, and $\\sum \\frac{(-1)^r C_r}{r+1}$.",
        "$\\sum_{r=0}^n r C_r = **n\\,2^{n-1}**$; $\\sum_{r=0}^n (-1)^r r C_r = 0$ ($n \\ge 2$). $\\sum_{r=0}^n r^2 C_r = **n(n + 1)\\,2^{n-2}**$. $\\sum_{r=0}^n \\frac{C_r}{r + 1} = **\\frac{2^{n+1} - 1}{n + 1}**$; $\\sum_{r=0}^n \\frac{(-1)^r C_r}{r + 1} = **\\frac{1}{n + 1}**$.",
        [
          "Differentiation method: differentiate $(1 + x)^n$ for $r C_r$ (and use $r^2 = r(r-1) + r$ for $r^2 C_r$!).",
          "Integration method: integrate $(1 + x)^n$ from $0$ to $1$ for $\\frac{C_r}{r+1}$ (or $-1$ to $0$ for alternating!).",
          "AP-weighted shortcut: $\\sum_{r=0}^n (a + rd) C_r = \\left(a + \\frac{nd}{2}\\right) 2^n$ (check: $a=0, d=1 \\implies n 2^{n-1}$!)."
        ],
        {
          formulas: [f("r & r2 Sums", "\\sum r C_r = n 2^{n-1},\\quad \\sum r^2 C_r = n(n+1)2^{n-2}"), f("Reciprocal Sum", "\\sum_{r=0}^{n} \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}")],
          trap: "Writing $\\frac{2^n - 1}{n + 1}$ instead of $\\mathbf{\\frac{2^{n+1} - 1}{n + 1}}$ for $\\sum_{r=0}^n \\frac{C_r}{r+1}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Series", "High-Yield"]
        }
      ),
      fc(
        "Products of Coefficients (Vandermonde's Identity)",
        "Properties of Binomial Coefficients",
        "Write Vandermonde's identity and the exact results for $\\sum C_r^2$, $\\sum C_r C_{r+k}$, and $\\sum (-1)^r C_r^2$.",
        "**Vandermonde**: $\\sum_{r=0}^k \\binom{m}{r}\\binom{n}{k-r} = \\binom{m + n}{k}$. Special cases: **$\\sum_{r=0}^n C_r^2 = \\binom{2n}{n} = \\frac{(2n)!}{(n!)^2}$**; **$\\sum_{r=0}^{n-k} C_r C_{r+k} = \\binom{2n}{n - k}$**; **$\\sum_{r=0}^n (-1)^r C_r^2 = 0$ (odd $n$)**, or **$(-1)^{n/2}\\binom{n}{n/2}$ (even $n$)**!",
        [
          "Proof trick: multiply $(1 + x)^n (x + 1)^n = (1 + x)^{2n}$ and compare the coefficient of $x^n$ (for $C_r^2$) or $x^{n-k}$ (for $C_r C_{r+k}$).",
          "For alternating products, multiply $(1 - x)^n (1 + x)^n = (1 - x^2)^n$ and match coefficient of $x^n$!",
          "Watch shifted indices like $\\sum_{r=0}^n C_r C_{r+1} = \\binom{2n}{n - 1} = \\frac{(2n)!}{(n-1)!(n+1)!}$."
        ],
        {
          formulas: [f("Vandermonde", "\\sum_{r=0}^{k}\\binom{m}{r}\\binom{n}{k-r} = \\binom{m+n}{k}"), f("Sum of Squares", "\\sum_{r=0}^{n} C_r^2 = \\binom{2n}{n}"), f("Alternating Squares", "\\sum (-1)^r C_r^2 = (-1)^{n/2}\\binom{n}{n/2}\\;(n\\text{ even})")],
          trap: "Writing $\\binom{n}{n/2}$ without the $(-1)^{n/2}$ sign in the alternating sum of squares (e.g. $n = 2$: $1 - 4 + 1 = -2 = (-1)^1\\binom{2}{1}$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vandermonde", "High-Yield"]
        }
      ),
      fc(
        "Multinomial Theorem & Distinct Term Count",
        "General & Middle Terms",
        "Write the general term of $(x_1 + \\dots + x_k)^n$, sum of coefficients, and distinct term count (warning about $(1+x+x^2)^n$!).",
        "General term: $\\frac{n!}{r_1! r_2! \\cdots r_k!} x_1^{r_1} \\cdots x_k^{r_k}$ ($\\sum r_i = n$, $r_i \\ge 0$). Sum of all multinomial coefficients $= **k^n**$. Number of terms for **independent** $x_i$: **${}^{n + k - 1}C_{k - 1}$**.",
        [
          "DEPENDENT-VARIABLE TRAP: $(1 + x + x^2)^n$ has powers $x^0, x^1, \\dots, x^{2n}$, so it has only **$2n + 1$ distinct terms** (NOT ${}^{n+2}C_2$!).",
          "Finding coefficient of $x^m$ in $(1 + ax + bx^2)^n$: list all non-negative integer triples $(r_1, r_2, r_3)$ satisfying $r_1 + r_2 + r_3 = n$ and $r_2 + 2r_3 = m$!",
          "For $(x + y + z)^n$: independent variables $\\implies$ $\\frac{(n+1)(n+2)}{2}$ terms."
        ],
        {
          formulas: [f("Multinomial Term", "\\frac{n!}{r_1!\\cdots r_k!}x_1^{r_1}\\cdots x_k^{r_k}"), f("Term Count", "{}^{n+k-1}C_{k-1}\\;(\\text{independent }x_i)")],
          trap: "Using ${}^{n+2}C_2$ for the number of terms in $(1 + x + x^2)^n$ — like terms combine to give only **$2n + 1$** terms!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Multinomial", "Trap"]
        }
      ),
      fc(
        "Remainder & Divisibility Problems (Binomial Rewrite)",
        "Remainder & Divisibility Problems",
        "State the binomial remainder algorithm for $a^n \\bmod m$, last-2-digit shortcut, and $a^n \\pm b^n$ divisibility rules.",
        "Rewrite $a^n$ (or $a^{kn}$) as **$(km \\pm 1)^q$** (closest multiple of $m$ plus/minus $1$!) and expand; keep remainder strictly in **$[0,\\, m - 1]$** (if expansion ends in $-r$, answer is **$m - r$**!). **Divisibility**: $a^n - b^n$ is divisible by **$(a - b)$** for ALL $n \\in \\mathbb{N}$, and by **$(a + b)$** iff **$n$ is even**; $a^n + b^n$ is divisible by **$(a + b)$** iff **$n$ is odd**.",
        [
          "Last digit = remainder mod $10$; **last two digits** = remainder mod $100$ (e.g. for $7^{99}$, write $7^2 = 49 = 50 - 1$: $7 \\cdot (50 - 1)^{49} \\equiv 7(49 \\cdot 50 - 1) \\equiv 7(49) = 343 \\implies$ **43**!).",
          "Classic divisibility: $2^{3n} - 7n - 1 = (1 + 7)^n - 7n - 1 = 49(\\text{integer})$, always divisible by **$49$**!",
          "Watch negative remainder example: $5^{99} \\bmod 13$: $5^2 = 25 = 26 - 1$, so $5(26 - 1)^{49} \\equiv -5 \\equiv 13 - 5 = **8**$!"
        ],
        {
          formulas: [f("a^n - b^n Rule", "(a-b) \\mid (a^n-b^n)\\;\\forall n;\\quad (a+b) \\mid (a^n-b^n)\\;(n\\text{ even})"), f("a^n + b^n Rule", "(a+b) \\mid (a^n+b^n)\\;(n\\text{ odd})")],
          trap: "Leaving a negative answer like $-5$ as the remainder mod $13$ — ALWAYS add the divisor to get **$8$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Remainders", "High-Yield"]
        }
      ),
      fc(
        "Integral & Fractional Part Problems $(a + \\sqrt{b})^n$",
        "Remainder & Divisibility Problems",
        "State the conjugate-$G$ trick to prove parity of $[R]$ and evaluate $R(1 - f)$ for $R = (a + \\sqrt{b})^n = I + f$.",
        "Define **$G = (a - \\sqrt{b})^n$** where **$0 < a - \\sqrt{b} < 1$** (so $0 < G < 1$!). Choose $R + G$ (or $R - G$ when needed so all $\\sqrt{b}$ terms cancel into an **even integer**!). Since $0 < f < 1$ and $0 < G < 1$: for $R + G = \\text{even integer}$, we get **$f + G = 1$**, proving **$I$ is ODD** and **$R(1 - f) = R \\cdot G = (a^2 - b)^n$**!",
        [
          "If $a^2 - b = 1$ (e.g. $(5 + 2\\sqrt{6})^n$ or $(7 + 4\\sqrt{3})^n$): $R(1 - f) = 1^n = **1**$!",
          "Watch the sign of $G$ when $R = (\\sqrt{b} + a)^n$ and $0 < \\sqrt{b} - a < 1$: here $R - G$ cancels radicals when **$n$ is ODD** (giving $f - G = 0 \\implies f = G$, $I$ is even!) and $R + G$ cancels when **$n$ is EVEN** (giving $f + G = 1$, $I$ is odd!).",
          "Always verify $0 < G < 1$ before concluding $f + G = 1$!"
        ],
        {
          formulas: [f("Conjugate Identity", "R(1 - f) = R \\cdot G = (a^2 - b)^n\\;(\\text{when } f + G = 1)")],
          trap: "Assuming $f + G = 1$ for $(3\\sqrt{3} + 5)^n$ regardless of parity — if $n$ is odd, radicals cancel in $R - G$, giving **$f = G$** instead!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Integral Part", "PYQ"]
        }
      ),
      fc(
        "Binomial Theorem for Any Index ($n \\in \\mathbb{Q}$)",
        "Properties of Binomial Coefficients",
        "Write the infinite binomial series for $(1 + x)^n$ and $(1 - x)^{-n}$ along with the strict convergence condition.",
        "$(1 + x)^n = 1 + nx + \\frac{n(n-1)}{2!}x^2 + \\frac{n(n-1)(n-2)}{3!}x^3 + \\dots$, valid **STRICTLY for $|x| < 1$**! Negative-integer expansion: **$(1 - x)^{-n} = \\sum_{r=0}^{\\infty} \\binom{n + r - 1}{r} x^r$** (so $(1-x)^{-1} = 1+x+x^2+\\dots$, $(1-x)^{-2} = 1+2x+3x^2+\\dots$, $(1-x)^{-3} = \\sum \\binom{r+2}{2}x^r$!).",
        [
          "To expand $(a + bx)^n$ for non-natural $n$: factor out whichever of $|a|, |bx|$ is **LARGER** so the ratio inside is strictly $< 1$!",
          "General $(r+1)^{\\text{th}}$ term of $(1 - x)^{-n}$ is $\\frac{n(n+1)\\cdots(n+r-1)}{r!} x^r = \\binom{n+r-1}{r} x^r$.",
          "For $(1 + x)^{-n}$, insert $(-1)^r$ before each term."
        ],
        {
          formulas: [f("Negative Index", "(1 - x)^{-n} = \\sum_{r=0}^{\\infty} \\binom{n+r-1}{r} x^r\\;(|x| < 1)")],
          trap: "Writing $(1 + 2x)^{-1} = 1 - 2x + 4x^2 - \\dots$ when $|x| > 1/2$ — diverges unless $|2x| < 1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Any Index", "Formula"]
        }
      ),
      fc(
        "Comparing $n^{n+1}$ vs $(n+1)^n$ & Small-$x$ Bounds",
        "Remainder & Divisibility Problems",
        "State the exact binomial bound for $(1 + 1/n)^n$ and compare $n^{n+1}$ vs $(n+1)^n$ for all positive integers $n$.",
        "By expanding $(1 + \\frac{1}{n})^n = 2 + \\frac{1}{2!}(1 - \\frac{1}{n}) + \\dots$, we get **$2 \\le \\left(1 + \\frac{1}{n}\\right)^n < e < 3$** for all $n \\in \\mathbb{N}$! Therefore $\\frac{(n+1)^n}{n^{n+1}} = \\frac{1}{n}(1 + \\frac{1}{n})^n < \\frac{3}{n} \\le 1$ for **$n \\ge 3$**, proving **$n^{n+1} > (n + 1)^n$ for ALL $n \\ge 3$**!",
        [
          "Check small cases: $n = 1 \\to 1^2 < 2^1$; $n = 2 \\to 2^3 (8) < 3^2 (9)$; $n = 3 \\to 3^4 (81) > 4^3 (64)$; $n = 100 \\to 100^{101} > 101^{100}$!",
          "To compare $(1.01)^{1000000}$ vs $10000$: expand just two terms $1 + 10^6(0.01) + \\text{positive} > 10001 > 10000$.",
          "General rule: for $e < a < b$, $a^b > b^a$ always (since $f(x) = \\frac{\\ln x}{x}$ strictly decreases for $x > e$!)."
        ],
        {
          formulas: [f("Comparison Law", "n^{n+1} > (n+1)^n\\;\\text{ for all } n \\ge 3"), f("Euler Bound", "2 \\le \\left(1 + \\frac{1}{n}\\right)^n < e < 3")],
          trap: "Guessing $(101)^{100} > (100)^{101}$ — above $e$, the **smaller base raised to the larger power** ALWAYS wins!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Inequalities", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "General, Middle, NGT & Rational Terms",
        [
          "$T_{r+1} = \\binom{n}{r} x^{n-r} y^r$; $k^{\\text{th}}$ from end $= T_{n-k+2}$. Even $n$ has 1 middle term ($T_{n/2+1}$); odd $n$ has 2 ($T_{(n+1)/2}, T_{(n+3)/2}$).",
          "In $(ax^p + bx^{-q})^n$: $x^m$ at $r = \\frac{np - m}{p + q}$ (independent term at $m = 0$).",
          "NGT: $m = \\frac{(n+1)|y|}{|x|+|y|}$; if $m \\notin \\mathbb{Z}$ take $T_{\\lfloor m\\rfloor + 1}$, else tie $T_m, T_{m+1}$.",
          "Rational terms in $(a^{1/p}+b^{1/q})^n$: simplify bases to primes first; $p \\mid (n-r)$ and $q \\mid r$, step by $\\operatorname{LCM}(p,q)$."
        ],
        {
          highYield: true,
          values: [v("NGT (m non-integer)", "T_(floor(m) + 1)"), v("Rational Term Step", "LCM(p, q)")],
          formulas: [f("NGT", "m = \\frac{(n+1)|y|}{|x|+|y|}"), f("x^m Index", "r = \\frac{np - m}{p + q}")]
        }
      ),
      note(
        "Binomial Coefficient Identities & Multinomial",
        [
          "$\\sum C_r = 2^n$; even = odd $= 2^{n-1}$; every 4th $= 2^{n-2} + 2^{(n/2)-1}\\cos(n\\pi/4)$.",
          "$\\sum r C_r = n 2^{n-1}$; $\\sum r^2 C_r = n(n+1)2^{n-2}$; $\\sum \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}$; $\\sum \\frac{(-1)^r C_r}{r+1} = \\frac{1}{n+1}$.",
          "Vandermonde: $\\sum C_r^2 = \\binom{2n}{n}$; $\\sum C_r C_{r+k} = \\binom{2n}{n-k}$; $\\sum (-1)^r C_r^2 = (-1)^{n/2}\\binom{n}{n/2}$ (even $n$, else $0$).",
          "Multinomial term count $= {}^{n+k-1}C_{k-1}$ for independent $x_i$ (only **$2n+1$** for $(1+x+x^2)^n$!)."
        ],
        {
          highYield: true,
          values: [v("Terms in (1+x+x^2)^n", "2n + 1 (NOT C(n+2,2)!)"), v("Sum of Squares", "C(2n, n)")],
          formulas: [f("Reciprocal Sum", "\\sum \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}"), f("Sum of Squares", "\\sum C_r^2 = \\binom{2n}{n}")]
        }
      ),
      note(
        "Remainders, Integral Part & Any-Index Expansion",
        [
          "Rewrite $a^n$ as $(km \\pm 1)^q$; keep remainder strictly in $[0, m-1]$ (add $m$ if negative). Last 2 digits $= \\bmod 100$.",
          "For $R = (a + \\sqrt{b})^n = I + f$ with $0 < G = (a - \\sqrt{b})^n < 1$: when $R + G$ is an integer, $f + G = 1$, $I$ odd, $R(1-f) = (a^2-b)^n$.",
          "Any index ($|x| < 1$ strictly!): $(1 - x)^{-n} = \\sum_{r=0}^\\infty \\binom{n+r-1}{r} x^r$. For $n \\ge 3$, $n^{n+1} > (n+1)^n$."
        ],
        {
          highYield: true,
          values: [v("100^101 vs 101^100", "100^101 > 101^100 (for n >= 3)"), v("Any-Index Convergence", "|x| < 1 strictly")],
          formulas: [f("Negative Index", "(1-x)^{-n} = \\sum_{r=0}^\\infty \\binom{n+r-1}{r}x^r"), f("Conjugate", "R(1-f) = (a^2-b)^n")]
        }
      )
    ],
    mindMap: [
      branch("General & Special Terms", "Middle, independent, NGT & rational", [
        ["Middle & Independent", "Even T_(n/2+1); r = np/(p+q)", "r = \\frac{np - m}{p + q}", true],
        ["NGT & Rational", "m = (n+1)|y|/(|x|+|y|); LCM(p,q) step", "m = \\frac{(n+1)|y|}{|x|+|y|}", true]
      ]),
      branch("Coefficient Identities", "Sums, weighted, Vandermonde & multinomial", [
        ["Weighted Sums", "n 2^(n-1), n(n+1)2^(n-2), (2^(n+1)-1)/(n+1)", "\\sum \\frac{C_r}{r+1} = \\frac{2^{n+1}-1}{n+1}", true],
        ["Vandermonde & Multi", "sum C_r^2 = C(2n,n); (1+x+x^2)^n has 2n+1 terms", "\\sum C_r^2 = \\binom{2n}{n}", true]
      ]),
      branch("Remainders & Any Index", "Mod arithmetic, I+f & negative index", [
        ["Remainders & I+f", "(km+-1)^q mod m; R(1-f) = (a^2-b)^n", "R(1-f)=(a^2-b)^n", true],
        ["Any Index & Bounds", "(1-x)^(-n) for |x|<1; n^(n+1) > (n+1)^n (n>=3)", "(1-x)^{-n}=\\sum\\binom{n+r-1}{r}x^r", true]
      ])
    ]
  }
];

export default PACK;