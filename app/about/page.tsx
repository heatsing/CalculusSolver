import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbStructuredData, createMetadata, webPageStructuredData } from "@/lib/seo";

const description = "Learn how Calculus Solver combines symbolic mathematics, result verification, editorial review, and optional AI explanations to support math learning.";

export function generateMetadata() {
  return createMetadata({ title: "About Calculus Solver", description, path: "/about" });
}

export default function AboutPage(): React.JSX.Element {
  return <>
    <StructuredData data={webPageStructuredData({ name: "About Calculus Solver", description, path: "/about", updatedAt: "2026-12-06" })} />
    <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
    <Header /><main id="main-content" tabIndex={-1} className="mx-auto max-w-[1000px] px-4 py-12 sm:px-6 lg:px-8"><p className="text-sm font-semibold text-primary">About</p><h1 className="mt-2 text-4xl font-bold text-heading sm:text-5xl">About Calculus Solver</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-body">Calculus Solver is a free educational workspace focused on calculus and the algebra needed to learn it. The product is designed to expose the method behind an answer, not to replace mathematical judgment.</p><div className="mt-10 space-y-8 text-base leading-8 text-body">
    <section><h2 className="text-2xl font-semibold text-heading">Which parts run in the browser?</h2><p className="mt-3">The scientific keypad evaluates numeric expressions in your browser. The step-by-step form sends the problem to the solver. For example, entering sin(30) on the keypad in degree mode gives 0.5. Asking for the derivative of sin(x) gives a function, cos(x), under the usual radian convention.</p></section>
    <section><h2 className="text-2xl font-semibold text-heading">How answers are produced</h2><p className="mt-3">Supported expressions are parsed and computed with symbolic or numerical math engines. Deterministic checks run separately where possible: equation candidates can be substituted into the original equation, derivatives can be compared symbolically or numerically, and calculator inputs are validated before a result is presented.</p><p className="mt-3">When an AI explanation provider is configured, it may turn a computed result into clearer teaching language. AI text does not replace the underlying calculation or verification status, and the interface distinguishes a verified result from an explanation.</p></section>
    <section><h2 className="text-2xl font-semibold text-heading">Editorial and example policy</h2><p className="mt-3">Guides and worked examples are maintained by the Calculus Solver editorial team. Examples state the method, show ordered transformations, separate the final answer, and include a common mistake when it helps learning. We do not publish invented author credentials or imply that automated output is a formal proof.</p><p className="mt-3">Pages are updated when their mathematical explanation, supported input, or tool behavior changes. Cosmetic build activity alone is not treated as a content review.</p></section>
    <section><h2 className="text-2xl font-semibold text-heading">Accuracy, limitations, and corrections</h2><p className="mt-3">No online solver can guarantee every result for every notation. Ambiguous input, domain restrictions, discontinuities, branch choices, and unsupported symbolic forms can change what a correct answer requires. Users should review assumptions and course conventions before relying on an answer.</p><p className="mt-3">If you find an incorrect result, send the exact input, page URL, expected answer, and any relevant domain assumptions to <a className="font-semibold text-primary hover:underline" href="mailto:contact@calculussolver.net">contact@calculussolver.net</a>. Reproducible mathematical errors are prioritized for correction.</p></section>
    <section><h2 className="text-2xl font-semibold text-heading">Privacy and responsible use</h2><p className="mt-3">Calculus Solver does not require an account. Review the <a className="font-semibold text-primary hover:underline" href="/privacy">privacy policy</a> for how submitted problems, local history, optional AI processing, and feedback are handled. Use the site to learn and check work, not to bypass course rules or substitute for a required proof.</p></section>
    <p className="text-sm text-body">Editorial process last reviewed: August 10, 2026.</p>
  </div></main><Footer /></>;
}
