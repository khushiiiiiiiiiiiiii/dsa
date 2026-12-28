import { Moon, RotateCcw, Sun } from 'lucide-react';
import type { Route } from '../types';

interface FooterProps {
  dark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: Route) => void;
  onResetProgress: () => void;
}

export function Footer({ dark, onToggleTheme, onNavigate, onResetProgress }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-white/60 dark:border-slate-800/80 dark:bg-[#060A14]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div>
          <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
            Six Eyes DSA
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            20 syllabus sessions · 57 interactive Python visualizers · 40 curriculum hours
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate({ name: 'roadmap' })}
            className="cursor-pointer transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Roadmap
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'python' })}
            className="cursor-pointer transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Python Guide
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'reference' })}
            className="cursor-pointer transition-colors hover:text-sky-600 dark:hover:text-sky-400"
          >
            Reference Books
          </button>
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-500 dark:border-slate-800 dark:text-slate-200 dark:hover:border-sky-400"
          >
            {dark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            {dark ? 'Daylight Mode' : 'Infinite Void Mode'}
          </button>
          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap text-xs text-slate-500 transition-colors hover:text-rose-500 dark:text-slate-400 dark:hover:text-rose-400"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Progress
          </button>
        </div>
      </div>
    </footer>
  );
}
