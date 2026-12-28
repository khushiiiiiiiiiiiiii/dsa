import type { HashWindowTraceStep } from '../../engine/traceTypes';

interface Props {
  step: HashWindowTraceStep;
}

export function HashWindowVisualizer({ step }: Props) {
  const hlMap = new Map((step.highlights ?? []).map((h) => [h.index, h.tone]));
  const ptrMap = new Map<number, NonNullable<typeof step.pointers>>();
  (step.pointers ?? []).forEach((p) => {
    const arr = ptrMap.get(p.index) ?? [];
    arr.push(p);
    ptrMap.set(p.index, arr);
  });

  // Bucket Chain view (HashMap Implementation)
  if (step.buckets) {
    return (
      <div className="flex flex-col gap-2.5 py-4">
        {step.buckets.map((b) => (
          <div key={b.index} className="flex items-center gap-3">
            <div className="flex h-10 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-300 bg-slate-100 font-mono text-xs font-semibold tabular-nums text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
              [{b.index}]
            </div>
            <div className="h-px w-4 bg-slate-300 dark:bg-slate-700" />
            <div className="flex flex-wrap items-center gap-2">
              {b.entries.length === 0 ? (
                <span className="font-mono text-xs text-slate-400 dark:text-slate-600">
                  empty
                </span>
              ) : (
                b.entries.map((entry, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <div
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                        entry.active
                          ? 'border-sky-400 bg-sky-500/20 text-sky-900 dark:text-sky-100'
                          : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                      }`}
                    >
                      "{entry.key}": {entry.val}
                    </div>
                    {idx < b.entries.length - 1 && (
                      <span className="font-mono text-xs text-violet-500">→</span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-6 py-4">
      {/* Main sequence with optional sliding window bracket */}
      {step.items && (
        <div className="flex flex-wrap items-start justify-center gap-2">
          {step.items.map((item, i) => {
            const inWindow =
              step.windowRange && i >= step.windowRange.left && i <= step.windowRange.right;
            const tone = hlMap.get(i);
            const ptrs = ptrMap.get(i) ?? [];

            let cls =
              'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
            if (tone === 'found') {
              cls = 'border-violet-500 bg-violet-500/20 text-violet-900 dark:text-violet-100';
            } else if (tone === 'swap') {
              cls = 'border-rose-500 bg-rose-500/20 text-rose-900 dark:text-rose-100';
            } else if (inWindow) {
              cls = step.windowRange?.valid === false
                ? 'border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-100'
                : 'border-sky-400 bg-sky-500/20 text-sky-900 dark:text-sky-100';
            } else if (tone === 'active') {
              cls = 'border-sky-500 bg-sky-500/15 text-sky-900 dark:text-sky-100';
            }

            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-12 min-w-[44px] items-center justify-center rounded-lg border px-2 font-mono text-sm font-semibold tabular-nums transition-all duration-200 ${cls}`}
                >
                  {item}
                </div>
                <span className="font-mono text-[10px] tabular-nums text-slate-400">{i}</span>
                <div className="flex min-h-[18px] gap-1">
                  {ptrs.map((p, idx) => (
                    <span
                      key={idx}
                      className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                        p.color === 'red'
                          ? 'bg-rose-500 text-white'
                          : p.color === 'violet'
                          ? 'bg-violet-500 text-white'
                          : 'bg-sky-500 text-slate-950'
                      }`}
                    >
                      {p.label}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Optional secondary string/array */}
      {step.secondaryItems && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {step.secondaryLabel ?? 'Compare'}
          </span>
          <div className="flex flex-wrap justify-center gap-2">
            {step.secondaryItems.map((item, i) => (
              <div
                key={i}
                className="flex h-10 min-w-[40px] items-center justify-center rounded-lg border border-slate-300 bg-slate-100 px-2 font-mono text-sm font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live HashMap / Frequency table */}
      {step.mapEntries && step.mapEntries.length > 0 && (
        <div className="w-full max-w-xl rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
          <p className="mb-2.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            {step.mapTitle ?? 'HashMap State'}
          </p>
          <div className="flex flex-wrap gap-2">
            {step.mapEntries.map((entry, idx) => (
              <div
                key={idx}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${
                  entry.tone === 'violet'
                    ? 'border-violet-500/50 bg-violet-500/15 text-violet-700 dark:text-violet-200'
                    : entry.tone === 'red'
                    ? 'border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-200'
                    : 'border-sky-500/35 bg-sky-500/10 text-sky-700 dark:text-sky-200'
                }`}
              >
                {entry.key}: <span className="font-semibold">{entry.val}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
