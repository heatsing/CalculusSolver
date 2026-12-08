import Link from "next/link";
import { BasicCalc } from "@/components/calculator/basic-calc";
import { CalculatorLanding } from "@/components/marketing/calculator-landing";
import styles from "@/components/marketing/calculus-home-page.module.css";
import { StructuredData } from "@/components/seo/structured-data";
import {
  breadcrumbStructuredData,
  calculatorApplicationStructuredData,
  createMetadata,
  faqPageStructuredData,
} from "@/lib/seo";
import {
  equivalentFractionSlug,
  fractionCandidates,
  percentDecimalSlug,
} from "@/data/fraction-pages";

const description =
  "Use CalcSolver for everyday arithmetic, run a worksheet of math expressions, or switch to a scientific calculator with 2D graphs, 3D surfaces and integrals.";
export function generateMetadata() {
  return createMetadata({
    title: "CalcSolver Online Calculator with Code Mode and Scientific Keypad",
    description,
    path: "/calcsolver",
  });
}
const faqs = [
  { question: "How do I use the result of one line in the next calculation?", answer: "In Code Mode, enter 12 * 8 on the first line and Ans / 3 on the second. Run both lines to get 96 and then 32." },
  { question: "How can I reuse a number in several scientific formulas?", answer: "Open Variables, type 2 + 3 beside t and press Enter. The saved value is 5. Use the + button in that row to insert t, or type 2t + 1 to get 11." },
  { question: "Why does cos(60) give a different result from 0.5?", answer: "Choose DEG before entering cos(60). For the same angle in RAD, use cos(pi/3). Both evaluate to one half." },
  { question: "Can I calculate a discount and a final price together?", answer: "In Code Mode, enter A = 80, then A * 0.15, then A - Ans on separate lines. The last two results are the discount of 12 and the final price of 68." },
  { question: "Can I keep using CalcSolver when my connection drops?", answer: "Yes. Leave this tab open after it loads. Basic and Code Mode evaluate arithmetic in your browser. Loading a new page or requesting a step-by-step solution requires a connection." }
];

const groups = [
  {
    title: "Basic algebra",
    links: [
      ["Solve an equation", "/guides/solving-equations"],
      ["Factor a polynomial", "/guides/factoring-polynomials"],
      ["Simplify an expression", "/guides/simplifying-expressions"],
      ["Work with algebraic fractions", "/fraction-calculator"],
      ["Solve a quadratic", "/quadratic-solver"],
      ["Practice algebra", "/algebra-solver"],
    ],
  },
  ...[
    [
      "Percents and decimals",
      [
        "1/4",
        "7/10",
        "6/7",
        "5/6",
        "1/3",
        "1/2",
        "7/8",
        "5/8",
        "3/5",
        "1/5",
        "3/4",
        "1/8",
      ],
    ],
    [
      "Equivalent fractions",
      [
        "13/17",
        "11/17",
        "11/13",
        "8/9",
        "4/7",
        "1/7",
        "7/9",
        "2/9",
        "3/4",
        "5/7",
        "2/3",
        "1/3",
      ],
    ],
  ].map(([title, items], i) => ({
    title: String(title),
    links: (items as string[]).flatMap((value) => {
      const item = fractionCandidates.find(
        (f) => f.numerator + "/" + f.denominator === value,
      );
      return item
        ? [
            [
              i
                ? "Fractions equivalent to " + value
                : value + " as a percent and decimal",
              "/" +
                (i ? equivalentFractionSlug(item) : percentDecimalSlug(item)),
            ],
          ]
        : [];
    }),
  })),
];
export default function CalcSolverPage() {
  return (
    <>
      <StructuredData
        data={breadcrumbStructuredData([
          { name: "Home", path: "/" },
          { name: "Calculators", path: "/calculators" },
          { name: "CalcSolver", path: "/calcsolver" },
        ])}
      />
      <StructuredData
        data={calculatorApplicationStructuredData({
          name: "CalcSolver",
          description,
          path: "/calcsolver",
          category: "Mathematics",
          features: [
            "Basic arithmetic",
            "Line-by-line math worksheet",
            "Scientific keypad",
            "2D and 3D graphing",
            "Numerical integration",
          ],
        })}
      />
      <StructuredData data={faqPageStructuredData(faqs)} />
      <CalculatorLanding
        title="CalcSolver Online Calculator"
        titleId="calcsolver-title"
        overview="Check a single calculation or run a worksheet of linked formulas. Switch to Scientific for graphs, trigonometry and matrices."
        guideLabel="Using CalcSolver"
        breadcrumb={
          <nav aria-label="Breadcrumb" className="mx-auto mb-2 max-w-[1120px] text-sm text-slate-600">
            <Link href="/" className="hover:underline">Home</Link> /{" "}
            <Link href="/calculators" className="hover:underline">Calculators</Link> / <span aria-current="page">CalcSolver</span>
          </nav>
        }
        workspace={<BasicCalc />}
      >
        <section>
          <h2>What is CalcSolver?</h2>
          <p>CalcSolver is a browser calculator with a keypad and a worksheet. If the dimensions of a room change, you can edit the width on one line and recalculate the area and cost together.</p>
          <h3>Why choose CalcSolver?</h3>
          <p>
            Use the basic keypad for a quick result, or run several formulas together in Code Mode. Both calculate in your browser. Once
            this page has loaded, both continue to work if your connection
            drops. Use Scientific when you need angle modes, memory registers,
            matrices or a graph.
          </p>
        </section>
        <section>
          <h2>How to use CalcSolver</h2>
          <ol>
            <li>
              <strong>Basic.</strong> Press 2 + 3 × 4 and then = to get 14.
              Type (2 + 3) × 4 in the display and press Enter to get 20.
            </li>
            <li>
              <strong>Code Mode.</strong> Enter one expression per line. For a
              right triangle, enter <code>A = 12</code>, then{" "}
              <code>B = 5</code>, then <code>sqrt(A^2+B^2)</code>. Select Run
              expressions to get 13. Use <code>Ans</code> to reference the
              previous line.
            </li>
            <li>
              <strong>Scientific.</strong> Select DEG for degrees, RAD for
              radians or GRAD for gradians. SHIFT opens the second function
              printed above a key. Use ALPHA and STO to work with named
              values. Open Variables to save <code>a = 3</code>, then enter <code>2a</code> on the keypad to get 6.
            </li>
          </ol>
        </section>
        <section>
          <h2>Key Features</h2>
          <ul className={styles.choices}>
            <li>Type a full expression or use the on-screen keys.</li>
            <li>Keep intermediate results in named variables or use the previous answer.</li>
            <li>Switch between degree and radian inputs, then plot a function or evaluate an integral.</li>
          </ul>
          <h3>Available scientific functions</h3>
          <div className="mt-3 overflow-x-auto">
            <table>
              <caption>Inputs and results in Scientific mode</caption>
              <thead>
                <tr>
                  <th scope="col">Function</th>
                  <th scope="col">Try it</th>
                  <th scope="col">Result</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Trigonometry", "sin(30) in DEG", "0.5"],
                  ["Logarithms", "log(1000) + ln(e)", "4"],
                  ["Powers and roots", "sqrt(3^2 + 4^2)", "5"],
                  ["Factorials", "5! / 10", "12"],
                  ["Reciprocals", "1/8", "0.125"],
                  ["Percentages", "80 × 15%", "12"],
                  ["Definite integral", "x² on [0, 3]", "9"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((v, i) => (
                      <td key={i}>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section>
          <h2>Repeat a calculation in Code Mode</h2>
          <p>Suppose a room measures 4.2 by 3.6 metres. Run these three lines to find the floor area. If the plan changes, edit the first line and run the worksheet again.</p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-100 p-4"><code>{"A = 4.2\nB = 3.6\nA * B"}</code></pre>
          <p>The first area is 15.12 m². Changing A to 4.5 gives 16.2 m². The increase is 1.08 m², the area of the extra strip, 0.3 × 3.6. A separate line for each measurement makes it easier to spot a unit mix-up.</p>
        </section>
        <section>
          <h2>When should you use CalcSolver?</h2>
          <p>
            For an invoice total or a quick square root, use Basic. For a lab
            calculation you need to repeat with different inputs, keep the
            formula visible in Code Mode and edit one assignment. To explore
            how changing a function changes its shape, use Graph or 3D in
            Scientific. For an exact derivative or an integral with steps,
            open the corresponding solver.
          </p>
          <p>
            <Link
              className="text-blue-700 underline"
              href="/derivative-calculator"
            >
              Derivative calculator
            </Link>{" "}
            ·{" "}
            <Link
              className="text-blue-700 underline"
              href="/integral-calculator"
            >
              Integral calculator
            </Link>
          </p>
        </section>
        <section>
          <h2>CalcSolver math solutions</h2>
          <p>Choose a topic for worked solutions you can check on the keypad.</p>
          {groups.map((group) => (
            <details key={group.title}>
              <summary>{group.title}</summary>
              <ul className={styles.choices}>
                {group.links.map(([text, href]) => <li key={href}><Link href={href}>{text}</Link></li>)}
              </ul>
            </details>
          ))}
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          {faqs.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </section>
        <section>
          <h2>What to remember</h2>
          <p>For a one-time calculation, type the expression directly. For a calculation you expect to repeat, put the inputs on separate lines in Code Mode so you can change one value and run the worksheet again.</p>
        </section>
      </CalculatorLanding>
    </>
  );
}
