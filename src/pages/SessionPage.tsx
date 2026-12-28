import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CodeViewer } from '../components/CodeViewer';
import { getProblemsBySession } from '../data/problems';
import { SESSIONS, getDomainById, getSessionById } from '../data/syllabus';
import type { ProgressState, Route } from '../types';

interface SessionPageProps {
  sessionId: number;
  progress: ProgressState;
  onNavigate: (route: Route) => void;
}

export function SessionPage({ sessionId, progress, onNavigate }: SessionPageProps) {
  const session = getSessionById(sessionId);
  if (!session) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-slate-500">Session not found.</p>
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

  const domain = getDomainById(session.domainId);
  const problems = getProblemsBySession(session.id);
  const prev = SESSIONS.find((s) => s.id === session.id - 1);
  const next = SESSIONS.find((s) => s.id === session.id + 1);

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <button
        type="button"
        onClick={() => onNavigate({ name: 'roadmap' })}
        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Roadmap
      </button>

      {/* Header */}
      <div className="mt-6 border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-xs font-medium text-sky-600 dark:text-sky-400">
          Session {session.id} of 20
          <span aria-hidden="true"> · </span>
          {domain?.title}
          <span aria-hidden="true"> · </span>
          {session.hours} hours
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {session.title}
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {session.coreIdea}
        </p>
      </div>

      {/* Concept Explanation Split */}
      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-6">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Mental Model
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {session.mentalModel}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Key Takeaways
            </h2>
            <ul className="mt-3 space-y-2.5">
              {session.keyTakeaways.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  <span className="mt-1 font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                    0{idx + 1}.
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Python Tools Used in This Session
            </h2>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-sky-700 dark:text-sky-300">
              {session.pythonToolsUsed.map((tool) => (
                <span key={tool} className="border-b border-sky-500/30 pb-0.5">
                  {tool}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ name: 'python' })}
              className="mt-3 cursor-pointer text-xs font-medium text-slate-500 underline underline-offset-4 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400"
            >
              Need a refresher? Open Python for DSA Crash Guide
            </button>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <CodeViewer
            code={session.templateCode}
            title="Core Pattern Template (Python 3)"
          />
          <p className="text-xs text-slate-500 dark:text-slate-400">{session.templateCaption}</p>

          <div className="rounded-xl border border-rose-500/30 bg-rose-500/5 p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-rose-700 dark:text-rose-300">
              <AlertTriangle className="h-4 w-4" />
              Common Pitfalls to Avoid
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              {session.commonPitfalls.map((pitfall, idx) => (
                <li key={idx} className="leading-relaxed">
                  · {pitfall}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Session Problems */}
      <section className="mt-14">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Interactive Problems &amp; Visualizers ({problems.length})
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Open any problem to step through the algorithm live alongside line-by-line Python explanations.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((p) => {
            const done = progress.completedProblems.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onNavigate({ name: 'problem', id: p.id })}
                className="group flex cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-sky-500 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-sky-400"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>
                    {p.difficulty}
                    <span aria-hidden="true"> · </span>
                    {p.optimal.time}
                  </span>
                  <CheckCircle2
                    className={`h-4 w-4 ${done ? 'text-violet-500' : 'text-slate-300 dark:text-slate-700'}`}
                  />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
                  {p.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  {p.pattern}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                  Launch visualizer
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Prev / Next Session Footer */}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-8 dark:border-slate-800">
        {prev ? (
          <button
            type="button"
            onClick={() => onNavigate({ name: 'session', id: prev.id })}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700 hover:text-sky-600 dark:text-slate-300 dark:hover:text-sky-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Session {prev.id}: {prev.title}
          </button>
        ) : (
          <div />
        )}
        {next && (
          <button
            type="button"
            onClick={() => onNavigate({ name: 'session', id: next.id })}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400"
          >
            Session {next.id}: {next.title}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
