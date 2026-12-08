import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/seo/structured-data";
import { examplesData } from "@/data/examples";
import { breadcrumbStructuredData, collectionPageStructuredData, createMetadata, webPageStructuredData } from "@/lib/seo";
import { TwoThirdsExample } from "@/components/fractions/two-thirds-example";
import ExamplesClient from "./examples-client";

const description = "Work through derivatives, limits, equations and fraction problems. Check each method with a changed input or compare equivalent fractions on an interactive strip.";

export function generateMetadata() {
  return createMetadata({
    title: "Worked Math Examples | Calculus Solver",
    description,
    path: "/examples",
    keywords: [
      "math examples",
      "calculus examples",
      "algebra examples",
      "derivative examples",
      "integral examples",
      "limit examples",
      "graph examples"
    ]
  });
}

export default function ExamplesPage(): React.JSX.Element {
  const rows = [
    {
      id: "two-thirds",
      category: "Fractions" as const,
      searchText: "What fractions are equivalent to 2/3? Equivalent fractions 4/6 two thirds",
      content: <a href="#two-thirds" className="rounded-card border border-border bg-white p-5 shadow-sm hover:border-blue-500"><span className="text-sm font-semibold text-blue-700">Fractions</span><p className="mt-2 font-semibold">What fractions are equivalent to 2/3?</p><p className="mt-1 text-sm text-slate-600">Split a strip into sixths, ninths or twelfths and check the result.</p></a>
    },
    ...examplesData.map((example) => ({
      id: example.id,
      category: example.category,
      searchText: [example.problem, example.category, example.operation].join(" "),
      content: (
          <Link
            prefetch={false}
            href={`/examples/${example.id}`}
            className="group flex flex-col justify-between rounded-card border border-border bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Badge variant="secondary">{example.category}</Badge>
                <span className="text-xs text-body">{example.difficulty}</span>
              </div>
              <p className="text-base font-medium text-heading">{example.problem}</p>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-soft text-sm font-semibold text-primary">
                {example.symbol}
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                Try this problem <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
      )
    }))
  ];

  return (
    <>
      <StructuredData data={webPageStructuredData({ name: "Worked Math Examples", description, path: "/examples", updatedAt: "2026-12-08" })} />
      <StructuredData data={collectionPageStructuredData(examplesData.map((example) => ({ name: example.problem, path: `/examples/${example.id}`, description: `${example.difficulty} ${example.category.toLowerCase()} example with a worked solution.` })), { name: "Worked Math Examples", description, path: "/examples" })} />
      <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Examples", path: "/examples" }])} />
      <Header />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-content px-4 py-10 sm:px-6 lg:px-8 focus-visible:outline-none">
        <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">Worked Math Examples</h1>
        <p className="mt-4 max-w-3xl leading-7 text-body">Choose a problem that uses the same method as yours. Each solution follows the algebra through to the answer. Then change one condition, such as the sign in a binomial or the upper bound of an integral, and check what happens.</p>
        <p className="mt-4 max-w-2xl text-lg text-body">
          Find a worked problem below, or start with <a href="#two-thirds" className="text-blue-700 underline">why 2/3 and 4/6 cover the same part of a whole</a>.
        </p>
        <ExamplesClient rows={rows} />
        <TwoThirdsExample />
      </main>
      <Footer />
    </>
  );
}
