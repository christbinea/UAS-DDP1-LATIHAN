import {
  QuizQuestion,
  SavedState,
  Topic,
  UjiAnswerRecord,
  UjiBlank,
  UjiEvaluationResult,
  UjiQuestion,
  UjiSavedState,
} from '../models/study.models';

export const ROADMAP_STORAGE_KEY = 'dpp_uas_roadmap_state_v1';
export const UJI_STORAGE_KEY = 'dpp_uas_uji_state_v1';

export function parseSavedState(raw: string | null): SavedState {
  if (!raw) return { checklist: {}, quizAnswers: {} };
  try {
    const parsed = JSON.parse(raw) as Partial<SavedState>;
    const checklist: Record<string, boolean> = {};
    if (parsed.checklist && typeof parsed.checklist === 'object') {
      for (const [k, v] of Object.entries(parsed.checklist)) {
        if (typeof v === 'boolean') checklist[k] = v;
      }
    }
    const quizAnswers: Record<number, number> = {};
    if (parsed.quizAnswers && typeof parsed.quizAnswers === 'object') {
      for (const [k, v] of Object.entries(parsed.quizAnswers)) {
        const idx = Number(k);
        if (!Number.isNaN(idx) && typeof v === 'number') {
          quizAnswers[idx] = v;
        }
      }
    }
    return { checklist, quizAnswers };
  } catch {
    return { checklist: {}, quizAnswers: {} };
  }
}

export function serializeSavedState(state: SavedState): string {
  return JSON.stringify({
    checklist: state.checklist,
    quizAnswers: state.quizAnswers,
  });
}

export function parseUjiSavedState(raw: string | null): UjiSavedState {
  if (!raw) return { answers: {} };
  try {
    const parsed = JSON.parse(raw) as Partial<UjiSavedState>;
    if (parsed.answers && typeof parsed.answers === 'object') {
      return { answers: parsed.answers };
    }
    return { answers: {} };
  } catch {
    return { answers: {} };
  }
}

export function getSubProgress(topic: Topic, checklist: Record<string, boolean>) {
  const total = topic.subtopics.length;
  let done = 0;
  topic.subtopics.forEach((_, idx) => {
    if (checklist[`${topic.id}:${idx}`]) done++;
  });
  return { done, total };
}

export function getQuizProgress(
  topicId: string,
  quizQuestions: QuizQuestion[],
  quizAnswers: Record<number, number>
) {
  let correct = 0;
  let answered = 0;
  let total = 0;
  quizQuestions.forEach((q, idx) => {
    if (q.topicId === topicId) {
      total++;
      if (quizAnswers[idx] !== undefined) {
        answered++;
        if (quizAnswers[idx] === q.answer) correct++;
      }
    }
  });
  return { correct, answered, total };
}

export function calculateTopicMastery(
  topic: Topic,
  quizQuestions: QuizQuestion[],
  state: SavedState
) {
  const sub = getSubProgress(topic, state.checklist);
  const quiz = getQuizProgress(topic.id, quizQuestions, state.quizAnswers);
  const earned = sub.done + quiz.correct;
  const total = sub.total + quiz.total;
  const pct = total ? Math.round((earned / total) * 100) : 0;
  return { pct, sub, quiz, earned, total };
}

export function calculateOverallProgress(
  allTopics: Topic[],
  quizQuestions: QuizQuestion[],
  state: SavedState
): number {
  let totalEarned = 0;
  let totalPossible = 0;
  for (const topic of allTopics) {
    const m = calculateTopicMastery(topic, quizQuestions, state);
    totalEarned += m.earned;
    totalPossible += m.total;
  }
  return totalPossible ? Math.round((totalEarned / totalPossible) * 100) : 0;
}

/**
 * Normalizes a fill-in-the-blank answer so minor whitespace or quote differences
 * do not penalize a conceptually correct Python answer.
 */
export function normalizeFillAnswer(input: string, caseInsensitive = false): string {
  let s = input.trim();
  // Collapse internal runs of whitespace to a single space
  s = s.replace(/\s+/g, ' ');
  // Normalize spaces around common Python punctuation/operators
  s = s.replace(/\s*([(),[\]{}:.=<>!+\-*/%])\s*/g, '$1');
  // Unify single and double quotes for comparison
  s = s.replace(/'/g, '"');
  if (caseInsensitive) {
    s = s.toLowerCase();
  }
  return s;
}

/**
 * Extracts top-level comma-separated elements of a Python set literal `{...}`
 * respecting nested tuples/parens, and returns them sorted for order-independent comparison.
 */
function parseNormalizedSetTokens(raw: string, caseInsensitive = false): string[] | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith('{') || !trimmed.endsWith('}')) return null;
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) return [];
  const items: string[] = [];
  let depth = 0;
  let inQuote: string | null = null;
  let buf = '';
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (inQuote) {
      buf += ch;
      if (ch === inQuote && inner[i - 1] !== '\\') inQuote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQuote = ch;
      buf += ch;
    } else if (ch === '(' || ch === '[' || ch === '{') {
      depth++;
      buf += ch;
    } else if (ch === ')' || ch === ']' || ch === '}') {
      depth--;
      buf += ch;
    } else if (ch === ',' && depth === 0) {
      items.push(normalizeFillAnswer(buf, caseInsensitive));
      buf = '';
    } else {
      buf += ch;
    }
  }
  if (buf.trim()) {
    items.push(normalizeFillAnswer(buf, caseInsensitive));
  }
  return items.sort();
}

export function isBlankCorrect(blank: UjiBlank, userInput: string | undefined): boolean {
  if (!userInput || !userInput.trim()) return false;
  const ci = !!blank.caseInsensitive;

  if (blank.isSet) {
    const userTokens = parseNormalizedSetTokens(userInput, ci);
    if (userTokens) {
      for (const expected of blank.answers) {
        const expTokens = parseNormalizedSetTokens(expected, ci);
        if (
          expTokens &&
          expTokens.length === userTokens.length &&
          expTokens.every((t, i) => t === userTokens[i])
        ) {
          return true;
        }
      }
    }
  }

  const normUser = normalizeFillAnswer(userInput, ci);
  return blank.answers.some((ans) => normalizeFillAnswer(ans, ci) === normUser);
}

export function evaluateUjiQuestion(
  question: UjiQuestion,
  record: UjiAnswerRecord | undefined
): UjiEvaluationResult {
  const maxPoints = question.points;
  if (!record) {
    return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
  }

  if (question.type === 'single') {
    if (record.single === undefined) {
      return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
    }
    const isCorrect = record.single === question.answer;
    return {
      answered: true,
      isCorrect,
      earnedPoints: isCorrect ? maxPoints : 0,
      maxPoints,
    };
  }

  if (question.type === 'multi') {
    if (!record.checked) {
      return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
    }
    const selected = [...(record.multi ?? [])].sort((a, b) => a - b);
    const expected = [...(question.answers ?? [])].sort((a, b) => a - b);
    const isCorrect =
      selected.length === expected.length &&
      selected.every((v, idx) => v === expected[idx]);
    return {
      answered: true,
      isCorrect,
      earnedPoints: isCorrect ? maxPoints : 0,
      maxPoints,
    };
  }

  if (question.type === 'fill') {
    const blanks = question.blanks ?? [];
    if (!record.checked || blanks.length === 0) {
      return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
    }
    const blankResults: Record<string, boolean> = {};
    let correctCount = 0;
    for (const b of blanks) {
      const ok = isBlankCorrect(b, record.fill?.[b.id]);
      blankResults[b.id] = ok;
      if (ok) correctCount++;
    }
    const isCorrect = correctCount === blanks.length;
    const earnedPoints = Math.round((correctCount / blanks.length) * maxPoints * 10) / 10;
    return {
      answered: true,
      isCorrect,
      earnedPoints,
      maxPoints,
      blankResults,
    };
  }

  // essay
  if (!record.selfGrade) {
    return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
  }
  const isCorrect = record.selfGrade === 'correct';
  return {
    answered: true,
    isCorrect,
    earnedPoints: isCorrect ? maxPoints : 0,
    maxPoints,
  };
}

export function calculateUjiStats(
  questions: UjiQuestion[],
  answers: Record<string, UjiAnswerRecord>
) {
  let answered = 0;
  let correct = 0;
  let earnedPoints = 0;
  let maxPoints = 0;
  for (const q of questions) {
    maxPoints += q.points;
    const ev = evaluateUjiQuestion(q, answers[q.id]);
    if (ev.answered) answered++;
    if (ev.isCorrect) correct++;
    earnedPoints += ev.earnedPoints;
  }
  return {
    total: questions.length,
    answered,
    correct,
    earnedPoints: Math.round(earnedPoints * 10) / 10,
    maxPoints: Math.round(maxPoints * 10) / 10,
  };
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function formatRichText(str: string): string {
  return escapeHtml(str)
    .replace(
      /`([^`]+)`/g,
      '<code class="px-1 py-0.5 rounded bg-[#F4F2EE] text-[#1C1917] text-[0.88em] font-mono">$1</code>'
    )
    .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold">$1</strong>')
    .replace(/\n/g, '<br />');
}

const PYTHON_KEYWORDS = new Set([
  'def', 'class', 'return', 'if', 'elif', 'else', 'for', 'in', 'while',
  'break', 'continue', 'try', 'except', 'finally', 'raise', 'with', 'as',
  'import', 'from', 'lambda', 'and', 'or', 'not', 'True', 'False', 'None',
  'pass', 'yield', 'global', 'del', 'match', 'case',
]);

const PYTHON_BUILTINS = new Set([
  'self', 'super', 'print', 'len', 'range', 'int', 'float', 'str', 'list',
  'dict', 'set', 'tuple', 'open', 'isinstance', 'type', 'min', 'max', 'sum',
  'round', 'sorted', 'iter', 'next', 'zip', 'hex', 'bytes',
]);

export function highlightPython(code: string): string {
  // Single-pass tokenizer over raw Python text so emitted HTML tags are never re-matched
  const tokenRegex =
    /(#[^\n]*)|([frbuFRBU]{0,2}(?:"""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'))|\b([A-Za-z_][A-Za-z0-9_]*)\b|\b(\d+(?:\.\d+)?)\b/g;

  let out = '';
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(code.slice(lastIndex, match.index));
    }
    const [full, comment, strLit, ident, num] = match;
    if (comment !== undefined) {
      out += `<span class="cm">${escapeHtml(comment)}</span>`;
    } else if (strLit !== undefined) {
      out += `<span class="str">${escapeHtml(strLit)}</span>`;
    } else if (ident !== undefined) {
      if (PYTHON_KEYWORDS.has(ident)) {
        out += `<span class="kw">${escapeHtml(ident)}</span>`;
      } else if (PYTHON_BUILTINS.has(ident)) {
        out += `<span class="fn">${escapeHtml(ident)}</span>`;
      } else {
        out += escapeHtml(ident);
      }
    } else if (num !== undefined) {
      out += `<span class="num">${escapeHtml(num)}</span>`;
    } else {
      out += escapeHtml(full);
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < code.length) {
    out += escapeHtml(code.slice(lastIndex));
  }
  return out;
}
