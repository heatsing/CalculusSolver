export type GuideSection = {
  anchor: string;
  heading: string;
  paragraphs: readonly string[];
  formula?: string;
};

export type GuideExample = {
  problem: string;
  steps: readonly string[];
  answer: string;
  check: string;
  figure?: { src: string; alt: string; caption: string };
};

export type Guide = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Calculus" | "Algebra" | "Linear Algebra";
  description: string;
  difficulty: "Beginner" | "Intermediate";
  reference: { title: string; href: string };
  updatedAt: string;
  calculator: { label: string; href: string };
  objectives: readonly string[];
  related: readonly string[];
  sections: readonly GuideSection[];
  example: GuideExample;
  mistakes: readonly string[];
};

export const guides: readonly Guide[] = [
  {
    slug: "derivative-rules",
    title: "Derivative Rules: Power, Product, Quotient, and Chain Rules",
    shortTitle: "Derivative rules",
    category: "Calculus",
    description: "Use the outermost operation to choose a derivative rule. Follow the product and chain rules through a single problem, then check the slope at a point.",
    difficulty: "Beginner",
    reference: { title: "Calculus Volume 1, §3.6 · The Chain Rule", href: "https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule" },
    updatedAt: "2026-12-06",
    calculator: { label: "Derivative Calculator", href: "/derivative-calculator" },
    related: ["understanding-limits", "gradients-and-multivariable-calculus"],
    objectives: ["Differentiate powers and sums", "Recognize product and quotient structures", "Apply the chain rule to composite functions"],
    sections: [
      { anchor: "section-2", heading: "Start with the power rule", paragraphs: ["For any real exponent n the power rule applies on x > 0. Integer powers also allow negative x wherever the original power is defined. Check a root or fractional power separately at a domain endpoint. Constants differentiate to zero, and sums can be differentiated term by term."], formula: "\\frac{d}{dx}x^n=nx^{n-1}" },
      { anchor: "section-3", heading: "Products and quotients need their own rules", paragraphs: ["Do not differentiate a product by multiplying the two derivatives. Keep one factor unchanged while differentiating the other, then reverse their roles.", "For a quotient, check that the denominator is nonzero at the evaluation point. Then square it and keep the subtraction in the order shown."], formula: "(uv)'=u'v+uv',\\qquad \\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}" },
      { anchor: "section-4", heading: "Use the chain rule for functions inside functions", paragraphs: ["Differentiate the outside function first, leave the inside unchanged, and multiply by the derivative of the inside. Work from the outside inward when several layers are nested."], formula: "\\frac{d}{dx}f(g(x))=f'(g(x))g'(x)" },
      { anchor: "section-1", heading: "Which rule comes first in a product of composite functions?", paragraphs: ["For x² sin(3x), the outermost operation is multiplication. Differentiate using the product rule to get 2x sin(3x) + x² · 3cos(3x). The factor 3 comes from the chain rule inside the second term. Reading the expression from the outside in tells you which rule to start with."] }
    ],
    example: {
      problem: "Find the slope of y = x(x + 1)³ at x = 1",
      steps: [
        "The final operation is multiplication. Keep the two factors separate: x and (x + 1)³.",
        "The product rule gives (x + 1)³ + 3x(x + 1)². The derivative of the inner expression x + 1 is 1.",
        "At x = 1 the first term is 8 and the second is 12. The tangent rises 20 units per unit increase in x at this point."
      ],
      answer: "y'(1)=8+12=20",
      check: "Expand first and you get x⁴ + 3x³ + 3x² + x. Its derivative at 1 is 4 + 9 + 6 + 1 = 20. This route also catches the missing 8 if you differentiated just the second factor."
    },
    mistakes: ["Multiplying u' and v' instead of using the product rule", "Forgetting the inner derivative in the chain rule", "Changing the order u'v−uv' in the quotient rule"]
  },
  {
    slug: "integration-basics",
    title: "Integration Basics: Antiderivatives and Definite Integrals",
    shortTitle: "Integration basics",
    category: "Calculus",
    description: "Read a definite integral as net change. Work out displacement and distance for a cart that reverses direction, and see when to split the interval.",
    difficulty: "Beginner",
    reference: { title: "Calculus Volume 1, §5.3 · The Fundamental Theorem of Calculus", href: "https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus" },
    updatedAt: "2026-12-06",
    calculator: { label: "Integral Calculator", href: "/integral-calculator" },
    related: ["derivative-rules", "graphing-functions"],
    objectives: ["Reverse the power rule", "Include the constant of integration", "Evaluate a definite integral with the Fundamental Theorem"],
    sections: [
      { anchor: "section-2", heading: "An indefinite integral is a family of functions", paragraphs: ["An antiderivative F satisfies F'(x)=f(x). Because every constant disappears when differentiated, an indefinite integral must include +C."], formula: "\\int f(x)\\,dx=F(x)+C" },
      { anchor: "section-3", heading: "Reverse the power rule", paragraphs: ["Increase the exponent by one and divide by the new exponent. For n = −1 the denominator in the power formula vanishes. On any interval excluding zero, an antiderivative of 1/x is ln|x|."], formula: "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C,\\quad n\\ne-1" },
      { anchor: "section-4", heading: "Definite integrals use endpoint values", paragraphs: ["For a continuous integrand on the closed interval, find an antiderivative and subtract its value at the lower endpoint from its value at the upper endpoint. The result is signed area: regions below the axis contribute negatively."], formula: "\\int_a^b f(x)\\,dx=F(b)-F(a)" },
      { anchor: "section-1", heading: "Where does a substitution change the endpoints?", paragraphs: ["For the integral of 2x cos(x²) from 0 to 2, let u = x². The differential is du = 2x dx. The old x bounds 0 and 2 become u bounds 0 and 4, so the answer is sin(4) in radians. Using 2 as the upper u bound would integrate over the wrong interval."] }
    ],
    example: {
      problem: "A cart reverses direction. How far does it travel?",
      steps: [
        "The cart has velocity v(t) = 2t − 2 metres per second for 0 ≤ t ≤ 3 seconds. It moves backward until t = 1 and forward afterward.",
        "An antiderivative is F(t) = t² − 2t. From 0 to 1 the change in position is F(1) − F(0) = −1 metre. From 1 to 3 it is F(3) − F(1) = 4 metres.",
        "Adding signed changes gives a displacement of 3 metres. Adding the lengths of the two legs gives a distance of 1 + 4 = 5 metres."
      ],
      answer: "\\Delta s=3\\,\\mathrm{m},\\qquad \\int_0^3 |v(t)|\\,dt=5\\,\\mathrm{m}",
      figure: {
        src: "/guides/cart-velocity.webp",
        alt: "Velocity rises from −2 m/s at time zero, crosses zero at one second and reaches 4 m/s at three seconds. The two shaded triangular regions have signed areas −1 m and +4 m.",
        caption: "The cart changes direction at t = 1 s. Each shaded area is a change in position measured in metres."
      },
      check: "Sketch velocity against time. The triangle below the axis has area 1 × 2 ÷ 2 = 1. The triangle above has area 2 × 4 ÷ 2 = 4. Their difference and their sum reproduce the two answers."
    },
    mistakes: ["Leaving out +C for an indefinite integral", "Using the power rule when n=−1", "Adding endpoint values instead of subtracting F(a) from F(b)"]
  },
  {
    slug: "understanding-limits",
    title: "Understanding Limits and Indeterminate Forms",
    shortTitle: "Understanding limits",
    category: "Calculus",
    description: "Decide when substitution works and when to examine nearby values. Evaluate a limit at a point where the function itself takes a different value.",
    difficulty: "Beginner",
    reference: { title: "Calculus Volume 1, §2.2 · The Limit of a Function", href: "https://openstax.org/books/calculus-volume-1/pages/2-2-the-limit-of-a-function" },
    updatedAt: "2026-12-06",
    calculator: { label: "Limit Calculator", href: "/limit-calculator" },
    related: ["simplifying-expressions", "derivative-rules"],
    objectives: ["Try direct substitution first", "Simplify 0/0 forms", "Distinguish one-sided and two-sided limits"],
    sections: [
      { anchor: "section-2", heading: "A limit describes nearby behavior", paragraphs: ["The value of a function at a point and its limit at that point are different ideas. A limit only asks what values the function approaches nearby."], formula: "\\lim_{x\\to a}f(x)=L" },
      { anchor: "section-3", heading: "Substitute before using a more advanced method", paragraphs: ["If the function is continuous at the target, direct substitution gives the limit. A separately assigned point value requires a check of the formula on either side. An expression such as 0/0 is indeterminate: it signals that the expression should be simplified, not that the limit is zero."], formula: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1)" },
      { anchor: "section-4", heading: "Both one-sided limits must agree", paragraphs: ["A two-sided limit exists only when the left-hand and right-hand limits exist and are equal. This matters near jumps, vertical asymptotes, and piecewise boundaries."], formula: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=L" },
      { anchor: "section-1", heading: "When does checking nearby values give a false impression?", paragraphs: ["The function sin(π/x) is zero at x = 1, 1/2, 1/3, and every 1/n for positive integers n. That pattern alone suggests zero. Along x = 2/(4n + 1), the same function equals 1. Both sequences approach zero, so the function has no limit there."] }
    ],
    example: {
      problem: "Can a function equal 7 where its limit is 4?",
      steps: [
        "Let f(x) = (x² − 4)/(x − 2) for x ≠ 2, and define f(2) = 7. The question asks what happens as x approaches 2.",
        "At every nearby input, factor x² − 4 as (x − 2)(x + 2). Since those inputs exclude 2, division by x − 2 leaves x + 2.",
        "The line approaches 4 from both sides. The separately assigned value 7 changes one point on the graph."
      ],
      answer: "\\lim_{x\\to2}f(x)=4,\\qquad f(2)=7",
      check: "For x ≠ 2, the error |f(x) − 4| equals |x − 2| exactly. Taking x within 0.001 of 2 puts the output within 0.001 of 4, however the single point is filled in."
    },
    mistakes: ["Treating 0/0 as the answer", "Canceling terms that are added rather than multiplied", "Ignoring different left-hand and right-hand behavior"]
  },
  {
    slug: "graphing-functions",
    title: "Graphing Functions: Intercepts, Shape, and Transformations",
    shortTitle: "Graphing functions",
    category: "Calculus",
    description: "Sketch a transformed graph by tracking its vertex, domain and intercepts. Use one known point to catch a reversed shift or a missing horizontal scale.",
    difficulty: "Beginner",
    reference: { title: "Precalculus 2e, §1.5 · Transformation of Functions", href: "https://openstax.org/books/precalculus-2e/pages/1-5-transformation-of-functions" },
    updatedAt: "2026-12-06",
    calculator: { label: "Graphing Calculator", href: "/graphing-calculator" },
    related: ["simplifying-expressions", "understanding-limits"],
    objectives: ["Find intercepts and domain restrictions", "Read transformations from a formula", "Check end behavior and symmetry"],
    sections: [
      { anchor: "section-2", heading: "Start with the domain and intercepts", paragraphs: ["Domain restrictions identify gaps and asymptotes. Set x=0 for the y-intercept and solve f(x)=0 for x-intercepts."], formula: "y=f(0),\\qquad f(x)=0" },
      { anchor: "section-3", heading: "Transform a familiar parent graph", paragraphs: ["In y=a f(b(x−h))+k, h and k shift the graph, a scales it vertically, and b changes the horizontal scale. Negative values can reflect the graph."], formula: "y=a f(b(x-h))+k" },
      { anchor: "section-4", heading: "Use behavior to check the sketch", paragraphs: ["Even functions are symmetric about the y-axis and odd functions are symmetric about the origin. Leading terms often reveal polynomial end behavior."], formula: "f(-x)=f(x)\\;\\text{(even)},\\qquad f(-x)=-f(x)\\;\\text{(odd)}" },
      { anchor: "section-1", heading: "How do you tell whether a graph crosses or touches the axis?", paragraphs: ["In y = (x − 1)²(x + 2), the squared factor keeps the same sign on either side of 1, so the curve touches the axis there. The factor x + 2 changes sign at −2, so the curve crosses at −2. Test nearby x-values to check the sketch."] }
    ],
    example: {
      problem: "Where does y = √(4 − 2x) meet each axis?",
      steps: [
        "The radicand must be nonnegative. Solving 4 − 2x ≥ 0 gives x ≤ 2, so (2, 0) is the right-hand endpoint and the x-intercept.",
        "At x = 0 the output is √4 = 2. Mark (0, 2), then sketch the upper branch rising to the left.",
        "To locate one more point without guessing, set y = 1. The radicand must equal 1, giving x = 3/2."
      ],
      answer: "x\\le2,\\quad (2,0),\\quad (0,2)",
      check: "Square the defining relation to get x = 2 − y²/2, keeping y ≥ 0. As y increases from 0 to 1 to 2, x decreases from 2 to 1.5 to 0. This also explains why the lower branch would be spurious."
    },
    mistakes: ["Reversing the direction of the horizontal shift", "Plotting before checking the domain", "Using too narrow a viewing window"]
  },
  {
    slug: "series-and-sequences",
    title: "Series and Sequences: Convergence Essentials",
    shortTitle: "Series and sequences",
    category: "Calculus",
    description: "Separate an individual term from a partial sum. Sum an alternating geometric series and find how many terms put its partial sum within a given tolerance.",
    difficulty: "Intermediate",
    reference: { title: "Calculus Volume 2, §5.2 · Infinite Series", href: "https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series" },
    updatedAt: "2026-12-06",
    calculator: { label: "Sum of Series Calculator", href: "/sum-of-series-calculator" },
    related: ["understanding-limits"],
    objectives: ["Separate sequence and series questions", "Sum a convergent geometric series", "Use the nth-term and p-series tests"],
    sections: [
      { anchor: "section-2", heading: "Sequences list terms; series add them", paragraphs: ["A sequence asks how aₙ behaves as n grows. A series asks whether the partial sums approach a finite value."], formula: "S_N=\\sum_{n=1}^{N}a_n" },
      { anchor: "section-3", heading: "Geometric series depend on the common ratio", paragraphs: ["An infinite geometric series converges only when |r|<1. Its sum is the first term divided by 1−r."], formula: "a+ar+ar^2+\\cdots=\\frac{a}{1-r}" },
      { anchor: "section-4", heading: "The term test is necessary, not sufficient", paragraphs: ["If aₙ does not approach zero, the series diverges. If aₙ approaches zero, another test is still required. For p-series, convergence occurs exactly when p>1."], formula: "\\sum_{n=1}^{\\infty}\\frac1{n^p}\\text{ converges iff }p>1" },
      { anchor: "section-1", heading: "Why must terms go to zero, and why is that insufficient?", paragraphs: ["A sum cannot settle if each new term keeps changing it by a fixed amount. Even when the terms shrink, the harmonic series 1 + 1/2 + 1/3 + … diverges. Group 1/3 + 1/4, then 1/5 through 1/8. Each new block contributes at least 1/2, however late you start."] }
    ],
    example: {
      problem: "How many terms of 3 − 1 + 1/3 − 1/9 + ⋯ give an error below 0.01?",
      steps: [
        "The first term is 3 and the common ratio is −1/3. The infinite sum exists because the magnitude of the ratio is below 1. Its value is 3/(1 + 1/3) = 9/4.",
        "After N terms the omitted tail starts with 3(−1/3)ᴺ and has the same ratio. Its magnitude is (9/4)(1/3)ᴺ.",
        "At N = 4 the error is 1/36, above 0.01. At N = 5 it is 1/108, below 0.01. The error decreases at each step, so five is the first count that works."
      ],
      answer: "S=\\frac94,\\qquad N_{\\min}=5",
      check: "Add the first five terms directly: 3 − 1 + 1/3 − 1/9 + 1/27 = 61/27. Subtract 9/4 to obtain 1/108, the predicted error."
    },
    mistakes: ["Assuming aₙ→0 guarantees convergence", "Using the finite geometric formula for an infinite sum", "Confusing the sequence aₙ with its partial sums"]
  },
  {
    slug: "gradients-and-multivariable-calculus",
    title: "Gradients and Multivariable Calculus",
    shortTitle: "Gradients and multivariable calculus",
    category: "Calculus",
    description: "Compute a gradient at a point and turn a direction into a unit vector. See how a nonzero gradient can still give a directional derivative of zero.",
    difficulty: "Intermediate",
    reference: { title: "Calculus Volume 3, §4.6 · Directional Derivatives and the Gradient", href: "https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient" },
    updatedAt: "2026-12-06",
    calculator: { label: "Gradient Calculator", href: "/gradient-calculator" },
    related: ["derivative-rules", "matrices-and-linear-algebra"],
    objectives: ["Hold other variables constant in a partial derivative", "Build a gradient vector", "Interpret gradient direction and magnitude"],
    sections: [
      { anchor: "section-2", heading: "Partial derivatives change one variable at a time", paragraphs: ["When differentiating with respect to x, treat y and z as constants. Repeat for each independent variable."], formula: "f_x=\\frac{\\partial f}{\\partial x},\\qquad f_y=\\frac{\\partial f}{\\partial y}" },
      { anchor: "section-3", heading: "The gradient collects all first partials", paragraphs: ["The gradient is a vector field. At a differentiable point with a nonzero gradient, the gradient points in the direction of greatest local increase."], formula: "\\nabla f=\\langle f_x,f_y\\rangle" },
      { anchor: "section-4", heading: "Directional derivatives use a unit direction", paragraphs: ["Project the gradient onto a unit vector u. The largest possible directional derivative is the gradient magnitude."], formula: "D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u" },
      { anchor: "section-1", heading: "What does a zero gradient tell you about a surface?", paragraphs: ["At the origin, f(x,y) = x² − y² has gradient (0, 0). Along the x-axis its values rise away from the origin. Along the y-axis they fall. This stationary point is a saddle, so a zero gradient alone does not establish a maximum or minimum."] }
    ],
    example: {
      problem: "Which direction keeps f(x,y) = x² + 2y² level to first order at (2, 1)?",
      steps: [
        "The partial derivatives are 2x and 4y. At (2, 1) the gradient is (4, 4).",
        "A direction tangent to the level curve must be perpendicular to (4, 4). The vector (1, −1) works. Divide by √2 to make its length 1.",
        "The dot product of (4, 4) with (1, −1)/√2 is zero. The opposite unit direction works too."
      ],
      answer: "\\mathbf u=\\pm\\frac{(1,-1)}{\\sqrt2},\\qquad D_{\\mathbf u}f=0",
      check: "Take a step (h, −h) from (2, 1). The value becomes (2 + h)² + 2(1 − h)² = 6 + 3h². The linear term vanishes, although a finite step still changes the value."
    },
    mistakes: ["Differentiating every variable at once", "Writing a scalar when a gradient vector is required", "Using a direction vector without normalizing it"]
  },
  {
    slug: "solving-equations",
    title: "Solving Linear, Quadratic, and Polynomial Equations",
    shortTitle: "Solving equations",
    category: "Algebra",
    description: "Choose a reversible algebraic step, use the discriminant and test candidates in the original equation. See exactly how squaring can introduce an extra root.",
    difficulty: "Beginner",
    reference: { title: "Intermediate Algebra 2e, §9.3 · The Quadratic Formula", href: "https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula" },
    updatedAt: "2026-12-06",
    calculator: { label: "Equation Solver", href: "/equation-solver" },
    related: ["factoring-polynomials", "simplifying-expressions"],
    objectives: ["Isolate a variable with equivalent operations", "Choose a quadratic method", "Check solutions in the original equation"],
    sections: [
      { anchor: "section-2", heading: "Keep an equation balanced", paragraphs: ["Apply the same reversible operation to both sides. In ax + b = c you can divide by a only when a ≠ 0. If a = 0, the equation becomes b = c, which holds either for every x or for none. Combine like terms before moving terms, and delay division when it would introduce fractions unnecessarily."], formula: "ax+b=c\\quad\\Rightarrow\\quad x=\\frac{c-b}{a}" },
      { anchor: "section-3", heading: "Put quadratics in standard form", paragraphs: ["Move every term to one side so the equation equals zero. Then factor, complete the square, or use the quadratic formula."], formula: "ax^2+bx+c=0" },
      { anchor: "section-4", heading: "The discriminant predicts the roots", paragraphs: ["For real coefficients and a ≠ 0, a positive discriminant gives two distinct real roots, zero gives a repeated real root, and a negative value gives a nonreal conjugate pair."], formula: "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}" },
      { anchor: "section-1", heading: "When can an algebraic step add a solution?", paragraphs: ["Squaring √(x + 2) = x gives x² − x − 2 = 0. Its two candidates are 2 and −1. Substitute each into the original: √4 = 2 works, but √1 is 1 and cannot equal −1. The original equation has only one solution."] }
    ],
    example: {
      problem: "Which solutions survive after squaring √(x + 5) = x − 1?",
      steps: [
        "The square root is nonnegative. Any solution needs x − 1 ≥ 0, so x ≥ 1. Squaring gives x + 5 = (x − 1)².",
        "Expand and collect terms: x² − 3x − 4 = 0. Factoring (x − 4)(x + 1) gives the candidates 4 and −1.",
        "At 4, √9 = 3 agrees with 4 − 1. At −1, √4 = 2 conflicts with −1 − 1 = −2."
      ],
      answer: "x=4",
      check: "On a graph the upward square-root branch and the line meet at (4, 3). The rejected point (−1, −2) lies on the reflected square-root branch introduced by squaring."
    },
    mistakes: ["Changing only one side of the equation", "Dividing by an expression that might be zero", "Failing to check extraneous solutions"]
  },
  {
    slug: "factoring-polynomials",
    title: "Factoring Polynomials Step by Step",
    shortTitle: "Factoring polynomials",
    category: "Algebra",
    description: "Choose between a common factor, a difference of squares and a trinomial. Factor a fourth-degree polynomial and check each coefficient by multiplying back.",
    difficulty: "Beginner",
    reference: { title: "Intermediate Algebra 2e, §6.2 · Factor Trinomials", href: "https://openstax.org/books/intermediate-algebra-2e/pages/6-2-factor-trinomials" },
    updatedAt: "2026-12-06",
    calculator: { label: "Factoring Calculator", href: "/factoring-calculator" },
    related: ["solving-equations", "graphing-functions"],
    objectives: ["Extract the greatest common factor", "Recognize a difference of squares", "Factor monic quadratic trinomials"],
    sections: [
      { anchor: "section-2", heading: "Always check for a common factor first", paragraphs: ["The greatest common factor includes both the numerical GCF and every variable power shared by all terms."], formula: "6x^3+9x^2=3x^2(2x+3)" },
      { anchor: "section-3", heading: "Learn the standard identities", paragraphs: ["A difference of squares factors into conjugates. Perfect-square trinomials come from squaring a binomial."], formula: "a^2-b^2=(a-b)(a+b)" },
      { anchor: "section-4", heading: "For x²+bx+c, search by product and sum", paragraphs: ["Find numbers m and n with mn=c and m+n=b. Then the factors are (x+m)(x+n)."], formula: "x^2+(m+n)x+mn=(x+m)(x+n)" },
      { anchor: "section-1", heading: "How can one known root reveal the other factors?", paragraphs: ["For p(x) = x³ − 4x, substitution gives p(2) = 0. By the factor theorem, x − 2 is a factor. Dividing by x − 2 leaves x² + 2x = x(x + 2), giving three factors in all. Multiplying them is a quick sign check."] }
    ],
    example: {
      problem: "Factor x⁴ − 5x² + 4 completely over the integers",
      steps: [
        "Only even powers occur. Write u = x² to turn the expression into u² − 5u + 4.",
        "The numbers −1 and −4 multiply to 4 and add to −5. Substitute back into (u − 1)(u − 4) to get (x² − 1)(x² − 4).",
        "Both factors are differences of squares. Split each into its two linear factors."
      ],
      answer: "(x-1)(x+1)(x-2)(x+2)",
      check: "Pair opposite signs again and multiply (x² − 1)(x² − 4). The middle terms are −x² and −4x², giving the required coefficient −5."
    },
    mistakes: ["Skipping the greatest common factor", "Forgetting that signs must match both the product and the sum", "Stopping before checking whether factors can be factored again"]
  },
  {
    slug: "simplifying-expressions",
    title: "Simplifying Algebraic Expressions",
    shortTitle: "Simplifying expressions",
    category: "Algebra",
    description: "Track the original domain when simplifying a rational expression. Compare candidate answers by checking both their values and their excluded inputs.",
    difficulty: "Beginner",
    reference: { title: "Intermediate Algebra 2e, §7.1 · Rational Expressions", href: "https://openstax.org/books/intermediate-algebra-2e/pages/7-1-multiply-and-divide-rational-expressions" },
    updatedAt: "2026-12-06",
    calculator: { label: "Simplify Calculator", href: "/simplify-calculator" },
    related: ["factoring-polynomials", "understanding-limits"],
    objectives: ["Identify like terms", "Use distribution and factoring", "Preserve domain restrictions when canceling"],
    sections: [
      { anchor: "section-2", heading: "Only like terms combine", paragraphs: ["Terms are like terms when their variable parts, including exponents, match exactly. Add or subtract only their coefficients."], formula: "3x+2x-4=5x-4" },
      { anchor: "section-3", heading: "Distribution removes grouped multiplication", paragraphs: ["Multiply every term inside the parentheses. A negative sign outside parentheses changes every sign inside."], formula: "a(b+c)=ab+ac" },
      { anchor: "section-4", heading: "Cancel factors, not terms", paragraphs: ["Factor a rational expression before canceling. Keep the restrictions from the original denominator even if a factor disappears from the simplified form."], formula: "\\frac{x^2-1}{x-1}=x+1,\\quad x\\ne1" },
      { anchor: "section-1", heading: "How do you preserve the domain when a factor disappears?", paragraphs: ["The expressions (x² + x)/x and x + 1 agree at every nonzero x. Before canceling x, write x ≠ 0 beside the original. Otherwise the simplified expression would quietly assign the value 1 at a point where division was undefined."] }
    ],
    example: {
      problem: "Simplify (x² − 9)/(x² − x − 6) and state its domain",
      steps: [
        "Factor the original denominator as (x − 3)(x + 2). Write down both exclusions immediately: x ≠ 3 and x ≠ −2.",
        "Factor the numerator as (x − 3)(x + 3). At every permitted input, divide numerator and denominator by x − 3.",
        "The reduced formula is (x + 3)/(x + 2). Its denominator still rules out −2, but you must carry the missing input 3 alongside the answer."
      ],
      answer: "\\frac{x+3}{x+2},\\qquad x\\notin\\{-2,3\\}",
      check: "At x = 0 both formulas give 3/2. At x = 3 the reduced formula alone gives 6/5 while the original denominator is zero. That second check explains why the restriction belongs in the answer."
    },
    mistakes: ["Combining terms with different exponents", "Distributing to only the first term", "Canceling across addition or losing denominator restrictions"]
  },
  {
    slug: "matrices-and-linear-algebra",
    title: "Matrices and Linear Algebra Basics",
    shortTitle: "Matrices and linear algebra",
    category: "Linear Algebra",
    description: "Choose a matrix operation from the dimensions. Apply two transformations in each order and verify the difference by tracking a single input vector.",
    difficulty: "Intermediate",
    reference: { title: "Precalculus 2e, §9.5 · Matrices and Matrix Operations", href: "https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations" },
    updatedAt: "2026-12-06",
    calculator: { label: "Matrix Calculator", href: "/matrix-calculator" },
    related: ["gradients-and-multivariable-calculus", "solving-equations"],
    objectives: ["Check matrix dimension compatibility", "Multiply rows by columns", "Interpret determinants and inverses"],
    sections: [
      { anchor: "section-2", heading: "Dimensions control valid operations", paragraphs: ["Matrices can be added only when their dimensions match. The product AB is defined when the number of columns of A equals the number of rows of B."], formula: "(m\\times n)(n\\times p)=m\\times p" },
      { anchor: "section-3", heading: "Matrix multiplication uses row-column dot products", paragraphs: ["Each output entry is the dot product of one row from the left matrix and one column from the right matrix. In general, AB is not equal to BA."], formula: "(AB)_{ij}=\\sum_k a_{ik}b_{kj}" },
      { anchor: "section-4", heading: "A nonzero determinant permits an inverse", paragraphs: ["A square matrix is invertible exactly when its determinant is nonzero. For a 2 × 2 matrix with rows (a, b) and (c, d), that determinant is ad − bc. Solving Ax=b can then be written as x=A⁻¹b."], formula: "A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}" },
      { anchor: "section-1", heading: "Why does the order of matrix multiplication matter?", paragraphs: ["Let A have rows [1,1] and [0,1], and B have rows [1,0] and [1,1]. The top-left entry of AB is 2, while the top-left entry of BA is 1. One differing entry proves AB and BA are different matrices, even though both products have the same dimensions."] }
    ],
    example: {
      problem: "Does shearing a vector and then stretching it give the same result in reverse?",
      steps: [
        "Let A send (x, y) to (x + y, y) and let B send (x, y) to (2x, y). Treat vectors as columns, so the rightmost matrix acts first.",
        "For AB, first stretch to (2x, y), then shear to (2x + y, y). For BA, first shear to (x + y, y), then stretch to (2x + 2y, y).",
        "The coefficient of y in the first output differs. Read the coefficients row by row to write down the two matrices."
      ],
      answer: "AB=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix},\\qquad BA=\\begin{pmatrix}2&2\\\\0&1\\end{pmatrix}",
      check: "Track the input (0, 1). AB sends it to (1, 1), and BA sends it to (2, 1). One input with different outputs is enough to establish that the matrices differ."
    },
    mistakes: ["Adding matrices with different dimensions", "Multiplying entries position by position", "Assuming every square matrix has an inverse"]
  }
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export const guideCategories = ["Calculus", "Algebra", "Linear Algebra"] as const;
