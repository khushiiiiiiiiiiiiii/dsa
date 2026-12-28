import { getArrayOrSearchPresets } from './arrayTrace';
import { getHashWindowPresets } from './hashTrace';
import { getHeapPresets } from './heapTrace';
import { getTreePresets } from './treeTrace';
import type { ProblemPreset } from './traceTypes';

export function getPresetsForProblem(problemId: string): ProblemPreset[] {
  return (
    getArrayOrSearchPresets(problemId) ??
    getTreePresets(problemId) ??
    getHashWindowPresets(problemId) ??
    getHeapPresets(problemId) ??
    []
  );
}
