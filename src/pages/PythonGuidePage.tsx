import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { PYTHON_GUIDE_MODULES } from '../data/pythonGuide';
import type { ProgressState } from '../types';

interface PythonGuidePageProps {
  progress: ProgressState;
  onTogglePythonModule: (id: string) => void;
}

export function PythonGuidePage({ progress, onTogglePythonModule }: PythonGuidePageProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
          Beginner-Friendly Companion · {progress.pythonModulesDone.length}/
          {PYTHON_GUIDE_MODULES.length} Complete
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Python for DSA Crash Guide
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          Weak in Python? Learn every single Python trick and built-in used across all 20 syllabus
          sessions—why it exists, how to avoid common crashes, and how it saves you precious time
          in coding interviews.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {PYTHON_GUIDE_MODULES.map((mod) => {
          const done = progress.pythonModulesDone.includes(mod.id);
          const picked = selectedAnswers[mod.id];

          return (
            <article
              key={mod.id}
              className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B1120]"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Module 0{mod.order}
                    <span aria-hidden="true"> · </span>
                    Used in {mod.usedInSessions}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onTogglePythonModule(mod.id)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    done
                      ? 'bg-violet-600 text-white dark:bg-violet-500'
                      : 'border border-slate-300 text-slate-700 hover:border-sky-500 dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {done ? 'Completed' : 'Mark Read'}
                </button>
              </div>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {mod.summary}
              </p>
              <p className="mt-2 text-sm text-sky-700 dark:text-sky-400">
                Why it matters: {mod.whyMattersForDsa}
              </p>

              {/* Syntax examples */}
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {mod.syntaxExamples.map((ex) => (
                  <div
                    key={ex.label}
                    className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div className="border-b border-slate-200 px-4 py-2 text-xs font-medium text-slate-600 dark:border-slate-800 dark:text-slate-300">
                      {ex.label}
                    </div>
                    <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-6 text-slate-800 dark:text-slate-200">
                      {ex.code}
                    </pre>
                    <div className="border-t border-slate-200 bg-white/70 px-4 py-2 text-xs dark:border-slate-800 dark:bg-[#0B1120]">
                      <span className="font-medium text-slate-500">Output: </span>
                      <code className="whitespace-pre-line font-mono text-sky-700 dark:text-sky-300">
                        {ex.output}
                      </code>
                      <p className="mt-1 text-slate-500 dark:text-slate-400">{ex.note}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Common mistake contrast */}
              <div className="mt-6 grid gap-4 rounded-lg border border-rose-500/25 bg-rose-500/5 p-4 md:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                    Common Mistake
                  </p>
                  <code className="mt-1 block whitespace-pre-wrap font-mono text-xs text-rose-700 dark:text-rose-200">
                    {mod.commonMistake.wrong}
                  </code>
                </div>
                <div>
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Do This Instead
                  </p>
                  <code className="mt-1 block whitespace-pre-wrap font-mono text-xs text-emerald-800 dark:text-emerald-200">
                    {mod.commonMistake.right}
                  </code>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                    {mod.commonMistake.reason}
                  </p>
                </div>
              </div>

              {/* Mini check */}
              <div className="mt-6 border-t border-slate-100 pt-5 dark:border-slate-800/80">
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  Quick check: {mod.check.prompt}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mod.check.options.map((opt, idx) => {
                    const isCorrect = idx === mod.check.correctIndex;
                    const chosen = picked === idx;
                    let cls =
                      'border-slate-200 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:text-slate-300';
                    if (picked !== undefined) {
                      if (isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
                      } else if (chosen) {
                        cls = 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-200';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({ ...prev, [mod.id]: idx }))
                        }
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {picked !== undefined && (
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">
                    {picked === mod.check.correctIndex ? 'Correct! ' : 'Try again: '}
                    {mod.check.explanation}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
