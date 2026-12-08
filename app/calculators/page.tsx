import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/seo/structured-data";
import { getCalculatorPage } from "@/data/calculator-pages";
import { allCalculatorTools, calculatorGroups } from "@/data/calculator-tools";
import { breadcrumbStructuredData, collectionPageStructuredData, createMetadata, webPageStructuredData } from "@/lib/seo";

const description = "Choose a math calculator by the operation you need: differentiate a function, solve an equation, multiply matrices, or convert a fraction.";

export function generateMetadata() {
  return createMetadata({
    title: "Math Calculator Directory by Topic | Calculus Solver",
    description,
    path: "/calculators"
  });
}

export default function CalculatorsPage(): React.JSX.Element {
  return <>
    <StructuredData data={webPageStructuredData({ name: "Online Math Calculators", description, path: "/calculators", updatedAt: "2026-12-08" })} />
    <StructuredData data={collectionPageStructuredData(allCalculatorTools.map((tool) => ({ name: tool.label, path: tool.href, description: getCalculatorPage(tool.href.slice(1))?.metadata.description ?? "Choose a calculus operation for a function." })), { name: "Online Math Calculators", description, path: "/calculators" })} />
    <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators" }])} />
    <Header /><main id="main-content" tabIndex={-1} className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8"><header className="max-w-3xl"><p className="text-sm font-semibold text-primary">All tools</p><h1 className="mt-2 text-4xl font-bold text-heading sm:text-5xl">Online Math Calculators</h1><p className="mt-4 text-lg leading-8 text-body">Pick the operation your problem asks for. A derivative gives a rate of change, a definite integral adds up a quantity over an interval, and an equation solver finds values that make two sides equal.</p><p className="mt-4"><Link className="font-semibold text-blue-700 underline" href="/calcsolver">Open CalcSolver scientific calculator</Link></p></header><div className="mt-10 space-y-10">{calculatorGroups.map((group) => <section key={group.label}><h2 className="text-2xl font-semibold text-heading">{group.label}</h2><div className="mt-4 grid gap-3">{group.tools.map((tool) => <Link key={tool.href} href={tool.href} className="group flex min-h-16 items-center justify-between rounded-xl border border-[#d9e4f3] bg-white px-5 py-4 font-medium text-heading shadow-sm hover:border-primary"><span><strong className="block">{tool.label}</strong><span className="mt-1 block text-sm leading-6 text-slate-600">{getCalculatorPage(tool.href.slice(1))?.metadata.description ?? "Use one workspace for derivatives, integrals, limits, and series."}</span></span><ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" /></Link>)}</div></section>)}</div></main><Footer />
  </>;
}
