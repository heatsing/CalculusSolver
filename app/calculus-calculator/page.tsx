import Link from "next/link";
import { Infinity, Sigma, SquareFunction, Waves } from "lucide-react";
import ClientComp from "@/components/calculator/ClientComp";
import { CalculatorFaqs, CalculatorTakeaway, CalculatorFooter, CalculatorHeader, CalculatorHero, CalculatorHowTo, CalculatorRelatedTools, calculatorSection } from "@/components/calculator/calculator-layout";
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

export function generateMetadata() {
  return createMetadata({
    title: "Calculus Calculator for Derivatives, Integrals and Limits | Calculus Solver",
    description,
    path: "/calculus-calculator",
    keywords: ["calculus calculator", "online calculus calculator", "derivative calculator", "integral calculator", "limit calculator", "free math calculator"]
  });
}

const faqs = [
  { question: "Should I differentiate or integrate a velocity function?", answer: "Differentiate velocity to get acceleration at an instant. Integrate velocity between two times to find displacement over that interval." },
  { question: "Why does a definite integral give a negative answer?", answer: "With increasing bounds, the part below the x-axis contributes a negative amount. For total geometric area, split the interval at the crossings and add the magnitudes." },
  { question: "How do I type a limit that gives zero over zero?", answer: "Select Limit and enter lim x->0 sin(x)/x. Direct substitution gives 0/0. The limiting value is 1 when x is measured in radians." },
  { question: "When do I use both the product rule and the chain rule?", answer: "For x² sin(3x), use the product rule on the two factors. Differentiating the sine also brings out a factor of 3, giving 2x sin(3x) + 3x² cos(3x)." },
  { question: "How can I check an antiderivative without repeating the integral?", answer: "Differentiate your proposed answer. For example, the derivative of x³/3 + 7 is x². Any constant in place of 7 gives the same check." }
];
const relatedTools = [{ label: "Algebra Calculator", href: "/algebra-solver" }, { label: "Matrix Calculator", href: "/matrix-calculator" }, { label: "Graphing Calculator", href: "/graphing-calculator" }, { label: "Equation Solver", href: "/equation-solver" }, { label: "Quadratic Calculator", href: "/quadratic-solver" }, { label: "Factor Calculator", href: "/factoring-calculator" }] as const;
const howItWorks = [
  { step: "Choose a topic", description: "Choose Derivative for a slope, Integral for accumulation, Limit for nearby values, or Series for a sum." },
  { step: "Enter your function", description: "For a product rule example, select Derivative and type x^2 * sin(x)." },
  { step: "Check the two terms", description: "Select Calculate with steps. Look for one term from differentiating x² and another from differentiating sin(x)." }
];

export default function CalculusCalculatorPage(): React.JSX.Element {
  const productRule = String.raw`\frac{d}{dx}[u(x)v(x)]=u'(x)v(x)+u(x)v'(x)`;
  const operations = [[SquareFunction, "Derivatives", "Find derivatives using product, quotient, chain, and other rules.", "bg-blue-600"], [Waves, "Integrals", "Compute indefinite and definite integrals with guided solutions.", "bg-violet-600"], [Infinity, "Limits", "Evaluate limits at a point or infinity, one-sided or two-sided.", "bg-cyan-700"], [Sigma, "Series", "Add the terms of a finite series over a specified range.", "bg-orange-500"]] as const;
  return <div className="min-h-screen overflow-x-hidden bg-[#f6f9fe] text-[#0a234f]">
    <StructuredData data={webPageStructuredData({ name: "Calculus Calculator", description, path: "/calculus-calculator", updatedAt: "2026-12-08" })} />
    <StructuredData data={calculatorApplicationStructuredData({ name: "Calculus Calculator", description, path: "/calculus-calculator", category: "Calculus", features: ["Derivative calculations", "Indefinite and definite integrals", "Limits and series", "Step-by-step explanations", "Function graphing"] })} />
    <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators" }, { name: "Calculus Calculator", path: "/calculus-calculator" }])} />
    <StructuredData data={howToStructuredData({ name: "How to Use the Calculus Calculator", description: "Enter a calculus expression and review its answer and explanation.", steps: howItWorks.map((item) => ({ name: item.step, text: item.description })) })} />
    <StructuredData data={faqPageStructuredData(faqs)} /><CalculatorHeader />
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1240px] px-4 py-10 focus-visible:outline-none sm:px-6 lg:px-8">
      <CalculatorHero h1="Calculus Calculator" subtitle="Choose an operation before entering your function. For x², differentiating gives 2x, while integrating gives x³/3 + C." />
      <ClientComp path="/calculus-calculator" title="Calculus Calculator" mode="calculus" />
      <section className="reading-example mx-auto max-w-3xl py-8">
        <h2>What is a calculus calculator?</h2>
        <p>A calculus calculator applies an operation to a function. If a pump delivers 2t liters per minute, the derivative tells you how quickly the flow rate changes. The integral from minute 0 to minute 3 tells you how much water came through, a total of 9 liters.</p>
      </section>
      <CalculatorHowTo title="Calculus Calculator" steps={howItWorks} />
      <section className={`${calculatorSection} mt-8`}><h2 className="text-2xl font-bold">Key Features</h2><div className="mt-6 grid gap-5">{operations.map(([Icon, title, text, color]) => <div key={title} className="rounded-xl border border-[#dbe6f6] p-5"><div className="flex items-center gap-3"><span className={`flex h-11 w-11 items-center justify-center rounded-lg text-white ${color}`}><Icon className="h-6 w-6" /></span><h3 className="font-bold">{title}</h3></div><p className="mt-4 text-sm leading-6 text-[#637392]">{text}</p></div>)}</div></section>
      <section className={`${calculatorSection} mt-6 overflow-hidden`}><h2 className="text-2xl font-bold">Common Calculus Examples</h2><div className="mt-5 overflow-x-auto"><table className="w-full min-w-[680px] border-collapse text-left text-sm"><thead><tr className="bg-[#f6f9fe]"><th className="border border-[#dbe6f6] p-3">Problem</th><th className="border border-[#dbe6f6] p-3">Input</th><th className="border border-[#dbe6f6] p-3">Result</th></tr></thead><tbody>{[["Derivative", "d/dx (x² + 3x)", "2x + 3"], ["Integral", "∫ sin(x) dx", "−cos(x) + C"], ["Limit", "lim x→0 sin(x)/x", "1"], ["Product rule", "d/dx (eˣ ln x)", "eˣ ln x + eˣ/x"]].map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell} className="border border-[#dbe6f6] p-3 font-mono text-[#314567]">{cell}</td>)}</tr>)}</tbody></table></div></section>
      <section className={`${calculatorSection} reading-example mt-6`}>
        <h2>Which rule applies to a product?</h2>
        <p>For x² sin(x), the derivative has two terms because either factor can change. The product rule gives 2x sin(x) + x² cos(x). The order matters when you enter this on the keypad: keep x² and cos(x) together in the second term.</p>
        <div className="mt-4 overflow-x-auto"><StaticMath latex={productRule} display="block" /></div>
        <p>Integrating the same expression calls for integration by parts. <Link href="/examples/integral-by-parts" className="underline">Follow the two passes for ∫ x² sin(x) dx</Link> and check the answer by taking its derivative.</p>
      </section>
      <CalculatorFaqs faqs={faqs} />
      <CalculatorTakeaway>Use the units to check your choice. Starting with liters per minute, integration over minutes gives liters. Differentiation gives liters per minute squared.</CalculatorTakeaway>
      <CalculatorRelatedTools tools={relatedTools} />
    </main><CalculatorFooter /></div>;
}
