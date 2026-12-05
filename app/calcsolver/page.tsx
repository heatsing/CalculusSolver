import Link from "next/link";
import { BasicCalc } from "@/components/calculator/basic-calc";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/seo/structured-data";
import {
  breadcrumbStructuredData,
  calculatorApplicationStructuredData,
  createMetadata,
} from "@/lib/seo";
import {
  equivalentFractionSlug,
  fractionCandidates,
  percentDecimalSlug,
} from "@/data/fraction-pages";

const description =
  "Use CalcSolver for everyday arithmetic, run a worksheet of math expressions, or switch to a scientific calculator with 2D graphs, 3D surfaces and integrals.";
export const metadata = createMetadata({
  title: "CalcSolver Online Calculator with Code Mode and Scientific Keypad",
  description,
  path: "/calcsolver",
});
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
const heading = "text-2xl font-bold text-[#102a4a]";
export default function CalcSolverPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-[1180px] px-4 py-8 sm:px-7"
      >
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
        <nav aria-label="Breadcrumb" className="text-sm text-slate-600">
          <Link href="/">Home</Link> /{" "}
          <Link href="/calculators">Calculators</Link> / CalcSolver
        </nav>
        <header className="mt-5 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            CalcSolver Online Calculator
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-slate-600">
            Use the keypad for a quick result, run several formulas in Code
            Mode, or open the scientific calculator to graph a function.
          </p>
        </header>
        <BasicCalc />
        <div className="mx-auto mt-12 max-w-[800px] space-y-10 text-base leading-7 text-slate-700">
          <section>
            <h2 className={heading}>Why choose CalcSolver?</h2>
            <p className="mt-3">
              The basic keypad and Code Mode calculate in your browser. Once
              this page has loaded, both continue to work if your connection
              drops. Use Scientific when you need angle modes, memory registers,
              matrices or a graph.
            </p>
          </section>
          <section>
            <h2 className={heading}>How to use CalcSolver</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-6">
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
                values.
              </li>
            </ol>
          </section>
          <section>
            <h2 className={heading}>Available scientific functions</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="p-2">Function</th>
                    <th className="p-2">Try it</th>
                    <th className="p-2">Result</th>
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
                    <tr key={row[0]} className="border-t border-slate-200">
                      {row.map((v, i) => (
                        <td key={i} className="p-2">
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
            <h2 className={heading}>Repeat a calculation in Code Mode</h2>
            <p className="mt-3">Suppose a room measures 4.2 by 3.6 metres. Run these three lines to find the floor area. If the plan changes, edit the first line and run the worksheet again.</p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-100 p-4"><code>{"A = 4.2\nB = 3.6\nA * B"}</code></pre>
            <p className="mt-3">The first area is 15.12 m². Changing A to 4.5 gives 16.2 m². The increase is 1.08 m², the area of the extra strip, 0.3 × 3.6. A separate line for each measurement makes it easier to spot a unit mix-up.</p>
          </section>
          <section>
            <h2 className={heading}>When should you use CalcSolver?</h2>
            <p className="mt-3">
              For an invoice total or a quick square root, use Basic. For a lab
              calculation you need to repeat with different inputs, keep the
              formula visible in Code Mode and edit one assignment. To explore
              how changing a function changes its shape, use Graph or 3D in
              Scientific. For an exact derivative or an integral with steps,
              open the corresponding solver.
            </p>
            <p className="mt-2">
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
            <h2 className={heading}>CalcSolver math solutions</h2>
            <div className="mt-5 grid gap-6">
              {groups.map((group) => (
                <div key={group.title}>
                  <h3 className="text-lg font-bold text-[#102a4a]">
                    {group.title}
                  </h3>
                  <ul className="mt-2 space-y-1">
                    {group.links.map(([text, href]) => (
                      <li key={href}>
                        <Link
                          className="text-sm text-blue-700 underline decoration-blue-200 underline-offset-2 hover:decoration-current"
                          href={href}
                        >
                          {text}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
