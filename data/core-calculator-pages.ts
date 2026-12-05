import { algebraFaqs } from "@/data/faqs";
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
      exampleLatex: "2x + 5 = 17 \\\\Rightarrow x = 6",
      howItWorks: [
        { step: "Enter your problem", description: "Type an equation, expression, polynomial, or system." },
        { step: "Choose the method", description: "The solver identifies whether to solve, simplify, expand, or factor." },
        { step: "Review the solution", description: "See the answer, verification status, and each available algebra step." }
      ],
      faqs: [{ question: "Should I factor this expression or solve it?", answer: "For x² − 9, factoring gives (x − 3)(x + 3). If the question says x² − 9 = 0, set each factor to zero. The solutions are 3 and −3." }, ...algebraFaqs],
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
      exampleLatex: "\\\\bar{x} = \\\\frac{1}{n}\\\\sum_{i=1}^{n} x_i",
      howItWorks: [
        { step: "Enter your data", description: "Type numbers separated by commas or spaces." },
      { step: "Sum and divide", description: "We add all values and divide by the count." },
      { step: "Get the result", description: "Receive the mean along with the sum and number of data points." }
      ],
      faqs: [
        { question: "Should a zero count toward the average?", answer: "The average of 0, 6, and 9 is 15/3 = 5. A blank entry means no value was recorded. If the only recorded values are 6 and 9, their mean is 7.5." },
        {
          question: "Can it handle decimals and negatives?",
          answer: "Yes. The calculator accepts any real numbers, including decimals and negative values."
        },
      {
          question: "Does it show the sum and count too?",
          answer: "Yes. Along with the average, you get the total sum and the number of values entered."
        }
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
      exampleLatex: "\\\\frac{d}{dx}(x^3 - 2x^2 + x) = 3x^2 - 4x + 1",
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
        {
          question: "Is this derivative calculator free?",
          answer: "Yes. You can compute derivatives and view step-by-step explanations at no cost."
        },
        {
          question: "Can I see the differentiation rules used?",
          answer: "Each step lists the rule applied, such as power rule, product rule, or chain rule."
        }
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
      exampleLatex: "x^2 - 5x + 6 = 0 \\\\Rightarrow x = 2 \\\\text{ or } x = 3",
      howItWorks: [
        { step: "Enter the equation", description: "Type an equation or system of equations." },
        { step: "Identify the strategy", description: "We choose factoring, quadratic formula, substitution, or elimination." },
        { step: "Verify solutions", description: "Each solution is checked against the original equation." }
      ],
      faqs: [
        { question: "What does it mean when the unknown cancels out?", answer: "For 2(x + 1) = 2x + 2, cancellation leaves 2 = 2, so every real x works. Change the right side to 2x + 3 and the remaining statement is false, so no x works." },
        {
          question: "Can this solve systems of equations?",
          answer: "Yes. Enter multiple equations separated by 'and' to solve systems."
        },
        {
          question: "Does it show the quadratic formula?",
          answer: "When applicable, the solver shows the quadratic formula and substitution steps."
        }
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
      exampleLatex: "2^{10} = 1024",
      howItWorks: [
        { step: "Enter base and exponent", description: "Type an expression like 2^10 or use the xⁿ button." },
      { step: "Apply exponent rules", description: "We handle negative, zero, and fractional exponents correctly." },
      { step: "Get the result", description: "Receive the computed value with applicable exponent rules shown." }
      ],
      faqs: [
        { question: "What does a fractional exponent tell me to do?", answer: "For a positive base, the denominator gives the root and the numerator gives the power. For 27^(2/3), take the cube root to get 3, then square it to get 9." },
        {
          question: "What is a negative exponent?",
          answer: "A negative exponent means reciprocal: a^(-n) = 1/a^n. The calculator handles this automatically."
        },
      {
          question: "Can it compute fractional exponents like roots?",
          answer: "Yes. x^(1/2) is the square root, x^(1/3) is the cube root, and so on."
        }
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
      exampleLatex: "x^2 - 5x + 6 = (x - 2)(x - 3)",
      howItWorks: [
        { step: "Enter the expression", description: "Type the polynomial you want to factor." },
        { step: "Identify the method", description: "We detect GCF, grouping, or special-product patterns." },
        { step: "Verify by expanding", description: "The result is checked by expanding back to the original expression." }
      ],
      faqs: [
        { question: "Why take out the common factor first?", answer: "In 2x² − 18, pulling out 2 exposes x² − 9. The complete factorization over the integers is 2(x − 3)(x + 3). Multiplying out restores both original terms." },
        {
          question: "Can it factor by grouping?",
          answer: "Yes. The calculator recognizes grouping patterns and shows the intermediate groups."
        },
        {
          question: "Does it handle special products?",
          answer: "Yes. Difference of squares, perfect-square trinomials, and sum/difference of cubes are all supported."
        }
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
      exampleLatex: "\\\\frac{1}{2} + \\\\frac{1}{3} = \\\\frac{5}{6}",
      howItWorks: [
        { step: "Enter fractions", description: "Type your fractions using / notation, e.g. 1/2 + 1/3." },
      { step: "Find common denominators", description: "For add/subtract, we compute the LCD and convert." },
      { step: "Simplify the result", description: "The answer is reduced to lowest terms automatically." }
      ],
      faqs: [
        { question: "When should I turn the second fraction upside down?", answer: "Use its reciprocal when dividing by a nonzero fraction. For 3/4 ÷ 2/5, multiply 3/4 by 5/2 to get 15/8. Multiplying that result by 2/5 returns 3/4." },
        {
          question: "Does it output mixed numbers?",
          answer: "Yes. Improper fractions are also shown as mixed numbers when applicable."
        },
      {
          question: "Can I use negative fractions?",
          answer: "Yes. Negative numerators or denominators are handled correctly throughout."
        }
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
      exampleLatex: "\\\\nabla f = \\\\left(\\\\frac{\\\\partial f}{\\\\partial x},\\\\ \\\\frac{\\\\partial f}{\\\\partial y}\\\\right)",
      howItWorks: [
        { step: "Enter the function", description: "Type f(x, y) or f(x, y, z) using standard notation." },
      { step: "Compute partials", description: "We differentiate with respect to each variable in turn." },
      { step: "Form the gradient", description: "The partial derivatives combine into the gradient vector." }
      ],
      faqs: [
        { question: "How do I turn a gradient into a directional derivative?", answer: "At a given point, take the dot product of the gradient with a unit direction vector. A gradient of (3, 4) gives a rate of 3 along (1, 0) and a rate of 5 along (3/5, 4/5)." },
        {
          question: "How many variables can the function have?",
          answer: "The calculator supports functions of two or three variables. For more variables, enter the expression and we compute each partial."
        },
      {
          question: "Does it show the direction of steepest ascent?",
          answer: "Yes. The gradient vector points in the direction of steepest increase of the function at each point."
        }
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
      exampleLatex: "y = x^2 - 4x + 3",
      howItWorks: [
        { step: "Enter a function", description: "Type a function such as y = x^2 - 4x + 3." },
        { step: "Create the graph", description: "Ask the calculator to graph or plot the expression." },
        { step: "Explore the curve", description: "Inspect the interactive graph and the accompanying analysis." }
      ],
      faqs: [
        { question: "Can a plotted line hide a missing point?", answer: "Yes. The graph of (x² − 4)/(x − 2) follows y = x + 2 except at x = 2. A plot drawn from sampled points may look continuous. The original denominator rules out (2, 4)." },
        {
          question: "What kinds of functions can I graph?",
          answer: "You can graph common polynomial, trigonometric, exponential, logarithmic, and rational functions."
        },
        {
          question: "Can I interact with the graph?",
          answer: "Yes. You can zoom, pan, and inspect the plotted curve."
        }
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
      exampleLatex: "\\\\int (2x + \\\\cos x) \\\\, dx = x^2 + \\\\sin x + C",
      howItWorks: [
        { step: "Enter the integrand", description: "Type the expression you want to integrate." },
        { step: "Choose the variable", description: "We detect the integration variable automatically." },
        { step: "Get the antiderivative", description: "See the final answer and each integration step." }
      ],
      faqs: [
        { question: "Why is the antiderivative of 1/x written with an absolute value?", answer: "The derivative of the natural logarithm of the absolute value of x is 1/x on each side of zero. The absolute value keeps the expression real for negative inputs. Zero is excluded." },
        {
          question: "Does the integral calculator show +C?",
          answer: "Yes. Indefinite integrals include the constant of integration and explain why it is needed."
        },
        {
          question: "Can I integrate trigonometric functions?",
          answer: "Yes. sin, cos, tan, and their inverses are all supported."
        }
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
      exampleLatex: "\\\\mathrm{lcm}(4,\\\\ 6) = 12",
      howItWorks: [
        { step: "Enter numbers", description: "Type two or more integers separated by commas." },
      { step: "Prime factorization", description: "We break each number into its prime factors." },
      { step: "Combine factors", description: "The LCM is the product of the highest power of each prime." }
      ],
      faqs: [
        { question: "Two reminders repeat every 12 and 18 minutes. When do they coincide?", answer: "If they start together, they next coincide in 36 minutes. The multiples of 12 begin 12, 24, 36. The multiples of 18 begin 18, 36. Their first shared positive multiple is 36." },
        {
          question: "Can it find the LCM of more than two numbers?",
          answer: "Yes. Enter as many numbers as you need, separated by commas, and the calculator finds the LCM of the entire set."
        },
      {
          question: "Does it work with negative numbers?",
          answer: "Yes. The LCM is always non-negative; the sign of the input does not affect the result."
        }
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
      exampleLatex: "\\\\lim_{x \\\\to 0} \\\\frac{\\\\sin x}{x} = 1",
      howItWorks: [
        { step: "Enter the limit", description: "Type the function and the value x is approaching." },
        { step: "Analyze behavior", description: "We examine the function from both sides of the point." },
        { step: "Get the result", description: "Receive the limit value or a clear statement that it does not exist." }
      ],
      faqs: [
        { question: "Can a limit be different from the function value?", answer: "Yes. Give a function the value 7 at x = 0 and let it equal x² for every other x. As x approaches zero the values approach zero, even though f(0) is 7." },
        {
          question: "Can I compute one-sided limits?",
          answer: "Yes. Specify left or right in your input and the solver will compute the one-sided limit."
        },
        {
          question: "What if the limit does not exist?",
          answer: "The solver will state that the limit does not exist and explain why, such as divergence or unequal one-sided limits."
        }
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
      exampleLatex: "\\\\log_{10}(1000) = 3",
      howItWorks: [
        { step: "Enter the value", description: "Type the number and optionally the base (default: base 10)." },
      { step: "Apply logarithm rules", description: "We use change-of-base and power rules as needed." },
      { step: "Show the result", description: "Get the logarithm value with each step explained." }
      ],
      faqs: [
        { question: "How can a logarithm come out negative?", answer: "A base greater than one needs a negative exponent to produce a number between zero and one. For example, log base 2 of 1/8 is −3 because 2 raised to −3 is 1/8." },
        {
          question: "What is the difference between log and ln?",
          answer: "log usually means base 10 (common logarithm), while ln means base e (natural logarithm). This calculator supports both."
        },
      {
          question: "Can I use any base?",
          answer: "Yes. Specify the base as a second argument, e.g. log(8, 2) = 3."
        }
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
      exampleLatex: "2 + 3 \\\\times 4 = 14",
      howItWorks: [
        { step: "Type an expression", description: "Enter any valid math expression using +, −, ×, ÷, ^, and functions." },
      { step: "We parse and evaluate", description: "The calculator applies the correct order of operations." },
      { step: "See the result", description: "Get the final value along with a step-by-step breakdown." }
      ],
      faqs: [
        { question: "In 12 ÷ 3 × 2, which operation happens first?", answer: "Multiplication and division share a precedence level and are read left to right, so 12 ÷ 3 × 2 = 8. To divide by the product 3 × 2, enter 12/(3*2), which gives 2." },
        {
          question: "What functions are supported?",
          answer: "Sin, cos, tan, log, ln, sqrt, abs, factorial, and more — plus constants like π and e."
        },
      {
          question: "Does it follow the order of operations?",
          answer: "Yes. PEMDAS rules are applied automatically: parentheses, exponents, multiplication/division, then addition/subtraction."
        }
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
      exampleLatex: "\\\\begin{pmatrix} 1 & 2 \\\\\\\\ 3 & 4 \\\\end{pmatrix}",
      howItWorks: [
        { step: "Enter matrices", description: "Type matrices row by row, separating entries with spaces or commas." },
      { step: "Choose an operation", description: "Multiply, find the determinant, compute the inverse, and more." },
      { step: "Get step-by-step work", description: "Each operation is shown with intermediate calculations." }
      ],
      faqs: [
        { question: "Can two nonzero matrices have a zero product?", answer: "Yes. The diagonal matrices with entries (1, 0) and (0, 1) on their diagonals multiply to the zero matrix. Both matrices send part of the plane to zero." },
        {
          question: "What sizes of matrices are supported?",
          answer: "Any compatible dimensions — from 1×1 up to large square matrices for determinant and inverse."
        },
      {
          question: "Can it find the inverse of a non-square matrix?",
          answer: "Only square matrices have inverses. For non-square matrices, the calculator can compute the transpose or pseudo-inverse."
        }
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
      exampleLatex: "15\\\\% \\\\text{ of } 200 = 30",
      howItWorks: [
        { step: "Enter your values", description: "Type the percentage and the base number, or two values for a change." },
      { step: "Compute the ratio", description: "We convert the percentage to a decimal and multiply." },
      { step: "Show the result", description: "Get the answer along with the formula used." }
      ],
      faqs: [
        { question: "Why does a 20% rise followed by a 20% fall leave less than I started with?", answer: "Starting at 100, the increase gives 120. The decrease is 20% of 120, which is 24. The result is 96. The two percentages use different reference amounts." },
        {
          question: "Can it calculate percentage change between two values?",
          answer: "Yes. Enter the original and new values to get the percentage increase or decrease."
        },
      {
          question: "Can I convert a fraction to a percentage?",
          answer: "Yes. Enter a fraction like 3/4 and the calculator returns 75%."
        }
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
      exampleLatex: "P(A \\\\cap B) = P(A) \\\\times P(B)",
      howItWorks: [
        { step: "Enter probabilities", description: "Provide the probability of each event as a decimal or fraction." },
      { step: "Choose the operation", description: "AND (intersection), OR (union), or conditional (given)." },
      { step: "Apply probability rules", description: "We use the multiplication and addition rules correctly." }
      ],
      faqs: [
        { question: "Does drawing without replacement change the second probability?", answer: "A bag with three red and two blue counters gives a 3/5 chance of red first. After one red is drawn, only two red remain out of four. The chance of two reds in order is (3/5)(2/4) = 3/10." },
        {
          question: "Can it handle dependent events?",
          answer: "Yes. For conditional probability, enter P(A) and P(B|A) and the calculator applies Bayes' rule."
        },
      {
          question: "What about mutually exclusive events?",
          answer: "For OR with mutually exclusive events, the probabilities simply add. The calculator detects this automatically."
        }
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
      exampleLatex: "x^2 - 5x + 6 = 0 \\\\Rightarrow x = \\\\frac{5 \\\\pm \\\\sqrt{1}}{2} \\\\Rightarrow x = 2 \\\\text{ or } x = 3",
      howItWorks: [
        { step: "Enter the quadratic", description: "Type ax² + bx + c = 0 in any form." },
        { step: "Choose a method", description: "We factor when possible; otherwise we use the quadratic formula." },
        { step: "See the roots", description: "Get real or complex roots with verification." }
      ],
      faqs: [
        { question: "What if the coefficient of x² is zero?", answer: "Then the equation is linear or constant, and the quadratic formula would divide by zero. For 0x² + 2x − 8 = 0, solve 2x − 8 = 0 to get x = 4." },
        {
          question: "Can it handle complex roots?",
          answer: "Yes. If the discriminant is negative, the solver returns complex roots in a + bi form."
        },
        {
          question: "Does it show the discriminant?",
          answer: "Yes. The solver computes and explains the discriminant and what it means for the number of roots."
        }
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
      exampleLatex: "\\\\sqrt[3]{27} = 3",
      howItWorks: [
        { step: "Enter the number", description: "Type the value and optionally the root degree (default: square root)." },
      { step: "Compute the root", description: "We find the real nth root, handling signs correctly." },
      { step: "Simplify radicals", description: "When possible, the result is shown in simplified radical form." }
      ],
      faqs: [
        { question: "Why is the square root of 49 just 7?", answer: "The radical symbol denotes the nonnegative principal square root. The equation x² = 49 is a different question and has two real solutions, 7 and −7." },
        {
          question: "Can it compute cube roots of negative numbers?",
          answer: "Yes. The cube root of a negative number is negative: ∛(-8) = -2."
        },
      {
          question: "What about even roots of negative numbers?",
          answer: "Even roots (square, 4th, etc.) of negative numbers are not real. The calculator will indicate this."
        }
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
      exampleLatex: "\\\\frac{x^2 - 1}{x - 1} = x + 1",
      howItWorks: [
        { step: "Enter the expression", description: "Type the algebraic expression you want to simplify." },
      { step: "Apply rules", description: "We combine like terms and cancel common factors." },
      { step: "Show the result", description: "Get the simplified form with each step explained." }
      ],
      faqs: [
        { question: "Can I cancel the x terms in (x + 2)/x?", answer: "Only a common factor of the entire numerator and denominator may be canceled. On x ≠ 0, divide each term by x to get 1 + 2/x. At x = 2 both forms equal 2." },
        {
          question: "Can it simplify rational expressions?",
          answer: "Yes. The calculator factors numerators and denominators and cancels common factors when possible."
        },
      {
          question: "Does it expand or just simplify?",
          answer: "It focuses on simplification — reducing to the most compact equivalent form. Use the Factoring Calculator for factorization."
        }
      ],
      relatedTools: [
        { label: "Derivative Calculator", href: "/derivative-calculator" },
        { label: "Equation Solver", href: "/equation-solver" },
        { label: "Integral Calculator", href: "/integral-calculator" }
      ]
    }
  }
} satisfies Record<string, CalculatorDefinitionSource>;
