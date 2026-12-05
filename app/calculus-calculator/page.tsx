import { ScientificDesk } from "@/components/calculator/scientific-desk";
import Link from "next/link";
import { Infinity, Sigma, SquareFunction, Waves } from "lucide-react";
import { ScientificCalculusCalculator } from "@/components/calculator/scientific-calculus-calculator";
import { CalculatorFaqs, CalculatorFooter, CalculatorHeader, CalculatorHero, CalculatorHowTo, CalculatorRelatedTools, calculatorSection } from "@/components/calculator/calculator-layout";
import { StaticMath } from "@/components/math/static-math";
import { StructuredData } from "@/components/seo/structured-data";
import {
  breadcrumbStructuredData,
  calculatorApplicationStructuredData,
  createMetadata,
  faqPageStructuredData,
  howToStructuredData,
  webPageStructuredData
} from "@/lib/seo";

const description = "Choose a derivative, integral, or limit for the same function. Enter an expression, set its operation, and inspect the steps and graph.";

export const metadata = createMetadata({ title: "Calculus Calculator for Derivatives, Integrals and Limits | Calculus Solver", description, path: "/calculus-calculator", keywords: ["calculus calculator", "online calculus calculator", "derivative calculator", "integral calculator", "limit calculator", "free math calculator"] });

const faqs = [
  { question: "Is this calculus calculator free to use?", answer: "Yes. It is completely free and does not require an account." },
  { question: "Can I see the steps for every solution?", answer: "Supported calculations include a clear step-by-step explanation alongside the final answer." },
  { question: "Which topics are supported?", answer: "You can calculate derivatives, integrals, limits, series, and many common calculus expressions." },
  { question: "Can I use it on mobile devices?", answer: "Yes. The calculator adapts to phones, tablets, laptops, and desktop screens." },
  { question: "Is there a limit to how many calculations I can do?", answer: "No account or daily calculation limit is required for normal use." }
];
const relatedTools = [{ label: "Algebra Calculator", href: "/algebra-solver" }, { label: "Matrix Calculator", href: "/matrix-calculator" }, { label: "Graphing Calculator", href: "/graphing-calculator" }, { label: "Equation Solver", href: "/equation-solver" }, { label: "Quadratic Calculator", href: "/quadratic-solver" }, { label: "Factor Calculator", href: "/factoring-calculator" }] as const;
const howItWorks = [
  { step: "Choose a topic", description: "Select Derivative, Integral, Limit, or Series." },
  { step: "Enter your function", description: "Type your expression using the editor or math buttons." },
  { step: "Calculate and learn", description: "Get the answer with step-by-step explanations." }
];

export default function CalculusCalculatorPage(): React.JSX.Element {
  const productRule = String.raw`\frac{d}{dx}[u(x)v(x)]=u'(x)v(x)+u(x)v'(x)`;
  const operations = [[SquareFunction, "Derivatives", "Find derivatives using product, quotient, chain, and other rules.", "bg-blue-600"], [Waves, "Integrals", "Compute indefinite and definite integrals with guided solutions.", "bg-violet-600"], [Infinity, "Limits", "Evaluate limits at a point or infinity, one-sided or two-sided.", "bg-cyan-700"], [Sigma, "Series", "Work with sequences, series, sums, and convergence.", "bg-orange-500"]] as const;
  return <div className="min-h-screen overflow-x-hidden bg-[#f6f9fe] text-[#0a234f]">
    <StructuredData data={webPageStructuredData({ name: "Calculus Calculator", description, path: "/calculus-calculator", updatedAt: "2026-12-06" })} />
    <StructuredData data={calculatorApplicationStructuredData({ name: "Calculus Calculator", description, path: "/calculus-calculator", category: "Calculus", features: ["Derivative calculations", "Indefinite and definite integrals", "Limits and series", "Step-by-step explanations", "Function graphing"] })} />
    <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators" }, { name: "Calculus Calculator", path: "/calculus-calculator" }])} />
    <StructuredData data={howToStructuredData({ name: "How to Use the Calculus Calculator", description: "Enter a calculus expression and review its answer and explanation.", steps: howItWorks.map((item) => ({ name: item.step, text: item.description })) })} />
    <StructuredData data={faqPageStructuredData(faqs)} /><CalculatorHeader />
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1240px] px-4 py-10 focus-visible:outline-none sm:px-6 lg:px-8">
      <CalculatorHero h1="Calculus Calculator" subtitle="Choose an operation before entering your function. For x², differentiating gives 2x, while integrating gives x³/3 + C." />
      <ScientificDesk pageTitle="Calculus solver"><ScientificCalculusCalculator variant="calculus" /></ScientificDesk>
      <section className={`${calculatorSection} mt-8`}><h2 className="text-2xl font-bold">What Can This Calculus Calculator Solve?</h2><div className="mt-6 grid gap-5">{operations.map(([Icon, title, text, color]) => <div key={title} className="rounded-xl border border-[#dbe6f6] p-5"><div className="flex items-center gap-3"><span className={`flex h-11 w-11 items-center justify-center rounded-lg text-white ${color}`}><Icon className="h-6 w-6" /></span><h3 className="font-bold">{title}</h3></div><p className="mt-4 text-sm leading-6 text-[#637392]">{text}</p></div>)}</div></section>
      <CalculatorHowTo title="Calculus Calculator" steps={howItWorks} />
      <section className={`${calculatorSection} mt-6 overflow-hidden`}><h2 className="text-2xl font-bold">Common Calculus Examples</h2><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[680px] border-collapse text-left text-sm"><thead><tr className="bg-[#f6f9fe]"><th className="border border-[#dbe6f6] p-3">Problem</th><th className="border border-[#dbe6f6] p-3">Input</th><th className="border border-[#dbe6f6] p-3">Result</th></tr></thead><tbody>{[["Derivative", "d/dx (x² + 3x)", "2x + 3"], ["Integral", "∫ sin(x) dx", "−cos(x) + C"], ["Limit", "lim x→0 sin(x)/x", "1"], ["Product rule", "d/dx (eˣ ln x)", "eˣ ln x + eˣ/x"]].map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="border border-[#dbe6f6] p-3 font-mono text-[#314567]">{cell}</td>)}</tr>)}</tbody></table></div></section>
      <section className={`${calculatorSection} reading-example mt-6`}>
        <h2>Which rule applies to a product?</h2>
        <p>For x² sin(x), the derivative has two terms because either factor can change. The product rule gives 2x sin(x) + x² cos(x). The order matters when you enter this on the keypad: keep x² and cos(x) together in the second term.</p>
        <div className="mt-4 overflow-x-auto"><StaticMath latex={productRule} display="block" /></div>
        <p>Integrating the same expression calls for integration by parts. <Link href="/examples/integral-by-parts" className="underline">Follow the two passes for ∫ x² sin(x) dx</Link> and check the answer by taking its derivative.</p>
      </section>
      <CalculatorFaqs faqs={faqs} />
      <CalculatorRelatedTools tools={relatedTools} />
    </main><CalculatorFooter /></div>;
}
