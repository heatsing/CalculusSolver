"use client";

import * as React from "react";
import type { ExampleCategory } from "@/data/examples";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

type BrowserCategory = ExampleCategory | "Fractions";
const categories: BrowserCategory[] = ["All", "Fractions", "Algebra", "Derivatives", "Integrals", "Limits", "Graphs"];

type ExampleRow = {
  id: string;
  category: BrowserCategory;
  searchText: string;
  content: React.ReactNode;
};

export default function ExamplesClient({ rows }: { rows: ExampleRow[] }) {
  const [activeCategory, setActiveCategory] = React.useState<BrowserCategory>("All");
  const [search, setSearch] = React.useState("");
  const field = React.useRef<HTMLInputElement>(null);
  // The initial HTML is searchable as soon as it arrives. Keep text typed before hydration.
  React.useEffect(() => {
    if (field.current?.value) setSearch(field.current.value);
  }, []);
  const query = search.trim().toLowerCase();
  const filtered = rows.filter((row) =>
    (activeCategory === "All" || row.category === activeCategory) &&
    row.searchText.toLowerCase().includes(query)
  );

  return (
    <>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-body" />
          <Input
            aria-label="Search examples"
            placeholder="Search examples..."
            ref={field}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              aria-pressed={category === activeCategory}
              onClick={() => {
                setActiveCategory(category);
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
        {filtered.map((row) => <React.Fragment key={row.id}>{row.content}</React.Fragment>)}
      </div>
      {filtered.length === 0 && <p role="status" className="mt-10 text-center text-body">No examples match your search.</p>}
    </>
  );
}
