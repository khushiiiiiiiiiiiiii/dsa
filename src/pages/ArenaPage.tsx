import { ArrowRight, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FLASHCARDS, QUIZ_QUESTIONS } from '../data/quizData';
import { DOMAINS } from '../data/syllabus';
import type { DomainId, ProgressState } from '../types';

interface ArenaPageProps {
  progress: ProgressState;
  onRecordQuizAnswer: (correct: boolean) => void;
}

export function ArenaPage({ progress, onRecordQuizAnswer }: ArenaPageProps) {
  const [mode, setMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainId>('all');
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const questions = useMemo(
    () => QUIZ_QUESTIONS.filter((q) => domainFilter === 'all' || q.domainId === domainFilter),
    [domainFilter]
  );
  const cards = useMemo(
    () => FLASHCARDS.filter((c) => domainFilter === 'all' || c.domainId === domainFilter),
    [domainFilter]
  );

  const q = questions[qIdx % Math.max(1, questions.length)];
  const card = cards[cardIdx % Math.max(1, cards.length)];
  const accuracy =
    progress.quizScores.answered > 0
      ? Math.round((progress.quizScores.correct / progress.quizScores.answered) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Interview Preparation &amp; Drills
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Practice Arena
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Test pattern recognition, complexity analysis, Python traps, and verbal interview answers.
          </p>
        </div>

        <div className="text-right font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
          <p className="text-lg font-semibold text-sky-600 dark:text-sky-400">{accuracy}%</p>
          <p>
            {progress.quizScores.correct} / {progress.quizScores.answered} correct
          </p>
        </div>
      </div>

      {/* Mode Switch + Domain Filters */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'quiz'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-sky-500 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Pattern Quiz ({questions.length})
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
              mode === 'flashcards'
                ? 'bg-white text-slate-900 shadow-sm dark:bg-sky-500 dark:text-slate-950'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Interview Flashcards ({cards.length})
          </button>
        </div>

        <select
          value={domainFilter}
          onChange={(e) => {
            setDomainFilter(e.target.value as 'all' | DomainId);
            setQIdx(0);
            setCardIdx(0);
            setPicked(null);
            setFlipped(false);
          }}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
        >
          <option value="all">All 5 Domains</option>
          {DOMAINS.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
      </div>

      {/* Quiz View */}
      {mode === 'quiz' && q && (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#0B1120]">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Question {(qIdx % questions.length) + 1} of {questions.length}
            <span aria-hidden="true"> · </span>
            {q.category}
            <span aria-hidden="true"> · </span>
            Session {q.sessionId}
            <span aria-hidden="true"> · </span>
            {q.difficulty}
          </p>
          <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl dark:text-white">
            {q.prompt}
          </h2>

          <div className="mt-6 space-y-3">
            {q.options.map((opt, idx) => {
              const isCorrect = idx === q.correctIndex;
              const chosen = picked === idx;
              let cls =
                'border-slate-200 text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:text-slate-200';
              if (picked !== null) {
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
                  disabled={picked !== null}
                  onClick={() => {
                    setPicked(idx);
                    onRecordQuizAnswer(idx === q.correctIndex);
                  }}
                  className={`w-full cursor-pointer rounded-lg border px-4 py-3.5 text-left text-sm font-medium transition-colors disabled:cursor-default ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <div className="mt-6 rounded-lg bg-slate-50 p-4 dark:bg-slate-900/70">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {picked === q.correctIndex ? 'Spot on!' : 'Good attempt — remember this:'}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {q.explanation}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQIdx((prev) => prev + 1);
                  setPicked(null);
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950"
              >
                Next Question
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Flashcards View */}
      {mode === 'flashcards' && card && (
        <div className="mt-8">
          <div className="rounded-xl border border-slate-200 bg-white p-8 sm:p-10 dark:border-slate-800 dark:bg-[#0B1120]">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Flashcard {(cardIdx % cards.length) + 1} of {cards.length}
              <span aria-hidden="true"> · </span>
              Session {card.sessionId}
            </p>
            <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-slate-900 dark:text-white">
              {card.question}
            </h2>
            {!flipped ? (
              <div className="mt-6 space-y-4">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Hint: {card.hint}
                </p>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="cursor-pointer rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950"
                >
                  Reveal Interview Answer
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-4 border-t border-slate-200 pt-6 dark:border-slate-800">
                <p className="text-base leading-relaxed text-slate-800 dark:text-slate-200">
                  {card.answer}
                </p>
                <p className="text-sm text-sky-700 dark:text-sky-400">
                  Follow-up: {card.followUp}
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 dark:border-slate-700 dark:text-slate-300"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Hide
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCardIdx((prev) => prev + 1);
                      setFlipped(false);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 dark:bg-sky-500 dark:text-slate-950"
                  >
                    Next Card
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
