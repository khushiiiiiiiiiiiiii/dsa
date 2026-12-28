import type { ArrayTraceStep } from '../../engine/traceTypes';

interface Props {
  step: ArrayTraceStep;
}

const POINTER_COLOR = {
  blue: 'bg-sky-500 text-slate-950',
  red: 'bg-rose-500 text-white',
  violet: 'bg-violet-500 text-white',
  silver: 'bg-slate-400 text-slate-950',
};

const CELL_TONE = {
  active: 'border-sky-500 bg-sky-500/15 text-sky-900 dark:text-sky-200',
  match: 'border-sky-400 bg-sky-500/20 text-sky-900 dark:text-sky-100',
  swap: 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-200',
  discard: 'border-slate-300 bg-slate-200/60 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600',
  pivot: 'border-sky-400 bg-sky-500/10 text-slate-900 dark:text-slate-100',
  water: 'border-sky-500 bg-sky-500/25 text-sky-900 dark:text-sky-100',
  found: 'border-violet-500 bg-violet-500/20 text-violet-900 dark:text-violet-100',
};

export function ArrayVisualizer({ step }: Props) {
  // Matrix mode (e.g. Set Matrix Zeroes)
  if (step.matrix) {
    const hlMap = new Map(
      (step.matrixHighlights ?? []).map((h) => [`${h.r}-${h.c}`, h.tone])
    );
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-6">
        <div
          className="inline-grid gap-2"
          style={{ gridTemplateColumns: `repeat(${step.matrix[0].length}, minmax(0, 1fr))` }}
        >
          {step.matrix.map((row, r) =>
            row.map((val, c) => {
              const tone = hlMap.get(`${r}-${c}`);
              const cls =
                tone === 'zero'
                  ? 'border-rose-500 bg-rose-500/20 text-rose-600 dark:text-rose-300 font-semibold'
                  : tone === 'mark'
                  ? 'border-sky-500 bg-sky-500/20 text-sky-700 dark:text-sky-200 font-semibold'
                  : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200';
              return (
                <div
                  key={`${r}-${c}`}
                  className={`flex h-14 w-14 flex-col items-center justify-center rounded-lg border font-mono text-lg tabular-nums transition-all duration-200 ${cls}`}
                >
                  <span>{val}</span>
                  <span className="text-[9px] text-slate-400">
                    {r},{c}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  const hlMap = new Map(step.highlights.map((h) => [h.index, h.tone]));
  const ptrMap = new Map<number, typeof step.pointers>();
  step.pointers.forEach((p) => {
    const list = ptrMap.get(p.index) ?? [];
    list.push(p);
    ptrMap.set(p.index, list);
  });

  // Elevation / Bar chart mode (Stocks, Container, Trapping Rain Water)
  if (step.barsMode) {
    const nums = step.array.map(Number);
    const water = step.waterLevels ?? [];
    const maxVal = Math.max(
      1,
      ...nums.map((v, i) => v + (water[i] ?? 0))
    );
    return (
      <div className="flex flex-col items-center gap-4 py-4">
        {step.regionShade && (
          <div className="text-xs font-medium text-violet-600 dark:text-violet-300">
            Selected span [{step.regionShade.from}..{step.regionShade.to}] · {step.regionShade.label}
          </div>
        )}
        <div className="flex w-full items-end justify-center gap-2 px-2 sm:gap-3" style={{ minHeight: '210px' }}>
          {nums.map((val, i) => {
            const w = water[i] ?? 0;
            const barH = Math.max(6, (val / maxVal) * 160);
            const waterH = (w / maxVal) * 160;
            const tone = hlMap.get(i);
            const inShade =
              step.regionShade && i >= step.regionShade.from && i <= step.regionShade.to;
            const ptrs = ptrMap.get(i) ?? [];

            return (
              <div key={i} className="flex flex-1 max-w-[52px] flex-col items-center gap-1.5">
                <div className="flex flex-col items-center justify-end" style={{ height: '175px' }}>
                  {w > 0 && (
                    <div
                      className="flex w-full items-center justify-center rounded-t-sm border border-sky-400/60 bg-sky-500/35 font-mono text-[10px] font-semibold text-sky-900 transition-all duration-200 dark:text-sky-100"
                      style={{ height: `${waterH}px`, minHeight: '14px' }}
                    >
                      +{w}
                    </div>
                  )}
                  <div
                    className={`flex w-full items-end justify-center pb-1 font-mono text-xs font-medium tabular-nums transition-all duration-200 ${
                      w > 0 ? 'rounded-b-sm' : 'rounded-t-md'
                    } ${
                      tone === 'found'
                        ? 'bg-violet-500 text-white'
                        : tone === 'active' || tone === 'match'
                        ? 'bg-sky-500 text-slate-950'
                        : tone === 'pivot'
                        ? 'bg-rose-500 text-white'
                        : inShade
                        ? 'bg-sky-500/40 text-slate-900 dark:bg-sky-500/35 dark:text-sky-100'
                        : 'bg-slate-300 text-slate-800 dark:bg-slate-700/80 dark:text-slate-200'
                    }`}
                    style={{ height: `${barH}px` }}
                  >
                    {val}
                  </div>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                  {i}
                </span>
                <div className="flex h-6 flex-wrap items-center justify-center gap-1">
                  {ptrs.map((p, idx) => (
                    <span
                      key={idx}
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${POINTER_COLOR[p.color]}`}
                    >
                      {p.label}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // Standard cell array mode
  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <div className="flex flex-wrap items-start justify-center gap-2.5">
        {step.array.map((val, i) => {
          const tone = hlMap.get(i);
          const ptrs = ptrMap.get(i) ?? [];
          return (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-lg border font-mono text-lg font-semibold tabular-nums transition-all duration-200 ${
                  tone
                    ? CELL_TONE[tone]
                    : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                }`}
              >
                {val}
              </div>
              <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                [{i}]
              </span>
              <div className="flex min-h-[22px] flex-wrap justify-center gap-1">
                {ptrs.map((p, idx) => (
                  <span
                    key={idx}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${POINTER_COLOR[p.color]}`}
                  >
                    {p.label}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {step.secondaryArray && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {step.secondaryLabel ?? 'Secondary Array'}
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {step.secondaryArray.map((val, i) => (
              <div
                key={i}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 font-mono text-sm font-medium tabular-nums text-slate-800 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
              >
                {val}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
