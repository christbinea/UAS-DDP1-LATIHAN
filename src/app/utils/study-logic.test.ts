import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_TOPICS, PHASES, QUIZ_QUESTIONS } from '../data/roadmap.data';
import { UJI_PAPERS, UJI_QUESTIONS } from '../data/uji-index.data';
import {
  calculateOverallProgress,
  calculateUjiStats,
  evaluateUjiQuestion,
  isBlankCorrect,
  parseSavedState,
  ROADMAP_STORAGE_KEY,
  serializeSavedState,
} from './study-logic';

test('Roadmap data maintains exact 6 phases, 20 topics, and 80 Latihan questions', () => {
  assert.equal(PHASES.length, 6);
  assert.equal(ALL_TOPICS.length, 20);
  assert.equal(QUIZ_QUESTIONS.length, 80);
});

test('Saved memory preservation: dpp_uas_roadmap_state_v1 round-trip and ~51% calculation', () => {
  assert.equal(ROADMAP_STORAGE_KEY, 'dpp_uas_roadmap_state_v1');

  // Build a realistic 51% state (80 subtopics + 80 quiz questions = 160 total; 82 earned -> 51%)
  const checklist: Record<string, boolean> = {};
  const quizAnswers: Record<number, number> = {};
  let subDone = 0;
  for (const t of ALL_TOPICS) {
    for (let i = 0; i < t.subtopics.length; i++) {
      if (subDone < 42) {
        checklist[`${t.id}:${i}`] = true;
        subDone++;
      }
    }
  }
  for (let i = 0; i < 40; i++) {
    quizAnswers[i] = QUIZ_QUESTIONS[i].answer;
  }

  const raw = serializeSavedState({ checklist, quizAnswers });
  const restored = parseSavedState(raw);
  const pct = calculateOverallProgress(ALL_TOPICS, QUIZ_QUESTIONS, restored);
  assert.equal(pct, 51);
});

test('Uji bank contains all 7 papers and exactly 121 valid questions', () => {
  assert.equal(UJI_PAPERS.length, 7);
  assert.equal(UJI_QUESTIONS.length, 121);

  const validTopicIds = new Set(ALL_TOPICS.map((t) => t.id));
  const validPaperIds = new Set(UJI_PAPERS.map((p) => p.id));
  const seenIds = new Set<string>();

  for (const paper of UJI_PAPERS) {
    const count = UJI_QUESTIONS.filter((q) => q.paperId === paper.id).length;
    assert.equal(count, paper.questionCount, `Mismatch questionCount for ${paper.id}`);
  }

  for (const q of UJI_QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate Uji question id: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(validPaperIds.has(q.paperId), `Invalid paperId ${q.paperId} on ${q.id}`);
    assert.ok(validTopicIds.has(q.topicId), `Invalid topicId ${q.topicId} on ${q.id}`);
    assert.ok(q.prompt.trim().length > 0, `Empty prompt on ${q.id}`);
    assert.ok(q.explain.trim().length > 0, `Empty explain on ${q.id}`);

    if (q.type === 'single') {
      assert.ok(Array.isArray(q.options) && q.options.length >= 2, `Invalid options on ${q.id}`);
      assert.ok(
        typeof q.answer === 'number' && q.answer >= 0 && q.answer < q.options.length,
        `Invalid answer index on ${q.id}`
      );
    } else if (q.type === 'multi') {
      assert.ok(Array.isArray(q.options) && q.options.length >= 2, `Invalid options on ${q.id}`);
      assert.ok(Array.isArray(q.answers) && q.answers.length >= 1, `Invalid answers on ${q.id}`);
      for (const idx of q.answers) {
        assert.ok(idx >= 0 && idx < q.options.length, `Out-of-range answer idx on ${q.id}`);
      }
    } else if (q.type === 'fill') {
      assert.ok(Array.isArray(q.blanks) && q.blanks.length >= 1, `Missing blanks on ${q.id}`);
      for (const b of q.blanks) {
        assert.ok(b.answers.length >= 1, `Empty answers for blank ${b.id} on ${q.id}`);
        if (b.placeholder) {
          const p = b.placeholder.trim().toLowerCase();
          assert.notEqual(
            p,
            b.displayAnswer.trim().toLowerCase(),
            `Spoiler placeholder on ${q.id} [${b.id}]`
          );
          assert.ok(
            !b.answers.some((a) => a.trim().toLowerCase() === p),
            `Spoiler placeholder matches answer on ${q.id} [${b.id}]`
          );
        }
      }
    } else if (q.type === 'essay') {
      assert.ok(
        typeof q.modelSolution === 'string' && q.modelSolution.trim().length > 0,
        `Missing modelSolution on ${q.id}`
      );
    }
  }
});

test('Flexible fill-in grading handles whitespace, quotes, and set order equivalence', () => {
  const setBlank = {
    id: 'b2',
    label: 'print(newMix)',
    answers: ["{True, 'Red', 3.0, 'Green', ('Yellow', True)}"],
    isSet: true,
    displayAnswer: "{True, 'Red', 3.0, 'Green', ('Yellow', True)}",
  };
  assert.equal(
    isBlankCorrect(setBlank, '{"Green", 3.0, True, ("Yellow", True), "Red"}'),
    true
  );
  assert.equal(isBlankCorrect(setBlank, '{"Green", 3.0}'), false);

  const codeBlank = {
    id: 'b1',
    label: '#1',
    answers: ['self.x - other.x'],
    displayAnswer: 'self.x - other.x',
  };
  assert.equal(isBlankCorrect(codeBlank, '  self.x-other.x  '), true);
});

test('evaluateUjiQuestion scores single, multi, fill (partial credit), and essay accurately', () => {
  const singleQ = UJI_QUESTIONS.find((q) => q.type === 'single')!;
  const evSingleOk = evaluateUjiQuestion(singleQ, { single: singleQ.answer });
  assert.equal(evSingleOk.isCorrect, true);
  assert.equal(evSingleOk.earnedPoints, singleQ.points);

  const multiQ = UJI_QUESTIONS.find((q) => q.id === 'uas-2020-2021-q10')!;
  const evMultiOk = evaluateUjiQuestion(multiQ, { multi: [4, 0, 1], checked: true });
  assert.equal(evMultiOk.isCorrect, true);
  const evMultiWrong = evaluateUjiQuestion(multiQ, { multi: [0, 1], checked: true });
  assert.equal(evMultiWrong.isCorrect, false);

  const fillQ = UJI_QUESTIONS.find((q) => q.id === 'uas-2017-des-q1')!;
  const evFillPartial = evaluateUjiQuestion(fillQ, {
    fill: { b1: '57', b2: '999' },
    checked: true,
  });
  assert.equal(evFillPartial.answered, true);
  assert.equal(evFillPartial.isCorrect, false);
  assert.equal(evFillPartial.earnedPoints, 2.5);

  const essayQ = UJI_QUESTIONS.find((q) => q.type === 'essay')!;
  const evEssay = evaluateUjiQuestion(essayQ, { revealed: true, selfGrade: 'correct' });
  assert.equal(evEssay.isCorrect, true);
  assert.equal(evEssay.earnedPoints, essayQ.points);

  const stats = calculateUjiStats([singleQ, multiQ], {
    [singleQ.id]: { single: singleQ.answer },
  });
  assert.equal(stats.answered, 1);
  assert.equal(stats.correct, 1);
  assert.equal(stats.total, 2);
});

test('highlightPython never corrupts span class attributes when highlighting strings or keywords', async () => {
  const { highlightPython } = await import('./study-logic');
  const html = highlightPython('Label(root, text="Nama pengguna").grid(row=0) # class str');
  assert.ok(!html.includes('<span <span'), 'Nested span attribute corruption detected');
  assert.ok(html.includes('<span class="str">"Nama pengguna"</span>'));
  assert.ok(html.includes('<span class="cm"># class str</span>'));
});
