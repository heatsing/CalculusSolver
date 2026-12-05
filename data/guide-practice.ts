/** A short transfer problem to try after the guide's worked example. */
export const guidePractice: Record<string, [string, string]> = {
  "derivative-rules": [
    "What changes if the inside of sin(x) is 3x?",
    "The slope becomes 3 cos(3x). At x = 0 it is 3. Replacing x with 3x compresses the graph horizontally, so it climbs three times as fast at the origin.",
  ],
  "integration-basics": [
    "Can a positive upper bound give a negative integral?",
    "On [0, 2], the function −x lies below the axis. Its antiderivative −x²/2 gives −2 at the upper bound and 0 at the lower. The signed integral is −2 even though the triangle has area 2.",
  ],
  "understanding-limits": [
    "Does |x|/x have a limit at zero?",
    "At every negative input the ratio is −1. At every positive input it is 1. Getting closer to zero never brings the two sides together, so the two-sided limit does not exist.",
  ],
  "graphing-functions": [
    "How would you spot a hole at (2, 4)?",
    "The expression (x² − 4)/(x − 2) matches the line y = x + 2 everywhere except x = 2, where it divides by zero. A sampled graph can miss a single excluded point. Check the original denominator before reading the plot.",
  ],
  "series-and-sequences": [
    "How much remains after four terms of 1/2 + 1/4 + 1/8 + …?",
    "The four terms add to 15/16. The infinite sum is 1, so the remaining tail is 1/16. The next term alone is only 1/32.",
  ],
  "gradients-and-multivariable-calculus": [
    "For f(x,y) = x² + 4y², which axis is steeper at (2,1)?",
    "The gradient there is (4,8). A small positive step along y produces about twice the change of the same step along x. The components refer to equal step lengths.",
  ],
  "solving-equations": [
    "Does squaring both sides keep exactly the same solutions?",
    "Try √x = −2. Squaring gives x = 4, but substituting 4 in the original equation gives 2 = −2. Check every candidate in the equation you started with.",
  ],
  "factoring-polynomials": [
    "Which pair of factors gives x² + x − 12?",
    "The constants must multiply to −12 and add to 1. Choose 4 and −3. Expanding (x + 4)(x − 3) gives x² + 4x − 3x − 12, which matches all three terms.",
  ],
  "simplifying-expressions": [
    "Can you cancel x in (x + 6)/x?",
    "You can split the fraction into 1 + 6/x for x ≠ 0. Crossing out the two x symbols would discard the denominator of the second term. At x = 3 the original gives 3, as does 1 + 6/3.",
  ],
  "matrices-and-linear-algebra": [
    "What does a determinant of zero look like in a 2 × 2 matrix?",
    "In [[1,2],[2,4]], the second row is twice the first. Its determinant is 1 × 4 − 2 × 2 = 0. Multiplying it by the nonzero vector (−2,1) gives (0,0), so the input cannot be recovered uniquely.",
  ],
};
