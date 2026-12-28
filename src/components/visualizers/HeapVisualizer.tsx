import type { HeapTraceStep } from '../../engine/traceTypes';

interface Props {
  step: HeapTraceStep;
}

export function HeapVisualizer({ step }: Props) {
  // Sliding Window Maximum dual view
  if (step.windowItems) {
    const dqSet = new Set(step.dequeIndices ?? []);
    return (
      <div className="flex flex-col items-center gap-6 py-4">
        <div className="flex flex-wrap justify-center gap-2">
          {step.windowItems.map((val, i) => {
            const inWin =
              step.windowRange && i >= step.windowRange.left && i <= step.windowRange.right;
            const isFront = step.dequeIndices?.[0] === i;
            const inDq = dqSet.has(i);
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-12 min-w-[44px] items-center justify-center rounded-lg border px-2 font-mono text-sm font-semibold tabular-nums transition-all ${
                    isFront
                      ? 'border-violet-500 bg-violet-500/20 text-violet-900 dark:text-violet-100'
                      : inWin
                      ? 'border-sky-400 bg-sky-500/15 text-sky-900 dark:text-sky-100'
                      : 'border-slate-300 bg-white text-slate-400 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-600'
                  }`}
                >
                  {val}
                </div>
                <span className="font-mono text-[10px] text-slate-400">
                  [{i}]{inDq ? ' *' : ''}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Monotonic Decreasing Deque (Front = Max)
          </span>
          <div className="flex items-center gap-2">
            {(step.dequeIndices ?? []).map((idx, pos) => (
              <div
                key={idx}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold ${
                  pos === 0
                    ? 'border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-200'
                    : 'border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                }`}
              >
                {step.windowItems![idx]} <span className="opacity-60">(i={idx})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Frequency pairs summary (Top K Frequent)
  const activeSet = new Set(step.activeIndices);
  const swapSet = new Set(step.swapIndices ?? []);
  const heapLen = step.sortedTailStart ?? step.heap.length;

  // Compute complete binary tree coordinates for active heap nodes
  const coords = step.heap.map((_, i) => {
    const level = Math.floor(Math.log2(i + 1));
    const levelStart = Math.pow(2, level) - 1;
    const count = Math.pow(2, level);
    const pos = i - levelStart;
    return {
      x: ((pos + 0.5) / count) * 100,
      y: 16 + level * 32,
    };
  });

  return (
    <div className="flex flex-col items-center gap-5 py-2">
      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
        {step.isMaxHeap ? 'Max-Heap View (parent ≥ children)' : 'Min-Heap View (parent ≤ children)'}
      </p>

      {/* Tree SVG */}
      {step.heap.length > 0 && (
        <div className="w-full max-w-[540px]">
          <svg viewBox="0 0 100 96" className="h-[220px] w-full overflow-visible">
            {step.heap.map((_, i) => {
              if (i >= heapLen) return null;
              const l = 2 * i + 1;
              const r = 2 * i + 2;
              return (
                <g key={`edges-${i}`}>
                  {l < heapLen && (
                    <line
                      x1={coords[i].x}
                      y1={coords[i].y}
                      x2={coords[l].x}
                      y2={coords[l].y}
                      className="stroke-slate-300 dark:stroke-slate-700"
                      strokeWidth="0.65"
                    />
                  )}
                  {r < heapLen && (
                    <line
                      x1={coords[i].x}
                      y1={coords[i].y}
                      x2={coords[r].x}
                      y2={coords[r].y}
                      className="stroke-slate-300 dark:stroke-slate-700"
                      strokeWidth="0.65"
                    />
                  )}
                </g>
              );
            })}
            {step.heap.map((val, i) => {
              const inSorted = step.sortedTailStart !== undefined && i >= step.sortedTailStart;
              const isSwap = swapSet.has(i);
              const isActive = activeSet.has(i);
              let circleCls = 'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600';
              let textCls = 'fill-slate-900 dark:fill-slate-100';
              if (inSorted) {
                circleCls = 'fill-violet-500/20 stroke-violet-500';
                textCls = 'fill-violet-700 dark:fill-violet-200';
              } else if (isSwap) {
                circleCls = 'fill-rose-500 stroke-rose-300';
                textCls = 'fill-white font-bold';
              } else if (isActive) {
                circleCls = 'fill-sky-500 stroke-sky-300';
                textCls = 'fill-slate-950 font-bold';
              }

              return (
                <g key={i}>
                  <circle cx={coords[i].x} cy={coords[i].y} r="6.4" strokeWidth="0.8" className={circleCls} />
                  <text
                    x={coords[i].x}
                    y={coords[i].y + 1.5}
                    textAnchor="middle"
                    className={`font-mono text-[4.4px] font-semibold ${textCls}`}
                  >
                    {val}
                  </text>
                  <text
                    x={coords[i].x}
                    y={coords[i].y - 8.2}
                    textAnchor="middle"
                    className="fill-slate-400 font-mono text-[2.6px]"
                  >
                    i={i}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Synchronized Backing Array */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          Backing Python List · parent = (i−1)//2 · left = 2i+1 · right = 2i+2
        </span>
        <div className="flex flex-wrap justify-center gap-2">
          {step.heap.map((val, i) => {
            const inSorted = step.sortedTailStart !== undefined && i >= step.sortedTailStart;
            const isSwap = swapSet.has(i);
            const isActive = activeSet.has(i);
            return (
              <div key={i} className="flex flex-col items-center gap-1">
                <div
                  className={`flex h-11 min-w-[42px] items-center justify-center rounded-lg border px-2 font-mono text-sm font-semibold tabular-nums ${
                    inSorted
                      ? 'border-violet-500 bg-violet-500/20 text-violet-700 dark:text-violet-200'
                      : isSwap
                      ? 'border-rose-500 bg-rose-500/20 text-rose-700 dark:text-rose-200'
                      : isActive
                      ? 'border-sky-500 bg-sky-500/20 text-sky-700 dark:text-sky-200'
                      : 'border-slate-300 bg-white text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100'
                  }`}
                >
                  {val}
                </div>
                <span className="font-mono text-[10px] tabular-nums text-slate-400">[{i}]</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Optional frequency breakdown */}
      {step.pairs && (
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {step.pairs.map((p) => (
            <div
              key={p.key}
              className={`rounded-lg border px-3 py-1.5 font-mono text-xs ${
                p.active
                  ? 'border-violet-500/50 bg-violet-500/15 text-violet-700 dark:text-violet-200'
                  : 'border-slate-300 bg-slate-100 text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500'
              }`}
            >
              {p.key}: {p.val}×
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
