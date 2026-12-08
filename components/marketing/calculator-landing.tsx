import type { ReactNode } from "react";
import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import styles from "./calculus-home-page.module.css";

type CalculatorLandingProps = {
  title: string;
  titleId: string;
  overview: string;
  guideLabel: string;
  workspace: ReactNode;
  breadcrumb?: ReactNode;
  children: ReactNode;
};

export function CalculatorLanding({ title, titleId, overview, guideLabel, workspace, breadcrumb, children }: CalculatorLandingProps) {
  return (
    <div className="min-h-screen bg-[#f8fbff] text-[#071f4a]">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="focus-visible:outline-none">
        <section className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-6 sm:pt-9 lg:px-8" aria-labelledby={titleId}>
          {breadcrumb}
          <h1 id={titleId} className="text-center text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-2 max-w-2xl text-center leading-6 text-slate-600">{overview}</p>
          <div id="calculator" className="mx-auto mt-3 max-w-[1120px] scroll-mt-20">{workspace}</div>
        </section>
        <article className={styles.guide} aria-label={guideLabel}>{children}</article>
      </main>
      <Footer />
    </div>
  );
}
