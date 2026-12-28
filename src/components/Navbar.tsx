import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { Route } from '../types';

interface NavbarProps {
  route: Route;
  onNavigate: (route: Route) => void;
}

const NAV_ITEMS: { label: string; target: Route }[] = [
  { label: 'Roadmap', target: { name: 'roadmap' } },
  { label: 'Python Guide', target: { name: 'python' } },
  { label: 'Practice', target: { name: 'arena' } },
  { label: 'Reference', target: { name: 'reference' } },
];

export function Navbar({ route, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const isActive = (name: Route['name']) => {
    if (name === 'roadmap') return route.name === 'roadmap' || route.name === 'session' || route.name === 'problem';
    return route.name === name;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#F6F8FC]/90 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#060A14]/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line wordmark */}
        <button
          type="button"
          onClick={() => onNavigate({ name: 'home' })}
          className="whitespace-nowrap shrink-0 cursor-pointer font-display text-lg font-bold tracking-tight text-slate-900 transition-colors hover:text-sky-600 dark:text-slate-100 dark:hover:text-sky-400"
        >
          Six Eyes DSA
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.target.name);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.target)}
                className={`whitespace-nowrap shrink-0 cursor-pointer text-sm font-medium transition-colors ${
                  active
                    ? 'text-sky-600 underline decoration-sky-500 underline-offset-8 dark:text-sky-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: One primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'problem', id: 'two-sum' })}
            className="hidden whitespace-nowrap shrink-0 cursor-pointer rounded-lg bg-sky-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-sky-500 md:inline-flex dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
          >
            Open Visualizer
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden dark:border-slate-800 dark:text-slate-200"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-slate-200 bg-[#F6F8FC] px-6 py-4 md:hidden dark:border-slate-800 dark:bg-[#060A14]">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onNavigate(item.target);
                  setOpen(false);
                }}
                className="py-2 text-left text-base font-medium text-slate-700 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                onNavigate({ name: 'problem', id: 'two-sum' });
                setOpen(false);
              }}
              className="mt-2 rounded-lg bg-sky-600 px-4 py-2.5 text-center text-sm font-medium text-white dark:bg-sky-500 dark:text-slate-950"
            >
              Open Visualizer
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
