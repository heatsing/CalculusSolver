import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StructuredData } from "@/components/seo/structured-data";
import { examplesData } from "@/data/examples";
import { breadcrumbStructuredData, collectionPageStructuredData, createMetadata, webPageStructuredData } from "@/lib/seo";
import { TwoThirdsExample } from "@/components/fractions/two-thirds-example";
import ExamplesClient from "./examples-client";

const description = "Work through derivatives, limits, equations and fraction problems. Check each method with a changed input or compare equivalent fractions on an interactive strip.";

export const metadata = createMetadata({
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

export default function ExamplesPage(): React.JSX.Element {
  return (
    <>
      <StructuredData data={webPageStructuredData({ name: "Worked Math Examples", description, path: "/examples", updatedAt: "2026-12-06" })} />
      <StructuredData data={collectionPageStructuredData(examplesData.map((example) => ({ name: example.problem, path: `/examples/${example.id}`, description: `${example.difficulty} ${example.category.toLowerCase()} example with a worked solution.` })), { name: "Worked Math Examples", description, path: "/examples" })} />
      <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Examples", path: "/examples" }])} />
      <Header />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-content px-4 py-10 sm:px-6 lg:px-8 focus-visible:outline-none">
        <ExamplesClient />
        <TwoThirdsExample />
      </main>
      <Footer />
    </>
  );
}
