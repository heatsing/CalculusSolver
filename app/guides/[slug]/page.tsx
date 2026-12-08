import { guidePractice } from "@/data/guide-practice";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, Calculator } from "lucide-react";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { StaticMath } from "@/components/math/static-math";
import { StructuredData } from "@/components/seo/structured-data";
import { getGuide, guides, type GuideFigure } from "@/data/guides";
import { exampleDetails } from "@/data/example-details";
import { breadcrumbStructuredData, createMetadata, learningResourceStructuredData } from "@/lib/seo";

type GuidePageProps = { params: Promise<{ slug: string }> };

function LessonFigure({ figure }: { figure: GuideFigure }): React.JSX.Element {
  return (
    <figure className="mt-5">
      <Image src={figure.src} width={1105} height={586} alt={figure.alt}
        sizes="(max-width: 820px) 92vw, 760px" loading="lazy" className="h-auto w-full rounded-lg" />
      <figcaption className="mt-2 text-sm leading-6 text-[#435a74]">{figure.caption}</figcaption>
    </figure>
  );
}

// Unknown slugs must 404 before the root loading shell is sent. Calling
// notFound() after params resolve still prerenders that shell as HTTP 200.
export const dynamicParams = false;

export function generateStaticParams(): { slug: string }[] {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) {
    notFound();
  }
  return createMetadata({
    title: guide.title + " | Calculus Solver",
    description: guide.description,
    path: `/guides/${guide.slug}`,
    keywords: [guide.shortTitle.toLowerCase(), guide.category.toLowerCase(), "math guide", "worked examples"]
  });
}

export default async function GuidePage({ params }: GuidePageProps): Promise<React.JSX.Element> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const practice = guidePractice[slug];
  const related = guide.related.flatMap((slug) => {
    const item = getGuide(slug);
    return item ? [item] : [];
  });
  const path = `/guides/${guide.slug}`;
  const relatedExamples = exampleDetails.filter((item) => item.guide.href === path).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-[#142e4b]">
      <StructuredData data={learningResourceStructuredData({ ...guide, path })} />
      <StructuredData data={breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }, { name: guide.shortTitle, path }])} />
      <Header />
      <main id="main-content" tabIndex={-1} className="focus-visible:outline-none">
        <article>
          <header className="border-b border-[#dbe6f6] bg-white">
            <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-[#637392]">
                <Link href="/" className="hover:text-[#0967ed]">Home</Link><span aria-hidden="true">/</span>
                <Link href="/guides" className="hover:text-[#0967ed]">Guides</Link><span aria-hidden="true">/</span>
                <span aria-current="page" className="text-[#203b67]">{guide.shortTitle}</span>
              </nav>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{guide.title}</h1>
              <p className="mt-4 text-lg leading-8 text-[#435a74]">{guide.description}</p>
              <p className="mt-4 text-sm text-[#435a74]">{guide.category} · {guide.difficulty} · Updated <time dateTime={guide.updatedAt}>{guide.updatedAt}</time></p>
            </div>
          </header>

          <div className="mx-auto grid max-w-[820px] gap-8 px-4 py-10 sm:px-6 lg:px-8">
            <div className="min-w-0 space-y-8">
              <details className="border-y border-[#c7d5e3] py-4">
                <summary className="cursor-pointer font-semibold text-[#0757b5]">In this guide</summary>
                <nav aria-label="Guide contents" className="mt-3">
                  <ul className="space-y-2 text-[#234e7a]">
                    {guide.sections.map((section) => <li key={section.anchor}><a className="underline underline-offset-2" href={"#" + section.anchor}>{section.heading}</a></li>)}
                    <li><a className="underline underline-offset-2" href="#worked-example">Worked example and answer check</a></li>
                    <li><a className="underline underline-offset-2" href="#practice">Practice problems and solutions</a></li>
                  </ul>
                </nav>
              </details>

              {guide.sections.map((section) => (
                <section key={section.heading} id={section.anchor} className="scroll-mt-24">
                  <h2 className="mt-2 text-2xl font-bold">{section.heading}</h2>
                  <div className="mt-3 space-y-3 text-base leading-7 text-[#374e66]">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
                  {section.formula && <div className="mt-3 overflow-x-auto border-l-2 border-[#adc4d5] bg-[#f8fbff] px-3 py-1 text-lg"><StaticMath latex={section.formula} display="block" /></div>}
                  {section.table && (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full border-collapse text-left text-sm leading-6">
                        <caption className="pb-2 text-left font-semibold">{section.table.caption}</caption>
                        <thead className="bg-[#eef4f9]">
                          <tr>{section.table.columns.map((column) => <th scope="col" key={column} className="px-2 py-2">{column}</th>)}</tr>
                        </thead>
                        <tbody>{section.table.rows.map(([label, ...cells]) => (
                          <tr key={label} className="border-b border-[#d5e0e9]">
                            <th scope="row" className="px-2 py-2 font-medium">{label}</th>
                            {cells.map((cell, index) => <td key={index} className="px-2 py-2">{cell}</td>)}
                          </tr>
                        ))}</tbody>
                      </table>
                    </div>
                  )}
                  {section.figure && <LessonFigure figure={section.figure} />}
                </section>
              ))}

              <section id="worked-example" className="scroll-mt-24 rounded-2xl border border-[#a9c9f6] bg-white p-6 shadow-sm sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#0967ed]">Worked example</p>
                <h2 className="mt-2 text-2xl font-bold">{guide.example.problem}</h2>
                <ol className="mt-5 list-decimal space-y-3 pl-6 text-base leading-7 text-[#364d68] marker:font-semibold">
                  {guide.example.steps.map((step) => <li key={step} className="pl-1">{step}</li>)}
                </ol>
                <div className="mt-6 overflow-x-auto rounded-xl bg-[#edf6ff] p-5 text-lg"><p className="mb-2 text-sm font-bold text-[#203b67]">Answer</p><StaticMath latex={guide.example.answer} display="block" /></div>
                {guide.example.figure && <LessonFigure figure={guide.example.figure} />}
                <h3 className="mt-5 text-lg font-bold">Check the answer</h3>
                <p className="mt-1 leading-7 text-[#364d68]">{guide.example.check}</p>
              </section>

              {practice && (
                <section id="practice" className="scroll-mt-24 border-y border-[#c7d5e3] py-6" aria-labelledby="practice-title">
                  <h2 id="practice-title" className="text-2xl font-bold">Practice problems and solutions</h2>
                  <ol className="mt-3 divide-y divide-[#dae3eb]">
                    {practice.map((exercise, index) => (
                      <li key={exercise.question} className="py-4">
                        <h3 className="text-lg font-semibold">{index + 1}. {exercise.question}</h3>
                        {exercise.hint && (
                          <details className="mt-2">
                            <summary className="cursor-pointer font-medium text-[#0757b5]">Hint</summary>
                            <p className="mt-1 leading-7">{exercise.hint}</p>
                          </details>
                        )}
                        <details className="mt-2">
                          <summary className="cursor-pointer font-medium text-[#0757b5]">Show solution</summary>
                          <p className="mt-1 leading-7">{exercise.answer}</p>
                        </details>
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
                <h2 className="flex items-center gap-3 text-2xl font-bold">Common mistakes</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-7 text-amber-950">{guide.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul>
              </section>

              <section className="rounded-2xl bg-[#082d66] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div><p className="text-sm font-semibold text-blue-200">Check your understanding</p><h2 className="mt-2 text-2xl font-bold text-white">Try a problem with the {guide.calculator.label}</h2></div>
                <Link href={guide.calculator.href} className="mt-5 inline-flex min-h-11 shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#0967ed] hover:bg-blue-50 sm:mt-0"><Calculator className="h-4 w-4" />Open calculator</Link>
              </section>
            </div>

            <aside className="space-y-5 lg:self-start">
              <section aria-labelledby="further-reading" className="border-t border-[#c7d5e3] py-5">
                <h2 id="further-reading" className="text-xl font-bold">Further reading</h2>
                <p className="mt-2 leading-7">OpenStax · <a href={guide.reference.href} className="font-medium text-[#0757b5] underline underline-offset-4">{guide.reference.title}</a></p>
              </section>
              {related.length > 0 && <section className="rounded-2xl border border-[#dbe6f6] bg-white p-5 shadow-sm"><h2 className="text-lg font-bold">Related guides</h2><div className="mt-4 space-y-3">{related.map((item) => <Link key={item.slug} href={`/guides/${item.slug}`} className="group flex items-start justify-between gap-3 rounded-lg border border-[#e1e9f4] p-3 text-sm font-semibold text-[#203b67] hover:border-[#82aff5]"><span>{item.shortTitle}</span><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0967ed] transition-transform group-hover:translate-x-1" /></Link>)}</div></section>}
              {relatedExamples.length > 0 && <section className="rounded-2xl border border-[#dbe6f6] bg-white p-5 shadow-sm"><h2 className="text-lg font-bold">Worked examples</h2><div className="mt-4 space-y-3">{relatedExamples.map((item) => <Link key={item.slug} href={`/examples/${item.slug}`} className="group flex items-start justify-between gap-3 rounded-lg border border-[#e1e9f4] p-3 text-sm font-semibold text-[#203b67] hover:border-[#82aff5]"><span>{item.title}</span><ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-[#0967ed] transition-transform group-hover:translate-x-1" /></Link>)}</div></section>}
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
