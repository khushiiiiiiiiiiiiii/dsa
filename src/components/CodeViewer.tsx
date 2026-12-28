import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import type { PythonLineNote } from '../types';

interface CodeViewerProps {
  code: string;
  activeLine?: number;
  lineNotes?: PythonLineNote[];
  title?: string;
}

const KEYWORDS = new Set([
  'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not',
  'and', 'or', 'is', 'from', 'import', 'break', 'continue', 'nonlocal', 'pass',
  'True', 'False', 'None',
]);

function highlightPythonLine(line: string) {
  const commentIdx = line.indexOf('#');
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens = codePart.split(/(\s+|"[^"]*"|'[^']*'|[\(\)\[\]\{\}:,=+<>!*/%-]+)/g);
  return (
    <>
      {tokens.map((tok, i) => {
        if (!tok) return null;
        if (tok.startsWith('"') || tok.startsWith("'")) {
          return (
            <span key={i} className="text-emerald-700 dark:text-emerald-300">
              {tok}
            </span>
          );
        }
        if (KEYWORDS.has(tok)) {
          return (
            <span key={i} className="font-semibold text-sky-700 dark:text-sky-400">
              {tok}
            </span>
          );
        }
        if (/^\d+$/.test(tok)) {
          return (
            <span key={i} className="text-rose-600 dark:text-rose-300">
              {tok}
            </span>
          );
        }
        return <span key={i}>{tok}</span>;
      })}
      {commentPart && (
        <span className="italic text-slate-400 dark:text-slate-500">{commentPart}</span>
      )}
    </>
  );
}

export function CodeViewer({ code, activeLine, lineNotes = [], title = 'Solution (Python 3)' }: CodeViewerProps) {
  const [selectedLine, setSelectedLine] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const lines = code.split('\n');
  const noteMap = new Map(lineNotes.map((n) => [n.line, n]));
  const focusedLine = selectedLine ?? activeLine ?? null;
  const focusedNote = focusedLine ? noteMap.get(focusedLine) : undefined;

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1120]">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{title}</span>
        <div className="flex items-center gap-3">
          {lineNotes.length > 0 && (
            <span className="hidden text-xs text-slate-400 sm:inline dark:text-slate-500">
              Click any highlighted line to explain
            </span>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto py-2 font-mono text-[13px] leading-6">
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const isStepActive = activeLine === lineNum;
          const isSelected = selectedLine === lineNum;
          const hasNote = noteMap.has(lineNum);

          return (
            <button
              key={lineNum}
              type="button"
              onClick={() => setSelectedLine(isSelected ? null : lineNum)}
              className={`flex w-full cursor-pointer items-start gap-4 px-4 py-0.5 text-left transition-colors ${
                isSelected
                  ? 'bg-violet-500/12 dark:bg-violet-500/20'
                  : isStepActive
                  ? 'bg-sky-500/12 dark:bg-sky-500/18'
                  : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/50'
              }`}
            >
              <span
                className={`w-6 shrink-0 select-none text-right tabular-nums text-xs leading-6 ${
                  isStepActive
                    ? 'font-semibold text-sky-600 dark:text-sky-400'
                    : hasNote
                    ? 'text-slate-500 dark:text-slate-400'
                    : 'text-slate-300 dark:text-slate-600'
                }`}
              >
                {lineNum}
              </span>
              <span className="whitespace-pre text-slate-800 dark:text-slate-200">
                {highlightPythonLine(line)}
              </span>
            </button>
          );
        })}
      </div>

      {focusedNote && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/70">
          <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
            Line {focusedNote.line}
            {focusedNote.pythonConcept ? ` · ${focusedNote.pythonConcept}` : ''}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {focusedNote.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
