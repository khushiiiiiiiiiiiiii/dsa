export type DomainId =
  | 'arrays'
  | 'binary-search'
  | 'trees'
  | 'hashmap-window'
  | 'heaps';

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export type VisualizerKind =
  | 'array'
  | 'binary-search'
  | 'tree'
  | 'hashmap-window'
  | 'heap';

export interface DomainInfo {
  id: DomainId;
  order: number;
  title: string;
  techniqueMotif: string;
  summary: string;
  sessionIds: number[];
  hours: number;
  image: string;
  accentText: string;
}

export interface ReferenceBook {
  title: string;
  authors: string;
  shortTag: string;
  focus: string;
  mappedSessions: string;
  howToRead: string;
}

export interface SessionInfo {
  id: number;
  title: string;
  syllabusLabel: string;
  domainId: DomainId;
  hours: number;
  coreIdea: string;
  mentalModel: string;
  keyTakeaways: string[];
  pythonToolsUsed: string[];
  commonPitfalls: string[];
  templateCode: string;
  templateCaption: string;
  problemIds: string[];
  diagramType:
    | 'pointers'
    | 'search-space'
    | 'tree-structure'
    | 'traversal-orders'
    | 'bst-invariant'
    | 'hash-buckets'
    | 'sliding-window'
    | 'heap-array';
}

export interface PythonLineNote {
  line: number; // 1-indexed
  codeHint?: string;
  explanation: string;
  pythonConcept?: string;
}

export interface PythonConceptUsed {
  term: string;
  syntax: string;
  whyUsed: string;
  beginnerAnalogy: string;
}

export interface RelatedQuestion {
  question: string;
  difficulty: Difficulty;
  hint: string;
  answerOutline: string;
}

export interface QuickCheck {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Problem {
  id: string;
  sessionId: number;
  domainId: DomainId;
  title: string;
  difficulty: Difficulty;
  pattern: string;
  visualizerKind: VisualizerKind;
  problemStatement: string;
  exampleInput: string;
  exampleOutput: string;
  intuition: string;
  bruteForce: {
    approach: string;
    time: string;
    space: string;
  };
  optimal: {
    approach: string;
    time: string;
    space: string;
    steps: string[];
  };
  pythonCode: string;
  lineNotes: PythonLineNote[];
  pythonConceptsUsed: PythonConceptUsed[];
  edgeCases: string[];
  relatedQuestions: RelatedQuestion[];
  quickCheck: QuickCheck;
}

export interface PythonGuideModule {
  id: string;
  order: number;
  title: string;
  usedInSessions: string;
  summary: string;
  whyMattersForDsa: string;
  syntaxExamples: {
    label: string;
    code: string;
    output: string;
    note: string;
  }[];
  commonMistake: {
    wrong: string;
    right: string;
    reason: string;
  };
  check: QuickCheck;
}

export interface QuizQuestion {
  id: string;
  category: 'Pattern' | 'Complexity' | 'Python' | 'Concept';
  domainId: DomainId;
  sessionId: number;
  difficulty: Difficulty;
  prompt: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Flashcard {
  id: string;
  domainId: DomainId;
  sessionId: number;
  question: string;
  hint: string;
  answer: string;
  followUp: string;
}

export interface ProgressState {
  completedProblems: string[];
  bookmarkedProblems: string[];
  completedSessions: number[];
  quizScores: {
    answered: number;
    correct: number;
  };
  pythonModulesDone: string[];
}

export type Route =
  | { name: 'home' }
  | { name: 'roadmap' }
  | { name: 'session'; id: number }
  | { name: 'problem'; id: string }
  | { name: 'python' }
  | { name: 'arena' }
  | { name: 'reference' };
