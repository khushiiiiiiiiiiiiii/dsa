import { ArrowRight, BookOpen, CheckCircle2, Code2, Eye, Layers } from 'lucide-react';
import { GojoImage } from '../components/GojoImage';
import { ASSETS } from '../data/assets';
import { ALL_PROBLEMS, getProblemsByDomain } from '../data/problems';
import { DOMAINS, REFERENCE_BOOKS, SESSIONS, TOTAL_HOURS } from '../data/syllabus';
import type { ProgressState, Route } from '../types';

interface HomePageProps {
  progress: ProgressState;
  onNavigate: (route: Route) => void;
}

export function HomePage({ progress, onNavigate }: HomePageProps) {
  const solvedCount = progress.completedProblems.length;
  const pct = Math.round((solvedCount / ALL_PROBLEMS.length) * 100);

  return (
    <div className="space-y-24 pb-12">
      {/* Hero Section — Full-bleed Gojo Infinite Void visual with clean left typography */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#060A14] text-white dark:border-slate-800/80">
        <div className="absolute inset-0">
          <GojoImage
            src={ASSETS.heroVoid}
            alt="Limitless void illustration with silver-haired sorcerer and glowing blue geometric rings"
            className="h-full w-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060A14] via-[#060A14]/82 to-[#060A14]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060A14] via-transparent to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-sky-400">
              20 Syllabus Sessions · Python 3 · Step-by-Step Visualizers
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              See every algorithm clearly before you write a single line.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Master your complete competitive coding syllabus—from Two Pointers and Binary Search to
              Morris Traversal, HashMaps, Sliding Windows, and Heaps—with live execution traces,
              beginner-friendly Python explanations, and interview follow-ups.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate({ name: 'roadmap' })}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
              >
                Explore 20 Sessions
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ name: 'python' })}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-600 bg-slate-900/60 px-6 py-3 text-sm font-medium text-slate-100 backdrop-blur-sm transition-colors hover:border-sky-400 hover:text-sky-300"
              >
                Start Python Basics
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Strip */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-6 border-b border-slate-200 pb-10 sm:grid-cols-4 dark:border-slate-800/80">
          <div>
            <p className="font-mono text-3xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {SESSIONS.length}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Syllabus sessions</p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {ALL_PROBLEMS.length}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Visualized problems</p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold tabular-nums text-slate-900 dark:text-white">
              {TOTAL_HOURS} hrs
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Structured study plan</p>
          </div>
          <div>
            <p className="font-mono text-3xl font-semibold tabular-nums text-sky-600 dark:text-sky-400">
              {solvedCount}/{ALL_PROBLEMS.length}
            </p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Mastered ({pct}%)
            </p>
          </div>
        </div>
      </section>

      {/* Five Curriculum Domains */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
              Five Core Domains
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Your entire syllabus, mapped cleanly.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'roadmap' })}
            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400"
          >
            View all 20 sessions
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DOMAINS.map((domain) => {
            const domainProblems = getProblemsByDomain(domain.id);
            const done = domainProblems.filter((p) =>
              progress.completedProblems.includes(p.id)
            ).length;
            return (
              <button
                key={domain.id}
                type="button"
                onClick={() => onNavigate({ name: 'session', id: domain.sessionIds[0] })}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left transition-all hover:border-sky-500/60 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-sky-400/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-950">
                  <GojoImage
                    src={domain.image}
                    alt={domain.title}
                    fallbackLabel={domain.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060A14]/85 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-4 text-xs font-medium text-sky-300">
                    {domain.techniqueMotif}
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Sessions {domain.sessionIds[0]}–{domain.sessionIds[domain.sessionIds.length - 1]}
                    <span aria-hidden="true"> · </span>
                    {domainProblems.length} problems
                    <span aria-hidden="true"> · </span>
                    {domain.hours} hrs
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                    0{domain.order}. {domain.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {domain.summary}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-medium dark:border-slate-800/80">
                    <span className="tabular-nums text-slate-500 dark:text-slate-400">
                      {done} of {domainProblems.length} completed
                    </span>
                    <span className="inline-flex items-center gap-1 text-sky-600 dark:text-sky-400">
                      Open domain
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}

          {/* Dedicated 6th grid card: Weak Python? Start Here */}
          <button
            type="button"
            onClick={() => onNavigate({ name: 'python' })}
            className="group flex cursor-pointer flex-col justify-between rounded-xl border border-sky-500/35 bg-gradient-to-br from-sky-50 via-white to-violet-50 p-7 text-left transition-all hover:border-sky-500 dark:border-sky-500/30 dark:from-[#0C1628] dark:via-[#0B1120] dark:to-[#131026]"
          >
            <div>
              <Code2 className="h-8 w-8 text-sky-600 dark:text-sky-400" />
              <p className="mt-5 text-xs font-medium text-sky-700 dark:text-sky-400">
                Built for Python Beginners
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                Python for DSA Crash Guide
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Weak in Python? Every single helper used across all 20 sessions—
                <code className="font-mono text-xs text-sky-700 dark:text-sky-300">enumerate</code>,{' '}
                <code className="font-mono text-xs text-sky-700 dark:text-sky-300">dict.get()</code>,{' '}
                <code className="font-mono text-xs text-sky-700 dark:text-sky-300">deque</code>,{' '}
                <code className="font-mono text-xs text-sky-700 dark:text-sky-300">heapq</code>,{' '}
                <code className="font-mono text-xs text-sky-700 dark:text-sky-300">nonlocal</code>, and{' '}
                <code className="font-mono text-xs text-sky-700 dark:text-sky-300">ord()</code>—explained
                with everyday analogies and common traps.
              </p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-sky-700 dark:text-sky-400">
              Open Python Guide
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </section>

      {/* How This Sanctuary Works */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 border-y border-slate-200 py-14 md:grid-cols-3 dark:border-slate-800/80">
          <div>
            <Eye className="h-6 w-6 text-sky-600 dark:text-sky-400" />
            <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
              Step-by-step live traces
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Every single problem includes an interactive visualizer synced directly with the active
              Python line number—arrays, rainwater bars, binary search spaces, Morris threads, hash
              buckets, sliding windows, and heaps.
            </p>
          </div>
          <div>
            <Layers className="h-6 w-6 text-sky-600 dark:text-sky-400" />
            <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
              Line-by-line Python clarity
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Click any line of code to read exactly why it exists and what Python feature powers it,
              plus a dedicated beginner section breaking down every tool used in that solution.
            </p>
          </div>
          <div>
            <CheckCircle2 className="h-6 w-6 text-sky-600 dark:text-sky-400" />
            <h3 className="mt-4 font-display text-lg font-semibold text-slate-900 dark:text-white">
              Follow-ups &amp; interview drills
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Go beyond memorizing one solution. Every problem includes real interview twists,
              revealable hints, quick comprehension checks, and a full Practice Arena with
              flashcards and quizzes.
            </p>
          </div>
        </div>
      </section>

      {/* Reference Books from Syllabus */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">Syllabus Companion</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Recommended Reference Books
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'reference' })}
            className="hidden cursor-pointer items-center gap-1.5 text-sm font-medium text-sky-600 hover:text-sky-500 sm:inline-flex dark:text-sky-400"
          >
            Complexity cheat sheet
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {REFERENCE_BOOKS.map((book) => (
            <div
              key={book.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{book.shortTag}</span>
                <span>{book.mappedSessions}</span>
              </div>
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {book.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{book.authors}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {book.focus}
              </p>
              <div className="mt-4 flex items-start gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-500" />
                <span>{book.howToRead}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
