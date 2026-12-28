import type { BinarySearchTraceStep } from '../../engine/traceTypes';

interface Props {
  step: BinarySearchTraceStep;
}

export function BinarySearchVisualizer({ step }: Props) {
  const { domain, low, mid, high, foundIndex } = step;

  return (
    <div className="flex flex-col items-center gap-6 py-6">
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-600 dark:text-slate-300">
        {step.domainLabel && <span className="font-medium">{step.domainLabel}</span>}
        {step.targetLabel && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-sky-600 dark:text-sky-400">{step.targetLabel}</span>
          </>
        )}
      </div>

      <div className="flex flex-wrap items-start justify-center gap-2">
        {domain.map((val, i) => {
          const isFound = foundIndex === i;
          const isMid = mid === i && foundIndex === undefined;
          const outside = i < low || i > high;
          const eliminatedNext =
            (step.eliminated === 'left' && i <= mid) ||
            (step.eliminated === 'right' && i >= mid);

          let cellCls =
            'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100';
          if (isFound) {
            cellCls = 'border-violet-500 bg-violet-500/20 text-violet-900 dark:text-violet-100 scale-105';
          } else if (isMid) {
            cellCls = step.predicatePass
              ? 'border-sky-400 bg-sky-500/25 text-sky-900 dark:text-sky-100 scale-105'
              : 'border-rose-500 bg-rose-500/20 text-rose-900 dark:text-rose-100 scale-105';
          } else if (outside) {
            cellCls =
              'border-slate-200 bg-slate-100/70 text-slate-400 opacity-45 dark:border-slate-800/70 dark:bg-slate-900/40 dark:text-slate-600';
          } else if (eliminatedNext) {
            cellCls =
              'border-rose-400/40 bg-rose-500/5 text-slate-500 dark:border-rose-500/30 dark:text-slate-400';
          }

          const labels: { text: string; cls: string }[] = [];
          if (i === low && !isFound) labels.push({ text: 'L', cls: 'bg-sky-500 text-slate-950' });
          if (i === mid && !isFound) labels.push({ text: 'M', cls: 'bg-violet-500 text-white' });
          if (i === high && !isFound) labels.push({ text: 'H', cls: 'bg-rose-500 text-white' });
          if (isFound) labels.push({ text: 'ANS', cls: 'bg-violet-500 text-white' });

          return (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-12 min-w-[44px] items-center justify-center rounded-lg border px-2 font-mono text-sm font-semibold tabular-nums transition-all duration-200 ${cellCls}`}
              >
                {val}
              </div>
              <span className="font-mono text-[10px] tabular-nums text-slate-400">{i}</span>
              <div className="flex min-h-[20px] flex-wrap justify-center gap-1">
                {labels.map((l) => (
                  <span
                    key={l.text}
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold ${l.cls}`}
                  >
                    {l.text}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {step.predicateText && (
        <div
          className={`rounded-lg border px-4 py-2 font-mono text-xs font-medium ${
            step.predicatePass
              ? 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300'
              : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
          }`}
        >
          {step.predicateText} → {step.predicatePass ? 'TRUE' : 'FALSE'}
        </div>
      )}

      {step.answerValue && (
        <div className="rounded-lg border border-violet-500/40 bg-violet-500/15 px-4 py-2 font-mono text-sm font-semibold text-violet-700 dark:text-violet-200">
          Result: {step.answerValue}
        </div>
      )}
    </div>
  );
}
