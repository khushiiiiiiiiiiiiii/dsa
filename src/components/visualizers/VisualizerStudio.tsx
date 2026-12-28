import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProblemPreset, TraceStep } from '../../engine/traceTypes';
import { ArrayVisualizer } from './ArrayVisualizer';
import { BinarySearchVisualizer } from './BinarySearchVisualizer';
import { HashWindowVisualizer } from './HashWindowVisualizer';
import { HeapVisualizer } from './HeapVisualizer';
import { TreeVisualizer } from './TreeVisualizer';

interface VisualizerStudioProps {
  presets: ProblemPreset[];
  onStepChange?: (activeLine: number) => void;
}

export function VisualizerStudio({ presets, onStepChange }: VisualizerStudioProps) {
  const [presetIdx, setPresetIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1100);

  const preset = presets[presetIdx] ?? presets[0];
  const steps = preset?.steps ?? [];
  const step: TraceStep | undefined = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    setPresetIdx(0);
    setStepIdx(0);
    setPlaying(false);
  }, [presets]);

  useEffect(() => {
    if (step) {
      onStepChange?.(step.activeLine);
    }
  }, [step, onStepChange]);

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, steps.length - 1));
    }, speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, steps.length, speedMs]);

  if (!preset || !step) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0B1120]">
        No interactive trace available for this problem yet.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1120]">
      {/* Preset Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-1.5">
          {presets.map((p, idx) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setPresetIdx(idx);
                setStepIdx(0);
                setPlaying(false);
              }}
              className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                idx === presetIdx
                  ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 dark:bg-slate-800/80 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
          Step {stepIdx + 1} / {steps.length}
        </span>
      </div>

      {/* Main Visual Stage */}
      <div className="void-stage-grid min-h-[290px] px-4 py-4 sm:px-6">
        {step.kind === 'array' && <ArrayVisualizer step={step} />}
        {step.kind === 'binary-search' && <BinarySearchVisualizer step={step} />}
        {step.kind === 'tree' && <TreeVisualizer step={step} />}
        {step.kind === 'hashmap-window' && <HashWindowVisualizer step={step} />}
        {step.kind === 'heap' && <HeapVisualizer step={step} />}
      </div>

      {/* Step Explanation & Variables */}
      <div className="border-t border-slate-200 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-900/50">
        <p className="text-sm font-medium leading-relaxed text-slate-800 dark:text-slate-100">
          {step.message}
        </p>

        {step.variables.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {step.variables.map((v) => (
              <div key={v.name} className="flex items-center gap-1.5">
                <span className="text-slate-500 dark:text-slate-400">{v.name}:</span>
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-300">
                  {v.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Playback Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 px-5 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Reset visualization"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-400"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => {
              setPlaying(false);
              setStepIdx((prev) => Math.max(0, prev - 1));
            }}
            aria-label="Previous step"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIdx >= steps.length - 1) {
                setStepIdx(0);
                setPlaying(true);
              } else {
                setPlaying((p) => !p);
              }
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-lg bg-sky-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pause' : stepIdx >= steps.length - 1 ? 'Replay' : 'Play'}
          </button>
          <button
            type="button"
            disabled={stepIdx >= steps.length - 1}
            onClick={() => {
              setPlaying(false);
              setStepIdx((prev) => Math.min(steps.length - 1, prev + 1));
            }}
            aria-label="Next step"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-sky-500 hover:text-sky-600 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        <label className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
          <span className="whitespace-nowrap">
            Speed: {((1800 - speedMs) / 400).toFixed(1)}×
          </span>
          <input
            type="range"
            min={350}
            max={1600}
            step={150}
            value={1950 - speedMs}
            onChange={(e) => setSpeedMs(1950 - Number(e.target.value))}
            className="w-24 accent-sky-500"
          />
        </label>
      </div>
    </div>
  );
}
