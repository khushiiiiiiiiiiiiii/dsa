import { PROBLEMS_ARRAYS_SEARCH } from './problemsArraysSearch';
import { PROBLEMS_HASH_WINDOW } from './problemsHashWindow';
import { PROBLEMS_HEAPS } from './problemsHeaps';
import { PROBLEMS_TREES } from './problemsTrees';
import type { Problem } from '../types';

export const ALL_PROBLEMS: Problem[] = [
  ...PROBLEMS_ARRAYS_SEARCH,
  ...PROBLEMS_TREES,
  ...PROBLEMS_HASH_WINDOW,
  ...PROBLEMS_HEAPS,
];

export const PROBLEM_MAP = new Map<string, Problem>(
  ALL_PROBLEMS.map((p) => [p.id, p])
);

export const getProblemById = (id: string): Problem | undefined => PROBLEM_MAP.get(id);

export const getProblemsBySession = (sessionId: number): Problem[] =>
  ALL_PROBLEMS.filter((p) => p.sessionId === sessionId);

export const getProblemsByDomain = (domainId: string): Problem[] =>
  ALL_PROBLEMS.filter((p) => p.domainId === domainId);

export const getAdjacentProblems = (id: string): { prev?: Problem; next?: Problem } => {
  const ordered = [...ALL_PROBLEMS].sort((a, b) => a.sessionId - b.sessionId);
  const idx = ordered.findIndex((p) => p.id === id);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? ordered[idx - 1] : undefined,
    next: idx < ordered.length - 1 ? ordered[idx + 1] : undefined,
  };
};
