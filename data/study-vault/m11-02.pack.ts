import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "sequences-and-series",
    overview: "AP/GP/HP general terms & sums, sum-to-term ratio shortcuts, inserted means, A-G-H relations, AGP, AM-GM-HM & Cauchy-Schwarz inequalities, standard power sums, method of differences (VN telescoping), and exponential/logarithmic series.",
    flashcards: [
      fc(
        "AP General Term, Sum & Quadratic $S_n$ Test",
        "Arithmetic & Geometric Progressions",
        "Write $T_n$, $S_n$, the quadratic $S_n$ test for an AP, and the $S_n / S'_n$ to $T_n / T'_n$ ratio shortcut.",
        "$T_n = a + (n - 1)d$; $S_n = \\frac{n}{2}[2a + (n - 1)d] = \\frac{n}{2}(a + l)$. A sequence is an AP iff **$S_n = An^2 + Bn$** (zero constant term!), giving **$d = 2A$** and $a = A + B$. Ratio shortcut: if $\\frac{S_n}{S'_n} = f(n)$, then **$\\frac{T_n}{T'_n} = f(2n - 1)$**!",
        [
          "If $S_n = An^2 + Bn + C$ with $C \\ne 0$, then terms from $T_2$ onward form an AP (NOT $T_1$!).",
          "Symmetric selections: 3 terms $(a-d, a, a+d)$; 4 terms $(a-3d, a-d, a+d, a+3d)$; 5 terms $(a-2d, a-d, a, a+d, a+2d)$.",
          "In any AP, $T_n = S_n - S_{n-1}$ ($n \\ge 2$), and terms equidistant from both ends have constant sum $a + l$."
        ],
        {
          formulas: [f("Quadratic Sn Test", "S_n = An^2 + Bn \\implies d = 2A,\\quad a = A + B"), f("Ratio Shortcut", "\\frac{S_n}{S'_n} = f(n) \\implies \\frac{T_n}{T'_n} = f(2n - 1)")],
          trap: "Using $d = A$ instead of $d = 2A$ in $S_n = An^2 + Bn$, or ignoring a non-zero constant $C$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["AP", "High-Yield"]
        }
      ),
      fc(
        "AP Term-Swap, Zero-Sum & Common-Term Shortcuts",
        "Arithmetic & Geometric Progressions",
        "State the 4 instant AP results for ($T_p=q, T_q=p$), ($pT_p=qT_q$), ($S_p=S_q$), and ($S_p=q, S_q=p$), plus common terms of two APs.",
        "1) $T_p = q, T_q = p \\implies d = -1,\\; T_n = p + q - n,\\; T_{p+q} = 0$. 2) $pT_p = qT_q$ ($p \\ne q$) $\\implies **T_{p+q} = 0**$. 3) $S_p = S_q$ ($p \\ne q$) $\\implies **S_{p+q} = 0**$. 4) $S_p = q, S_q = p \\implies **S_{p+q} = -(p + q)**$. Common terms of two APs ($d_1, d_2$) form an AP with common difference **$\\operatorname{LCM}(d_1, d_2)$**!",
        [
          "Maximum sum of a decreasing AP ($a > 0, d < 0$): include all terms $\\ge 0$ (if some $T_m = 0$, both $S_{m-1}$ and $S_m$ tie for the maximum!).",
          "Sum of an AP with odd number of terms $(2k+1)$ equals $(2k+1) \\times (\\text{middle term } T_{k+1})$.",
          "Deleting/reversing terms: $T_p + T_q = T_r + T_s$ whenever $p + q = r + s$."
        ],
        {
          formulas: [f("AP Shortcuts", "S_p = S_q \\implies S_{p+q} = 0,\\quad pT_p = qT_q \\implies T_{p+q} = 0"), f("Common AP Step", "d_{\\text{common}} = \\operatorname{LCM}(d_1, d_2)")],
          trap: "Writing $S_{p+q} = p + q$ instead of **$-(p + q)$** when $S_p = q$ and $S_q = p$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["AP", "Shortcut"]
        }
      ),
      fc(
        "GP General Term, Sum, Product & Infinite GP",
        "Arithmetic & Geometric Progressions",
        "Write $T_n$, $S_n$, product $P_n$, and infinite sum $S_\\infty$ for a GP (including the convergence condition).",
        "$T_n = ar^{n-1}$; $S_n = \\frac{a(r^n - 1)}{r - 1}$ ($r \\ne 1$, $na$ if $r = 1$). Infinite GP: **$S_\\infty = \\frac{a}{1 - r}$** strictly for **$|r| < 1$** ($a \\ne 0$). Product of first $n$ terms: **$P_n = a^n r^{n(n-1)/2} = (T_1 T_n)^{n/2}$**.",
        [
          "Symmetric selections: 3 terms $(a/r, a, ar)$; 4 terms $(a/r^3, a/r, ar, ar^3)$.",
          "If $a_1, a_2, \\dots > 0$ are in GP, then $\\log a_1, \\log a_2, \\dots$ are in **AP**!",
          "For an infinite GP, every term equals $\\frac{r}{1-r}$ times the sum of all terms following it (if each term equals $k$ times the sum of remaining terms, $r = \\frac{1}{k+1}$!)."
        ],
        {
          formulas: [f("Infinite GP", "S_\\infty = \\frac{a}{1 - r}\\;(|r| < 1)"), f("Product of n Terms", "P_n = (T_1 T_n)^{n/2}")],
          trap: "Applying $S_\\infty = \\frac{a}{1 - r}$ without verifying **$|r| < 1$** (gives nonsense for $r = 2$ or $r = -1$) or forgetting the $r = 1$ branch in $S_n$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["GP", "Core"]
        }
      ),
      fc(
        "Harmonic Progression (HP) & Inserting $n$ Means",
        "Arithmetic & Geometric Progressions",
        "Define HP and state the sum/product rules when inserting $n$ AMs, $n$ GMs, or $n$ HMs between $a$ and $b$.",
        "$a_1, a_2, \\dots$ ($a_i \\ne 0$) are in HP $\\iff \\frac{1}{a_1}, \\frac{1}{a_2}, \\dots$ are in AP (so for 3 terms in HP: $b = \\frac{2ac}{a+c}$ and **$\\frac{a - b}{b - c} = \\frac{a}{c}$**). Inserting $n$ means between $a, b$: **Sum of $n$ AMs $= n\\left(\\frac{a+b}{2}\\right)$**; **Product of $n$ GMs $= (\\sqrt{ab})^n$**; **Sum of reciprocals of $n$ HMs $= n\\left(\\frac{a+b}{2ab}\\right)$**.",
        [
          "Common difference for $n$ AMs: $d = \\frac{b - a}{n + 1}$ (divisor is $n + 1$, NOT $n$!).",
          "Common ratio for $n$ GMs ($a, b > 0$): $r = (b/a)^{1/(n+1)}$.",
          "3-term ratio identity across AP/GP/HP: $\\frac{a - b}{b - c} = \\frac{a}{a}$ (AP), $\\frac{a}{b}$ (GP), $\\frac{a}{c}$ (HP)."
        ],
        {
          formulas: [f("AP/GP/HP Ratio", "\\frac{a - b}{b - c} = 1\\;(\\text{AP}),\\; \\frac{a}{b}\\;(\\text{GP}),\\; \\frac{a}{c}\\;(\\text{HP})"), f("n Means", "\\sum A_i = nA,\\quad \\prod G_i = G^n")],
          trap: "Using denominator $n$ instead of **$n + 1$** for $d = \\frac{b-a}{n+1}$ or $r = (b/a)^{1/(n+1)}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["HP", "Means"]
        }
      ),
      fc(
        "A, G, H Relations for Two Positive Numbers",
        "AM-GM-HM Inequalities",
        "State the formulas for $A, G, H$ of two positive numbers $a, b$, their linking identity, and the quadratic recovery formula.",
        "$A = \\frac{a + b}{2}$, $G = \\sqrt{ab}$, $H = \\frac{2ab}{a + b}$. They form a GP: **$G^2 = AH$**, and satisfy **$A \\ge G \\ge H$** (equality iff $a = b$). The two numbers are roots of **$x^2 - 2Ax + G^2 = 0$**, i.e. $A \\pm \\sqrt{A^2 - G^2}$.",
        [
          "Remember $G^2 = AH$ holds for **2 numbers** only — for $n \\ge 3$ numbers, $G^2 \\ne AH$ in general!",
          "For $a_i > 0$ ($n = 2$), if $A$ and $G$ are given, always check $A \\ge G$ for real positive numbers to exist.",
          "If $a, b$ have opposite signs, $G$ is not real and standard AM-GM-HM ordering fails."
        ],
        {
          formulas: [f("A-G-H Link", "G^2 = AH,\\quad A \\ge G \\ge H"), f("Recovery Quadratic", "x^2 - 2Ax + G^2 = 0")],
          trap: "Assuming $G^2 = AH$ works for 3 or more positive numbers (holds identically for $n = 2$ only!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["AM-GM-HM", "Core"]
        }
      ),
      fc(
        "Arithmetico-Geometric Progression (AGP)",
        "Arithmetic & Geometric Progressions",
        "Write the finite and infinite sum formulas of an AGP and the universal shift-and-subtract method.",
        "For $S_n = a + (a+d)r + (a+2d)r^2 + \\dots + [a+(n-1)d]r^{n-1}$ ($r \\ne 1$): **$S_n = \\frac{a}{1-r} + \\frac{dr(1-r^{n-1})}{(1-r)^2} - \\frac{[a+(n-1)d]r^n}{1-r}$**. Infinite AGP ($|r| < 1$): **$S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2}$**.",
        [
          "Never rely solely on memorizing $S_n$: write $S$, write $rS$ shifted one term right, and subtract $(1 - r)S$ to turn the middle into a plain GP!",
          "If the polynomial factor in front of $r^k$ is quadratic (e.g. $k^2 r^k$), simply shift-and-subtract **twice** (compute $(1 - r)^2 S$!).",
          "Always verify $|r| < 1$ before dropping $r^n \\to 0$ for an infinite AGP."
        ],
        {
          formulas: [f("Infinite AGP", "S_\\infty = \\frac{a}{1 - r} + \\frac{dr}{(1 - r)^2}\\;(|r| < 1)")],
          trap: "Writing $\\frac{d}{(1 - r)^2}$ instead of **$\\frac{dr}{(1 - r)^2}$** in the infinite AGP formula!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["AGP", "PYQ"]
        }
      ),
      fc(
        "AM-GM-HM & Weighted AM-GM Optimization",
        "AM-GM-HM Inequalities",
        "State the $n$-variable AM-GM-HM and weighted AM-GM inequalities, plus the splitting trick for maximizing $x^p y^q$.",
        "For $a_1, \\dots, a_n > 0$: **$\\frac{a_1+\\dots+a_n}{n} \\ge (a_1\\cdots a_n)^{1/n} \\ge \\frac{n}{1/a_1+\\dots+1/a_n}$** (equality iff all $a_i$ equal). Weighted ($w_i > 0, \\sum w_i = W$): **$\\frac{\\sum w_i a_i}{W} \\ge \\left(\\prod a_i^{w_i}\\right)^{1/W}$**. To maximize $x^p y^q$ given $ax + by = c$ ($x, y > 0$): set **$\\frac{ax}{p} = \\frac{by}{q}$**!",
        [
          "Standard quick minima ($x > 0$): $x + \\frac{1}{x} \\ge 2$; $a^x + a^{-x} \\ge 2$ ($a > 0$); $(a_1 + \\dots + a_n)(\\frac{1}{a_1} + \\dots + \\frac{1}{a_n}) \\ge n^2$.",
          "For $x < 0$, write $x + \\frac{1}{x} = -\\left(|x| + \\frac{1}{|x|}\\right) \\le -2$ (maximum is $-2$!).",
          "Check equality carefully: split terms so the variable cancels in the product (e.g. for $x + \\frac{4}{x^2}$, split as $\\frac{x}{2} + \\frac{x}{2} + \\frac{4}{x^2} \\ge 3(1)^{1/3} = 3$!)."
        ],
        {
          formulas: [f("Weighted AM-GM", "\\frac{\\sum w_i a_i}{\\sum w_i} \\ge \\left(\\prod a_i^{w_i}\\right)^{1/\\sum w_i}"), f("Reciprocal Product", "\\left(\\sum_{i=1}^n a_i\\right)\\left(\\sum_{i=1}^n \\frac{1}{a_i}\\right) \\ge n^2")],
          trap: "Using $x + \\frac{4}{x^2} \\ge 2\\sqrt{\\frac{4}{x}}$ (variable $x$ did NOT cancel!) or applying AM-GM to negative numbers!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["AM-GM", "High-Yield"]
        }
      ),
      fc(
        "RMS-AM-GM-HM & Cauchy-Schwarz / Titu's Lemma",
        "AM-GM-HM Inequalities",
        "Write the RMS-AM-GM-HM chain, Cauchy-Schwarz inequality, and Titu's Lemma (Engel form).",
        "**RMS $\\ge$ AM $\\ge$ GM $\\ge$ HM**: $\\sqrt{\\frac{\\sum a_i^2}{n}} \\ge \\frac{\\sum a_i}{n} \\ge (\\prod a_i)^{1/n} \\ge \\frac{n}{\\sum 1/a_i}$ ($a_i > 0$). **Cauchy-Schwarz**: **$\\left(\\sum a_i^2\\right)\\left(\\sum b_i^2\\right) \\ge \\left(\\sum a_i b_i\\right)^2$** (real $a_i, b_i$; equality iff $a_i/b_i$ constant). **Titu's Lemma** ($b_i > 0$): **$\\sum \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum a_i)^2}{\\sum b_i}$**.",
        [
          "Cauchy-Schwarz works for ALL real numbers (even negative!), whereas AM-GM requires non-negative numbers.",
          "Quick check of RMS-AM: for $a + b + c = 1$, $a^2 + b^2 + c^2 \\ge \\frac{1}{3}$ (and $ab + bc + ca \\le \\frac{1}{3}$!).",
          "Titu's Lemma kills fraction-sum minimum problems like $\\frac{x^2}{y} + \\frac{y^2}{z} + \\frac{z^2}{x} \\ge \\frac{(x+y+z)^2}{x+y+z} = x + y + z$ in one line!"
        ],
        {
          formulas: [f("Cauchy-Schwarz", "\\left(\\sum a_i^2\\right)\\left(\\sum b_i^2\\right) \\ge \\left(\\sum a_i b_i\\right)^2"), f("Titu's Lemma", "\\sum \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum a_i)^2}{\\sum b_i}\\;(b_i > 0)")],
          trap: "Forgetting to verify positivity of denominators $b_i > 0$ before applying Titu's Lemma!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Inequalities", "JEE Adv"]
        }
      ),
      fc(
        "Standard Power Sums & Consecutive Products",
        "Special Series & Method of Differences",
        "Write exact formulas for $\\sum k$, $\\sum k^2$, $\\sum k^3$, first $n$ odd/even sums, and $\\sum k(k+1)$.",
        "$\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$; $\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6}$; $\\sum_{k=1}^n k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$. First $n$ odds $= **n^2**$; first $n$ evens $= n(n+1)$. Consecutive product: **$\\sum_{k=1}^n k(k+1) = \\frac{n(n+1)(n+2)}{3}$**; **$\\sum_{k=1}^n k(k+1)(k+2) = \\frac{n(n+1)(n+2)(n+3)}{4}$**.",
        [
          "Pairwise product identity: $\\sum_{1 \\le i < j \\le n} a_i a_j = \\frac{1}{2}\\left[\\left(\\sum a_i\\right)^2 - \\sum a_i^2\\right]$.",
          "Remember $\\sum_{k=1}^n c = cn$ (NOT $c$!) when expanding a polynomial general term like $\\sum (2k^2 - 3k + 5)$.",
          "Notice $\\sum k^3 = (\\sum k)^2$ holds for every positive integer $n$."
        ],
        {
          formulas: [f("Power Sums", "\\sum k^2 = \\frac{n(n+1)(2n+1)}{6},\\quad \\sum k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2"), f("Consecutive Product", "\\sum_{k=1}^n k(k+1) = \\frac{n(n+1)(n+2)}{3}")],
          trap: "Evaluating $\\sum_{k=1}^n 5$ as $5$ instead of $5n$, or starting the sum at $k = 0$ vs $k = 1$ carelessly!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Special Series", "Core"]
        }
      ),
      fc(
        "Method of Differences (VN Telescoping Formula)",
        "Special Series & Method of Differences",
        "Write the VN telescoping rewrite for both denominator-product and numerator-product series of $r$ consecutive AP terms (step $d$).",
        "Denominator ($r$ AP factors, step $d$): **$\\frac{1}{a_k\\cdots a_{k+r-1}} = \\frac{1}{(r-1)d}\\left[\\frac{1}{a_k\\cdots a_{k+r-2}} - \\frac{1}{a_{k+1}\\cdots a_{k+r-1}}\\right]$**. Numerator ($r$ AP factors): **$a_k\\cdots a_{k+r-1} = \\frac{1}{(r+1)d}\\left[a_k\\cdots a_{k+r} - a_{k-1}\\cdots a_{k+r-1}\\right]$**!",
        [
          "Denominator check ($r = 2, d = 1$): $\\frac{1}{k(k+1)} = \\frac{1}{k} - \\frac{1}{k+1}$, so $\\sum_{k=1}^n = 1 - \\frac{1}{n+1} = \\frac{n}{n+1}$.",
          "Denominator check ($r = 3, d = 1$): $\\frac{1}{k(k+1)(k+2)} = \\frac{1}{2}\\left[\\frac{1}{k(k+1)} - \\frac{1}{(k+1)(k+2)}\\right]$ (gives $\\frac{1}{4}$ as $n \\to \\infty$!).",
          "When summing a factorial fraction like $\\sum \\frac{k}{(k+1)!}$, rewrite numerator as $(k+1) - 1 \\implies \\frac{1}{k!} - \\frac{1}{(k+1)!}$!"
        ],
        {
          formulas: [f("VN Denominator", "\\frac{1}{(r-1)d}\\left[\\frac{1}{a_k\\cdots a_{k+r-2}} - \\frac{1}{a_{k+1}\\cdots a_{k+r-1}}\\right]"), f("Factorial Trick", "\\frac{k}{(k+1)!} = \\frac{1}{k!} - \\frac{1}{(k+1)!}")],
          trap: "Dividing by $r d$ instead of **$(r - 1)d$** in denominator telescoping (or forgetting to keep ALL surviving leading/trailing terms when step spans 2 indices!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Telescoping", "High-Yield"]
        }
      ),
      fc(
        "Higher-Order Differences & $\\arctan$ / Trig Telescoping",
        "Special Series & Method of Differences",
        "How do you find $T_n$ when 1st differences form an AP/GP, and write the telescoping identities for $\\arctan$ and $\\frac{1}{\\sin A\\sin B}$?",
        "Shift $S_n$ one slot right and subtract: $0 = T_1 + (T_2 - T_1) + \\dots + (T_n - T_{n-1}) - T_n \\implies **T_n = T_1 + \\sum_{k=1}^{n-1} d_k**$! **Inverse-tan telescoping**: **$\\arctan\\frac{b - a}{1 + ab} = \\arctan b - \\arctan a$** ($ab > -1$). **Trig telescoping**: **$\\frac{\\sin(B - A)}{\\sin A\\sin B} = \\cot A - \\cot B$**!",
        [
          "Check: $\\sum_{k=1}^n \\arctan\\frac{1}{1 + k + k^2} = \\sum_{k=1}^n \\arctan\\frac{(k+1) - k}{1 + k(k+1)} = \\arctan(n + 1) - \\frac{\\pi}{4}$!",
          "Watch **$\sum_{k=1}^n \\frac{1}{k^4 + k^2 + 1}$**: factor $k^4 + k^2 + 1 = (k^2 + k + 1)(k^2 - k + 1)$, then split $\\frac{1}{2k}[\\dots]$ or write $k = \\frac{(k^2+k+1) - (k^2-k+1)}{2}$!",
          "For $\\sum \\frac{1}{\\cos(x+(k-1)d)\\cos(x+kd)}$, multiply and divide by $\\sin d$: gives $\\frac{1}{\\sin d}[\\tan(x+kd) - \\tan(x+(k-1)d)]$!"
        ],
        {
          formulas: [f("arctan Telescope", "\\arctan\\frac{b - a}{1 + ab} = \\arctan b - \\arctan a\\;(ab > -1)"), f("csc Product", "\\frac{1}{\\sin A\\sin B} = \\frac{\\cot A - \\cot B}{\\sin(B - A)}")],
          trap: "Using $\\sum_{k=1}^n d_k$ instead of $\\sum_{k=1}^{n-1} d_k$ when recovering $T_n = T_1 + \\sum d_k$ (off by 1 term!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Telescoping", "PYQ"]
        }
      ),
      fc(
        "Exponential, Logarithmic Series & Recurring Decimals",
        "Special Series & Method of Differences",
        "Write the standard $e^x$ and $\\ln(1+x)$ series (with convergence ranges) and the recurring-decimal fraction shortcut.",
        "$e^x = \\sum_{n=0}^\\infty \\frac{x^n}{n!}$ ($x \\in \\mathbb{R}$): **$\\sum_{n=0}^\\infty \\frac{1}{(2n)!} = \\frac{e + e^{-1}}{2}$**, **$\\sum_{n=0}^\\infty \\frac{1}{(2n+1)!} = \\frac{e - e^{-1}}{2}$**. $\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots$ ($-1 < x \\le 1$), so **$\\ln 2 = 1 - \\frac{1}{2} + \\frac{1}{3} - \\dots$**. Recurring decimal: $0.p\\overline{q} = \\frac{pq - p}{9\\cdots 9\\,0\\cdots 0}$ (one $9$ per digit in $q$, one $0$ per digit in $p$).",
        [
          "Watch the starting index in $e$-series: $\\sum_{n=1}^\\infty \\frac{1}{n!} = e - 1$ (missing the $n=0$ term $1$!).",
          "Classic $\\sum_{n=0}^\\infty \\frac{n^2}{n!}$: split $n^2 = n(n-1) + n \\implies e + e = **2e**$! Similarly $\\sum_{n=0}^\\infty \\frac{n}{n!} = e$, and $\\sum_{n=0}^\\infty \\frac{n^3}{n!} = 5e$ (Bell number $B_3 = 5$!).",
          "To convert $0.1\\overline{6}$: $\\frac{16 - 1}{90} = \\frac{15}{90} = \\frac{1}{6}$."
        ],
        {
          formulas: [f("Even/Odd e Series", "\\sum \\frac{1}{(2n)!} = \\frac{e+e^{-1}}{2},\\quad \\sum \\frac{1}{(2n+1)!} = \\frac{e-e^{-1}}{2}"), f("ln(1+x)", "\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots\\;(-1<x\\le 1)")],
          trap: "Writing $\\sum_{n=1}^\\infty \\frac{1}{n!} = e$ instead of **$e - 1$**, or writing $\\frac{x^2}{2!}$ instead of $\\frac{x^2}{2}$ in $\\ln(1 + x)$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["e-Series", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "AP, GP, HP, AGP & Means",
        [
          "AP: $S_n = An^2 + Bn \\implies d = 2A$; $S_n/S'_n = f(n) \\implies T_n/T'_n = f(2n-1)$; $S_p = S_q \\implies S_{p+q} = 0$; $S_p = q, S_q = p \\implies S_{p+q} = -(p+q)$.",
          "GP: $S_\\infty = \\frac{a}{1-r}$ ($|r| < 1$); $P_n = (T_1 T_n)^{n/2}$. Infinite AGP ($|r| < 1$): $S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2}$.",
          "Two positive numbers: $G^2 = AH$, $A \\ge G \\ge H$, roots of $x^2 - 2Ax + G^2 = 0$. Inserting $n$ means uses denominator **$n + 1$**."
        ],
        {
          highYield: true,
          values: [v("AP Sn/S'n -> Tn/T'n", "Replace n with 2n - 1"), v("Common AP Step", "LCM(d1, d2)")],
          formulas: [f("Infinite AGP", "S_\\infty = \\frac{a}{1-r} + \\frac{dr}{(1-r)^2}"), f("A-G-H", "G^2 = AH,\\quad A \\ge G \\ge H")]
        }
      ),
      note(
        "Inequalities & Special Series",
        [
          "RMS $\\ge$ AM $\\ge$ GM $\\ge$ HM ($a_i > 0$). Weighted AM-GM maximizes $x^p y^q$ ($ax+by=c$) at $\\frac{ax}{p} = \\frac{by}{q}$.",
          "Cauchy-Schwarz: $(\\sum a_i^2)(\\sum b_i^2) \\ge (\\sum a_i b_i)^2$; Titu ($b_i > 0$): $\\sum \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum a_i)^2}{\\sum b_i}$.",
          "VN telescoping ($r$ AP factors, step $d$): denom divides by $(r-1)d$, numerator by $(r+1)d$. $\\arctan\\frac{b-a}{1+ab} = \\arctan b - \\arctan a$.",
          "$e$-series: $\\sum_{n=0}^\\infty \\frac{1}{(2n)!} = \\frac{e+e^{-1}}{2}$; $\\sum_{n=0}^\\infty \\frac{n^2}{n!} = 2e$."
        ],
        {
          highYield: true,
          values: [v("Titu Requirement", "Denominators b_i > 0"), v("x + 1/x (x < 0)", "<= -2 (max is -2)")],
          formulas: [f("Titu", "\\sum \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum a_i)^2}{\\sum b_i}"), f("arctan Split", "\\arctan\\frac{b-a}{1+ab} = \\arctan b - \\arctan a")]
        }
      )
    ],
    mindMap: [
      branch("AP, GP, HP & AGP", "Core sums, shortcuts & means", [
        ["AP Shortcuts", "d=2A; f(2n-1); S_p=S_q => S_(p+q)=0", "S_{p+q} = -(p+q)", true],
        ["GP, HP & AGP", "S_inf = a/(1-r); G^2=AH; AGP a/(1-r)+dr/(1-r)^2", "S_\\infty = \\frac{a}{1-r}+\\frac{dr}{(1-r)^2}", true]
      ]),
      branch("Inequalities", "AM-GM-HM, RMS & Cauchy-Schwarz", [
        ["AM-GM-HM", "a_i > 0; split ax/p = by/q; rec prod >= n^2", "A \\ge G \\ge H", true],
        ["Cauchy & Titu", "sum(a^2/b) >= (sum a)^2 / (sum b)", "\\sum\\frac{a_i^2}{b_i}\\ge\\frac{(\\sum a_i)^2}{\\sum b_i}", true]
      ]),
      branch("Special & Telescoping", "Power sums, VN & e/ln series", [
        ["Power & VN", "sum k(k+1) = n(n+1)(n+2)/3; denom /(r-1)d", "\\frac{k}{(k+1)!}=\\frac{1}{k!}-\\frac{1}{(k+1)!}", true],
        ["Trig & e-Series", "arctan diff; sum n^2/n! = 2e", "\\sum\\frac{1}{(2n)!}=\\frac{e+e^{-1}}{2}", false]
      ])
    ]
  },

  {
    slug: "trigonometric-functions",
    overview: "Radians & ASTC allied angles, compound/transformation/multiple-angle identities, golden angles, 60+-theta triads & cosine products, conditional identities & AP-angle sums, max/min bounds, general trig equations & traps, and full properties of triangles (sine/cosine/radii/m-n/ambiguous SSA).",
    flashcards: [
      fc(
        "Radians, ASTC Quadrants & Allied-Angle Reduction",
        "Compound & Multiple Angle Identities",
        "Write arc length, sector area, radian-degree link, and the 2-step rule for reducing allied angles like $\\sin(\\frac{3\\pi}{2} + \\theta)$.",
        "$l = r\\theta$, $A = \\frac{1}{2}r^2\\theta$ ($\\theta$ in rad; $1\\,\\text{rad} = \\frac{180^\\circ}{\\pi} \\approx 57^\\circ 16'$). **ASTC**: Q1 all $+$; Q2 sin/csc $+$; Q3 tan/cot $+$; Q4 cos/sec $+$. Reduction: (1) Odd multiples of $\\frac{\\pi}{2}$ **flip** cofunction ($\\sin \\leftrightarrow \\cos, \\tan \\leftrightarrow \\cot, \\sec \\leftrightarrow \\csc$); multiples of $\\pi$ **keep** it. (2) Take sign of the **ORIGINAL** function in that quadrant (treating $\\theta$ as acute)!",
        [
          "Ordering for $0 < x < \\frac{\\pi}{2}$: **$\\sin x < x < \\tan x$** (remember $1\\,\\text{rad} \\approx 57.3^\\circ > 1^\\circ$, so $\\sin 1 > \\sin 1^\\circ$ and $\\cos 1 < \\cos 1^\\circ$!).",
          "Fundamental identities: $\\sin^2\\theta + \\cos^2\\theta = 1$; $\\sec^2\\theta - \\tan^2\\theta = 1 \\implies \\sec\\theta + \\tan\\theta = \\frac{1}{\\sec\\theta - \\tan\\theta} = \\tan(\\frac{\\pi}{4} + \\frac{\\theta}{2})$.",
          "Also $\\csc^2\\theta - \\cot^2\\theta = 1 \\implies \\csc\\theta + \\cot\\theta = \\cot(\\frac{\\theta}{2})$."
        ],
        {
          formulas: [f("Sector & Arc", "l = r\\theta,\\quad A = \\frac{1}{2}r^2\\theta"), f("sec + tan Shortcut", "\\sec\\theta + \\tan\\theta = \\tan\\left(\\frac{\\pi}{4} + \\frac{\\theta}{2}\\right)")],
          trap: "Taking the sign of the **flipped** function instead of the **original** function (e.g. in $\\cos(\\frac{\\pi}{2} + \\theta)$, Q2 has $\\cos < 0$, giving **$-\\sin\\theta$**, NOT $+\\sin\\theta$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Allied Angles", "Core"]
        }
      ),
      fc(
        "Compound Angles & Difference-of-Squares Identities",
        "Compound & Multiple Angle Identities",
        "Write $\\sin(A\\pm B), \\cos(A\\pm B), \\tan(A\\pm B)$, and the product-to-difference-of-squares identities.",
        "$\\sin(A\\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$; $\\cos(A\\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$; $\\tan(A\\pm B) = \\frac{\\tan A \\pm \\tan B}{1 \\mp \\tan A\\tan B}$. **Squares**: **$\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B = \\cos^2 B - \\cos^2 A$**; **$\\cos(A+B)\\cos(A-B) = \\cos^2 A - \\sin^2 B = \\cos^2 B - \\sin^2 A$**.",
        [
          "If $A + B = \\frac{\\pi}{4}$: **$(1 + \\tan A)(1 + \\tan B) = 2$** and $(\\cot A - 1)(\\cot B - 1) = 2$ (classic JEE shortcut!).",
          "Note $\\tan(\\frac{\\pi}{4} + \\theta) = \\frac{1 + \\tan\\theta}{1 - \\tan\\theta} = \\frac{\\cos\\theta + \\sin\\theta}{\\cos\\theta - \\sin\\theta}$.",
          "For $\\cot(A \\pm B) = \\frac{\\cot A\\cot B \\mp 1}{\\cot B \\pm \\cot A}$ (watch the order $\\cot B - \\cot A$ in $\\cot(A - B)$!)."
        ],
        {
          formulas: [f("Square Difference", "\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B"), f("45 deg Product", "A+B=\\frac{\\pi}{4} \\implies (1+\\tan A)(1+\\tan B) = 2")],
          trap: "Writing $\\cos(A+B)\\cos(A-B) = \\cos^2 A - \\cos^2 B$ instead of **$\\cos^2 A - \\sin^2 B$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Identities", "High-Yield"]
        }
      ),
      fc(
        "C-D Sum-to-Product & Product-to-Sum Formulas",
        "Compound & Multiple Angle Identities",
        "Write all 4 sum/difference-to-product (C-D) formulas and highlight the sign trap in $\\cos C - \\cos D$.",
        "$\\sin C + \\sin D = 2\\sin\\frac{C+D}{2}\\cos\\frac{C-D}{2}$; $\\sin C - \\sin D = 2\\cos\\frac{C+D}{2}\\sin\\frac{C-D}{2}$; $\\cos C + \\cos D = 2\\cos\\frac{C+D}{2}\\cos\\frac{C-D}{2}$; **$\\cos C - \\cos D = -2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2} = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}$**.",
        [
          "Reverse (product-to-sum): $2\\sin A\\sin B = \\cos(A - B) - \\cos(A + B)$ (notice $A - B$ comes FIRST!).",
          "$2\\cos A\\cos B = \\cos(A + B) + \\cos(A - B)$; $2\\sin A\\cos B = \\sin(A + B) + \\sin(A - B)$.",
          "Whenever summing 3 terms $\\sin A + \\sin B + \\sin C$ (AP angles), pair the **outer two** ($A$ and $C$) first so their average matches the middle angle $B$!"
        ],
        {
          formulas: [f("cos C - cos D", "\\cos C - \\cos D = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}"), f("2 sin A sin B", "2\\sin A\\sin B = \\cos(A-B) - \\cos(A+B)")],
          trap: "Writing $\\cos C - \\cos D = 2\\sin\\frac{C+D}{2}\\sin\\frac{C-D}{2}$ without the leading minus sign (or flipped $D - C$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Transformation", "Trap"]
        }
      ),
      fc(
        "Multiple ($2\\theta, 3\\theta$) & Half-Angle Formulas",
        "Compound & Multiple Angle Identities",
        "Write $\\sin 2\\theta, \\cos 2\\theta, \\tan 2\\theta$ (including tangent forms), triple-angle formulas, and the $\\sqrt{1 \\pm \\sin 2\\theta}$ modulus trap.",
        "$\\sin 2\\theta = 2\\sin\\theta\\cos\\theta = \\frac{2\\tan\\theta}{1+\\tan^2\\theta}$; $\\cos 2\\theta = 2\\cos^2\\theta - 1 = 1 - 2\\sin^2\\theta = \\frac{1-\\tan^2\\theta}{1+\\tan^2\\theta}$; $\\tan 2\\theta = \\frac{2\\tan\\theta}{1-\\tan^2\\theta}$. **Triple**: $\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta$; $\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta$; $\\tan 3\\theta = \\frac{3\\tan\\theta - \\tan^3\\theta}{1 - 3\\tan^2\\theta}$.",
        [
          "Power reduction: $\\cos^2\\theta = \\frac{1 + \\cos 2\\theta}{2}$, $\\sin^2\\theta = \\frac{1 - \\cos 2\\theta}{2}$, $\\tan\\frac{\\theta}{2} = \\frac{1 - \\cos\\theta}{\\sin\\theta} = \\frac{\\sin\\theta}{1 + \\cos\\theta}$.",
          "Modulus rule: **$\\sqrt{1 + \\sin 2\\theta} = |\\sin\\theta + \\cos\\theta|$** and **$\\sqrt{1 - \\sin 2\\theta} = |\\sin\\theta - \\cos\\theta|$** (check quadrant of $\\theta$ before dropping bars!).",
          "Nested roots: $\\sqrt{2 + \\sqrt{2 + \\dots + 2\\cos(2^n\\theta)}} = 2\\cos\\theta$ (for $0 < \\theta < \\pi/2^n$)."
        ],
        {
          formulas: [f("Triple Angle", "\\sin 3\\theta = 3\\sin\\theta - 4\\sin^3\\theta,\\; \\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta"), f("Root Identity", "\\sqrt{1 \\pm \\sin 2\\theta} = |\\sin\\theta \\pm \\cos\\theta|")],
          trap: "Writing $\\sqrt{1 - \\sin 2\\theta} = \\cos\\theta - \\sin\\theta$ when $\\theta \\in (\\frac{\\pi}{4}, \\frac{\\pi}{2})$ — here $\\sin\\theta > \\cos\\theta$, so it equals **$\\sin\\theta - \\cos\\theta$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Multiple Angles", "High-Yield"]
        }
      ),
      fc(
        "Golden Standard Angles ($15^\\circ, 18^\\circ, 22.5^\\circ, 36^\\circ$)",
        "Compound & Multiple Angle Identities",
        "List exact radical values for $15^\\circ, 75^\\circ, 18^\\circ, 36^\\circ,$ and $22.5^\\circ$.",
        "$\\sin 15^\\circ = \\cos 75^\\circ = \\frac{\\sqrt{6} - \\sqrt{2}}{4}$; $\\cos 15^\\circ = \\sin 75^\\circ = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$; $\\tan 15^\\circ = \\cot 75^\\circ = 2 - \\sqrt{3}$; $\\tan 75^\\circ = 2 + \\sqrt{3}$. **$\\sin 18^\\circ = \\cos 72^\\circ = \\frac{\\sqrt{5} - 1}{4}$**; **$\\cos 36^\\circ = \\sin 54^\\circ = \\frac{\\sqrt{5} + 1}{4}$**. $\\tan 22.5^\\circ = \\sqrt{2} - 1$; $\\cot 22.5^\\circ = \\sqrt{2} + 1$.",
        [
          "Quick companions: $\\cos 18^\\circ = \\sin 72^\\circ = \\frac{\\sqrt{10 + 2\\sqrt{5}}}{4}$ and $\\sin 36^\\circ = \\cos 54^\\circ = \\frac{\\sqrt{10 - 2\\sqrt{5}}}{4}$.",
          "Notice the beauty: $\\cos 36^\\circ - \\sin 18^\\circ = \\frac{1}{2}$ and $\\cos 36^\\circ \\cdot \\sin 18^\\circ = \\frac{1}{4}$ (also $\\cos 36^\\circ \\cos 72^\\circ = \\frac{1}{4}$!).",
          "Quick check of sign: $18^\\circ$ is tiny $\\implies$ minus sign ($\\frac{\\sqrt{5}-1}{4} \\approx 0.309$); $\\cos 36^\\circ$ is large $\\implies$ plus sign ($\\frac{\\sqrt{5}+1}{4} \\approx 0.809$)."
        ],
        {
          formulas: [f("18 & 36 deg", "\\sin 18^\\circ = \\frac{\\sqrt{5}-1}{4},\\quad \\cos 36^\\circ = \\frac{\\sqrt{5}+1}{4}"), f("15 & 22.5 deg", "\\tan 15^\\circ = 2 - \\sqrt{3},\\quad \\tan 22.5^\\circ = \\sqrt{2} - 1")],
          trap: "Swapping $\\sin 18^\\circ$ ($\\frac{\\sqrt{5}-1}{4}$) and $\\cos 36^\\circ$ ($\\frac{\\sqrt{5}+1}{4}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Exact Values", "PYQ"]
        }
      ),
      fc(
        "Super-Shortcuts: $(60^\\circ \\pm \\theta)$ Triads & Cosine Product",
        "Compound & Multiple Angle Identities",
        "Write the 3 triple-product $(60^\\circ \\pm \\theta)$ shortcuts and the doubling cosine product formula.",
        "1) **$\\sin\\theta\\sin(60^\\circ - \\theta)\\sin(60^\\circ + \\theta) = \\frac{1}{4}\\sin 3\\theta$**. 2) **$\\cos\\theta\\cos(60^\\circ - \\theta)\\cos(60^\\circ + \\theta) = \\frac{1}{4}\\cos 3\\theta$**. 3) **$\\tan\\theta\\tan(60^\\circ - \\theta)\\tan(60^\\circ + \\theta) = \\tan 3\\theta$** (**NO $\\frac{1}{4}$!**). **Doubling cosine product**: **$\\cos\\theta\\cos 2\\theta\\cos 4\\theta\\cdots\\cos(2^{n-1}\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$** ($\\theta \\ne k\\pi$).",
        [
          "Test $\\sin 20^\\circ\\sin 40^\\circ\\sin 80^\\circ$: set $\\theta = 20^\\circ \\implies \\frac{1}{4}\\sin 60^\\circ = \\frac{\\sqrt{3}}{8}$!",
          "Test $\\cos 20^\\circ\\cos 40^\\circ\\cos 80^\\circ$: $\\frac{1}{4}\\cos 60^\\circ = \\frac{1}{8}$ (matches doubling formula $\\frac{\\sin 160^\\circ}{8\\sin 20^\\circ} = \\frac{1}{8}$!).",
          "Note $\\cos\\frac{\\pi}{7}\\cos\\frac{2\\pi}{7}\\cos\\frac{3\\pi}{7} = \\frac{1}{8}$ (convert $\\cos\\frac{3\\pi}{7} = -\\cos\\frac{4\\pi}{7}$ and watch the sign carefully!)."
        ],
        {
          formulas: [f("60+-theta Triad", "\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta"), f("Doubling Cosine", "\\prod_{k=0}^{n-1}\\cos(2^k\\theta) = \\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}")],
          trap: "Putting $\\frac{1}{4}$ in front of $\\tan 3\\theta$ (the $1/4$ cancels between sine and cosine!), or using $\\frac{1}{2^n}$ without checking the sign when wrapping angles past $\\pi/2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "High-Yield"]
        }
      ),
      fc(
        "Conditional Identities ($A + B + C = \\pi$) & AP-Angle Sums",
        "Compound & Multiple Angle Identities",
        "List the 4 main triangle conditional identities ($A + B + C = \\pi$) and the closed-form AP-angle sine/cosine series.",
        "For **$A + B + C = \\pi$**: (1) **$\\tan A + \\tan B + \\tan C = \\tan A\\tan B\\tan C$**; (2) **$\\cot A\\cot B + \\cot B\\cot C + \\cot C\\cot A = 1$**; (3) **$\\tan\\frac{A}{2}\\tan\\frac{B}{2} + \\tan\\frac{B}{2}\\tan\\frac{C}{2} + \\tan\\frac{C}{2}\\tan\\frac{A}{2} = 1$**; (4) $\\sin 2A + \\sin 2B + \\sin 2C = 4\\sin A\\sin B\\sin C$. **AP-angle sum**: **$\\sum_{k=0}^{n-1}\\sin(a + kd) = \\frac{\\sin(nd/2)}{\\sin(d/2)}\\sin\\left(a + \\frac{(n-1)d}{2}\\right)$** (replace outer $\\sin$ with $\\cos$ for cosine sum!).",
        [
          "Check $\\sin A + \\sin B + \\sin C = 4\\cos\\frac{A}{2}\\cos\\frac{B}{2}\\cos\\frac{C}{2}$ and $\\cos A + \\cos B + \\cos C = 1 + 4\\sin\\frac{A}{2}\\sin\\frac{B}{2}\\sin\\frac{C}{2}$.",
          "Notice that if $A + B + C = \\pi/2$, the $\\tan$ and $\\cot$ identities swap: $\\sum \\tan A\\tan B = 1$ and $\\sum \\cot A = \\prod \\cot A$!",
          "For AP-angle sum, remember $a + \\frac{(n-1)d}{2}$ is simply the **average of first and last angles**!"
        ],
        {
          formulas: [f("AP Sine Sum", "\\sum_{k=0}^{n-1}\\sin(a+kd) = \\frac{\\sin(nd/2)}{\\sin(d/2)}\\sin\\left(\\frac{\\text{first}+\\text{last}}{2}\\right)"), f("tan Triangle", "\\sum \\tan A = \\tan A\\tan B\\tan C")],
          trap: "Using $\\sin(n\\cdot d/2)/\\sin(d/2)$ with the wrong $n$ — always count the exact **number of terms $n$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Series", "PYQ"]
        }
      ),
      fc(
        "Extreme Values & $\\sin^n x + \\cos^n x$ Bounds",
        "Compound & Multiple Angle Identities",
        "State the exact range of $a\\sin\\theta + b\\cos\\theta + c$, $\\sin^4 x + \\cos^4 x$, $\\sin^6 x + \\cos^6 x$, and triangle bounds.",
        "$a\\sin\\theta + b\\cos\\theta + c \\in **[c - \\sqrt{a^2 + b^2},\\; c + \\sqrt{a^2 + b^2}]**$. **$\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2 2x \\in [\\frac{1}{2},\\, 1]$**. **$\\sin^6 x + \\cos^6 x = 1 - \\frac{3}{4}\\sin^2 2x \\in [\\frac{1}{4},\\, 1]$**. In any $\\triangle ABC$: $\\cos A + \\cos B + \\cos C \\le \\frac{3}{2}$, $\\sin A + \\sin B + \\sin C \\le \\frac{3\\sqrt{3}}{2}$, $\\sin\\frac{A}{2}\\sin\\frac{B}{2}\\sin\\frac{C}{2} \\le \\frac{1}{8}$.",
        [
          "Whenever $\\sin(x + \\alpha)$ and $\\cos(x + \\beta)$ are combined, expand compound angles FIRST to merge into $A\\sin x + B\\cos x + C$!",
          "Note $\\sin^2 x + \\cos^4 x \\in [\\frac{3}{4},\\, 1]$ (complete the square in $\\cos^2 x$: $\\cos^4 x - \\cos^2 x + 1 = (\\cos^2 x - \\frac{1}{2})^2 + \\frac{3}{4}$!).",
          "Classic identity: $3(\\sin x - \\cos x)^4 + 6(\\sin x + \\cos x)^2 + 4(\\sin^6 x + \\cos^6 x) = 13$ (constant!)."
        ],
        {
          formulas: [f("sin4 + cos4", "\\sin^4 x + \\cos^4 x = 1 - \\frac{1}{2}\\sin^2 2x \\in \\left[\\frac{1}{2}, 1\\right]"), f("sin6 + cos6", "\\sin^6 x + \\cos^6 x = 1 - \\frac{3}{4}\\sin^2 2x \\in \\left[\\frac{1}{4}, 1\\right]")],
          trap: "Writing $\\sin^2 x + \\cos^4 x \\ge \\frac{1}{2}$ instead of **$\\frac{3}{4}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bounds", "PYQ"]
        }
      ),
      fc(
        "General Solutions of Trigonometric Equations",
        "Trigonometric Equations",
        "Write all standard general solution formulas for $\\sin, \\cos, \\tan$, squared equations, and $a\\cos\\theta + b\\sin\\theta = c$.",
        "$\\sin\\theta = \\sin\\alpha \\implies **\\theta = n\\pi + (-1)^n\\alpha**$. $\\cos\\theta = \\cos\\alpha \\implies **\\theta = 2n\\pi \\pm \\alpha**$. $\\tan\\theta = \\tan\\alpha \\implies **\\theta = n\\pi + \\alpha**$. **All squared forms** ($\\sin^2\\theta = \\sin^2\\alpha$, $\\cos^2\\theta = \\cos^2\\alpha$, $\\tan^2\\theta = \\tan^2\\alpha$) $\\implies **\\theta = n\\pi \\pm \\alpha**$! Equation $a\\cos\\theta + b\\sin\\theta = c$ has real solutions iff **$|c| \\le \\sqrt{a^2 + b^2}$**.",
        [
          "Special angles: $\\sin\\theta = 0 \\implies n\\pi$; $\\cos\\theta = 0 \\implies (2n+1)\\frac{\\pi}{2}$; $\\sin\\theta = 1 \\implies (4n+1)\\frac{\\pi}{2}$; $\\sin\\theta = -1 \\implies (4n-1)\\frac{\\pi}{2}$; $\\cos\\theta = 1 \\implies 2n\\pi$; $\\cos\\theta = -1 \\implies (2n+1)\\pi$.",
          "To count solutions in a given interval like $[0, 2\\pi]$, substitute $n = 0, \\pm 1, \\pm 2\\dots$ — or better, count intersections graphically!",
          "For extreme-bound equations like $\\sin x + \\sin y = 2$ or $\\cos x \\cdot \\cos 3x = 1$, solve by **equating every term to its max/min boundary**!"
        ],
        {
          formulas: [f("Standard Solutions", "\\sin\\theta=\\sin\\alpha: n\\pi+(-1)^n\\alpha;\\; \\cos\\theta=\\cos\\alpha: 2n\\pi\\pm\\alpha"), f("Squared Form", "\\sin^2\\theta=\\sin^2\\alpha \\implies \\theta = n\\pi \\pm \\alpha")],
          trap: "Writing $2n\\pi \\pm \\alpha$ for $\\sin^2\\theta = \\sin^2\\alpha$ (misses half the roots — correct period is **$n\\pi \\pm \\alpha$**)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equations", "High-Yield"]
        }
      ),
      fc(
        "Trigonometric Equation Traps: Lost & Extraneous Roots",
        "Trigonometric Equations",
        "List the 4 critical checks to never lose valid solutions or keep extraneous roots when solving trig equations.",
        "1) **Never cancel** a variable factor like $\\sin x$ or $\\cos x$ (factor & keep $\\sin x = 0$!). 2) **Domain check**: discard angles making $\\tan x, \\sec x$ ($\frac{\\pi}{2}$ odd multiples), $\\cot x, \\csc x$ ($n\\pi$), or denominators undefined! 3) **Squaring / multiplying** adds **extraneous roots** — always plug back into the **original** equation! 4) **Simultaneous pair** ($\\sin\\theta = p, \\cos\\theta = q$): find the single common $\\alpha \\in [0, 2\\pi)$, then $\\theta = 2n\\pi + \\alpha$!",
        [
          "Watch the $\\tan(ax) = \\tan(bx)$ trap: formula gives $(a - b)x = n\\pi$, so **check whether $\\cos(ax) = 0$ or $\\cos(bx) = 0$** at any resulting root!",
          "Watch the interval endpoints $[0, 2\\pi]$ (both $0$ and $2\\pi$ included!) vs $[0, 2\\pi)$ ($2\\pi$ excluded!).",
          "When converting $\\sin x + \\cos x = 1$ using $\\tan(x/2)$ Weierstrass substitution, ALWAYS check $x = (2n+1)\\pi$ separately (where $\\tan(x/2)$ is undefined!)."
        ],
        {
          formulas: [f("Simultaneous Pair", "\\sin\\theta = p,\\; \\cos\\theta = q \\implies \\theta = 2n\\pi + \\alpha")],
          trap: "Using the Weierstrass $\\tan(x/2)$ substitution without manually checking $x = \\pi$ (frequently a valid lost root like in $\\cos x = -1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equations", "Trap"]
        }
      ),
      fc(
        "Properties of Triangles: Sine, Cosine, Projection & Half-Angle",
        "Properties of Triangles",
        "Write the Sine Law, Cosine Law, Projection Law, Napier's Analogy, and Half-Angle formulas ($s = \\frac{a+b+c}{2}$).",
        "**Sine**: $\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$. **Cosine**: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$. **Projection**: $a = b\\cos C + c\\cos B$. **Napier**: $\\tan\\frac{B-C}{2} = \\frac{b-c}{b+c}\\cot\\frac{A}{2}$. **Half-angle**: $\\sin\\frac{A}{2} = \\sqrt{\\frac{(s-b)(s-c)}{bc}}$, $\\cos\\frac{A}{2} = \\sqrt{\\frac{s(s-a)}{bc}}$, $\\tan\\frac{A}{2} = \\sqrt{\\frac{(s-b)(s-c)}{s(s-a)}} = \\frac{\\Delta}{s(s-a)}$.",
        [
          "Whenever solving a triangle identity containing both sides and angles, convert **all sides to $2R\\sin A$** (homogeneous in $a, b, c$) or **all cosines to side ratios**!",
          "Triangle type test ($a \\le b \\le c$): acute if $a^2 + b^2 > c^2$, right if $=$, obtuse if $<$.",
          "Recall $\\Delta = \\frac{1}{2}bc\\sin A = \\sqrt{s(s-a)(s-b)(s-c)} = 2R^2\\sin A\\sin B\\sin C$."
        ],
        {
          formulas: [f("Sine & Cosine", "\\frac{a}{\\sin A} = 2R,\\quad \\cos A = \\frac{b^2+c^2-a^2}{2bc}"), f("Napier's Analogy", "\\tan\\frac{B-C}{2} = \\frac{b-c}{b+c}\\cot\\frac{A}{2}")],
          trap: "Writing $\\tan\\frac{A}{2}$ as $\\frac{s(s-a)}{\\Delta}$ (inverted!) or writing $\\frac{a}{\\sin A} = R$ instead of **$2R$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["SOT", "High-Yield"]
        }
      ),
      fc(
        "Triangle Radii ($R, r, r_1$), $m$-$n$ Theorem & Ambiguous Case",
        "Properties of Triangles",
        "Write the formulas for $R, r, r_1$, their key identities, the $m$-$n$ theorem, and the 4 ambiguous SSA cases.",
        "$R = \\frac{abc}{4\\Delta}$; **$r = \\frac{\\Delta}{s} = (s-a)\\tan\\frac{A}{2} = 4R\\sin\\frac{A}{2}\\sin\\frac{B}{2}\\sin\\frac{C}{2}$**; **$r_1 = \\frac{\\Delta}{s-a} = s\\tan\\frac{A}{2} = 4R\\sin\\frac{A}{2}\\cos\\frac{B}{2}\\cos\\frac{C}{2}$**. Identities: **$\\frac{1}{r_1} + \\frac{1}{r_2} + \\frac{1}{r_3} = \\frac{1}{r}$**, **$r r_1 r_2 r_3 = \\Delta^2$**, **$r_1 + r_2 + r_3 - r = 4R$**. **$m$-$n$ theorem** ($BD:DC = m:n, \\angle ADC = \\theta$): **$(m+n)\\cot\\theta = m\\cot\\alpha - n\\cot\\beta = n\\cot B - m\\cot C$**.",
        [
          "**Ambiguous SSA case** (given $a, b$ and acute $\\angle A$): $a < b\\sin A \\to 0$ triangles; $a = b\\sin A \\to 1$ right triangle; **$b\\sin A < a < b \\to 2$ triangles**; $a \\ge b \\to 1$ triangle!",
          "For an equilateral triangle of side $a$: $R = \\frac{a}{\\sqrt{3}}$, $r = \\frac{a}{2\\sqrt{3}}$, $r_1 = \\frac{\\sqrt{3}}{2}a$ (so $R : r : r_1 = 2 : 1 : 3$!).",
          "Length of median to side $a$: $m_a = \\frac{1}{2}\\sqrt{2b^2 + 2c^2 - a^2}$; angle bisector $l_A = \\frac{2bc}{b+c}\\cos\\frac{A}{2}$."
        ],
        {
          formulas: [f("Radii Identities", "\\frac{1}{r_1}+\\frac{1}{r_2}+\\frac{1}{r_3} = \\frac{1}{r},\\quad r_1+r_2+r_3-r = 4R"), f("m-n Theorem", "(m+n)\\cot\\theta = m\\cot\\alpha - n\\cot\\beta = n\\cot B - m\\cot C")],
          trap: "Writing $m\\cot B - n\\cot C$ instead of **$n\\cot B - m\\cot C$** in the $m$-$n$ theorem (note $B, C$ swap sides relative to $\\alpha, \\beta$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["SOT", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Identities, Golden Angles & Product Shortcuts",
        [
          "$\\sin(A+B)\\sin(A-B) = \\sin^2 A - \\sin^2 B$; $\\cos C - \\cos D = 2\\sin\\frac{C+D}{2}\\sin\\frac{D-C}{2}$; $\\sqrt{1 \\pm \\sin 2\\theta} = |\\sin\\theta \\pm \\cos\\theta|$.",
          "Golden angles: $\\sin 18^\\circ = \\frac{\\sqrt{5}-1}{4}$, $\\cos 36^\\circ = \\frac{\\sqrt{5}+1}{4}$, $\\tan 15^\\circ = 2 - \\sqrt{3}$, $\\tan 22.5^\\circ = \\sqrt{2} - 1$.",
          "Triads: $\\sin\\theta\\sin(60^\\circ-\\theta)\\sin(60^\\circ+\\theta) = \\frac{1}{4}\\sin 3\\theta$ (same for $\\cos$; **NO $1/4$ for $\\tan$**!). Doubling $\\cos$: $\\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}$.",
          "Bounds: $\\sin^4 x + \\cos^4 x \\in [\\frac{1}{2}, 1]$; $\\sin^6 x + \\cos^6 x \\in [\\frac{1}{4}, 1]$; $\\sin^2 x + \\cos^4 x \\in [\\frac{3}{4}, 1]$."
        ],
        {
          highYield: true,
          values: [v("sin 18 / cos 36", "(sqrt(5)-1)/4 / (sqrt(5)+1)/4"), v("tan(60-t)tan(t)tan(60+t)", "tan 3t (NO 1/4)")],
          formulas: [f("Doubling cos", "\\prod_{k=0}^{n-1}\\cos(2^k\\theta)=\\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}"), f("AP Sine Sum", "\\frac{\\sin(nd/2)}{\\sin(d/2)}\\sin\\left(\\frac{F+L}{2}\\right)")]
        }
      ),
      note(
        "Trig Equations & Properties of Triangles",
        [
          "General solutions: $\\sin \\to n\\pi + (-1)^n\\alpha$; $\\cos \\to 2n\\pi \\pm \\alpha$; $\\tan \\to n\\pi + \\alpha$; ALL squared $\\to n\\pi \\pm \\alpha$. Always check domain, avoid cancelling factors, and test squared roots.",
          "SOT: $\\frac{a}{\\sin A} = 2R$, $\\cos A = \\frac{b^2+c^2-a^2}{2bc}$, $\\tan\\frac{B-C}{2} = \\frac{b-c}{b+c}\\cot\\frac{A}{2}$.",
          "Radii: $R = \\frac{abc}{4\\Delta}$, $r = \\frac{\\Delta}{s}$, $r_1 = \\frac{\\Delta}{s-a}$; $\\sum\\frac{1}{r_i} = \\frac{1}{r}$, $r_1+r_2+r_3-r = 4R$, $rr_1r_2r_3 = \\Delta^2$.",
          "Ambiguous SSA ($A < 90^\\circ$): $b\\sin A < a < b$ yields **2 triangles**."
        ],
        {
          highYield: true,
          values: [v("Squared Solutions", "n pi +/- alpha"), v("Equilateral R : r : r1", "2 : 1 : 3")],
          formulas: [f("Radii Sum", "r_1+r_2+r_3-r = 4R"), f("m-n Theorem", "(m+n)\\cot\\theta = m\\cot\\alpha - n\\cot\\beta = n\\cot B - m\\cot C")]
        }
      )
    ],
    mindMap: [
      branch("Trig Identities", "Allied, C-D, multiple & shortcuts", [
        ["Core & C-D", "cos C - cos D flips; sqrt(1+-sin2x) = |sin+-cos|", "\\sin(A+B)\\sin(A-B)=\\sin^2A-\\sin^2B", true],
        ["Golden & Triads", "sin18=(sqrt5-1)/4; 60+-theta triads; doubling cos", "\\prod\\cos(2^k\\theta)=\\frac{\\sin(2^n\\theta)}{2^n\\sin\\theta}", true]
      ]),
      branch("Equations & Bounds", "General solutions & traps", [
        ["General Solutions", "sin/cos/tan; squared n pi +- alpha; check domain", "|c| \\le \\sqrt{a^2+b^2}", true],
        ["Series & Bounds", "AP-angle sum; sin^4+cos^4 in [1/2, 1]", "\\sin^6 x+\\cos^6 x\\in[1/4,1]", true]
      ]),
      branch("Properties of Triangles", "Sine, cosine, radii & m-n theorem", [
        ["Laws & Half-Angle", "a/sinA=2R; Napier; tan(A/2)=Delta/(s(s-a))", "\\frac{a}{\\sin A}=2R", true],
        ["Radii & m-n", "sum 1/r_i = 1/r; r1+r2+r3-r=4R; 2 SSA triangles", "r_1+r_2+r_3-r=4R", true]
      ])
    ]
  },

  {
    slug: "straight-lines",
    overview: "6 forms of line, angles & rotation, perpendicular distance/parallel gap/parallelogram area, foot & image shortcuts, acute/obtuse angle bisectors, family of lines, triangle centers & Euler line, pair of straight lines (homogeneous/general/homogenization), and coordinate transforms.",
    flashcards: [
      fc(
        "Distance, Polygon Area & Integer-Vertex Equilateral Trap",
        "Forms of Line & Angle Between Lines",
        "Write the section formula, shoelace polygon area formula, and explain why an equilateral triangle cannot have integer vertices.",
        "Section ($P$ divides $AB$ in $m:n$): $\\left(\\frac{mx_2 \\pm nx_1}{m \\pm n},\\; \\frac{my_2 \\pm ny_1}{m \\pm n}\\right)$. Shoelace area (vertices strictly in **cyclic order**): $A = \\frac{1}{2}\\left|\\sum_{i=1}^n (x_i y_{i+1} - x_{i+1} y_i)\\right|$. Collinearity: area $= 0$. An **equilateral triangle CANNOT have all integer vertices** because $\\frac{\\sqrt{3}}{4}a^2$ is irrational while the determinant gives a rational area!",
        [
          "Same theorem applies to a regular hexagon, NOT a square (squares easily have integer vertices!).",
          "Area of $\\triangle$ formed by lines $y = m_1 x + c_1, y = m_2 x + c_2, y = m_3 x + c_3$: $\\frac{1}{2}\\left|\\sum \\frac{(c_1 - c_2)^2}{m_1 - m_2}\\right|$.",
          "Always list quadrilateral/polygon vertices sequentially around the perimeter before applying Shoelace."
        ],
        {
          formulas: [f("Triangle Area", "\\Delta = \\frac{1}{2}\\left|x_1(y_2-y_3) + x_2(y_3-y_1) + x_3(y_1-y_2)\\right|")],
          trap: "Using non-cyclic vertex order in the Shoelace formula (produces crossed bow-tie area instead of the true polygon area!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Basics", "PYQ"]
        }
      ),
      fc(
        "6 Standard Forms of a Straight Line (Parametric Power!)",
        "Forms of Line & Angle Between Lines",
        "List all 6 forms of a line and state when the symmetric/parametric form beats slope-intercept.",
        "1) Slope-intercept: $y = mx + c$. 2) Point-slope: $y - y_1 = m(x - x_1)$. 3) Two-point. 4) Intercept: $\\frac{x}{a} + \\frac{y}{b} = 1$. 5) Normal: **$x\\cos\\alpha + y\\sin\\alpha = p$** ($p \\ge 0$, angle $\\alpha$ from $+x$ to outward normal). 6) **Parametric (Distance) form**: **$\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r$**, so $(x, y) = (x_1 + r\\cos\\theta,\\; y_1 + r\\sin\\theta)$!",
        [
          "Use parametric form whenever a line through $(x_1, y_1)$ at angle $\\theta$ intersects a line/circle/conic and the question asks for **distances $PA, PB$, or product $PA \\cdot PB$** (just plug into curve and apply Vieta to the quadratic in $r$!).",
          "In normal form, ALWAYS divide $ax + by + c = 0$ (rewritten with $-c > 0$) by $\\sqrt{a^2 + b^2}$ so the RHS $p$ is strictly non-negative!",
          "Watch vertical line $x = k$: slope $m$ is undefined (always check for missing vertical solutions in slope problems!)."
        ],
        {
          formulas: [f("Normal Form", "x\\cos\\alpha + y\\sin\\alpha = p\\;(p \\ge 0)"), f("Parametric Form", "\\frac{x - x_1}{\\cos\\theta} = \\frac{y - y_1}{\\sin\\theta} = r")],
          trap: "Leaving $p < 0$ in normal form or forgetting to check the vertical line ($m = \\infty$) when solving for two lines through a point!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Line Forms", "Core"]
        }
      ),
      fc(
        "Angle Between Lines & Rotating Lines Through a Point",
        "Forms of Line & Angle Between Lines",
        "Write the acute-angle formula, parallel/perpendicular conditions, and the equation of lines making angle $\\alpha$ with slope $m$.",
        "Acute angle: **$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$** (parallel: $m_1 = m_2$; perpendicular: $m_1 m_2 = -1$ or $a_1 a_2 + b_1 b_2 = 0$). Lines through $(x_1, y_1)$ making angle $\\alpha$ with slope $m$: **$y - y_1 = \\frac{m \\pm \\tan\\alpha}{1 \\mp m\\tan\\alpha}(x - x_1)$** (check if $1 \\mp m\\tan\\alpha = 0 \\implies$ vertical line **$x = x_1$**!).",
        [
          "Fast parallel/perp templates to $ax + by + c = 0$: parallel is $ax + by + k = 0$; perpendicular is $bx - ay + k = 0$.",
          "When asked for **two** lines making angle $\\alpha$ with a line and you only get ONE finite slope from the quadratic in $m$, the second line is strictly **vertical ($x = x_1$)**!",
          "Coincident lines: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$."
        ],
        {
          formulas: [f("Acute Angle", "\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|"), f("Inclined Lines", "m' = \\frac{m \\pm \\tan\\alpha}{1 \\mp m\\tan\\alpha}")],
          trap: "Losing the second vertical line ($x = x_1$) when the quadratic for slope $m'$ collapses to a linear equation (coeff of $m'^2$ becomes $0$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Angles", "Trap"]
        }
      ),
      fc(
        "Point Position, Distances & Parallelogram Area",
        "Distance of a Point & Family of Lines",
        "Write point-to-line distance, parallel-line gap, same/opposite-side test, and parallelogram area formula.",
        "Point $(x_1, y_1)$ to $ax + by + c = 0$: **$d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$**. Parallel lines ($ax+by+c_1=0, ax+by+c_2=0$): **$d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$** (match $a, b$ FIRST!). Same side iff $L(x_1,y_1) \\cdot L(x_2,y_2) > 0$. **Parallelogram area** ($y=m_1 x+c_1, c_2$ and $y=m_2 x+d_1, d_2$): **$A = \\left|\\frac{(c_1 - c_2)(d_1 - d_2)}{m_1 - m_2}\\right|$**.",
        [
          "General parallelogram area ($a_1 x+b_1 y+c_1, c_2$ and $a_2 x+b_2 y+d_1, d_2$): $A = \\left|\\frac{(c_1-c_2)(d_1-d_2)}{a_1 b_2 - a_2 b_1}\\right|$ (and if $p_1, p_2$ are perpendicular gaps with angle $\\theta$, $A = \\frac{p_1 p_2}{\\sin\\theta}$!).",
          "Rhombus check: $p_1 = p_2$; Rectangle check: $a_1 a_2 + b_1 b_2 = 0$; Square check: both!",
          "To test whether point $P$ and the origin lie on the same side of $L$: compare signs of $L(P)$ and constant $c = L(0, 0)$."
        ],
        {
          formulas: [f("Parallel Gap", "d = \\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}"), f("Parallelogram Area", "A = \\left|\\frac{(c_1-c_2)(d_1-d_2)}{m_1 - m_2}\\right|")],
          trap: "Applying $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$ to $3x + 4y + 5 = 0$ and $6x + 8y + 20 = 0$ without dividing the second equation by $2$ first!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Distance", "High-Yield"]
        }
      ),
      fc(
        "Foot of Perpendicular & Image of a Point",
        "Distance of a Point & Family of Lines",
        "Write the one-line ratio formulas for the foot of perpendicular and mirror image of $(x_1, y_1)$ in $ax + by + c = 0$.",
        "**Foot $(h, k)$**: **$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1 + by_1 + c}{a^2 + b^2}$**. **Image $(h, k)$**: **$\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -2\\frac{ax_1 + by_1 + c}{a^2 + b^2}$**!",
        [
          "Shortest optical path: to minimize $PA + PB$ for $P$ on line $L$ (with $A, B$ on the **same side** of $L$), reflect $A \\to A'$ across $L$ and take $P = L \\cap A'B$!",
          "To maximize $|PA - PB|$ for $P$ on line $L$ (with $A, B$ on **opposite sides**), reflect $A \\to A'$ across $L$ and intersect $A'B$ with $L$!",
          "Quick special images: across $y = x \\to (y_1, x_1)$; across $y = -x \\to (-y_1, -x_1)$; across $x$-axis $\\to (x_1, -y_1)$."
        ],
        {
          formulas: [f("Foot Formula", "\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -\\frac{ax_1+by_1+c}{a^2+b^2}"), f("Image Formula", "\\frac{h - x_1}{a} = \\frac{k - y_1}{b} = -2\\frac{ax_1+by_1+c}{a^2+b^2}")],
          trap: "Using factor $-1$ instead of **$-2$** for the image, or omitting the leading **minus sign**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Image & Foot", "High-Yield"]
        }
      ),
      fc(
        "Angle Bisectors: Acute, Obtuse & Origin-Containing",
        "Distance of a Point & Family of Lines",
        "Write the angle bisector equation of two lines and the exact rules to identify origin-containing, acute, and obtuse bisectors.",
        "$\\frac{a_1 x + b_1 y + c_1}{\\sqrt{a_1^2 + b_1^2}} = \\pm \\frac{a_2 x + b_2 y + c_2}{\\sqrt{a_2^2 + b_2^2}}$. **Step 1**: rewrite BOTH lines so **$c_1 > 0$ AND $c_2 > 0$**! **Step 2**: the **'$+$' sign** gives the bisector containing the **ORIGIN**! **Step 3**: evaluate **$a_1 a_2 + b_1 b_2$**: if **$> 0$**, '$+$' is **obtuse** and '$-$' is **acute**; if **$< 0$**, '$+$' is **acute** and '$-$' is **obtuse**!",
        [
          "Alternative foolproof check (zero memorization!): take any bisector $B$, find acute angle $\\theta$ between $B$ and $L_1$ — if **$|\\tan\\theta| < 1$** ($\\theta < 45^\\circ$), $B$ is the **acute** angle bisector!",
          "For bisector containing an arbitrary point $P(x_0, y_0)$: check signs of $L_1(P)$ and $L_2(P)$ — same signs take '$+$', opposite signs take '$-$'.",
          "The two angle bisectors are always **mutually perpendicular**!"
        ],
        {
          formulas: [f("Angle Bisectors", "\\frac{a_1x+b_1y+c_1}{\\sqrt{a_1^2+b_1^2}} = \\pm\\frac{a_2x+b_2y+c_2}{\\sqrt{a_2^2+b_2^2}}")],
          trap: "Evaluating $a_1 a_2 + b_1 b_2$ **before** making both constant terms $c_1, c_2 > 0$ (flips acute and obtuse completely!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bisectors", "Trap"]
        }
      ),
      fc(
        "Family of Lines, Fixed Point & Concurrency",
        "Distance of a Point & Family of Lines",
        "Write the family-of-lines equation, the fixed-point trick, and the determinant condition for 3 concurrent lines.",
        "Any line through the intersection of $L_1 = 0$ and $L_2 = 0$: **$L_1 + \\lambda L_2 = 0$** (covers every line through the point EXCEPT $L_2 = 0$ itself). **Concurrency**: 3 lines $a_i x + b_i y + c_i = 0$ meet at a point if **$\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0$** (and no two lines are parallel!).",
        [
          "Fixed-point trick: if variable parameters satisfy $2a - 3b + c = 0$, compare with $ax + by + c = 0$ to read off fixed point **$(2, -3)$** instantly!",
          "To find the line in $L_1 + \\lambda L_2 = 0$ farthest from an external point $P$, make the line **perpendicular to $PQ$** where $Q = L_1 \\cap L_2$!",
          "Note: if determinant $= 0$ AND slopes match, the lines can be parallel instead of concurrent."
        ],
        {
          formulas: [f("Family of Lines", "L_1 + \\lambda L_2 = 0"), f("Concurrency", "\\begin{vmatrix} a_1 & b_1 & c_1 \\\\ a_2 & b_2 & c_2 \\\\ a_3 & b_3 & c_3 \\end{vmatrix} = 0")],
          trap: "Assuming determinant $= 0$ always guarantees concurrency without checking for **parallel lines**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Family", "PYQ"]
        }
      ),
      fc(
        "Triangle Centers: Centroid ($G$), Incenter ($I$) & Excenters ($I_1$)",
        "Centers of a Triangle",
        "Write the exact coordinate formulas for Centroid $G$, Incenter $I$, and Excenter $I_1$ opposite vertex $A$.",
        "**Centroid $G$** (medians): $\\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3}\\right)$. **Incenter $I$** (internal angle bisectors; $a,b,c$ opposite side lengths!): **$\\left(\\frac{ax_1+bx_2+cx_3}{a+b+c},\\; \\frac{ay_1+by_2+cy_3}{a+b+c}\\right)$**. **Excenter $I_1$** (opposite $A$): **$\\left(\\frac{-ax_1+bx_2+cx_3}{-a+b+c},\\; \\frac{-ay_1+by_2+cy_3}{-a+b+c}\\right)$**.",
        [
          "Both $G$ and $I$ always lie **strictly inside** every triangle; $G$ divides every median from vertex to midpoint in **$2 : 1$**.",
          "Internal angle bisector of $\\angle A$ divides opposite side $BC$ in ratio **$AB : AC = c : b$** (i.e. $BD : DC = c : b$!).",
          "Remember $a = BC$, $b = CA$, $c = AB$ — NEVER mix up which side length multiplies $(x_1, y_1)$!"
        ],
        {
          formulas: [f("Incenter", "I = \\left(\\frac{ax_1+bx_2+cx_3}{a+b+c},\\; \\frac{ay_1+by_2+cy_3}{a+b+c}\\right)"), f("Excenter I1", "I_1 = \\left(\\frac{-ax_1+bx_2+cx_3}{-a+b+c},\\; \\frac{-ay_1+by_2+cy_3}{-a+b+c}\\right)")],
          trap: "Multiplying $(x_1, y_1)$ by an adjacent side length instead of the **opposite** side length $a = BC$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Centers", "Core"]
        }
      ),
      fc(
        "Orthocenter ($H$), Circumcenter ($O$) & Euler Line",
        "Centers of a Triangle",
        "State the Euler line ratio ($H, G, O$), right-triangle shortcuts, and the reflection property of the orthocenter.",
        "**Euler Line**: $H$ (orthocenter), $G$ (centroid), and $O$ (circumcenter) are always collinear, with **$G$ dividing $H O$ internally in ratio $2 : 1$** (**$HG : GO = 2 : 1 \\implies H = 3G - 2O$**!). **Right triangle**: **$O$** = midpoint of hypotenuse, **$H$** = right-angle vertex! **Equilateral**: $G = I = O = H$.",
        [
          "In an **obtuse** triangle, BOTH $O$ and $H$ lie **OUTSIDE** the triangle.",
          "Reflection shortcut: the **image of orthocenter $H$** across ANY side of $\\triangle ABC$ (and across any side's midpoint) lies strictly on the **circumcircle**!",
          "Vertex shortcut (great for JEE!): in $\\triangle ABC$, if the three sides are formed by $H, A, B, C$, note $A$ is the orthocenter of $\\triangle HBC$ (orthocentric system!)."
        ],
        {
          formulas: [f("Euler Line", "HG : GO = 2 : 1,\\quad \\vec{H} + 2\\vec{O} = 3\\vec{G}")],
          trap: "Swapping the ratio to $OG : GH = 2 : 1$ — remember $G$ is **closer to $O$** ($OG = \\frac{1}{2} HG$, i.e. **$HG : GO = 2 : 1$**)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Euler Line", "High-Yield"]
        }
      ),
      fc(
        "Homogeneous Pair of Straight Lines ($ax^2 + 2hxy + by^2 = 0$)",
        "Forms of Line & Angle Between Lines",
        "Write the slope sum/product, angle formula, perpendicular condition, and combined angle bisectors for $ax^2 + 2hxy + by^2 = 0$.",
        "Represents two lines through origin ($y = m_1 x, y = m_2 x$): **$m_1 + m_2 = -\\frac{2h}{b}$**, **$m_1 m_2 = \\frac{a}{b}$**. Real & distinct iff $h^2 > ab$ (coincident if $h^2 = ab$). Angle: **$\\tan\\theta = \\left|\\frac{2\\sqrt{h^2 - ab}}{a + b}\\right|$**. **Perpendicular iff $a + b = 0$**! Combined angle bisectors: **$\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}$**.",
        [
          "Check product of perpendiculars from $(x_1, y_1)$ onto $ax^2 + 2hxy + by^2 = 0$: $\\frac{|ax_1^2 + 2hx_1 y_1 + by_1^2|}{\\sqrt{(a - b)^2 + 4h^2}}$.",
          "Area of triangle formed by $ax^2 + 2hxy + by^2 = 0$ and line $lx + my + n = 0$: $\\frac{n^2\\sqrt{h^2 - ab}}{|am^2 - 2hlm + bl^2|}$.",
          "Notice the bisector pair always satisfies $\\text{coeff}(x^2) + \\text{coeff}(y^2) = 0$ (since they are perpendicular!)."
        ],
        {
          formulas: [f("Pair Angle", "\\tan\\theta = \\left|\\frac{2\\sqrt{h^2 - ab}}{a + b}\\right|"), f("Combined Bisectors", "\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}")],
          trap: "Reading $h$ as the full coefficient of $xy$ instead of **half** the coefficient of $xy$ ($2hxy$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Pair of Lines", "High-Yield"]
        }
      ),
      fc(
        "General 2nd-Degree Pair of Lines & Homogenization",
        "Distance of a Point & Family of Lines",
        "State the pair-of-lines condition $\\Delta = 0$, intersection shortcut, and the Homogenization method.",
        "$S(x,y) = ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a pair of lines iff **$\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$** (and $h^2 \\ge ab$ for real lines!). Point of intersection: solve **$\\frac{\\partial S}{\\partial x} = 0$** AND **$\\frac{\\partial S}{\\partial y} = 0$**! **Homogenization**: pair of lines joining origin to intersections of conic $S = 0$ and line $lx + my = n$ is obtained by multiplying linear terms by $\\frac{lx+my}{n}$ and constant $c$ by $\\left(\\frac{lx+my}{n}\\right)^2$!",
        [
          "Angle between the two lines equals the angle of its degree-2 part $ax^2 + 2hxy + by^2 = 0$ (perpendicular iff $a + b = 0$; parallel iff $h^2 = ab$ and $bg^2 = af^2$).",
          "Parallel-line gap: $d = 2\\sqrt{\\frac{g^2 - ac}{a(a + b)}} = 2\\sqrt{\\frac{f^2 - bc}{b(a + b)}}$.",
          "Classic JEE application: line $lx+my=n$ subtends **$90^\\circ$ at the origin** on conic $S = 0 \\iff$ after homogenizing, **coeff($x^2$) + coeff($y^2$) $= 0$**!"
        ],
        {
          formulas: [f("Pair Condition", "abc + 2fgh - af^2 - bg^2 - ch^2 = 0"), f("90 deg at Origin", "\\text{coeff}(x^2) + \\text{coeff}(y^2) = 0")],
          trap: "Using $h^2 = ab$ alone for parallel lines without checking $\\Delta = 0$ (equivalently $bg^2 = af^2$ and $g^2 \\ge ac$ for real distinct parallel lines!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Homogenization", "PYQ"]
        }
      ),
      fc(
        "Shifting of Origin & Rotation of Axes",
        "Forms of Line & Angle Between Lines",
        "Write the translation and rotation coordinate substitutions and the angle $\\theta$ that kills the $xy$ term.",
        "**Translation** to new origin $(h, k)$: **$x = X + h,\\; y = Y + k$**. **Counter-clockwise rotation** by $\\theta$: **$x = X\\cos\\theta - Y\\sin\\theta,\\; y = X\\sin\\theta + Y\\cos\\theta$**. To remove the $2hxy$ term from $ax^2 + 2hxy + by^2$: rotate axes by $\\theta$ where **$\\tan 2\\theta = \\frac{2h}{a - b}$** (if $a = b$, use $\\theta = \\frac{\\pi}{4}$!).",
        [
          "Rotation preserves **distances, angles, areas, $a + b$ (trace), and $h^2 - ab$ (determinant)**!",
          "Watch the sign difference when converting **old $\\to$ new** ($X = x\\cos\\theta + y\\sin\\theta, Y = -x\\sin\\theta + y\\cos\\theta$) vs **new $\\to$ old**.",
          "Shifting origin to the intersection point turns a general pair of lines into a pure homogeneous pair."
        ],
        {
          formulas: [f("Rotation Matrix", "x = X\\cos\\theta - Y\\sin\\theta,\\quad y = X\\sin\\theta + Y\\cos\\theta"), f("Kill xy Term", "\\tan 2\\theta = \\frac{2h}{a - b}")],
          trap: "Swapping signs in $x = X\\cos\\theta - Y\\sin\\theta$ or forgetting to divide by $2$ after solving $\\tan 2\\theta$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Transforms", "Formula"]
        }
      )
    ],
    notes: [
      note(
        "Line Forms, Distances, Foot/Image & Bisectors",
        [
          "Parametric form $\\frac{x-x_1}{\\cos\\theta} = \\frac{y-y_1}{\\sin\\theta} = r$ dominates chord/distance problems; normal form requires $p \\ge 0$.",
          "Parallel gap $\\frac{|c_1-c_2|}{\\sqrt{a^2+b^2}}$ (match $a,b$ first!); parallelogram area $\\left|\\frac{(c_1-c_2)(d_1-d_2)}{m_1-m_2}\\right|$.",
          "Foot ($-1$) vs Image ($-2$): $\\frac{h-x_1}{a} = \\frac{k-y_1}{b} = -k\\frac{ax_1+by_1+c}{a^2+b^2}$ ($k=1$ foot, $k=2$ image).",
          "Bisectors: make $c_1, c_2 > 0$ first $\\implies$ '$+$' contains origin; if $a_1a_2+b_1b_2 > 0$, '$+$' is obtuse and '$-$' is acute."
        ],
        {
          highYield: true,
          values: [v("Foot vs Image Factor", "-1 vs -2"), v("c1, c2 > 0 & a1a2+b1b2 > 0", "'+' is origin & obtuse")],
          formulas: [f("Foot / Image", "\\frac{h-x_1}{a}=\\frac{k-y_1}{b}=-2\\frac{ax_1+by_1+c}{a^2+b^2}"), f("Bisectors", "\\frac{L_1}{\\sqrt{a_1^2+b_1^2}}=\\pm\\frac{L_2}{\\sqrt{a_2^2+b_2^2}}")]
        }
      ),
      note(
        "Centers, Pair of Lines & Homogenization",
        [
          "Euler line: **$HG : GO = 2 : 1$** ($H = 3G - 2O$). Right $\\triangle$: $O$ = hypotenuse midpoint, $H$ = right-angle vertex. Image of $H$ across any side lies on circumcircle.",
          "Homogeneous $ax^2 + 2hxy + by^2 = 0$: perpendicular iff $a + b = 0$; bisectors $\\frac{x^2-y^2}{a-b} = \\frac{xy}{h}$.",
          "General pair: $\\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$; intersection via $\\partial S/\\partial x = \\partial S/\\partial y = 0$.",
          "Homogenization + $a' + b' = 0$ solves all '$90^\\circ$ subtended at origin' problems."
        ],
        {
          highYield: true,
          values: [v("Euler Line Ratio", "HG : GO = 2 : 1"), v("Perpendicular Pair", "a + b = 0")],
          formulas: [f("Bisector Pair", "\\frac{x^2 - y^2}{a - b} = \\frac{xy}{h}"), f("Kill xy Term", "\\tan 2\\theta = \\frac{2h}{a - b}")]
        }
      )
    ],
    mindMap: [
      branch("Line Forms & Distances", "Parametric, foot/image & bisectors", [
        ["Forms & Angles", "Normal (p>=0), Parametric (r); check vertical line", "\\frac{x-x_1}{\\cos\\theta}=\\frac{y-y_1}{\\sin\\theta}=r", true],
        ["Foot, Image & Bisectors", "Foot -1, image -2; make c1,c2>0 before bisector test", "\\frac{h-x_1}{a}=-2\\frac{L(P)}{a^2+b^2}", true]
      ]),
      branch("Centers & Family", "G, I, O, H & Euler line", [
        ["Centers & Euler", "Incenter uses opposite a,b,c; HG:GO = 2:1", "\\vec{H} + 2\\vec{O} = 3\\vec{G}", true],
        ["Family & Concurrency", "L1 + lambda L2 = 0; check parallel lines", "", true]
      ]),
      branch("Pair of Lines", "Homogeneous, general & homogenization", [
        ["Homogeneous Pair", "2hxy; perp a+b=0; bisectors (x^2-y^2)/(a-b)=xy/h", "\\tan\\theta=\\left|\\frac{2\\sqrt{h^2-ab}}{a+b}\\right|", true],
        ["Homogenization", "Subtends 90 deg at origin => coeff(x^2)+coeff(y^2)=0", "\\Delta = 0", true]
      ])
    ]
  },

  {
    slug: "circles",
    overview: "Standard/general/diametric/parametric equations, axis intercepts, point/line position, tangents (T=0, slope, parametric) & normals, tangent length/SS1=T^2/director circle, chord of contact & midpoint chord, common tangents, orthogonal circles, radical axis/center, and family of circles.",
    flashcards: [
      fc(
        "Standard, General, Diametric & Parametric Circle Forms",
        "Equation of Circle & Intercepts",
        "Write all 4 forms of a circle equation and the exact conditions for a general 2nd-degree equation to be a real circle.",
        "General: **$x^2 + y^2 + 2gx + 2fy + c = 0$**, center **$(-g, -f)$**, radius **$r = \\sqrt{g^2 + f^2 - c}$** (real circle iff $g^2 + f^2 > c$, point circle if $= c$). Needs **coeff($x^2$) = coeff($y^2$) $\\ne 0$** AND **coeff($xy$) $= 0$**! Diametric ($A, B$ endpoints): **$(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$**. Parametric: $(h + r\\cos\\theta,\\; k + r\\sin\\theta)$.",
        [
          "ALWAYS divide the equation so coefficients of $x^2$ and $y^2$ equal **$+1$** before reading $g, f, c$ (or computing $S_1$, tangent length, radical axis, or orthogonality!)!",
          "General circle passing through origin has $c = 0$.",
          "Note: a point $(x_1, y_1)$ lies inside/on/outside iff $S_1 < 0 / = 0 / > 0$; shortest distance to circle $= |PC - r|$, longest $= PC + r$."
        ],
        {
          formulas: [f("Center & Radius", "C = (-g, -f),\\quad r = \\sqrt{g^2 + f^2 - c}"), f("Diametric Form", "(x-x_1)(x-x_2) + (y-y_1)(y-y_2) = 0")],
          trap: "Reading $g, f, c$ directly from $2x^2 + 2y^2 + 4x - 8y + 1 = 0$ without dividing by $2$ first!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Circle"]
        }
      ),
      fc(
        "Intercepts Made on Axes & Touching-Axis Circles",
        "Equation of Circle & Intercepts",
        "Write the $x$- and $y$-intercept length formulas and the exact conditions for a circle to touch the $x$-axis, $y$-axis, or both.",
        "**$x$-intercept $= 2\\sqrt{g^2 - c}$** ($g^2 \\ge c$); **$y$-intercept $= 2\\sqrt{f^2 - c}$** ($f^2 \\ge c$). Touches **$x$-axis** $\\iff **g^2 = c**$ ($r = |k|$); touches **$y$-axis** $\\iff **f^2 = c**$ ($r = |h|$); touches **BOTH axes** $\\iff |h| = |k| = r$ (equation $(x \\mp r)^2 + (y \\mp r)^2 = r^2$, watch the quadrant!).",
        [
          "If $g^2 - c < 0$, the circle does NOT meet the $x$-axis at all (imaginary intercept).",
          "A circle passing through $(0, 0)$ making intercepts $a, b$ on axes has center $(a/2, b/2)$ and equation $x^2 + y^2 - ax - by = 0$.",
          "Remember: touching the $x$-axis sets $g^2 = c$ (NOT $f^2 = c$!), because at $y = 0$, $x^2 + 2gx + c = 0$ must have a double root!"
        ],
        {
          formulas: [f("Axis Intercepts", "L_x = 2\\sqrt{g^2 - c},\\quad L_y = 2\\sqrt{f^2 - c}"), f("Touching Conditions", "x\\text{-axis}: g^2 = c;\\quad y\\text{-axis}: f^2 = c")],
          trap: "Mixing up $g^2 = c$ (touches $x$-axis) with $f^2 = c$ (touches $y$-axis)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Intercepts", "High-Yield"]
        }
      ),
      fc(
        "Line-Circle Intersection, Chord Length & Power of Point",
        "Equation of Circle & Intercepts",
        "Give the condition for tangency/secancy of a line and circle, chord length, and the Power of a Point theorem.",
        "Let $p$ be perpendicular distance from center $C$ to line $L$: secant if $p < r$, **tangent iff $p = r$**, disjoint if $p > r$. **Chord length $= 2\\sqrt{r^2 - p^2}$**. **Power of point** (any secant $PAB$ through $P$): **$PA \\cdot PB = PT^2 = |S_1|$** (strictly constant, independent of line slope!).",
        [
          "For $y = mx + c$ to touch $x^2 + y^2 = r^2$: **$c = \\pm r\\sqrt{1 + m^2}$** (points of contact: $\\left(\\mp\\frac{mr}{\\sqrt{1+m^2}},\\; \\pm\\frac{r}{\\sqrt{1+m^2}}\\right)$).",
          "Minimum chord passing through an **interior** point $M(x_1, y_1)$ is the one **perpendicular to $CM$** (maximum chord is the diameter through $M$!).",
          "Note: for a line $y = mx + c$ cutting circle $(x-h)^2+(y-k)^2=r^2$, tangency is $c_{\\text{shifted}} = k - mh \\pm r\\sqrt{1 + m^2}$."
        ],
        {
          formulas: [f("Chord Length", "L_{\\text{chord}} = 2\\sqrt{r^2 - p^2}"), f("Power of Point", "PA \\cdot PB = PT^2 = S_1")],
          trap: "Using $c = \\pm r\\sqrt{1 + m^2}$ on a circle NOT centered at $(0, 0)$ without using $p = r$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Chord", "High-Yield"]
        }
      ),
      fc(
        "Tangents ($T = 0$, Slope, Parametric) & Normal",
        "Tangents, Normals & Chord of Contact",
        "Write all 3 forms of the tangent to a circle and the universal geometric property of every normal to a circle.",
        "1) Point form at $(x_1, y_1)$ on circle: **$T = 0$**: **$xx_1 + yy_1 + g(x + x_1) + f(y + y_1) + c = 0$**. 2) Slope form (for $x^2 + y^2 = r^2$): **$y = mx \\pm r\\sqrt{1 + m^2}$**. 3) Parametric form at $\\theta$: **$x\\cos\\theta + y\\sin\\theta = r$**. **Normal**: every normal to a circle passes directly through its **CENTER $(-g, -f)$**!",
        [
          "Intersection of tangents at $\\theta = \\alpha$ and $\\theta = \\beta$ on $x^2 + y^2 = r^2$: $\\left(\\frac{r\\cos\\frac{\\alpha+\\beta}{2}}{\\cos\\frac{\\alpha-\\beta}{2}},\\; \\frac{r\\sin\\frac{\\alpha+\\beta}{2}}{\\cos\\frac{\\alpha-\\beta}{2}}\\right)$.",
          "Replacing rule for $T = 0$ (works for ALL conics!): $x^2 \\to xx_1$, $y^2 \\to yy_1$, $2x \\to x + x_1$, $2y \\to y + y_1$, $2xy \\to xy_1 + x_1 y$.",
          "Remember: if you're given an *external* point $(x_1, y_1)$, $T = 0$ is the **chord of contact**, NOT a tangent!"
        ],
        {
          formulas: [f("T = 0 Rule", "xx_1 + yy_1 + g(x+x_1) + f(y+y_1) + c = 0"), f("Slope Tangent", "y = mx \\pm r\\sqrt{1 + m^2}")],
          trap: "Using $T = 0$ at an external point expecting a tangent line instead of the chord of contact!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tangents", "Core"]
        }
      ),
      fc(
        "Tangent Length, Pair of Tangents ($SS_1 = T^2$) & Director Circle",
        "Tangents, Normals & Chord of Contact",
        "Write tangent length $L$, pair of tangents, $\\triangle PAB$ area, tangent angle, and the director circle equation.",
        "From external $P(x_1, y_1)$: **Tangent length $L = \\sqrt{S_1}$** (unit $x^2, y^2$ coeffs!). **Pair of tangents**: **$SS_1 = T^2$**. **Angle between tangents**: $\\tan\\frac{\\theta}{2} = \\frac{r}{L}$. **Director circle** (locus of perpendicular tangents, $\\theta = 90^\\circ$): **$(x - h)^2 + (y - k)^2 = 2r^2$** (radius **$\\sqrt{2}\\,r$**!).",
        [
          "Circumcircle of $\\triangle PAB$ ($A, B$ tangent contact points, $C$ center): has **$PC$ as diameter**!",
          "Areas: quad $PACB = rL$; **$\\triangle PAB = \\frac{r L^3}{r^2 + L^2}$**; chord of contact length **$AB = \\frac{2rL}{\\sqrt{r^2 + L^2}}$**.",
          "Notice that the director circle of a circle is always concentric with radius $\\sqrt{2}$ times larger!"
        ],
        {
          formulas: [f("Pair & Length", "SS_1 = T^2,\\quad L = \\sqrt{S_1}"), f("Triangle PAB Area", "\\text{Area}(\\triangle PAB) = \\frac{r L^3}{r^2 + L^2}"), f("Director Circle", "(x-h)^2+(y-k)^2 = 2r^2")],
          trap: "Giving $2r$ instead of **$\\sqrt{2}\\,r$** for the radius of the director circle, or forgetting to set $x^2, y^2$ coeffs to $1$ in $L = \\sqrt{S_1}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tangents", "High-Yield"]
        }
      ),
      fc(
        "Chord of Contact ($T=0$), Midpoint Chord ($T=S_1$) & Polar",
        "Tangents, Normals & Chord of Contact",
        "Distinguish the meaning of $T = 0$ (3 point positions) vs $T = S_1$ and give the shortcut for locus of midpoint of chords.",
        "**$T = S_1$** gives the unique chord bisected at interior point **$M(x_1, y_1)$** (equivalently, perpendicular to $CM$!). **$T = 0$** means: tangent if $P$ is **on** circle; **chord of contact** if $P$ is **outside** circle; **polar** of pole $P$ if $P$ is anywhere ($P \\ne C$).",
        [
          "Inverse problem (pole of line $lx + my + n = 0$ w.r.t. $x^2 + y^2 = r^2$): compare $xx_1 + yy_1 - r^2 = 0$ with $lx + my + n = 0 \\implies (x_1, y_1) = \\left(-\\frac{lr^2}{n},\\; -\\frac{mr^2}{n}\\right)$!",
          "To find the locus of midpoint $(h, k)$ of chords passing through a fixed point $P$, write $T = S_1$ at $(h, k)$ and plug in $P$ (for chords subtending $90^\\circ$ at origin on $x^2+y^2=r^2$, midpoint lies on $x^2+y^2 = r^2/2$!).",
          "If polar of $P$ passes through $Q$, then polar of $Q$ passes through $P$ (**conjugate points**)."
        ],
        {
          formulas: [f("Midpoint Chord", "T = S_1"), f("Pole of Line", "\\left(-\\frac{lr^2}{n},\\; -\\frac{mr^2}{n}\\right)")],
          trap: "Writing $T = 0$ instead of **$T = S_1$** for a chord whose midpoint is $(x_1, y_1)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Chords", "PYQ"]
        }
      ),
      fc(
        "Relative Positions & Common Tangents of Two Circles",
        "Radical Axis & Orthogonal Circles",
        "List all 5 relative positions of two circles ($d = |C_1 C_2|$, $r_1 \\ge r_2$) with exact tangent counts, plus DCT & TCT lengths.",
        "1) $d > r_1 + r_2$: disjoint (**4**: 2 DCT + 2 TCT). 2) $d = r_1 + r_2$: externally touching (**3**: 2 DCT + 1 TCT). 3) $|r_1 - r_2| < d < r_1 + r_2$: intersecting (**2**: 2 DCT). 4) $d = |r_1 - r_2|$: internally touching (**1**: 1 DCT). 5) $d < |r_1 - r_2|$: one inside (**0**). **Lengths**: **$\\text{DCT} = \\sqrt{d^2 - (r_1 - r_2)^2}$**; **$\\text{TCT} = \\sqrt{d^2 - (r_1 + r_2)^2}$**!",
        [
          "Point where DCTs intersect line of centers divides $C_1 C_2$ **externally** in ratio **$r_1 : r_2$**; point where TCTs intersect divides $C_1 C_2$ **internally** in ratio **$r_1 : r_2$**!",
          "To find exact equations of common tangents quickly: find the external/internal section point $P$ first, then write line $y - y_P = m(x - x_P)$ and set distance from $C_1$ equal to $r_1$!",
          "Notice DCT is always longer than TCT (and exists whenever $d \\ge |r_1 - r_2|$)."
        ],
        {
          formulas: [f("DCT Length", "\\sqrt{d^2 - (r_1 - r_2)^2}"), f("TCT Length", "\\sqrt{d^2 - (r_1 + r_2)^2}")],
          trap: "Swapping $r_1 - r_2$ and $r_1 + r_2$ between DCT and TCT (remember the longer direct tangent subtracts the smaller square $(r_1 - r_2)^2$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Common Tangents", "High-Yield"]
        }
      ),
      fc(
        "Angle Between Circles & Orthogonal Condition",
        "Radical Axis & Orthogonal Circles",
        "Write the angle-of-intersection formula between two circles and both forms of the orthogonality condition ($90^\\circ$).",
        "Angle between intersecting circles: **$\\cos\\theta = \\left|\\frac{r_1^2 + r_2^2 - d^2}{2r_1 r_2}\\right|$**. **Orthogonal ($\\theta = 90^\\circ$)**: $d^2 = r_1^2 + r_2^2 \\iff **2g_1 g_2 + 2f_1 f_2 = c_1 + c_2**$ (with $x^2, y^2$ coeffs $= +1$ in both!).",
        [
          "Bisecting circumference condition: if $S_2$ bisects the circumference of $S_1$, the common chord **$S_1 - S_2 = 0$** passes through the **center $(-g_1, -f_1)$** of $S_1$!",
          "Equivalently, $2g_1(g_1 - g_2) + 2f_1(f_1 - f_2) = c_1 - c_2$ (remember this is NOT symmetric in $S_1, S_2$!).",
          "Note that orthogonal intersection implies the tangent to $S_1$ at the intersection passes through the **center of $S_2$**."
        ],
        {
          formulas: [f("Orthogonality", "2g_1 g_2 + 2f_1 f_2 = c_1 + c_2"), f("Intersection Angle", "\\cos\\theta = \\left|\\frac{r_1^2 + r_2^2 - d^2}{2r_1 r_2}\\right|")],
          trap: "Writing $g_1 g_2 + f_1 f_2 = c_1 + c_2$ (forgetting the factor of **$2$**!) or using $2g_1 g_2 + 2f_1 f_2 = -(c_1 + c_2)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Orthogonal", "High-Yield"]
        }
      ),
      fc(
        "Radical Axis & Radical Center",
        "Radical Axis & Orthogonal Circles",
        "Define the Radical Axis and Radical Center of circles, write their equations, and explain their link to orthogonal circles.",
        "**Radical Axis** (locus of equal tangent lengths to $S_1, S_2$): **$S_1 - S_2 = 0$** (ALWAYS set $x^2, y^2$ coeffs $= +1$ first!). Strictly **perpendicular to $C_1 C_2$**; equals common chord if intersecting, common tangent if touching, and bisects every common tangent segment! **Radical Center** (3 circles, non-collinear centers): intersection of $S_1 - S_2 = 0$, $S_2 - S_3 = 0$, $S_3 - S_1 = 0$.",
        [
          "A circle centered at the **radical center** with radius $=$ tangent length to any of the 3 circles cuts all 3 circles **ORTHOGONALLY**!",
          "For **concentric** circles, no radical axis exists; for 3 circles with **collinear centers**, radical axes are parallel (no finite radical center).",
          "Points on the radical axis lying *inside* intersecting circles do not have real tangents — only external points have equal real tangent lengths!"
        ],
        {
          formulas: [f("Radical Axis", "S_1 - S_2 = 0\\;(\\text{coeffs of }x^2, y^2 = 1)")],
          trap: "Subtracting $S_1 - S_2 = 0$ directly without first normalizing the leading coefficients of $x^2, y^2$ to $+1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radical Axis", "PYQ"]
        }
      ),
      fc(
        "Common Chord Length & Maximum Area",
        "Radical Axis & Orthogonal Circles",
        "How do you find the equation and length of the common chord of two intersecting circles?",
        "Equation: **$S_1 - S_2 = 0$** (same as radical axis, with leading $x^2, y^2$ coeffs $= 1$). Length: **$L = 2\\sqrt{r_1^2 - p_1^2}$**, where $p_1$ is the perpendicular distance from center $C_1$ to $S_1 - S_2 = 0$! (Equivalently, if orthogonal: **$L = \\frac{2r_1 r_2}{\\sqrt{r_1^2 + r_2^2}}$**!)",
        [
          "Maximum possible length of the common chord of two circles ($r_1 \\ge r_2$) is **$2r_2$** (when the common chord is a diameter of the smaller circle, i.e. $S_1$ bisects $S_2$'s circumference!).",
          "For orthogonal circles, $d = \\sqrt{r_1^2 + r_2^2}$, and the altitude to hypotenuse in right $\\triangle C_1 A C_2$ gives half-chord $= \\frac{r_1 r_2}{d}$!",
          "Always verify $d < r_1 + r_2$ and $d > |r_1 - r_2|$ to confirm the circles actually intersect in 2 distinct real points."
        ],
        {
          formulas: [f("Common Chord", "L = 2\\sqrt{r_1^2 - p_1^2}"), f("Orthogonal Chord", "L_{\\text{orth}} = \\frac{2r_1 r_2}{\\sqrt{r_1^2 + r_2^2}}")],
          trap: "Using $L = 2r_2$ as the common chord length just because two circles intersect — $2r_2$ occurs ONLY when $S_1$ passes through the ends of a diameter of $S_2$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Common Chord", "Formula"]
        }
      ),
      fc(
        "Family of Circles (All 5 Standard Templates)",
        "Equation of Circle & Intercepts",
        "Write the one-line family-of-circles template for: (1) two circles, (2) circle + line, (3) 2 points, (4) tangent at a point, (5) 3-line circumcircle.",
        "1) Through $S_1 \\cap S_2$: **$S_1 + \\lambda S_2 = 0$** ($\\lambda \\ne -1$). 2) Through $S \\cap L$: **$S + \\lambda L = 0$**. 3) Through $A(x_1,y_1), B(x_2,y_2)$: **$(x-x_1)(x-x_2) + (y-y_1)(y-y_2) + \\lambda L_{AB} = 0$**. 4) **Touching line $L = 0$ at $(x_1, y_1)$**: **$(x - x_1)^2 + (y - y_1)^2 + \\lambda L = 0$**! 5) Circumcircle of $L_1, L_2, L_3$: $L_1 L_2 + \\lambda L_2 L_3 + \\mu L_3 L_1 = 0$ (set coeff $x^2 =$ coeff $y^2$, coeff $xy = 0$).",
        [
          "Template #4 is the biggest time-saver in JEE Main coordinate geometry — avoids 3 simultaneous equations completely!",
          "For Template #1, to find the **smallest** circle passing through $S_1 \\cap S_2$, make the **common chord its diameter** (place its center on $S_1 - S_2 = 0$!).",
          "Similarly for Template #2, the smallest circle through $S \\cap L$ has center lying ON line $L = 0$."
        ],
        {
          formulas: [f("Touching Line at P", "(x-x_1)^2 + (y-y_1)^2 + \\lambda L = 0"), f("Through A, B", "(x-x_1)(x-x_2)+(y-y_1)(y-y_2)+\\lambda L_{AB} = 0")],
          trap: "Forgetting the restriction $\\lambda \\ne -1$ in $S_1 + \\lambda S_2 = 0$ ($\\lambda = -1$ degenerates into the straight-line radical axis!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Family of Circles", "High-Yield"]
        }
      ),
      fc(
        "Concyclic Intercepts & Reflection/Image Circle",
        "Equation of Circle & Intercepts",
        "State the one-line condition for two lines to cut coordinate axes in 4 concyclic points, and the image-circle shortcut.",
        "Lines $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ ($c_1, c_2 \\ne 0$) cut the $x$- and $y$-axes in **4 concyclic points** iff **$a_1 a_2 = b_1 b_2$**! Equation of that unique circle: **$(a_1 x + b_1 y + c_1)(a_2 x + b_2 y + c_2) - (a_1 b_2 + a_2 b_1)xy = 0$**! **Reflection of a circle** $(C, r)$ in line $L$: reflect center $C \\to C'$ and keep radius $r$ unchanged.",
        [
          "Derivation of concyclic condition: Power of origin gives $OA \\cdot OB = OC \\cdot OD \\implies \\frac{c_1 c_2}{a_1 a_2} = \\frac{c_1 c_2}{b_1 b_2} \\implies a_1 a_2 = b_1 b_2$!",
          "For non-origin concyclic check (angles in same segment or opposite angles sum to $180^\\circ$), plug the 4th point into the 3-point circle.",
          "Locus of centroid/circumcenter tricks: recall for a circle passing through origin with chords subtending $90^\\circ$ at origin, all such chords pass through a **fixed point**!"
        ],
        {
          formulas: [f("Concyclic Condition", "a_1 a_2 = b_1 b_2\\;(c_1 c_2 \\ne 0)"), f("Image Circle", "C \\to C',\\quad r \\text{ unchanged}")],
          trap: "Using $a_1 a_2 + b_1 b_2 = 0$ (perpendicularity!) instead of **$a_1 a_2 = b_1 b_2$** for concyclic axis intercepts!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concyclic", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Equations, Intercepts & Family of Circles",
        [
          "Normalize $x^2, y^2$ coeffs to **$+1$** first: $C=(-g,-f)$, $r=\\sqrt{g^2+f^2-c}$. Intercepts: $2\\sqrt{g^2-c}$ and $2\\sqrt{f^2-c}$. Touches $x$-axis iff $g^2=c$; $y$-axis iff $f^2=c$.",
          "Chord length $= 2\\sqrt{r^2-p^2}$; Power of point $PA\\cdot PB = PT^2 = S_1$.",
          "Touching line $L=0$ at $(x_1,y_1)$: **$(x-x_1)^2+(y-y_1)^2+\\lambda L=0$**. Concyclic axis intercepts ($L_1, L_2$): **$a_1 a_2 = b_1 b_2$**."
        ],
        {
          highYield: true,
          values: [v("Touches x / y Axis", "g^2 = c / f^2 = c"), v("Concyclic Lines", "a1 a2 = b1 b2")],
          formulas: [f("Touching Family", "(x-x_1)^2+(y-y_1)^2+\\lambda L=0"), f("Chord Length", "2\\sqrt{r^2 - p^2}")]
        }
      ),
      note(
        "Tangents, Common Tangents, Orthogonality & Radical Axis",
        [
          "Tangent ($T=0$ on circle; $y=mx\\pm r\\sqrt{1+m^2}$ for $x^2+y^2=r^2$); normal always passes through $(-g,-f)$. External $P$: $L=\\sqrt{S_1}$, pair $SS_1=T^2$, director radius $\\sqrt{2}r$.",
          "$T=S_1$ = chord with midpoint $(x_1, y_1)$; $T=0$ (external) = chord of contact.",
          "Common tangents: DCT $= \\sqrt{d^2-(r_1-r_2)^2}$ (external $r_1:r_2$); TCT $= \\sqrt{d^2-(r_1+r_2)^2}$ (internal $r_1:r_2$).",
          "Orthogonal: **$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$**. Radical axis: $S_1 - S_2 = 0$; circle at radical center with radius $L$ cuts all 3 orthogonally."
        ],
        {
          highYield: true,
          values: [v("Director Circle Radius", "sqrt(2) * r"), v("Area of Triangle PAB", "r L^3 / (r^2 + L^2)")],
          formulas: [f("Orthogonal", "2g_1 g_2 + 2f_1 f_2 = c_1 + c_2"), f("DCT / TCT", "\\sqrt{d^2 - (r_1 \\mp r_2)^2}")]
        }
      )
    ],
    mindMap: [
      branch("Equation & Family", "Forms, intercepts & touching family", [
        ["Forms & Intercepts", "g^2=c (x-axis); L_x = 2 sqrt(g^2-c)", "r = \\sqrt{g^2+f^2-c}", true],
        ["Family & Concyclic", "(x-x1)^2+(y-y1)^2+lambda L=0; a1 a2 = b1 b2", "a_1 a_2 = b_1 b_2", true]
      ]),
      branch("Tangents & Chords", "T=0, T=S1, SS1=T^2 & director", [
        ["Tangents & Director", "y=mx+-r sqrt(1+m^2); director R=sqrt(2)r", "SS_1 = T^2", true],
        ["Chords", "Midpoint T=S1; contact T=0; power PA*PB=S1", "L_{\\text{chord}} = 2\\sqrt{r^2-p^2}", true]
      ]),
      branch("Two-Circle Geometry", "Common tangents, orthogonality & radical axis", [
        ["Common Tangents", "4/3/2/1/0 cases; DCT vs TCT", "\\sqrt{d^2-(r_1\\mp r_2)^2}", true],
        ["Orthogonal & Radical", "2g1 g2 + 2f1 f2 = c1 + c2; S1 - S2 = 0", "2g_1 g_2 + 2f_1 f_2 = c_1 + c_2", true]
      ])
    ]
  }
];

export default PACK;