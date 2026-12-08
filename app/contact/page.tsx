import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { createMetadata } from "@/lib/seo";

export function generateMetadata() {
  return createMetadata({
    title: "Contact Calculus Solver",
    description: "Contact Calculus Solver about incorrect answers, accessibility, privacy, or general support.",
    path: "/contact",
    indexable: false
  });
}

export default function ContactPage(): React.JSX.Element {
  return <><Header /><main id="main-content" tabIndex={-1} className="mx-auto max-w-[900px] px-4 py-12 sm:px-6 lg:px-8"><p className="text-sm font-semibold text-primary">Contact</p><h1 className="mt-2 text-4xl font-bold text-heading sm:text-5xl">Contact Calculus Solver</h1><p className="mt-5 max-w-2xl text-lg leading-8 text-body">Report an incorrect result, accessibility problem, privacy concern, or broken page. Include the page URL and the exact math input when reporting a solver issue.</p><a href="mailto:contact@calculussolver.net" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-primary px-6 font-semibold text-white hover:bg-primary-hover">contact@calculussolver.net</a><p className="mt-4 text-sm text-body">Do not include passwords, API keys, or other sensitive personal information.</p><section className="mt-8 max-w-2xl"><h2 className="text-xl font-bold">Reporting a math result</h2><p className="mt-2 leading-7">Include the expression exactly as entered, the tool you used, and the result you expected. For trigonometry, include the angle setting. For a limit or definite integral, include the approach point or both bounds.</p></section></main><Footer /></>;
}
