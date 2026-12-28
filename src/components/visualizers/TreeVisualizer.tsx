import type { TreeTraceStep } from '../../engine/traceTypes';

interface Props {
  step: TreeTraceStep;
}

export function TreeVisualizer({ step }: Props) {
  const nodeMap = new Map(step.nodes.map((n) => [n.id, n]));
  const visited = new Set(step.visitedIds);
  const highlighted = new Set(step.highlightedIds);
  const discarded = new Set(step.discardedIds ?? []);

  return (
    <div className="flex flex-col items-center gap-4 py-2">
      <div className="w-full max-w-[600px]">
        <svg viewBox="0 0 100 100" className="h-[270px] w-full overflow-visible">
          <defs>
            <marker
              id="morris-arrow"
              markerWidth="6"
              markerHeight="6"
              refX="5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L6,3 L0,6 Z" fill="#a78bfa" />
            </marker>
          </defs>

          {/* Regular parent-child edges */}
          {step.nodes.map((n) => (
            <g key={`edges-${n.id}`}>
              {n.left && nodeMap.has(n.left) && (
                <line
                  x1={n.x}
                  y1={n.y}
                  x2={nodeMap.get(n.left)!.x}
                  y2={nodeMap.get(n.left)!.y}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="0.65"
                />
              )}
              {n.right && nodeMap.has(n.right) && (
                <line
                  x1={n.x}
                  y1={n.y}
                  x2={nodeMap.get(n.right)!.x}
                  y2={nodeMap.get(n.right)!.y}
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="0.65"
                />
              )}
            </g>
          ))}

          {/* Temporary Morris threads */}
          {(step.threads ?? []).map((t, idx) => {
            const from = nodeMap.get(t.from);
            const to = nodeMap.get(t.to);
            if (!from || !to) return null;
            const cx = (from.x + to.x) / 2 + 6;
            const cy = (from.y + to.y) / 2 - 4;
            return (
              <path
                key={idx}
                d={`M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`}
                fill="none"
                stroke="#a78bfa"
                strokeWidth="0.7"
                strokeDasharray="2 1.5"
                markerEnd="url(#morris-arrow)"
              />
            );
          })}

          {/* Nodes */}
          {step.nodes.map((n) => {
            const isActive = step.activeId === n.id;
            const isCompare = step.compareId === n.id;
            const isDiscarded = discarded.has(n.id);
            const isHighlighted = highlighted.has(n.id);
            const isVisited = visited.has(n.id);

            let circleClass =
              'fill-white stroke-slate-300 dark:fill-slate-900 dark:stroke-slate-600';
            let textClass = 'fill-slate-900 dark:fill-slate-100';

            if (isDiscarded) {
              circleClass = 'fill-rose-500/20 stroke-rose-500';
              textClass = 'fill-rose-700 dark:fill-rose-200';
            } else if (isActive) {
              circleClass = 'fill-sky-500 stroke-sky-300';
              textClass = 'fill-slate-950 font-bold';
            } else if (isCompare || isHighlighted) {
              circleClass = 'fill-violet-500 stroke-violet-300';
              textClass = 'fill-white font-bold';
            } else if (isVisited) {
              circleClass = 'fill-sky-500/20 stroke-sky-400';
              textClass = 'fill-sky-900 dark:fill-sky-100';
            }

            return (
              <g key={n.id} className="transition-all duration-200">
                <circle cx={n.x} cy={n.y} r="6.2" strokeWidth="0.8" className={circleClass} />
                <text
                  x={n.x}
                  y={n.y + 1.4}
                  textAnchor="middle"
                  className={`font-mono text-[4.5px] font-semibold ${textClass}`}
                >
                  {n.val}
                </text>
                {step.showHd && n.hd !== undefined && (
                  <text
                    x={n.x}
                    y={n.y - 8}
                    textAnchor="middle"
                    className="fill-sky-600 font-mono text-[2.9px] dark:fill-sky-400"
                  >
                    hd={n.hd}
                  </text>
                )}
                {n.badge && (
                  <text
                    x={n.x}
                    y={n.y + 10}
                    textAnchor="middle"
                    className={`font-mono text-[2.8px] ${
                      isDiscarded
                        ? 'fill-rose-500 font-semibold'
                        : 'fill-slate-500 dark:fill-slate-400'
                    }`}
                  >
                    {n.badge}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Output / Auxiliary Strips */}
      <div className="flex w-full flex-wrap items-center justify-center gap-4 px-2">
        {step.output && step.output.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {step.outputLabel ?? 'Output'}:
            </span>
            {step.output.map((item, idx) => (
              <span
                key={idx}
                className="rounded-md border border-violet-500/40 bg-violet-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-violet-700 dark:text-violet-200"
              >
                {item}
              </span>
            ))}
          </div>
        )}
        {step.aux && step.aux.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {step.auxLabel ?? 'Queue'}:
            </span>
            {step.aux.map((item, idx) => (
              <span
                key={idx}
                className="rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-1 font-mono text-xs text-sky-700 dark:text-sky-300"
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
