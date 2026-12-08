import Link from "next/link";
import { DailyChallengeGame } from "@/components/daily-challenge/daily-challenge-game";
import { EditorialFooter, EditorialHeader } from "@/components/marketing/solver-landing-page";
import { SolverShell } from "@/components/solver/solver-shell";
import { StructuredData } from "@/components/seo/structured-data";
import { getDailyChallenge, getDayNumber, getTodayKey } from "@/lib/daily-challenge";
import { breadcrumbStructuredData, createMetadata, dailyChallengeStructuredData, faqPageStructuredData, webPageStructuredData } from "@/lib/seo";

export const revalidate = 3600;

export function generateMetadata() {
  return createMetadata({
    title: "Daily Calculus Challenge",
    description: "Solve a new calculus or algebra challenge every day with progressive hints, scoring, and a locally saved streak.",
    path: "/daily-challenge",
    keywords: ["daily math challenge", "calculus challenge", "math puzzle", "daily math problem", "math streak"]
  });
}
const faqs = [
  { question: "What is the Daily Math Challenge?", answer: "Every day brings a new derivative, integral, limit, or algebra problem with progressive hints." },
  { question: "When does the challenge reset?", answer: "The challenge resets at midnight UTC and the page shows the time remaining." },
  { question: "How does scoring work?", answer: "You start with 100 points. Hints and incorrect attempts reduce the available score." },
  { question: "Does my progress persist if I refresh?", answer: "Yes. Your current challenge progress and completion state are saved locally." },
  { question: "What is the streak?", answer: "Your streak counts consecutive days on which you solve the daily challenge." }
];
const tools = [["Derivative Solver", "/derivative-calculator", "d/dx"], ["Integral Solver", "/integral-calculator", "∫"], ["Limit Solver", "/limit-calculator", "lim"], ["Series Solver", "/calculus-calculator", "Σ"], ["Equation Solver", "/equation-solver", "y″"], ["Algebra Solver", "/algebra-solver", "x"]] as const;
const examples = ["∫ x² cos(x) dx", "lim x→∞ (1 + 1/x)ˣ", "d/dx (x³ sin(x))", "d/dx ln(x)", "lim x→0 sin(x)/x", "∫ eˣ cos(x) dx"];

export default function DailyChallengePage(): React.JSX.Element {
  const now = new Date();
  const challenge = getDailyChallenge(now);
  const dateKey = getTodayKey(now);
  const dayNumber = getDayNumber(now);
  const description = "Solve a new calculus or algebra challenge every day with progressive hints, scoring, and a locally saved streak.";

  return <div className="min-h-screen bg-[radial-gradient(circle_at_50%_0%,#fff_0%,#f8fbff_52%,#f1f6fd_100%)] text-[#071f4a]"><StructuredData data={webPageStructuredData({ name: "Daily Calculus Challenge", description, path: "/daily-challenge", updatedAt: dateKey })} /><StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Daily Challenge", path: "/daily-challenge" }])} /><StructuredData data={dailyChallengeStructuredData({ name: `Daily ${challenge.category} Challenge`, description: challenge.problem, path: "/daily-challenge", category: challenge.category, difficulty: challenge.difficulty, dateKey })} /><StructuredData data={faqPageStructuredData(faqs)} /><EditorialHeader active="calculus" />
    <main id="main-content" tabIndex={-1} className="focus-visible:outline-none">
      <header className="mx-auto max-w-3xl px-4 pt-10">
        <h1 className="font-serif text-4xl sm:text-5xl">Daily Calculus Challenge</h1>
        <p className="mt-3 leading-7">Try today’s problem on paper, then enter your answer below. If you get stuck, reveal a hint and try the next step yourself.</p>
      </header>
      <section className="mx-auto max-w-3xl px-4 py-5"><DailyChallengeGame initial={{ challenge, dateKey, dayNumber }} /></section>
      <details className="mx-auto max-w-3xl px-4 py-4">
        <summary className="cursor-pointer text-lg font-semibold text-[#0757b5]">Check your working with the solver</summary>
        <div className="mt-4"><SolverShell mode="auto" /></div>
      </details>
      <section className="reading-example mx-auto max-w-3xl px-4 py-8">
        <h2>What is the Daily Calculus Challenge?</h2>
        <p>It is a daily practice problem with a score, optional hints and a worked explanation. A new question appears each day at midnight UTC.</p>
        <h2>How to use the challenge</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Read the problem and write down the rule you think applies.</li>
          <li>Enter your answer and check it. Open one hint if you get stuck.</li>
          <li>Compare your working with the explanation. Find the first step where the two paths differ.</li>
        </ol>
        <h2>Key Features</h2>
        <ul className="list-disc pl-6">
          <li>Reveal hints one at a time.</li>
          <li>Check a difficult step in the expandable solver.</li>
          <li>Track consecutive days of practice in this browser.</li>
        </ul>
        <h2>What should you try before revealing a hint?</h2>
        <p>Write down the operation and one prediction. For a derivative, estimate the sign of the slope. For a definite integral, look for intervals where the curve is below zero. After submitting, compare the answer with that prediction. If they disagree, rewind to the first step that changes the sign.</p>
        <h2>A practice integral that takes two passes</h2>
        <p>For ∫ x² cos(x) dx, take x² as the part to differentiate. Its derivative drops to 2x, then to 2 on the next pass. That is what makes integration by parts a good fit here.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>The first pass gives x² sin(x) − ∫ 2x sin(x) dx.</li>
          <li>Apply the same rule to the remaining integral. Since ∫ sin(x) dx = −cos(x), you get ∫ 2x sin(x) dx = −2x cos(x) + 2 sin(x).</li>
          <li>Substitute and distribute the minus sign. The result is x² sin(x) + 2x cos(x) − 2 sin(x) + C.</li>
        </ol>
        <p>Differentiate your answer to check it. The two terms in 2x sin(x) cancel, as do the two terms in 2 cos(x). Only x² cos(x) remains.</p>
        <h2>Pick another problem</h2>
        <ul>{examples.map((example) => <li key={example}><Link href={`/?q=${encodeURIComponent(example)}`}>{example}</Link></li>)}</ul>
        <h2>Open a calculator for one step</h2>
        <ul>{tools.map(([title, href]) => <li key={href}><Link href={href}>{title}</Link></li>)}</ul>
      </section>
      <section className="mx-auto max-w-[1080px] px-4 py-10"><h2 className="text-center font-serif text-3xl">Frequently Asked Questions</h2><div className="mt-6 divide-y divide-[#d9e4f3] rounded-xl border border-[#d9e4f3] bg-white">{faqs.map((faq) => <details key={faq.question} className="px-5 py-4"><summary className="cursor-pointer list-none text-sm font-semibold after:float-right after:content-['›']">{faq.question}</summary><p className="mt-3 text-sm leading-6 text-[#5f6f8d]">{faq.answer}</p></details>)}</div></section>
      <section className="reading-example mx-auto max-w-3xl px-4 pb-10">
        <h2>What to remember</h2>
        <p>Before leaving, try the problem once more with the explanation closed. If you can explain why the first step works, you can use the same idea on a new question.</p>
      </section>
    </main><EditorialFooter /></div>;
}
