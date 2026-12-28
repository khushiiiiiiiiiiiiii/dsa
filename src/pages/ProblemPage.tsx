import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CodeViewer } from '../components/CodeViewer';
import { VisualizerStudio } from '../components/visualizers/VisualizerStudio';
import { getAdjacentProblems, getProblemById } from '../data/problems';
import { getSessionById } from '../data/syllabus';
import { getPresetsForProblem } from '../engine/getTrace';
import type { ProgressState, Route } from '../types';

interface ProblemPageProps {
  problemId: string;
  progress: ProgressState;
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onNavigate: (route: Route) => void;
}

type DetailTab = 'intuition' | 'python' | 'related' | 'check';

export function ProblemPage({
  problemId,
  progress,
  onToggleComplete,
  onToggleBookmark,
  onNavigate,
}: ProblemPageProps) {
  const problem = getProblemById(problemId);
  const presets = useMemo(() => getPresetsForProblem(problemId), [problemId]);
  const [activeLine, setActiveLine] = useState<number | undefined>(undefined);
  const [tab, setTab] = useState<DetailTab>('intuition');
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const [openAnswers, setOpenAnswers] = useState<Record<number, boolean>>({});
  const [pickedOption, setPickedOption] = useState<number | null>(null);

  useEffect(() => {
    setActiveLine(undefined);
    setTab('intuition');
    setOpenHints({});
    setOpenAnswers({});
    setPickedOption(null);
  }, [problemId]);

  const handleStepChange = useCallback((line: number) => {
    setActiveLine(line);
  }, []);

  if (!problem) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-slate-500">Problem not found.</p>
        <button
          type="button"
          onClick={() => onNavigate({ name: 'roadmap' })}
          className="mt-4 cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400"
        >
          Back to Roadmap
        </button>
      </div>
    );
  }

  const session = getSessionById(problem.sessionId);
  const { prev, next } = getAdjacentProblems(problem.id);
  const isDone = progress.completedProblems.includes(problem.id);
  const isSaved = progress.bookmarkedProblems.includes(problem.id);

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Top breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate({ name: 'session', id: problem.sessionId })}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Session {problem.sessionId}: {session?.title}
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleBookmark(problem.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              isSaved
                ? 'border-sky-500 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                : 'border-slate-200 text-slate-600 hover:border-sky-500 dark:border-slate-700 dark:text-slate-300'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Bookmark'}
          </button>
          <button
            type="button"
            onClick={() => onToggleComplete(problem.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              isDone
                ? 'bg-violet-600 text-white hover:bg-violet-500 dark:bg-violet-500 dark:text-white'
                : 'bg-sky-600 text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950'
            }`}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            {isDone ? 'Mastered' : 'Mark Complete'}
          </button>
        </div>
      </div>

      {/* Problem Title & Statement */}
      <div className="mt-6 border-b border-slate-200 pb-6 dark:border-slate-800">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {problem.difficulty}
          <span aria-hidden="true"> · </span>
          {problem.pattern}
          <span aria-hidden="true"> · </span>
          Time {problem.optimal.time}
          <span aria-hidden="true"> · </span>
          Space {problem.optimal.space}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {problem.title}
        </h1>
        <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
          {problem.problemStatement}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs">
          <span>
            <span className="font-medium text-slate-500 dark:text-slate-400">Input: </span>
            <code className="font-mono text-slate-800 dark:text-slate-200">
              {problem.exampleInput}
            </code>
          </span>
          <span>
            <span className="font-medium text-slate-500 dark:text-slate-400">Output: </span>
            <code className="font-mono text-sky-700 dark:text-sky-300">
              {problem.exampleOutput}
            </code>
          </span>
        </div>
      </div>

      {/* Two-Zone Sandbox: Interactive Visualizer + Synced Python Code */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          <VisualizerStudio presets={presets} onStepChange={handleStepChange} />
        </div>
        <div className="lg:col-span-5">
          <CodeViewer
            code={problem.pythonCode}
            activeLine={activeLine}
            lineNotes={problem.lineNotes}
            title={`${problem.title} · Python 3`}
          />
        </div>
      </div>

      {/* Deep-Dive Tabs */}
      <div className="mt-10">
        <div className="flex flex-wrap gap-1 border-b border-slate-200 dark:border-slate-800">
          {(
            [
              { id: 'intuition', label: 'Intuition & Complexity' },
              { id: 'python', label: `Why This Python? (${problem.pythonConceptsUsed.length})` },
              { id: 'related', label: `Related Questions (${problem.relatedQuestions.length})` },
              { id: 'check', label: 'Quick Self-Check' },
            ] as { id: DetailTab; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`cursor-pointer whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                tab === item.id
                  ? 'border-sky-500 text-sky-600 dark:text-sky-400'
                  : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="pt-8">
          {tab === 'intuition' && (
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-6 lg:col-span-7">
                <div>
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                    Core Intuition
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                    {problem.intuition}
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Step-by-Step Optimal Algorithm
                  </h3>
                  <ol className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {problem.optimal.steps.map((s, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="mt-0.5 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                          {idx + 1}.
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                    Edge Cases to Watch
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    {problem.edgeCases.map((edge, idx) => (
                      <li key={idx} className="leading-relaxed">
                        · {edge}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5">
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0B1120]">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Brute Force Baseline
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {problem.bruteForce.approach}
                  </p>
                  <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400">
                    Time: {problem.bruteForce.time} · Space: {problem.bruteForce.space}
                  </p>
                </div>

                <div className="rounded-xl border border-sky-500/40 bg-sky-500/5 p-5 dark:bg-sky-500/10">
                  <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                    Optimal Approach
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {problem.optimal.approach}
                  </p>
                  <p className="mt-3 font-mono text-xs font-semibold text-sky-700 dark:text-sky-300">
                    Time: {problem.optimal.time} · Space: {problem.optimal.space}
                  </p>
                </div>
              </div>
            </div>
          )}

          {tab === 'python' && (
            <div className="space-y-6">
              <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-400">
                Every Python construct used inside this solution explained in plain English so you
                understand not just <em>what</em> works, but <em>why</em> we chose it.
              </p>
              <div className="grid gap-5 md:grid-cols-2">
                {problem.pythonConceptsUsed.map((concept) => (
                  <div
                    key={concept.term}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
                  >
                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                      {concept.term}
                    </h3>
                    <code className="mt-2 block rounded-lg bg-slate-100 px-3 py-2 font-mono text-xs text-sky-700 dark:bg-slate-900 dark:text-sky-300">
                      {concept.syntax}
                    </code>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        Why we used it:{' '}
                      </span>
                      {concept.whyUsed}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      <span className="font-medium">Analogy: </span>
                      {concept.beginnerAnalogy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'related' && (
            <div className="space-y-4 max-w-4xl">
              {problem.relatedQuestions.map((rq, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
                >
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Follow-up 0{idx + 1} · {rq.difficulty}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                    {rq.question}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-sky-500 dark:border-slate-700 dark:text-slate-300"
                    >
                      {openHints[idx] ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                      {openHints[idx] ? 'Hide Hint' : 'Show Hint'}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAnswers((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-700 hover:bg-sky-500/20 dark:text-sky-300"
                    >
                      {openAnswers[idx] ? 'Hide Solution Idea' : 'Show Solution Idea'}
                    </button>
                  </div>
                  {openHints[idx] && (
                    <p className="mt-3 text-sm text-sky-700 dark:text-sky-300">
                      Hint: {rq.hint}
                    </p>
                  )}
                  {openAnswers[idx] && (
                    <p className="mt-3 rounded-lg bg-slate-50 p-3 text-sm leading-relaxed text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                      {rq.answerOutline}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === 'check' && (
            <div className="max-w-2xl rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]">
              <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
                Comprehension Check
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {problem.quickCheck.prompt}
              </h3>
              <div className="mt-5 space-y-2.5">
                {problem.quickCheck.options.map((opt, idx) => {
                  const chosen = pickedOption === idx;
                  const isCorrect = idx === problem.quickCheck.correctIndex;
                  let cls =
                    'border-slate-200 hover:border-sky-400 text-slate-800 dark:border-slate-700 dark:text-slate-200';
                  if (pickedOption !== null) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-500 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200';
                    } else if (chosen) {
                      cls = 'border-rose-500 bg-rose-500/15 text-rose-800 dark:text-rose-200';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPickedOption(idx)}
                      className={`w-full cursor-pointer rounded-lg border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {pickedOption !== null && (
                <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:bg-slate-900/70 dark:text-slate-200">
                  <span className="font-semibold">
                    {pickedOption === problem.quickCheck.correctIndex
                      ? 'Correct! '
                      : 'Not quite — '}
                  </span>
                  {problem.quickCheck.explanation}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Next / Prev Problem Navigation */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-slate-800">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate({ name: 'problem', id: prev.id })}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
          >
            <ArrowLeft className="h-4 w-4" />
            {prev.title}
          </button>
        ) : (
          <div />
        )}
        {next && (
          <button
            type="button"
            onClick={() => onNavigate({ name: 'problem', id: next.id })}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400"
          >
            Next: {next.title}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
