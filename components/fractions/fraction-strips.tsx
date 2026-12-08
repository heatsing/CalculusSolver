/** Equal-width strips preserve the unit. Dense or multi-unit examples use the number-line calculation instead. */
export function FractionStrips({ n, d }: { n: number; d: number }) {
  if (n >= d || d > 20) return null;
  return (
    <figure className="mt-7 max-w-xl">
      <figcaption className="mb-4 font-semibold text-[#071f4a]">
        How much of each strip is shaded?
      </figcaption>
      {[1, 2, 3].map((scale) => {
        const parts = d * scale;
        const shaded = n * scale;
        return (
          <div key={scale} className="mb-3 flex items-center gap-3">
            <span className="w-14 shrink-0 text-right font-semibold tabular-nums">{shaded}/{parts}</span>
            <div aria-hidden="true" className="relative h-7 flex-1 overflow-hidden rounded-sm bg-[#deebfe]">
              <div className="h-full bg-[#1461cf]" style={{ width: `${(100 * shaded) / parts}%` }} />
              <div className="absolute inset-0" style={{
                backgroundImage: "linear-gradient(to left, white 1px, transparent 1px)",
                backgroundSize: `${100 / parts}% 100%`
              }} />
            </div>
          </div>
        );
      })}
      <p className="mt-4 leading-7 text-[#405577]">
        Each strip represents one whole. Split every piece into three and the shaded count
        rises from {n} to {3 * n}. The right edge of the shading stays in place.
      </p>
    </figure>
  );
}
