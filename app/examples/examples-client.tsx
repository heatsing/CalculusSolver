"use client";

import * as React from "react";
import Link from "next/link";
import { examplesData, type ExampleCategory } from "@/data/examples";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";

type BrowserCategory = ExampleCategory | "Fractions";
const categories: BrowserCategory[] = ["All", "Fractions", "Algebra", "Derivatives", "Integrals", "Limits", "Graphs"];

export default function ExamplesClient(): React.JSX.Element {
  const [activeCategory, setActiveCategory] = React.useState<BrowserCategory>("All");
  const [search, setSearch] = React.useState("");
  const [visibleCount, setVisibleCount] = React.useState(6);

  const filtered = React.useMemo(() => {
    return examplesData.filter((example) => {
      const matchesCategory = activeCategory === "All" || example.category === activeCategory;
      const matchesSearch =
        search.trim().length === 0 ||
        example.problem.toLowerCase().includes(search.toLowerCase()) ||
        example.operation.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const showFraction = (activeCategory === "All" || activeCategory === "Fractions") &&
    ["2/3", "What fractions are equivalent to 2/3?", "Equivalent fractions", "4/6", "two thirds"].some(text => text.toLowerCase().includes(search.trim().toLowerCase()));
  const visible = filtered.slice(0, visibleCount);

  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight text-heading sm:text-5xl">Worked Math Examples</h1>
      <p className="mt-4 max-w-3xl leading-7 text-body">Choose a problem that uses the same method as yours. Each solution follows the algebra through to the answer. Then change one condition, such as the sign in a binomial or the upper bound of an integral, and check what happens.</p>
      <p className="mt-4 max-w-2xl text-lg text-body">
        Find a worked problem below, or start with <a href="#two-thirds" className="text-blue-700 underline">why 2/3 and 4/6 cover the same part of a whole</a>.
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-body" />
          <Input
            placeholder="Search examples..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(6);
            }}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(6);
              }}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                activeCategory === category
                  ? "bg-primary text-white"
                  : "bg-secondary-background text-body hover:bg-primary-soft hover:text-primary"
              )}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4">
        {showFraction && <a href="#two-thirds" className="rounded-card border border-border bg-white p-5 shadow-sm hover:border-blue-500"><span className="text-sm font-semibold text-blue-700">Fractions</span><p className="mt-2 font-semibold">What fractions are equivalent to 2/3?</p><p className="mt-1 text-sm text-slate-600">Split a strip into sixths, ninths or twelfths and check the result.</p></a>}
        {visible.map((example) => (
          <Link
            key={example.id}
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
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="mt-8 flex justify-center">
          <Button variant="outline" onClick={() => setVisibleCount((count) => count + 6)}>
            Load More
          </Button>
        </div>
      )}

      {filtered.length === 0 && !showFraction && (
        <p className="mt-10 text-center text-body">No examples match your search.</p>
      )}
    </>
  );
}
