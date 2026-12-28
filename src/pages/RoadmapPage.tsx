import { ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { getProblemsBySession } from '../data/problems';
import { DOMAINS, SESSIONS, getDomainById } from '../data/syllabus';
import type { DomainId, ProgressState, Route } from '../types';

interface RoadmapPageProps {
  progress: ProgressState;
  onNavigate: (route: Route) => void;
}

export function RoadmapPage({ progress, onNavigate }: RoadmapPageProps) {
  const [domainFilter, setDomainFilter] = useState<'all' | DomainId>('all');
  const [query, setQuery] = useState('');

  const filteredSessions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SESSIONS.filter((s) => {
      if (domainFilter !== 'all' && s.domainId !== domainFilter) return false;
      if (!q) return true;
      const problems = getProblemsBySession(s.id);
      return (
        s.title.toLowerCase().includes(q) ||
        s.coreIdea.toLowerCase().includes(q) ||
        problems.some((p) => p.title.toLowerCase().includes(q) || p.pattern.toLowerCase().includes(q))
      );
    });
  }, [domainFilter, query]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end dark:border-slate-800">
        <div>
          <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Complete 20-Session Curriculum · 40 Hours
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Syllabus Roadmap
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
            Every single topic and problem from Sessions 1–20 organized by pattern. Click any session
            for the concept lesson or jump straight into a problem’s live Python visualizer.
          </p>
        </div>

        <label className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search problem or topic..."
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
        </label>
      </div>

      {/* Domain Filter Segmented Controls */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setDomainFilter('all')}
          className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
            domainFilter === 'all'
              ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
          }`}
        >
          All Domains (20)
        </button>
        {DOMAINS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => setDomainFilter(d.id)}
            className={`cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-colors ${
              domainFilter === d.id
                ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {d.title}
          </button>
        ))}
      </div>

      {/* Sessions Grid */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredSessions.map((session) => {
          const domain = getDomainById(session.domainId);
          const problems = getProblemsBySession(session.id);
          const solved = problems.filter((p) => progress.completedProblems.includes(p.id)).length;
          const allDone = problems.length > 0 && solved === problems.length;

          return (
            <div
              key={session.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-sky-500/50 dark:border-slate-800 dark:bg-[#0B1120] dark:hover:border-sky-400/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Session {session.id}
                    <span aria-hidden="true"> · </span>
                    {domain?.title}
                    <span aria-hidden="true"> · </span>
                    {session.hours} hrs
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate({ name: 'session', id: session.id })}
                    className="mt-1 cursor-pointer text-left font-display text-xl font-semibold text-slate-900 transition-colors hover:text-sky-600 dark:text-white dark:hover:text-sky-400"
                  >
                    {session.title}
                  </button>
                </div>
                <span
                  className={`shrink-0 font-mono text-xs tabular-nums ${
                    allDone
                      ? 'font-semibold text-violet-600 dark:text-violet-400'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {solved}/{problems.length}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {session.coreIdea}
              </p>

              {/* Problem links */}
              <div className="mt-5 divide-y divide-slate-100 border-t border-slate-100 dark:divide-slate-800/70 dark:border-slate-800/70">
                {problems.map((p) => {
                  const done = progress.completedProblems.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onNavigate({ name: 'problem', id: p.id })}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-sky-600 dark:hover:text-sky-400"
                    >
                      <span className="flex items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            done
                              ? 'text-violet-500'
                              : 'text-slate-300 dark:text-slate-700'
                          }`}
                        />
                        {p.title}
                      </span>
                      <span className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
                        {p.difficulty}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ name: 'session', id: session.id })}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-sky-600 transition-colors hover:text-sky-500 dark:text-sky-400"
                >
                  Open concept lesson
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredSessions.length === 0 && (
        <div className="mt-12 rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-[#0B1120]">
          No sessions match "{query}". Try clearing your search filter.
        </div>
      )}
    </div>
  );
}
