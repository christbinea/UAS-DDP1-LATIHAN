export interface Topic {
  id: string;
  title: string;
  boardLabel: string;
  desc: string;
  subtopics: string[];
  tips: string[];
  code: string;
}

export interface Phase {
  id: string;
  number: string;
  title: string;
  topics: Topic[];
}

export interface QuizQuestion {
  topicId: string;
  topic: string;
  subtopic: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface FreeResource {
  id: string;
  name: string;
  url: string;
  category: 'theory-practice' | 'practice' | 'visualizer';
  categoryLabel: string;
  desc: string;
  bestFor: string[];
}

export interface TopicResourceSubLink {
  label: string;
  url: string;
}

export interface TopicResourceItem {
  title: string;
  type: string;
  url?: string;
  links?: TopicResourceSubLink[];
}

export interface SavedState {
  checklist: Record<string, boolean>;
  quizAnswers: Record<number, number>;
}

export type ActiveTab = 'roadmap' | 'mindmap' | 'latihan' | 'uji' | 'resources';

export type UjiQuestionType = 'single' | 'multi' | 'fill' | 'essay';

export type UjiDiagramId =
  | 'uas-2018-q6-okno'
  | 'uas-2020-q13-randgui'
  | 'uas-2020-q14-calcgui'
  | 'uas-2021-q2-triangle'
  | 'uas-2021-q15-signin'
  | 'uas-2021-q16-bakung'
  | 'uas-2021-q22-drawline'
  | 'tryout-2024-q8-mean'
  | 'uas-2024-q10-grid'
  | 'uas-2024-q22-todo'
  | 'uas-2024-q24-family'
  | 'uas-2025-q7-memory'
  | 'uas-2025-q13-sumapp';

export interface UjiPaper {
  id: string;
  shortTitle: string;
  title: string;
  dateLabel: string;
  semester: string;
  pdfUrl: string;
  pdfFilename: string;
  totalPoints: number;
  questionCount: number;
}

export interface UjiBlank {
  id: string;
  label: string;
  placeholder?: string;
  answers: string[];
  /** When true, compares Python set literals regardless of element order */
  isSet?: boolean;
  /** When true, case-insensitive match */
  caseInsensitive?: boolean;
  /** Canonical display answer shown in feedback */
  displayAnswer: string;
}

export interface UjiQuestion {
  id: string;
  paperId: string;
  numberLabel: string;
  points: number;
  type: UjiQuestionType;
  topicId: string;
  prompt: string;
  code?: string;
  /** Optional choice reference table (e.g., Pilihan Jawaban I..XII) */
  referenceTable?: { label: string; value: string }[];
  diagramId?: UjiDiagramId;
  /** For 'single' and 'multi' */
  options?: string[];
  /** For 'single' */
  answer?: number;
  /** For 'multi' */
  answers?: number[];
  /** For 'fill' */
  blanks?: UjiBlank[];
  /** For 'essay' */
  modelSolution?: string;
  rubric?: string[];
  explain: string;
}

export interface UjiAnswerRecord {
  /** Selected option index for 'single' */
  single?: number;
  /** Selected option indices for 'multi' */
  multi?: number[];
  /** Whether 'multi' or 'fill' has been submitted/checked */
  checked?: boolean;
  /** Keyed by blank.id -> user input string */
  fill?: Record<string, string>;
  /** User written essay response */
  essayText?: string;
  /** Whether essay solution key has been revealed */
  revealed?: boolean;
  /** Self-graded essay outcome */
  selfGrade?: 'correct' | 'review';
}

export interface UjiSavedState {
  answers: Record<string, UjiAnswerRecord>;
}

export interface UjiEvaluationResult {
  answered: boolean;
  isCorrect: boolean;
  earnedPoints: number;
  maxPoints: number;
  blankResults?: Record<string, boolean>;
}
