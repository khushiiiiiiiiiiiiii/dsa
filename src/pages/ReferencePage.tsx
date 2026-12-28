import { BookOpen } from 'lucide-react';
import { REFERENCE_BOOKS } from '../data/syllabus';
import type { Route } from '../types';

interface ReferencePageProps {
  onNavigate: (route: Route) => void;
}

const PATTERN_GUIDE = [
  {
    clue: 'Sorted array or "minimum maximum / maximum minimum"',
    pattern: 'Binary Search / Search on Answer',
    sessions: 'Sessions 3–4',
    time: 'O(log n) or O(n log R)',
    example: 'Koko Eating Bananas, Aggressive Cows',
  },
  {
    clue: 'Pair sum, container area, in-place 0/1/2 partition',
    pattern: 'Two Pointers (same-end or opposite-end)',
    sessions: 'Sessions 1–2',
    time: 'O(n), O(1) space',
    example: 'Container With Most Water, Dutch National Flag',
  },
  {
    clue: 'Instant lookup, frequency count, "seen before?"',
    pattern: 'HashMap / HashSet',
    sessions: 'Sessions 11–13',
    time: 'O(n) avg',
    example: 'Two Sum, Valid Anagram, Missing Number',
  },
  {
    clue: 'Contiguous subarray/substring without negative numbers',
    pattern: 'Sliding Window (fixed or variable)',
    sessions: 'Sessions 14, 20',
    time: 'O(n)',
    example: 'Longest Unique Substring, Find All Anagrams',
  },
  {
    clue: 'Subarray sum with NEGATIVE numbers',
    pattern: 'Prefix Sum + HashMap',
    sessions: 'Session 15',
    time: 'O(n)',
    example: 'Largest Zero-Sum Subarray, Count Zero Sum',
  },
  {
    clue: 'Tree levels, left/right/top/bottom view',
    pattern: 'BFS Queue (collections.deque)',
    sessions: 'Sessions 6, 8, 19',
    time: 'O(n)',
    example: 'Level Order, Top View, Bottom View',
  },
  {
    clue: 'Height, symmetry, diameter, O(1) inorder',
    pattern: 'DFS Recursion / Morris Threading',
    sessions: 'Sessions 6–8',
    time: 'O(n)',
    example: 'Diameter of Tree, Morris Traversal',
  },
  {
    clue: 'Kth largest/smallest, Top K frequent, streaming min/max',
    pattern: 'Binary Heap / Priority Queue (heapq)',
    sessions: 'Sessions 16–18',
    time: 'O(n log k)',
    example: 'Kth Largest, Top K Frequent, Heap Sort',
  },
  {
    clue: 'Max/min inside every fixed sliding window',
    pattern: 'Monotonic Decreasing Deque',
    sessions: 'Session 18',
    time: 'O(n)',
    example: 'Sliding Window Maximum',
  },
];

const COMPLEXITY_TABLE = [
  { structure: 'Python list index / append / pop()', avg: 'O(1)', worst: 'O(1) amort.', note: 'pop(0) is O(n)!' },
  { structure: 'dict / set lookup, insert, delete', avg: 'O(1)', worst: 'O(n) rare', note: 'Keys must be hashable' },
  { structure: 'collections.deque append / popleft / pop', avg: 'O(1)', worst: 'O(1)', note: 'Always use for BFS' },
  { structure: 'heapq heappush / heappop', avg: 'O(log n)', worst: 'O(log n)', note: 'Min-Heap only (negate for Max)' },
  { structure: 'heapq.heapify(arr)', avg: 'O(n)', worst: 'O(n)', note: 'Not fully sorted!' },
  { structure: 'Binary Search', avg: 'O(log n)', worst: 'O(log n)', note: 'Requires monotonic condition' },
  { structure: 'BST search / insert / delete', avg: 'O(log n)', worst: 'O(n) skewed', note: 'Balanced gives O(log n)' },
  { structure: 'In-place Heap Sort', avg: 'O(n log n)', worst: 'O(n log n)', note: 'O(1) space, unstable' },
  { structure: 'Morris Inorder Traversal', avg: 'O(n)', worst: 'O(n)', note: 'O(1) extra space' },
];

export function ReferencePage({ onNavigate }: ReferencePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12 space-y-16">
      <div className="border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="text-sm font-medium text-sky-600 dark:text-sky-400">
          Fast Revision Sheet
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Pattern Guide &amp; Reference
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-400">
          Scan this sheet right before coding rounds to instantly match problem clues to the right
          data structure and Python complexity.
        </p>
      </div>

      {/* Pattern Decision Table */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Which Pattern Should I Use?
        </h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1120]">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Problem Clue</th>
                <th className="px-5 py-3.5">Recommended Pattern</th>
                <th className="px-5 py-3.5">Target Time</th>
                <th className="px-5 py-3.5">Syllabus Sessions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {PATTERN_GUIDE.map((row) => (
                <tr key={row.pattern}>
                  <td className="px-5 py-3.5 text-slate-700 dark:text-slate-300">
                    {row.clue}
                  </td>
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">
                    <div>{row.pattern}</div>
                    <div className="mt-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                      e.g. {row.example}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-sky-700 dark:text-sky-300">
                    {row.time}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                    {row.sessions}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Complexity Table */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Python &amp; Algorithm Complexity Matrix
        </h2>
        <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0B1120]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5">Operation / Structure</th>
                <th className="px-5 py-3.5">Average</th>
                <th className="px-5 py-3.5">Worst Case</th>
                <th className="px-5 py-3.5">Key Watchout</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {COMPLEXITY_TABLE.map((row) => (
                <tr key={row.structure}>
                  <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white">
                    {row.structure}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-sky-700 dark:text-sky-300">
                    {row.avg}
                  </td>
                  <td className="px-5 py-3.5 font-mono text-xs text-rose-600 dark:text-rose-300">
                    {row.worst}
                  </td>
                  <td className="px-5 py-3.5 text-xs text-slate-500 dark:text-slate-400">
                    {row.note}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reference Books */}
      <section>
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Syllabus Reference Books
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ name: 'roadmap' })}
            className="cursor-pointer text-sm font-medium text-sky-600 hover:text-sky-500 dark:text-sky-400"
          >
            Jump to Roadmap
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {REFERENCE_BOOKS.map((book) => (
            <div
              key={book.title}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0B1120]"
            >
              <BookOpen className="h-5 w-5 text-sky-600 dark:text-sky-400" />
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                {book.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{book.authors}</p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {book.howToRead}
              </p>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-sky-700 dark:border-slate-800 dark:text-sky-400">
                Best with: {book.mappedSessions}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
