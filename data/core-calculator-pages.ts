import type { CalculatorDefinitionSource } from "@/data/calculator-page-types";

// Former route-level content now lives in this shared data source.
// Add or update a calculator here; the dynamic route, metadata, sitemap, schema, and internal links follow automatically.
export const coreCalculatorPages = {
  "algebra-solver": {
    metadata: { title: "Algebra Solver with Steps | Calculus Solver", description: "Solve an equation, expand brackets, or factor a polynomial. See how the goal changes the steps even when the starting expression looks the same.", path: "/algebra-solver", keywords: ["algebra solver", "equation solver", "factor polynomial", "simplify expressions", "step by step algebra", "free algebra help", "online algebra solver"] },
    page: {
      title: "Algebra Solver",
      description: "Solve an equation, expand brackets, or factor a polynomial. See how the goal changes the steps even when the starting expression looks the same.",
      path: "/algebra-solver",
      mode: "algebra",
      h1: "Algebra Solver",
      subtitle: "Solve an equation, expand brackets, or factor a polynomial. See how the goal changes the steps even when the starting expression looks the same.",
      definition: "An algebra solver works with expressions and equations. A request to expand, factor or solve tells it which form of the answer will be useful.",
      features: [
        "Expand a product or collect like terms.",
        "Factor a polynomial to expose its zeros.",
        "Solve for a variable and compare the two sides by substitution."
      ],
      takeaway: "Write down the goal before changing the expression. The factors of x² − 9 are x − 3 and x + 3. The equation x² − 9 = 0 has the two solutions 3 and −3.",
      exampleLatex: "2x + 5 = 17 \\Rightarrow x = 6",
      howItWorks: [
        { step: "Enter your problem", description: "Type an equation, expression, polynomial, or system." },
        { step: "Choose the method", description: "The solver identifies whether to solve, simplify, expand, or factor." },
        { step: "Review the solution", description: "See the answer, verification status, and each available algebra step." }
      ],
      faqs: [
        { question: "Should I factor this expression or solve it?", answer: "For x² − 9, factoring gives (x − 3)(x + 3). If the question says x² − 9 = 0, set each factor to zero. The solutions are 3 and −3." },
        { question: "How do I enter two linear equations on one line?", answer: "Separate them with and. For x + y = 7 and x − y = 1, adding the equations gives 2x = 8. Substitution then gives y = 3." },
        { question: "Can I divide both sides of an equation by x?", answer: "Only after checking x = 0. Dividing x² = 3x by x would lose the solution 0. Factoring x(x − 3) = 0 keeps both solutions." }
      ],
      relatedTools: [
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Quadratic Solver", href: "/quadratic-solver" },
        { label: "Factoring Calculator", href: "/factoring-calculator" },
        { label: "Simplify Calculator", href: "/simplify-calculator" }
      ]
    }
  },
  "average-calculator": {
    metadata: {
  title: "Average Calculator for the Arithmetic Mean | Calculus Solver",
  description: "Find the arithmetic mean of a list. Check the sum, count repeated values, and see how a missing observation changes the result.",
  path: "/average-calculator",
  keywords: [
    "average calculator",
    "mean calculator",
    "arithmetic mean",
    "average of numbers",
    "statistics calculator"
  ]
},
    page: {
      title: "Average Calculator",
      description: "Find the arithmetic mean of a list. Check the sum, count repeated values, and see how a missing observation changes the result.",
      path: "/average-calculator",
      mode: "average",
      h1: "Average Calculator",
      subtitle: "Find the arithmetic mean of a list. Check the sum, count repeated values, and see how a missing observation changes the result.",
      definition: "An average calculator gives the arithmetic mean, the amount each item would receive if the total were shared equally. A repeated observation gets counted every time it appears.",
      features: [
        "Enter a list of numbers separated by commas.",
        "Include negative values, decimals and zeros.",
        "Compare the mean before and after adding an unusually large value."
      ],
      takeaway: "Multiply the mean by the number of observations to recover the original total. A small difference can come from rounding, so keep the full value until the last step.",
      exampleLatex: "\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i",
      howItWorks: [
        { step: "Enter each observation", description: "Type 6, 8, 8, 10. Keep both eights because they represent separate observations." },
        { step: "Find the mean", description: "Select Calculate with steps. The four entries total 32, so their average is 8." },
        { step: "Check a missing value", description: "Compare the result with 6, 8, 8, 10, 0. Recording a fifth value of zero brings the mean down to 6.4." }
      ],
      faqs: [
        { question: "Should a zero count toward the average?", answer: "The average of 0, 6, and 9 is 15/3 = 5. A blank entry means no value was recorded. If the only recorded values are 6 and 9, their mean is 7.5." },
        { question: "How do I average negative and positive temperatures?", answer: "Add the signed readings, then divide by the count. For −4, 1 and 6 the sum is 3, so the average is 1 degree." },
        { question: "Can I average two class averages directly?", answer: "Only if they have equal weight. With 10 students averaging 80 and 30 averaging 90, divide 10 × 80 + 30 × 90 by 40 to get 87.5." },
        { question: "How do I find a missing score if I know the average?", answer: "Four scores averaging 12 must total 48. If three of them add to 35, the missing score is 13." },
        { question: "When is the median more informative than the mean?", answer: "For 2, 3, 4, 5 and 86, the mean is 20 but the middle observation is 4. The median better describes a typical entry in this list." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "derivative-calculator": {
    metadata: {
  title: "Derivative Calculator – Find Derivatives with Steps | Calculus Solver",
  description:
    "Find the derivative of a function with step-by-step differentiation. Check the chain rule, higher derivatives, and the slope at a point.",
  path: "/derivative-calculator",
  keywords: [
    "derivative calculator",
    "find derivative",
    "differentiation calculator",
    "step by step derivative",
    "differentiate with steps",
    "dy/dx calculator",
    "free math solver"
  ]
},
    page: {
      title: "Derivative Calculator",
      description: "Find the derivative of a function with step-by-step differentiation. Check the chain rule, higher derivatives, and the slope at a point.",
      path: "/derivative-calculator",
      mode: "derivative",
      h1: "Derivative Calculator with Steps",
      eyebrow: "Free derivative calculator",
      subtitle: "Find the derivative of a function with step-by-step differentiation. Check the chain rule, higher derivatives, and the slope at a point.",
      definition: "A derivative calculator finds a formula for the slope of a curve. For a position function, that formula gives velocity at any time in the domain.",
      features: [
        "Differentiate a polynomial term by term.",
        "Follow the two contributions from a product such as x² sin(x).",
        "Use the second derivative to see how the slope itself changes."
      ],
      takeaway: "Read the derivative as a rate. If position is in meters and time is in seconds, a slope of −3 means motion in the negative direction at 3 meters per second.",
      exampleLatex: "\\frac{d}{dx}(x^3 - 2x^2 + x) = 3x^2 - 4x + 1",
      howItWorks: [
        {
          step: "Enter your function",
          description: "Type any expression you want to differentiate."
        },
        {
          step: "Identify the operation",
          description: "The solver detects the function and the independent variable."
        },
        {
          step: "Get the derivative",
          description: "Receive the final answer plus a rule-by-rule explanation."
        }
      ],
      faqs: [
        { question: "Why does ln(3x) have the same derivative as ln(x)?", answer: "On x > 0, the chain rule gives 3/(3x) = 1/x. Another check is to write ln(3x) = ln(3) + ln(x). The term ln(3) is constant." },
        { question: "How do I find the slope of a tangent at x = 2?", answer: "Differentiate first. For x³ the slope formula is 3x², so at 2 the slope is 12. The height of the curve there is 8." },
        { question: "Why does the derivative of sin(3x) include a 3?", answer: "Cosine comes from differentiating sine. The argument 3x changes three times as fast as x, which contributes the factor 3." }
      ],
      relatedTools: [
        { label: "Integral Calculator", href: "/integral-calculator" },
        { label: "Definite Integral Calculator", href: "/definite-integral-calculator" },
        { label: "Limit Calculator", href: "/limit-calculator" }
      ],
      heroRelatedTools: [
        { label: "Integral Calculator", href: "/integral-calculator" },
        { label: "Definite Integral Calculator", href: "/definite-integral-calculator" },
        { label: "Limit Calculator", href: "/limit-calculator" },
        { label: "Calculus Calculator", href: "/calculus-calculator" }
      ]
    }
  },
  "equation-solver": {
    metadata: {
  title: "Equation Solver with Steps and Solution Checks | Calculus Solver",
  description:
    "Find the values that make both sides of an equation equal. Follow the algebra and test proposed solutions in the original equation.",
  path: "/equation-solver",
  keywords: [
    "equation solver",
    "solve for x",
    "algebra solver",
    "quadratic equation solver",
    "system of equations",
    "free math solver"
  ]
},
    page: {
      title: "Equation Solver",
      description: "Find the values that make both sides of an equation equal. Follow the algebra and test proposed solutions in the original equation.",
      path: "/equation-solver",
      mode: "equation",
      h1: "Equation Solver",
      subtitle: "Find the values that make both sides of an equation equal. Follow the algebra and test proposed solutions in the original equation.",
      definition: "An equation solver looks for values that make the two sides of an equality agree. A solution has to work in the original equation, including all of its restrictions.",
      features: [
        "Solve linear equations with unknowns on both sides.",
        "Identify multiple solutions of a polynomial equation.",
        "Test candidate values against the original expression."
      ],
      takeaway: "Check each candidate before rounding. For 3x = 2, the fraction 2/3 gives an exact match, while 0.67 gives 2.01.",
      exampleLatex: "x^2 - 5x + 6 = 0 \\Rightarrow x = 2 \\text{ or } x = 3",
      howItWorks: [
        { step: "Enter the equation", description: "Type an equation or system of equations." },
        { step: "Identify the strategy", description: "We choose factoring, quadratic formula, substitution, or elimination." },
        { step: "Verify solutions", description: "Each solution is checked against the original equation." }
      ],
      faqs: [
        { question: "What does it mean when the unknown cancels out?", answer: "For 2(x + 1) = 2x + 2, cancellation leaves 2 = 2, so every real x works. Change the right side to 2x + 3 and the remaining statement is false, so no x works." },
        { question: "What should I do with fractions on both sides of an equation?", answer: "List any excluded values first. Then multiply every term by a common denominator. For x/3 + 1/2 = 2, multiplying by 6 gives 2x + 3 = 12." },
        { question: "How do I solve an equation with brackets on both sides?", answer: "Distribute each factor across its entire bracket. For 2(x + 1) = 3(x − 1), expanding gives 2x + 2 = 3x − 3 and hence x = 5." }
      ],
      relatedTools: [
        { label: "Quadratic Solver", href: "/quadratic-solver" },
        { label: "Factoring Calculator", href: "/factoring-calculator" },
        { label: "Derivative Calculator", href: "/derivative-calculator" }
      ]
    }
  },
  "exponent-calculator": {
    metadata: {
  title: "Exponent Calculator for Powers and Negative Exponents | Calculus Solver",
  description: "Evaluate powers with negative or fractional exponents. Check how parentheses change the base and when a reciprocal is needed.",
  path: "/exponent-calculator",
  keywords: [
    "exponent calculator",
    "power calculator",
    "exponentiation",
    "negative exponents",
    "fractional exponents"
  ]
},
    page: {
      title: "Exponential Function Calculator",
      description: "Evaluate powers with negative or fractional exponents. Check how parentheses change the base and when a reciprocal is needed.",
      path: "/exponent-calculator",
      mode: "exponents",
      h1: "Exponent Calculator",
      subtitle: "Evaluate powers with negative or fractional exponents. Check how parentheses change the base and when a reciprocal is needed.",
      definition: "An exponent calculator evaluates a base raised to a power. A positive integer exponent counts repeated factors, and fractional or negative powers extend that pattern to roots and reciprocals.",
      features: [
        "Evaluate whole and fractional powers.",
        "Group a negative base in parentheses.",
        "Compare a power with the reciprocal obtained by negating its exponent."
      ],
      takeaway: "Identify the base before evaluating the power. If the base is a product or includes a minus sign, put the whole base in parentheses.",
      exampleLatex: "2^{10} = 1024",
      howItWorks: [
        { step: "Enter base and exponent", description: "Type an expression like 2^10 or use the xⁿ button." },
      { step: "Apply exponent rules", description: "We handle negative, zero, and fractional exponents correctly." },
      { step: "Get the result", description: "Receive the computed value with applicable exponent rules shown." }
      ],
      faqs: [
        { question: "What does a fractional exponent tell me to do?", answer: "For a positive base, the denominator gives the root and the numerator gives the power. For 27^(2/3), take the cube root to get 3, then square it to get 9." },
        { question: "Why does any nonzero number to the zero power equal one?", answer: "Divide a nonzero power by itself. The exponent rule gives a³/a³ = a⁰, while canceling identical factors gives 1." },
        { question: "What does a negative exponent mean for a fraction?", answer: "Take the reciprocal before applying the positive power. For example, (2/3)⁻² equals (3/2)², or 9/4." },
        { question: "When can I add exponents together?", answer: "When multiplying powers with the same base, add their exponents. For 2³ × 2⁴ this gives 2⁷. Addition of the two powers gives 24 instead." },
        { question: "How do I enter a power of a power?", answer: "Enter (2^3)^2 to square the entire first result. This gives 8² = 64, the same as 2 raised to 3 × 2." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "factoring-calculator": {
    metadata: {
  title: "Polynomial Factoring Calculator with Steps | Calculus Solver",
  description:
    "Factor a polynomial, starting with the greatest common factor. Check a proposed factorization by multiplying the factors back together.",
  path: "/factoring-calculator",
  keywords: [
    "factoring calculator",
    "factor polynomial",
    "factor quadratic",
    "GCF calculator",
    "factor by grouping",
    "free math solver"
  ]
},
    page: {
      title: "Factoring Calculator",
      description: "Factor a polynomial, starting with the greatest common factor. Check a proposed factorization by multiplying the factors back together.",
      path: "/factoring-calculator",
      mode: "factoring",
      h1: "Factoring Calculator",
      subtitle: "Factor a polynomial, starting with the greatest common factor. Check a proposed factorization by multiplying the factors back together.",
      definition: "A factoring calculator rewrites a sum of polynomial terms as a product. This makes shared factors and potential zeros easier to see.",
      features: [
        "Extract a common number or variable.",
        "Recognize a difference of squares or a quadratic trinomial.",
        "Check signs by expanding the product."
      ],
      takeaway: "Multiply the factors once before using them. In (x + 2)(x − 5), the cross terms combine to −3x, so a middle coefficient of +3 would signal a sign error.",
      exampleLatex: "x^2 - 5x + 6 = (x - 2)(x - 3)",
      howItWorks: [
        { step: "Enter the expression", description: "Type the polynomial you want to factor." },
        { step: "Identify the method", description: "We detect GCF, grouping, or special-product patterns." },
        { step: "Verify by expanding", description: "The result is checked by expanding back to the original expression." }
      ],
      faqs: [
        { question: "How do I factor a quadratic with a negative constant?", answer: "For x² + x − 12, find two integers with product −12 and sum 1. The pair 4 and −3 gives (x + 4)(x − 3)." },
        { question: "Is x² + 9 a difference of squares?", answer: "No. For real x the expression is at least 9, so it has no real linear factors. Over the complex numbers the factors are x + 3i and x − 3i." },
        { question: "How does factoring by grouping work with four terms?", answer: "For ax + ay + bx + by, factor each pair to obtain a(x + y) + b(x + y). Pulling out the shared bracket gives (a + b)(x + y)." }
      ],
      relatedTools: [
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Quadratic Solver", href: "/quadratic-solver" },
        { label: "Derivative Calculator", href: "/derivative-calculator" }
      ]
    }
  },
  "fraction-calculator": {
    metadata: {
  title: "Fraction Calculator for Adding, Dividing and Simplifying | Calculus Solver",
  description: "Calculate with fractions and reduce the result. Work through common denominators, reciprocals, and a quick numerical check.",
  path: "/fraction-calculator",
  keywords: [
    "fraction calculator",
    "add fractions",
    "subtract fractions",
    "multiply fractions",
    "divide fractions"
  ]
},
    page: {
      title: "Fraction Calculator",
      description: "Calculate with fractions and reduce the result. Work through common denominators, reciprocals, and a quick numerical check.",
      path: "/fraction-calculator",
      mode: "fractions",
      h1: "Fraction Calculator",
      subtitle: "Calculate with fractions and reduce the result. Work through common denominators, reciprocals, and a quick numerical check.",
      definition: "A fraction calculator works with ratios of whole numbers. It lets you add portions in different units, multiply a quantity by a fraction, or compare a quotient with its reduced form.",
      features: [
        "Combine fractions with addition, subtraction, multiplication or division.",
        "Group a whole numerator or denominator in parentheses.",
        "Read the result in lowest terms when a common factor cancels."
      ],
      takeaway: "Estimate the size before reducing. Half of three quarters has to be smaller than either starting fraction, which makes 3/8 a sensible result.",
      exampleLatex: "\\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}",
      howItWorks: [
        { step: "Enter fractions", description: "Type your fractions using / notation, e.g. 1/2 + 1/3." },
      { step: "Find common denominators", description: "For add/subtract, we compute the LCD and convert." },
      { step: "Simplify the result", description: "The answer is reduced to lowest terms automatically." }
      ],
      faqs: [
        { question: "When should I turn the second fraction upside down?", answer: "Use its reciprocal when dividing by a nonzero fraction. For 3/4 ÷ 2/5, multiply 3/4 by 5/2 to get 15/8. Multiplying that result by 2/5 returns 3/4." },
        { question: "How do I add fractions with different denominators?", answer: "For 1/4 + 1/6, use twelfths. Three twelfths plus two twelfths makes 5/12." },
        { question: "How do I type a mixed number such as 2½?", answer: "Write (2 + 1/2) or use the improper fraction 5/2. Parentheses keep the whole mixed number together in a longer expression." },
        { question: "Can a minus sign go in the denominator?", answer: "Yes. A negative sign in either position changes the sign of the quotient. For clarity, write 3/(-5) or −3/5." },
        { question: "Why can I cancel before multiplying fractions?", answer: "In (3/8) × (4/9), 4 and 8 share a factor of 4 and 3 and 9 share a factor of 3. Canceling these factors leaves 1/6." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "gradient-calculator": {
    metadata: {
  title: "Gradient Calculator for Partial Derivatives | Calculus Solver",
  description: "Find the vector of partial derivatives and evaluate it at a point. See how the component order and direction affect the interpretation.",
  path: "/gradient-calculator",
  keywords: [
    "gradient calculator",
    "vector calculus",
    "partial derivatives",
    "gradient of function",
    "multivariable calculus"
  ]
},
    page: {
      title: "Gradient Calculator",
      description: "Find the vector of partial derivatives and evaluate it at a point. See how the component order and direction affect the interpretation.",
      path: "/gradient-calculator",
      mode: "gradient",
      h1: "Gradient Calculator",
      subtitle: "Find the vector of partial derivatives and evaluate it at a point. See how the component order and direction affect the interpretation.",
      definition: "A gradient calculator collects the partial derivatives of a scalar function into a vector. Each component measures the change along one coordinate direction.",
      features: [
        "Calculate a partial derivative for each variable.",
        "Keep the components in the order of the corresponding variables.",
        "Use the vector to compare changes along different axes."
      ],
      takeaway: "Label the coordinates before using the result. For f = xy, the x component is y and the y component is x. At (2, 5) the gradient in x, y order is (5, 2).",
      exampleLatex: "\\nabla f = \\left(\\frac{\\partial f}{\\partial x},\\ \\frac{\\partial f}{\\partial y}\\right)",
      howItWorks: [
        { step: "Enter the function", description: "Type f(x, y) or f(x, y, z) using standard notation." },
      { step: "Compute partials", description: "We differentiate with respect to each variable in turn." },
      { step: "Form the gradient", description: "The partial derivatives combine into the gradient vector." }
      ],
      faqs: [
        { question: "How do I turn a gradient into a directional derivative?", answer: "At a given point, take the dot product of the gradient with a unit direction vector. A gradient of (3, 4) gives a rate of 3 along (1, 0) and a rate of 5 along (3/5, 4/5)." },
        { question: "Why is y treated as a constant when differentiating xy with respect to x?", answer: "A partial derivative varies one coordinate at a time. Along a line with y fixed at 5, the expression becomes 5x, so the x slope is 5." },
        { question: "Does a longer gradient mean a steeper surface?", answer: "With the same coordinate scales, yes. Its length is the greatest rate of increase per unit distance at that point." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "graphing-calculator": {
    metadata: {
  title: "Function Graphing Calculator for Curves and Intercepts | Calculus Solver",
  description:
    "Plot a function and inspect its intercepts, turning points, and domain. Check apparent gaps against the original formula.",
  path: "/graphing-calculator",
  keywords: [
    "graphing calculator",
    "online graphing calculator",
    "function grapher",
    "plot a function"
  ]
},
    page: {
      title: "Graphing Calculator",
      description: "Plot a function and inspect its intercepts, turning points, and domain. Check apparent gaps against the original formula.",
      path: "/graphing-calculator",
      mode: "graph",
      h1: "Graphing Calculator",
      subtitle: "Plot a function and inspect its intercepts, turning points, and domain. Check apparent gaps against the original formula.",
      definition: "A graphing calculator samples a function at many inputs and plots the resulting coordinates. The graph helps you decide which features of the formula deserve a closer look.",
      features: [
        "Plot curves from algebraic expressions.",
        "Inspect a turning point or zoom in near an intercept.",
        "Compare a predicted vertex with the plotted curve."
      ],
      takeaway: "Treat a crossing on the screen as an estimate. Substitute the proposed x-value into the formula to see whether the output is exactly zero.",
      exampleLatex: "y = x^2 - 4x + 3",
      howItWorks: [
        { step: "Enter a function", description: "Type a function such as y = x^2 - 4x + 3." },
        { step: "Create the graph", description: "Ask the calculator to graph or plot the expression." },
        { step: "Explore the curve", description: "Inspect the interactive graph and the accompanying analysis." }
      ],
      faqs: [
        { question: "Can a plotted line hide a missing point?", answer: "Yes. The graph of (x² − 4)/(x − 2) follows y = x + 2 except at x = 2. A plot drawn from sampled points may look continuous. The original denominator rules out (2, 4)." },
        { question: "How do I find the y-intercept from an equation?", answer: "Set x to zero if zero is in the domain. For y = x² − 4x + 3 the result is 3, so the curve meets the y-axis at (0, 3)." },
        { question: "Why does my parabola never touch the x-axis?", answer: "Rewrite it in vertex form. For y = (x − 2)² + 1 the lowest possible output is 1. Zooming out cannot reveal a real zero." }
      ],
      relatedTools: [
        { label: "Calculus Calculator", href: "/calculus-calculator" },
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Algebra Calculator", href: "/algebra-solver" }
      ]
    }
  },
  "integral-calculator": {
    metadata: {
  title: "Integral Calculator for Antiderivatives with Steps | Calculus Solver",
  description:
    "Find an antiderivative, choose a method, and check the answer by differentiation. Enter bounds when the question asks for a definite integral.",
  path: "/integral-calculator",
  keywords: [
    "integral calculator",
    "integration calculator",
    "find integral",
    "antiderivative calculator",
    "step by step integral",
    "free math solver"
  ]
},
    page: {
      title: "Integral Calculator",
      description: "Find an antiderivative, choose a method, and check the answer by differentiation. Enter bounds when the question asks for a definite integral.",
      path: "/integral-calculator",
      mode: "integral",
      h1: "Integral Calculator",
      subtitle: "Find an antiderivative, choose a method, and check the answer by differentiation. Enter bounds when the question asks for a definite integral.",
      definition: "An integral calculator finds a function with a given derivative. Include two endpoints and the same operation gives the net change between them.",
      features: [
        "Find an antiderivative for a polynomial or trigonometric expression.",
        "Enter bounds with the function to get a definite value.",
        "Trace the terms in a product through integration by parts."
      ],
      takeaway: "A quick check is to differentiate the result. If the integrand was 2x cos(x²), the derivative of sin(x²) brings back both the cosine and the factor 2x.",
      exampleLatex: "\\int (2x + \\cos x) \\, dx = x^2 + \\sin x + C",
      howItWorks: [
        { step: "Enter the integrand", description: "Type the expression you want to integrate." },
        { step: "Choose the variable", description: "We detect the integration variable automatically." },
        { step: "Get the antiderivative", description: "See the final answer and each integration step." }
      ],
      faqs: [
        { question: "Why is the antiderivative of 1/x written with an absolute value?", answer: "The derivative of the natural logarithm of the absolute value of x is 1/x on each side of zero. The absolute value keeps the expression real for negative inputs. Zero is excluded." },
        { question: "How do I type an integral from 0 to π?", answer: "Enter sin(x) from 0 to pi. In radians an antiderivative is −cos(x), and its endpoint values give 1 − (−1) = 2." },
        { question: "When should I try substitution instead of integration by parts?", answer: "Look for an inner expression and its derivative together. In 2x exp(x²), setting u = x² accounts for the entire 2x dx. A product such as x exp(x) is a better candidate for parts." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Limit Calculator", href: "/limit-calculator" },
        { label: "Equation Solver", href: "/equation-solver" }
      ]
    }
  },
  "lcm-calculator": {
    metadata: {
  title: "Least Common Multiple Calculator | Calculus Solver",
  description: "Find the LCM of whole numbers and check it by division. Use shared prime factors to find a common cycle or denominator.",
  path: "/lcm-calculator",
  keywords: [
    "lcm calculator",
    "least common multiple",
    "lcm finder",
    "lcm of numbers",
    "free math solver"
  ]
},
    page: {
      title: "LCM Calculator",
      description: "Find the LCM of whole numbers and check it by division. Use shared prime factors to find a common cycle or denominator.",
      path: "/lcm-calculator",
      mode: "lcm",
      h1: "LCM Calculator",
      subtitle: "Find the LCM of whole numbers and check it by division. Use shared prime factors to find a common cycle or denominator.",
      definition: "An LCM calculator finds the smallest positive number divisible by each positive integer in a list. It gives a common cycle length or the smallest shared denominator for several fractions.",
      features: [
        "Compare two or more positive integers.",
        "Use one common multiple for several denominators.",
        "Check recurring schedules by dividing the result by each interval."
      ],
      takeaway: "A common multiple must divide evenly by every input. To see why the least one works, keep the highest required power of each prime factor.",
      exampleLatex: "\\mathrm{lcm}(4,\\ 6) = 12",
      howItWorks: [
        { step: "Enter numbers", description: "Type two or more integers separated by commas." },
      { step: "Prime factorization", description: "We break each number into its prime factors." },
      { step: "Combine factors", description: "The LCM is the product of the highest power of each prime." }
      ],
      faqs: [
        { question: "Two reminders repeat every 12 and 18 minutes. When do they coincide?", answer: "If they start together, they next coincide in 36 minutes. The multiples of 12 begin 12, 24, 36. The multiples of 18 begin 18, 36. Their first shared positive multiple is 36." },
        { question: "How do I find the least common denominator of 1/6 and 1/8?", answer: "The LCM of 6 and 8 is 24. Rewrite the fractions as 4/24 and 3/24, which gives 7/24 when added." },
        { question: "When is the LCM equal to the product of the numbers?", answer: "Two positive integers have this property when they share no prime factors. For 8 and 9, the product and the LCM are both 72." },
        { question: "What is the difference between the GCF and the LCM?", answer: "The GCF divides both numbers, while both numbers divide the LCM. For 12 and 20 the GCF is 4 and the LCM is 60." },
        { question: "How do I find the LCM of three numbers?", answer: "Find the LCM of the first pair and combine it with the third. For 4, 6 and 9, the first pair gives 12, then 12 and 9 give 36." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "limit-calculator": {
    metadata: {
  title: "Limit Calculator – Evaluate Limits with Steps | Calculus Solver",
  description:
    "Evaluate limits with step-by-step reasoning at a point or at infinity. Compare one-sided limits and distinguish removable holes from asymptotes.",
  path: "/limit-calculator",
  keywords: [
    "limit calculator",
    "evaluate limits",
    "evaluate limits with steps",
    "one sided limit calculator",
    "two sided limit calculator",
    "limit solver",
    "free math solver"
  ]
},
    page: {
      title: "Limit Calculator",
      description: "Evaluate limits with step-by-step reasoning at a point or at infinity. Compare one-sided limits and distinguish removable holes from asymptotes.",
      path: "/limit-calculator",
      mode: "limit",
      h1: "Limit Calculator with Steps",
      eyebrow: "Free limit calculator",
      subtitle: "Evaluate limits with steps at a point or at infinity. Check what happens from the left and the right before deciding whether a two-sided limit exists.",
      definition: "A limit calculator examines the number a function approaches as its input gets close to a point or grows without bound. The expression can have a hole at the point itself.",
      features: [
        "Evaluate limits at a finite point or at infinity.",
        "Compare left-hand and right-hand behavior.",
        "Follow cancellations that resolve a zero-over-zero expression."
      ],
      takeaway: "Check the approach from both directions. A removable hole can have a limit, while a jump with two different one-sided values cannot have a two-sided limit.",
      exampleLatex: "\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1",
      howItWorks: [
        { step: "Enter the limit", description: "Type the function and the value x is approaching." },
        { step: "Analyze behavior", description: "We examine the function from both sides of the point." },
        { step: "Get the result", description: "Receive the limit value or a clear statement that it does not exist." }
      ],
      faqs: [
        { question: "Can a limit be different from the function value?", answer: "Yes. Give a function the value 7 at x = 0 and let it equal x² for every other x. As x approaches zero the values approach zero, even though f(0) is 7." },
        { question: "How can I estimate a limit using a table of values?", answer: "For (x² − 4)/(x − 2), try 1.99 and 2.01. The outputs 3.99 and 4.01 suggest 4. Factoring and canceling x − 2 for x ≠ 2 confirms it." },
        { question: "How do I find a rational function’s limit at infinity?", answer: "Divide every term by the highest power in the denominator. For (3x² + 1)/(2x² − 5), the 1/x² terms vanish and 3/2 remains." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Integral Calculator", href: "/integral-calculator" },
        { label: "Asymptote Calculator", href: "/asymptote-calculator" }
      ],
      heroRelatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Integral Calculator", href: "/integral-calculator" },
        { label: "Asymptote Calculator", href: "/asymptote-calculator" },
        { label: "Calculus Calculator", href: "/calculus-calculator" }
      ]
    }
  },
  "log-calculator": {
    metadata: {
  title: "Logarithm Calculator for Common and Natural Logs | Calculus Solver",
  description: "Evaluate logarithms by base, translate a log into a power, and check that the argument and base are valid for a real answer.",
  path: "/log-calculator",
  keywords: [
    "log calculator",
    "logarithm calculator",
    "natural log",
    "ln calculator",
    "change of base"
  ]
},
    page: {
      title: "Logarithm Calculator",
      description: "Evaluate logarithms by base, translate a log into a power, and check that the argument and base are valid for a real answer.",
      path: "/log-calculator",
      mode: "logarithms",
      h1: "Logarithm Calculator",
      subtitle: "Evaluate logarithms by base, translate a log into a power, and check that the argument and base are valid for a real answer.",
      definition: "A logarithm calculator finds the exponent required to turn a base into a given number. The equation log₂(32) = 5 says exactly that 2⁵ = 32.",
      features: [
        "Specify the argument and base in one expression.",
        "Compare a natural logarithm with a base-10 logarithm.",
        "Check the answer by raising the base to the returned exponent."
      ],
      takeaway: "Use the reverse operation as a check. If log base 3 of 81 gives 4, raising 3 to the fourth power should bring you back to 81.",
      exampleLatex: "\\log_{10}(1000) = 3",
      howItWorks: [
        { step: "Enter the value", description: "Type the number and optionally the base (default: base 10)." },
      { step: "Apply logarithm rules", description: "We use change-of-base and power rules as needed." },
      { step: "Show the result", description: "Get the logarithm value with each step explained." }
      ],
      faqs: [
        { question: "How can a logarithm come out negative?", answer: "A base greater than one needs a negative exponent to produce a number between zero and one. For example, log base 2 of 1/8 is −3 because 2 raised to −3 is 1/8." },
        { question: "How do I enter a logarithm with base 2?", answer: "Enter log(32, 2). The first argument is the value and the second is the base. The result is 5." },
        { question: "Why is the logarithm of 1 always zero?", answer: "Every valid base raised to the power zero equals 1. This gives the same answer for base 10, base 2 and the natural logarithm." },
        { question: "Can a logarithm have a base smaller than 1?", answer: "Yes. The base must be positive and different from 1. For example, log base 1/2 of 8 is −3." },
        { question: "Why is there no real logarithm of zero?", answer: "A positive base raised to any finite real power stays positive. It may approach zero without reaching it." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "math-calculator": {
    metadata: {
  title: "Math Expression Calculator with Order of Operations | Calculus Solver",
  description: "Evaluate arithmetic expressions with brackets, powers, and roots. Compare grouped and ungrouped inputs and check the order of operations.",
  path: "/math-calculator",
  keywords: [
    "math calculator",
    "online calculator",
    "expression evaluator",
    "arithmetic calculator",
    "free math solver"
  ]
},
    page: {
      title: "Math Calculator",
      description: "Evaluate arithmetic expressions with brackets, powers, and roots. Compare grouped and ungrouped inputs and check the order of operations.",
      path: "/math-calculator",
      mode: "numeric",
      h1: "Math Calculator",
      subtitle: "Evaluate arithmetic expressions with brackets, powers, and roots. Compare grouped and ungrouped inputs and check the order of operations.",
      definition: "A math calculator evaluates a numerical expression using the order of operations. Parentheses let you decide which terms belong together before the other operations run.",
      features: [
        "Mix arithmetic, powers and square roots in one line.",
        "Use parentheses to group a subtotal or a denominator.",
        "Change a single sign or bracket and compare the results."
      ],
      takeaway: "Read a long expression from the inside out. For 48/(2 + 4), the denominator is 6, so the answer is 8. A result near 28 points to missing parentheses.",
      exampleLatex: "2 + 3 \\times 4 = 14",
      howItWorks: [
        { step: "Type an expression", description: "Enter any valid math expression using +, −, ×, ÷, ^, and functions." },
      { step: "We parse and evaluate", description: "The calculator applies the correct order of operations." },
      { step: "See the result", description: "Get the final value along with a step-by-step breakdown." }
      ],
      faqs: [
        { question: "In 12 ÷ 3 × 2, which operation happens first?", answer: "Multiplication and division share a precedence level and are read left to right, so 12 ÷ 3 × 2 = 8. To divide by the product 3 × 2, enter 12/(3*2), which gives 2." },
        { question: "How do I type a fraction with several terms on top?", answer: "Put the full numerator in brackets. For (12 + 6)/3 the sum is 18 and the result is 6. Typing 12 + 6/3 gives 14." },
        { question: "Why does −3² give a different result from (−3)²?", answer: "The exponent acts on the base. In −3², the square is applied to 3 before the minus sign, giving −9. In (−3)² the base is negative and the result is 9." },
        { question: "How do I find the length of a diagonal with a calculator?", answer: "For a rectangle 6 by 8, enter sqrt(6^2 + 8^2). The two squares total 100, so the diagonal is 10 in the same units." },
        { question: "Why is division by zero undefined?", answer: "If 6/0 were a number, multiplying it by zero would have to produce 6. Every finite number times zero gives zero." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "matrix-calculator": {
    metadata: {
  title: "Matrix Calculator for Products and Determinants | Calculus Solver",
  description: "Work with matrix entries in row order. Check the dimensions before multiplying, and use the determinant to decide whether an inverse exists.",
  path: "/matrix-calculator",
  keywords: [
    "matrix calculator",
    "matrix multiplication",
    "determinant calculator",
    "inverse matrix",
    "linear algebra"
  ]
},
    page: {
      title: "Matrix Calculator",
      description: "Work with matrix entries in row order. Check the dimensions before multiplying, and use the determinant to decide whether an inverse exists.",
      path: "/matrix-calculator",
      mode: "matrix",
      h1: "Matrix Calculator",
      subtitle: "Work with matrix entries in row order. Check the dimensions before multiplying, and use the determinant to decide whether an inverse exists.",
      definition: "A matrix calculator performs operations on a rectangular array of numbers. The shape of the array tells you which operations make sense and what size the result will be.",
      features: [
        "Enter one bracketed list per row.",
        "Multiply matrices with matching inner dimensions.",
        "Compute the determinant of a square matrix and check whether it is invertible."
      ],
      takeaway: "Write both dimensions before multiplying. A 2 × 3 matrix times a 3 × 4 matrix produces a 2 × 4 result, with three products contributing to each entry.",
      exampleLatex: "\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}",
      howItWorks: [
        { step: "Choose the operation", description: "Start with det for a determinant, inv for an inverse, or transpose to swap rows and columns." },
        { step: "Enter the rows", description: "Type det([[2,3],[1,4]]). Each inner pair of brackets contains one row, in order." },
        { step: "Check the diagonal products", description: "Select Calculate with steps. For this two-by-two matrix, 2 × 4 − 3 × 1 gives 5." }
      ],
      faqs: [
        { question: "Can two nonzero matrices have a zero product?", answer: "Yes. The diagonal matrices with entries (1, 0) and (0, 1) on their diagonals multiply to the zero matrix. Both matrices send part of the plane to zero." },
        { question: "How do I enter a two-by-two matrix by rows?", answer: "Type [[1,2],[3,4]]. The first row contains 1 and 2. For a determinant, enter det([[1,2],[3,4]]) to get −2." },
        { question: "Why can I multiply AB but not BA?", answer: "A 2 × 3 matrix can multiply a 3 × 4 matrix. Reversing them would put 4 and 2 together as the inner dimensions, so that product is undefined." },
        { question: "What does a zero determinant tell me about an inverse?", answer: "A square matrix with determinant zero loses at least one independent direction. Its output cannot uniquely identify every input, so it has no inverse." },
        { question: "Does transposing a matrix change its determinant?", answer: "For a square matrix, the determinant stays the same. For example, swapping the rows with the columns in [[1,2],[3,4]] still gives 4 − 6 = −2." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "percentage-calculator": {
    metadata: {
  title: "Percentage Calculator for Shares and Percent Change | Calculus Solver",
  description: "Find a percentage of an amount or the percent change between two values. Choose the correct reference amount before dividing.",
  path: "/percentage-calculator",
  keywords: [
    "percentage calculator",
    "percent of a number",
    "percentage change",
    "percent increase",
    "percent decrease"
  ]
},
    page: {
      title: "Percentage Calculator",
      description: "Find a percentage of an amount or the percent change between two values. Choose the correct reference amount before dividing.",
      path: "/percentage-calculator",
      mode: "percentage",
      h1: "Percentage Calculator",
      subtitle: "Find a percentage of an amount or the percent change between two values. Choose the correct reference amount before dividing.",
      definition: "A percentage calculator relates a part to a whole in hundredths. The same change of 10 is a 50% increase from 20 and a 10% increase from 100.",
      features: [
        "Find an amount with an expression such as 15% of 80.",
        "Convert a ratio such as 18/24 into a percentage.",
        "Measure an increase or decrease with an input such as 80 to 100."
      ],
      takeaway: "Label the starting amount first. If an item drops from $80 to $60, the $20 saving is a quarter of the original price, so the discount is 25%.",
      exampleLatex: "15\\% \\text{ of } 200 = 30",
      howItWorks: [
        { step: "Choose the base", description: "For a tip, start with the bill before the tip. For a percent change, use the original value as the base." },
        { step: "Enter the calculation", description: "Type 15% of 80 for a tip, 18/24 for a score, or 80 to 100 for a price change." },
        { step: "Read the units", description: "Select Calculate with steps. The tip is 12 in the original currency. The score is 75%, and the price increase is 25%." }
      ],
      faqs: [
        { question: "Why does a 20% rise followed by a 20% fall leave less than I started with?", answer: "Starting at 100, the increase gives 120. The decrease is 20% of 120, which is 24. The result is 96. The two percentages use different reference amounts." },
        { question: "How do I calculate what percentage 18 is of 24?", answer: "Enter 18/24. Dividing gives 0.75, which is 75%. Put the total possible score in the denominator." },
        { question: "How do I calculate a percentage increase from an old value to a new one?", answer: "Enter 80 to 100. The increase is 20 and the original amount is 80. The ratio 20/80 gives a 25% increase." },
        { question: "How do I find the original price after a 20% discount?", answer: "The sale price represents 80% of the original. Divide a sale price of $60 by 0.8 to recover the original $75." },
        { question: "What is the difference between percentage points and percent change?", answer: "A rate moving from 4% to 5% rises by one percentage point. Relative to the starting rate of 4%, the increase is 1/4, or 25%." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "probability-calculator": {
    metadata: {
  title: "Probability Calculator for Event Outcomes | Calculus Solver",
  description: "Calculate event probabilities from counts or fractions. Check when outcomes are equally likely and when multiplying probabilities requires independence.",
  path: "/probability-calculator",
  keywords: [
    "probability calculator",
    "probability of events",
    "conditional probability",
    "combined probability",
    "statistics calculator"
  ]
},
    page: {
      title: "Probability Calculator",
      description: "Calculate event probabilities from counts or fractions. Check when outcomes are equally likely and when multiplying probabilities requires independence.",
      path: "/probability-calculator",
      mode: "probability",
      h1: "Probability Calculator",
      subtitle: "Calculate event probabilities from counts or fractions. Check when outcomes are equally likely and when multiplying probabilities requires independence.",
      definition: "A probability calculator turns a count of favorable outcomes into a share of all equally likely outcomes. Drawing one ticket at random from a box is a typical example.",
      features: [
        "Enter counts as 3 out of 10 or as 3/10.",
        "Read the probability as a decimal between 0 and 1.",
        "Change the counts to see the effect of removing one outcome."
      ],
      takeaway: "Count the possible outcomes again whenever the situation changes. After one ticket is removed from a box of ten, the next draw has nine possible tickets.",
      exampleLatex: "P(A \\cap B) = P(A) \\times P(B)",
      howItWorks: [
        { step: "Count the possible outcomes", description: "For a fair die there are six equally likely faces. Count each face once." },
        { step: "Count the outcomes you want", description: "For a roll greater than 4, the qualifying faces are 5 and 6. Enter 2 out of 6." },
        { step: "Read the probability", description: "Select Calculate with steps. The decimal begins 0.3333, which corresponds to one chance in three." }
      ],
      faqs: [
        { question: "Does drawing without replacement change the second probability?", answer: "A bag with three red and two blue counters gives a 3/5 chance of red first. After one red is drawn, only two red remain out of four. The chance of two reds in order is (3/5)(2/4) = 3/10." },
        { question: "How do I turn a probability of 0.3 into a percentage?", answer: "Multiply by 100 to get 30%. This describes the expected proportion over many trials. A particular set of ten trials can give more or fewer than three successes." },
        { question: "How do I calculate the chance of an event not happening?", answer: "Subtract its probability from 1. If 2 of 8 tickets win, the other 6 lose, giving a loss probability of 6/8 = 0.75." },
        { question: "Why can’t I count each sum of two dice as equally likely?", answer: "The sum 2 has only one ordered outcome, (1, 1), while 7 has six. Count the 36 equally likely ordered pairs first." },
        { question: "What is the probability of at least one head in two coin flips?", answer: "For independent fair flips the outcomes are HH, HT, TH and TT. Three contain a head. Enter 3 out of 4 to get 0.75." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "quadratic-solver": {
    metadata: {
  title: "Quadratic Formula Calculator for Roots | Calculus Solver",
  description:
    "Solve ax² + bx + c = 0 using the discriminant. See when roots are repeated, distinct, or complex and verify them by substitution.",
  path: "/quadratic-solver",
  keywords: [
    "quadratic solver",
    "quadratic equation solver",
    "solve ax2 + bx + c",
    "quadratic formula calculator",
    "discriminant calculator",
    "free math solver"
  ]
},
    page: {
      title: "Quadratic Formula Calculator",
      description: "Solve ax² + bx + c = 0 using the discriminant. See when roots are repeated, distinct, or complex and verify them by substitution.",
      path: "/quadratic-solver",
      mode: "equation",
      h1: "Quadratic Formula Calculator",
      subtitle: "Solve ax² + bx + c = 0 using the discriminant. See when roots are repeated, distinct, or complex and verify them by substitution.",
      definition: "A quadratic formula calculator finds the roots of ax² + bx + c = 0 when a is nonzero. The expression b² − 4ac determines how many distinct real roots to expect.",
      features: [
        "Use signed coefficients from the expanded equation.",
        "Compare roots obtained by factoring with the quadratic formula.",
        "Check the result with the sum and product of the roots."
      ],
      takeaway: "Use the coefficients as a quick check. The two roots, counted with multiplicity, should add to −b/a and multiply to c/a.",
      exampleLatex: "x^2 - 5x + 6 = 0 \\Rightarrow x = \\frac{5 \\pm \\sqrt{1}}{2} \\Rightarrow x = 2 \\text{ or } x = 3",
      howItWorks: [
        { step: "Enter the quadratic", description: "Type ax² + bx + c = 0 in any form." },
        { step: "Choose a method", description: "We factor when possible; otherwise we use the quadratic formula." },
        { step: "See the roots", description: "Get real or complex roots with verification." }
      ],
      faqs: [
        { question: "What if the coefficient of x² is zero?", answer: "Then the equation is linear or constant, and the quadratic formula would divide by zero. For 0x² + 2x − 8 = 0, solve 2x − 8 = 0 to get x = 4." },
        { question: "What do I enter if the equation has no x term?", answer: "Use b = 0. For x² − 16 = 0, the coefficients are 1, 0 and −16. The roots are 4 and −4." },
        { question: "How can a quadratic have just one answer?", answer: "A perfect square can produce a repeated root. In (x + 2)² = 0, both factors vanish at −2, so there is only one distinct value." }
      ],
      relatedTools: [
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Factoring Calculator", href: "/factoring-calculator" },
        { label: "Derivative Calculator", href: "/derivative-calculator" }
      ]
    }
  },
  "root-calculator": {
    metadata: {
  title: "Square Root and Nth Root Calculator | Calculus Solver",
  description: "Calculate square and higher roots. Distinguish a principal square root from the solutions of an equation and check the answer by raising it to a power.",
  path: "/root-calculator",
  keywords: [
    "root calculator",
    "square root calculator",
    "cube root calculator",
    "nth root",
    "radical calculator"
  ]
},
    page: {
      title: "Square Root Calculator",
      description: "Calculate square and higher roots. Distinguish a principal square root from the solutions of an equation and check the answer by raising it to a power.",
      path: "/root-calculator",
      mode: "roots",
      h1: "Square Root and Nth Root Calculator",
      subtitle: "Calculate square and higher roots. Distinguish a principal square root from the solutions of an equation and check the answer by raising it to a power.",
      definition: "A square root calculator reverses squaring by returning the nonnegative number whose square is the input. Higher roots reverse other powers in the same way on their real domains.",
      features: [
        "Enter a square root with sqrt or a cube root with cbrt.",
        "Compare an exact square with nearby nonsquares.",
        "Check the result by raising it to the original power."
      ],
      takeaway: "Check the requested operation. The length of a side of a square with area 81 is 9, while both 9 and −9 satisfy the equation x² = 81.",
      exampleLatex: "\\sqrt[3]{27} = 3",
      howItWorks: [
        { step: "Enter the number", description: "Type the value and optionally the root degree (default: square root)." },
      { step: "Compute the root", description: "We find the real nth root, handling signs correctly." },
      { step: "Simplify radicals", description: "When possible, the result is shown in simplified radical form." }
      ],
      faqs: [
        { question: "Why is the square root of 49 just 7?", answer: "The radical symbol denotes the nonnegative principal square root. The equation x² = 49 is a different question and has two real solutions, 7 and −7." },
        { question: "Can I take a real cube root of a negative number?", answer: "Yes. Enter cbrt(-27). The result is −3 because three negative factors produce a negative product." },
        { question: "How can I estimate a square root without rounding too early?", answer: "Since 7² = 49 and 8² = 64, the square root of 50 lies just above 7. Its decimal value begins 7.071." },
        { question: "How do I simplify the square root of 72?", answer: "Take out the largest square factor. Since 72 = 36 × 2, the square root is 6√2." },
        { question: "Why does the square root of x² equal the absolute value of x?", answer: "The principal square root is nonnegative. For x = −5, squaring gives 25 and taking the square root gives 5, which is " }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  },
  "simplify-calculator": {
    metadata: {
  title: "Algebraic Expression Simplifier with Steps | Calculus Solver",
  description: "Simplify expressions by combining like terms and canceling common factors. Keep track of values excluded by the original denominator.",
  path: "/simplify-calculator",
  keywords: [
    "simplify calculator",
    "simplify expression",
    "reduce algebraic expression",
    "combine like terms",
    "free math solver"
  ]
},
    page: {
      title: "Simplify Calculator",
      description: "Simplify expressions by combining like terms and canceling common factors. Keep track of values excluded by the original denominator.",
      path: "/simplify-calculator",
      mode: "simplify",
      h1: "Simplify Calculator",
      subtitle: "Simplify expressions by combining like terms and canceling common factors. Keep track of values excluded by the original denominator.",
      definition: "An expression simplifier rewrites a formula in an equivalent form on its original domain. Combining like terms shortens a sum, while canceling factors shortens a quotient.",
      features: [
        "Collect like powers of a variable.",
        "Reduce rational expressions with common factors.",
        "Track exclusions from the original denominator."
      ],
      takeaway: "Keep a note of any excluded inputs beside the simplified form. The identity (x² − 1)/(x − 1) = x + 1 holds only where x ≠ 1.",
      exampleLatex: "\\frac{x^2 - 1}{x - 1} = x + 1",
      howItWorks: [
        { step: "Enter the expression", description: "Type the algebraic expression you want to simplify." },
      { step: "Apply rules", description: "We combine like terms and cancel common factors." },
      { step: "Show the result", description: "Get the simplified form with each step explained." }
      ],
      faqs: [
        { question: "Can I cancel the x terms in (x + 2)/x?", answer: "Only a common factor of the entire numerator and denominator may be canceled. On x ≠ 0, divide each term by x to get 1 + 2/x. At x = 2 both forms equal 2." },
        { question: "Why can I combine 3x and 5x but not 3x and 5x²?", answer: "The first pair counts the same quantity, x, eight times in total. The second pair contains different powers, so it can only be factored as x(3 + 5x)." },
        { question: "Should I expand brackets before simplifying a fraction?", answer: "Look for factors first. In (x + 4)(x − 2)/(x + 4), the shared factor is already visible. Canceling gives x − 2 for x ≠ −4." }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  }
} satisfies Record<string, CalculatorDefinitionSource>;
