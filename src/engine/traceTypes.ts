export interface ArrayCellHighlight {
  index: number;
  tone: 'active' | 'match' | 'swap' | 'discard' | 'pivot' | 'water' | 'found';
}

export interface PointerMarker {
  index: number;
  label: string;
  color: 'blue' | 'red' | 'violet' | 'silver';
}

export interface ArrayTraceStep {
  kind: 'array';
  array: (number | string)[];
  secondaryArray?: (number | string)[];
  secondaryLabel?: string;
  matrix?: number[][];
  matrixHighlights?: { r: number; c: number; tone: 'zero' | 'mark' | 'scan' }[];
  waterLevels?: number[];
  barsMode?: boolean;
  highlights: ArrayCellHighlight[];
  pointers: PointerMarker[];
  regionShade?: { from: number; to: number; label?: string; tone?: 'blue' | 'violet' | 'red' };
  variables: { name: string; value: string }[];
  activeLine: number;
  message: string;
  result?: string;
}

export interface BinarySearchTraceStep {
  kind: 'binary-search';
  domain: number[];
  domainLabel?: string;
  low: number;
  mid: number;
  high: number;
  targetLabel?: string;
  predicateText?: string;
  predicatePass?: boolean;
  eliminated: 'none' | 'left' | 'right';
  foundIndex?: number;
  answerValue?: string;
  variables: { name: string; value: string }[];
  activeLine: number;
  message: string;
}

export interface TreeNodeData {
  id: string;
  val: number | string;
  left?: string | null;
  right?: string | null;
  x: number; // 0..100 normalized
  y: number; // 0..100 normalized
  hd?: number;
  badge?: string;
}

export interface TreeEdgeThread {
  from: string;
  to: string;
  label?: string;
}

export interface TreeTraceStep {
  kind: 'tree';
  nodes: TreeNodeData[];
  rootId: string;
  activeId?: string;
  compareId?: string;
  visitedIds: string[];
  highlightedIds: string[];
  discardedIds?: string[];
  threads?: TreeEdgeThread[];
  showHd?: boolean;
  output?: (string | number)[];
  outputLabel?: string;
  aux?: (string | number)[];
  auxLabel?: string;
  variables: { name: string; value: string }[];
  activeLine: number;
  message: string;
}

export interface HashBucket {
  index: number;
  entries: { key: string; val: string; active?: boolean }[];
}

export interface HashWindowTraceStep {
  kind: 'hashmap-window';
  items?: (string | number)[];
  secondaryItems?: (string | number)[];
  secondaryLabel?: string;
  windowRange?: { left: number; right: number; valid?: boolean };
  pointers?: PointerMarker[];
  highlights?: ArrayCellHighlight[];
  buckets?: HashBucket[];
  mapEntries?: { key: string; val: string; tone?: 'blue' | 'red' | 'violet' }[];
  mapTitle?: string;
  variables: { name: string; value: string }[];
  activeLine: number;
  message: string;
  result?: string;
}

export interface HeapTraceStep {
  kind: 'heap';
  heap: number[];
  sortedTailStart?: number;
  activeIndices: number[];
  swapIndices?: [number, number];
  compareIndices?: [number, number];
  isMaxHeap?: boolean;
  windowItems?: number[];
  windowRange?: { left: number; right: number };
  dequeIndices?: number[];
  pairs?: { key: string; val: number; active?: boolean }[];
  variables: { name: string; value: string }[];
  activeLine: number;
  message: string;
  result?: string;
}

export type TraceStep =
  | ArrayTraceStep
  | BinarySearchTraceStep
  | TreeTraceStep
  | HashWindowTraceStep
  | HeapTraceStep;

export interface ProblemPreset {
  label: string;
  summary: string;
  steps: TraceStep[];
}
