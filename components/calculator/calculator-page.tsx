import { calculatorChecks } from "@/data/calculator-checks";
import { ScientificDesk } from "@/components/calculator/scientific-desk";
import { ToolCalculatorWorkspace } from "@/components/calculator/tool-calculator-workspace";
import { ScientificCalculusCalculator } from "@/components/calculator/scientific-calculus-calculator";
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
  CalculatorBenefits,
  CalculatorExample,
  CalculatorFaqs,
  CalculatorFooter,
  CalculatorHeader,
  CalculatorHero,
  CalculatorHowTo,
  CalculatorDeepLearningContent,
  CalculatorLearningContent,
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

export function CalculatorPage({ title, description, path, mode, h1, subtitle, eyebrow, exampleLatex, howItWorks, faqs, relatedTools, heroRelatedTools = [], category = "Mathematics", updatedAt, educationalContent, qualityContent, learningLinks = [] }: CalculatorPageProps): React.JSX.Element {
  const check = calculatorChecks[path.slice(1)];
  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#0a234f]">
      <StructuredData data={webPageStructuredData({ name: h1, description, path, updatedAt })} />
      <StructuredData data={calculatorApplicationStructuredData({ name: title, description, path, category, features: howItWorks.map((item) => item.description) })} />
      <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Calculators", path: "/calculators" }, { name: h1, path }])} />
      <StructuredData data={faqPageStructuredData(faqs)} />
      <CalculatorHeader />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-[1160px] px-4 py-9 focus-visible:outline-none sm:px-6 sm:py-11 lg:px-8">
        <CalculatorHero h1={h1} subtitle={subtitle} eyebrow={eyebrow} relatedLinks={heroRelatedTools} />
        <ScientificDesk pageTitle={title}>
        {path === "/derivative-calculator" || path === "/integral-calculator" || path === "/limit-calculator"
          ? <ScientificCalculusCalculator variant={path === "/derivative-calculator" ? "derivative" : path === "/integral-calculator" ? "integral" : "limit"} />
          : <ToolCalculatorWorkspace title={title} mode={mode} />}
        </ScientificDesk>
        <div className="mt-6"><CalculatorBenefits /></div>
        {check && <section className="reading-example mx-auto max-w-3xl py-8"><h2>{check[0]}</h2><p>Try <code>{check[1]}</code> in the solver.</p><p>{check[2]}</p><p>{check[3]}</p></section>}
        <CalculatorHowTo title={title} steps={howItWorks} />
        {!qualityContent && <CalculatorExample latex={exampleLatex} />}
        {qualityContent && <CalculatorDeepLearningContent title={title} content={qualityContent} />}
        {!qualityContent && <CalculatorTopicLinks links={learningLinks} />}
        {!qualityContent && educationalContent && <CalculatorLearningContent title={title} content={educationalContent} />}
        <CalculatorFaqs faqs={faqs} />
        <CalculatorRelatedTools tools={relatedTools} />
      </main>
      <CalculatorFooter />
    </div>
  );
}
