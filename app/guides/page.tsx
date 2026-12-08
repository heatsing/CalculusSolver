import Link from "next/link";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StructuredData } from "@/components/seo/structured-data";
import { guideCategories, guides } from "@/data/guides";
import { breadcrumbStructuredData, collectionPageStructuredData, createMetadata } from "@/lib/seo";

const title = "Calculus and Algebra Guides";
const description = "Choose a mathematical method by the question in front of you. Explore limits, derivatives, integrals, algebra and matrices through worked problems and independent checks.";
const categoryCopy = {
  Calculus: "Start with limits for nearby behavior, derivatives for a local rate, or integrals for change over an interval. Sequences, series and gradients extend those ideas to new settings.",
  Algebra: "What should the answer look like? Solving an equation gives a set of values. Factoring rewrites a polynomial as a product. Simplifying keeps the same values on the original domain.",
  "Linear Algebra": "Read a matrix as a transformation. Its dimensions tell you which inputs it accepts, and the order in a product tells you which transformation acts first."
};
const path = "/guides";
const linkStyle = "font-semibold text-[#0757b5] underline decoration-[#a1bddd] underline-offset-4 hover:decoration-current";
const categoryId = (category: string) => "category-" + category.toLowerCase().replace(/\s+/g, "-");
export function generateMetadata() {
  return createMetadata({ title, description, path });
}

export default function GuidesPage(): React.JSX.Element {
  const collection = collectionPageStructuredData(
    guides.map((guide) => ({ name: guide.title, description: guide.description, path: path + "/" + guide.slug })),
    { name: title, description, path }
  );
  return (
    <>
      <StructuredData data={collection} />
      <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Guides", path }])} />
      <Header />
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-[820px] px-5 pb-16 pt-8 text-[#142e4b] sm:px-8 sm:pt-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[#485f79]"><Link href="/" className="underline">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Guides</span></nav>
        <header className="mt-6">
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-4 text-lg leading-8">A rate at one instant and a total over an hour call for different mathematics, even when both questions start with the same formula. Choose a guide below to see how to recognize the method and check the answer.</p>
          <nav aria-label="Guide topics" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {guideCategories.map((category) => <a key={category} href={"#" + categoryId(category)} className={linkStyle}>{category}</a>)}
          </nav>
        </header>

        <section aria-labelledby="compare-questions" className="my-9 rounded-lg border-l-4 border-[#2d668e] bg-[#f0f5fa] px-5 py-5 sm:px-7">
          <h2 id="compare-questions" className="text-xl font-bold">One velocity graph, two different answers</h2>
          <p className="mt-2 leading-7">A cart moves backward 1 metre and then forward 4 metres. How far from its starting point does it finish? Add the signed changes to get 3 metres forward. How far did it travel? Count both legs and you get 5 metres. The <Link className={linkStyle} href="/guides/integration-basics#worked-example">integration guide</Link> shows how to read both quantities from the velocity graph.</p>
        </section>

        {guideCategories.map((category) => (
          <section key={category} aria-labelledby={categoryId(category)} className="mt-10">
            <h2 id={categoryId(category)} className="scroll-mt-24 text-3xl font-bold tracking-tight">{category}</h2>
            <p className="mt-2 leading-7 text-[#485f79]">{categoryCopy[category]}</p>
            <ul className="mt-4 divide-y divide-[#d6e1eb] border-y border-[#d6e1eb]">
              {guides.filter((guide) => guide.category === category).map((guide) => (
                <li key={guide.slug} className="py-5">
                  <h3 className="text-xl font-semibold"><Link href={path + "/" + guide.slug} className={linkStyle}>{guide.shortTitle}</Link></h3>
                  <p className="my-2 leading-7">{guide.description}</p>
                  <Link href={path + "/" + guide.slug + "#worked-example"} className="text-sm text-[#0757b5] underline underline-offset-4">Worked problem<span className="sr-only"> in {guide.shortTitle}</span></Link>
                  <span aria-hidden="true" className="mx-2 text-[#657991]">·</span>
                  <Link href={guide.calculator.href} className="text-sm text-[#0757b5] underline underline-offset-4">{guide.calculator.label}</Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="mt-10 leading-7">Looking for a particular problem? <Link className={linkStyle} href="/examples">Browse worked math examples</Link> by topic or expression.</p>
      </main>
      <Footer />
    </>
  );
}
