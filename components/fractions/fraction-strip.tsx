"use client";

import { useEffect, useState } from "react";

export function FractionStrip() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [pieces, setPieces] = useState(3);
  const filled = (pieces * 2) / 3;
  return (
    <figure className="my-5 rounded-xl border border-blue-100 bg-[#f6f9fe] p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="mr-1 font-semibold">Divide the strip into</span>
        {[3, 6, 9, 12, 30].map((n) => (
          <button
            type="button"
            disabled={!ready}
            key={n}
            aria-pressed={n === pieces}
            onClick={() => setPieces(n)}
            className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm font-semibold disabled:opacity-60 aria-pressed:bg-blue-800 aria-pressed:text-white"
          >
            {n}
          </button>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="my-4 grid h-10 gap-px overflow-hidden rounded-md bg-white"
        style={{ gridTemplateColumns: `repeat(${pieces}, minmax(0,1fr))` }}
      >
        {Array.from({ length: pieces }, (_, i) => (
          <span
            key={i}
            className={i < filled ? "bg-blue-700" : "bg-slate-200"}
          />
        ))}
      </div>
      <figcaption aria-live="polite">
        {filled} of {pieces} equal pieces are shaded. The shaded length is two
        thirds of the strip.
      </figcaption>
    </figure>
  );
}
