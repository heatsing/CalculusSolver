import { FractionExampleLinks } from "@/components/fractions/fraction-example-links";
import { calculatorChecks } from "@/data/calculator-checks";
import ClientComp from "./ClientComp";
import { StructuredData } from "@/components/seo/structured-data";
import type { CalculatorEducationalContent } from "@/data/calculator-pages";
import type { CalculatorQualityContent } from "@/data/calculator-quality-content";
import {
  breadcrumbStructuredData,
  calculatorApplicationStructuredData,
  faqPageStructuredData,
  webPageStructuredData
} from "@/lib/seo";
import {
  CalculatorExample,
  CalculatorFaqs,
  CalculatorFooter,
  CalculatorHeader,
  CalculatorHero,
  CalculatorHowTo,
  CalculatorDeepLearningContent,
  CalculatorFeatures,
  CalculatorTakeaway,
  CalculatorRelatedTools,
  CalculatorTopicLinks,
  type CalculatorFaq,
  type CalculatorStep,
  type CalculatorToolLink
} from "@/components/calculator/calculator-layout";

export type CalculatorPageProps = {
  title: string;
  description: string;
  path: string;
  mode: string;
  h1: string;
  subtitle: string;
  definition: string;
  features: string[];
  takeaway: string;
  eyebrow?: string;
  exampleLatex: string;
  howItWorks: CalculatorStep[];
  faqs: CalculatorFaq[];
  relatedTools: CalculatorToolLink[];
  heroRelatedTools?: readonly CalculatorToolLink[];
  category?: string;
  updatedAt?: string;
  educationalContent?: CalculatorEducationalContent;
  qualityContent?: CalculatorQualityContent;
  learningLinks?: readonly { label: string; href: string }[];
};

export function CalculatorPage({ title, description, path, mode, h1, subtitle, definition, features, takeaway, eyebrow, exampleLatex, howItWorks, faqs, relatedTools, heroRelatedTools = [], category = "Mathematics", updatedAt, educationalContent, qualityContent, learningLinks = [] }: CalculatorPageProps): React.JSX.Element {
  const check = calculatorChecks[path.slice(1)];
  const subject = title.toLowerCase()
    .replace("simplify calculator", "expression simplifier")
    .replace("complex numbers calculator", "complex number calculator")
    .replace("sum of series calculator", "series sum calculator")
    .replace("lcm", "LCM")
    .replace("pythagorean", "Pythagorean");
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#0a234f]">
      <StructuredData data={webPageStructuredData({ name: h1, description, path, updatedAt })} />
      <StructuredData data={calculatorApplicationStructuredData({ name: title, description, path, category, features })} />
      <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators" }, { name: h1, path }])} />
      <StructuredData data={faqPageStructuredData(faqs)} />
      <CalculatorHeader />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1160px] px-4 py-9 focus-visible:outline-none sm:px-6 sm:py-11 lg:px-8">
        <CalculatorHero h1={h1} subtitle={subtitle} eyebrow={eyebrow} relatedLinks={heroRelatedTools} />
        <ClientComp path={path} mode={mode} title={title} />
        <section className="reading-example mx-auto max-w-3xl py-8">
          <h2>What is {/^(?:[aeiou]|LCM)/i.test(subject) ? "an" : "a"} {subject}?</h2>
          <p>{definition}</p>
        </section>
        <CalculatorHowTo title={title} steps={howItWorks} />
        <CalculatorFeatures features={features} />
        {path === "/fraction-calculator" && <FractionExampleLinks family="equivalent-fractions" />}
        {path === "/percentage-calculator" && <FractionExampleLinks family="percent-decimal" />}
        {check && <section className="reading-example mx-auto max-w-3xl py-8"><h2>{check[0]}</h2><p>Try <code>{check[1]}</code> in the solver.</p><p>{check[2]}</p><p>{check[3]}</p></section>}
        {!qualityContent && <CalculatorExample latex={exampleLatex} />}
        {qualityContent && <CalculatorDeepLearningContent title={title} content={qualityContent} />}
        {!qualityContent && <CalculatorTopicLinks links={learningLinks} />}
        {!qualityContent && educationalContent && (
          <section className="reading-example py-8">
            <h2>Common mistakes</h2>
            <ul className="list-disc pl-5">{educationalContent.commonMistakes.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        <CalculatorFaqs faqs={faqs} />
        <CalculatorTakeaway>{takeaway}</CalculatorTakeaway>
        <CalculatorRelatedTools tools={relatedTools} />
      </main>
      <CalculatorFooter />
    </div>
  );
}
