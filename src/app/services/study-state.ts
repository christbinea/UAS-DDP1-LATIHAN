import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  ActiveTab,
  SavedState,
  Topic,
  UjiAnswerRecord,
  UjiSavedState,
} from '../models/study.models';
import { ALL_TOPICS, PHASES, QUIZ_QUESTIONS } from '../data/roadmap.data';
import { UJI_PAPERS, UJI_QUESTIONS } from '../data/uji-index.data';
import {
  ROADMAP_STORAGE_KEY,
  UJI_STORAGE_KEY,
  calculateOverallProgress,
  calculateTopicMastery,
  parseSavedState,
  parseUjiSavedState,
  serializeSavedState,
} from '../utils/study-logic';

export type UjiTypeFilter = 'all' | 'mcq' | 'fill' | 'essay';

@Injectable({ providedIn: 'root' })
export class StudyState {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  readonly phases = PHASES;
  readonly allTopics = ALL_TOPICS;
  readonly quizQuestions = QUIZ_QUESTIONS;
  readonly ujiPapers = UJI_PAPERS;
  readonly ujiQuestions = UJI_QUESTIONS;

  // Navigation & Global UI
  readonly activeTab = signal<ActiveTab>('roadmap');
  readonly search = signal<string>('');
  readonly activeTopicId = signal<string | null>(null);
  readonly toastMessage = signal<string | null>(null);

  // Saved Memory (Roadmap + Latihan) — exact key `dpp_uas_roadmap_state_v1`
  readonly savedState = signal<SavedState>({ checklist: {}, quizAnswers: {} });

  // Saved Memory (Uji) — separate key `dpp_uas_uji_state_v1`
  readonly ujiState = signal<UjiSavedState>({ answers: {} });

  // Latihan view state
  readonly quizFilter = signal<string>('all');
  readonly quizOrder = signal<number[]>([]);
  readonly quizIndex = signal<number>(0);

  // Uji view state
  readonly ujiPaperFilter = signal<string>('all');
  readonly ujiTypeFilter = signal<UjiTypeFilter>('all');
  readonly ujiTopicFilter = signal<string>('all');
  readonly ujiOrder = signal<string[]>([]);
  readonly ujiIndex = signal<number>(0);

  // Resources category filter
  readonly resourceCategory = signal<'all' | 'theory-practice' | 'practice' | 'visualizer'>('all');

  // Derived overall progress (exact parity with original HTML)
  readonly overallProgressPct = computed(() =>
    calculateOverallProgress(this.allTopics, this.quizQuestions, this.savedState())
  );

  readonly activeTopic = computed(() => {
    const id = this.activeTopicId();
    if (!id) return null;
    return this.allTopics.find((t) => t.id === id) ?? null;
  });

  readonly activeTopicIndex = computed(() => {
    const id = this.activeTopicId();
    if (!id) return -1;
    return this.allTopics.findIndex((t) => t.id === id);
  });

  readonly activeQuizIndices = computed(() => {
    const filter = this.quizFilter();
    const base: number[] = [];
    this.quizQuestions.forEach((q, idx) => {
      if (filter === 'all' || q.topicId === filter) base.push(idx);
    });
    const order = this.quizOrder();
    if (order.length === base.length && order.every((i) => base.includes(i))) {
      return order;
    }
    return base;
  });

  readonly filteredUjiQuestions = computed(() => {
    const paper = this.ujiPaperFilter();
    const typeF = this.ujiTypeFilter();
    const topicF = this.ujiTopicFilter();
    const q = this.search().trim().toLowerCase();

    const base = this.ujiQuestions.filter((item) => {
      if (paper !== 'all' && item.paperId !== paper) return false;
      if (topicF !== 'all' && item.topicId !== topicF) return false;
      if (typeF === 'mcq' && item.type !== 'single' && item.type !== 'multi') return false;
      if (typeF === 'fill' && item.type !== 'fill') return false;
      if (typeF === 'essay' && item.type !== 'essay') return false;
      if (q) {
        const hay = `${item.numberLabel} ${item.prompt} ${item.code ?? ''} ${item.topicId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const customOrder = this.ujiOrder();
    if (
      customOrder.length === base.length &&
      base.length > 0 &&
      customOrder.every((id) => base.some((b) => b.id === id))
    ) {
      const map = new Map(base.map((b) => [b.id, b]));
      return customOrder.map((id) => map.get(id)!).filter(Boolean);
    }
    return base;
  });

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (!this.isBrowser) return;
    try {
      const rawRoadmap = window.localStorage.getItem(ROADMAP_STORAGE_KEY);
      if (rawRoadmap) {
        this.savedState.set(parseSavedState(rawRoadmap));
      }
      const rawUji = window.localStorage.getItem(UJI_STORAGE_KEY);
      if (rawUji) {
        this.ujiState.set(parseUjiSavedState(rawUji));
      }
    } catch {
      // Ignore storage access errors in restricted iframes
    }
  }

  private persistRoadmapState(): void {
    if (!this.isBrowser) return;
    try {
      window.localStorage.setItem(ROADMAP_STORAGE_KEY, serializeSavedState(this.savedState()));
    } catch {
      // Ignore storage quota errors
    }
  }

  private persistUjiState(): void {
    if (!this.isBrowser) return;
    try {
      window.localStorage.setItem(UJI_STORAGE_KEY, JSON.stringify(this.ujiState()));
    } catch {
      // Ignore storage quota errors
    }
  }

  getTopicMastery(topic: Topic) {
    return calculateTopicMastery(topic, this.quizQuestions, this.savedState());
  }

  getTopicTitleById(topicId: string): string {
    return this.allTopics.find((t) => t.id === topicId)?.title ?? topicId;
  }

  getPaperById(paperId: string) {
    return this.ujiPapers.find((p) => p.id === paperId);
  }

  setTab(tab: ActiveTab): void {
    this.activeTab.set(tab);
  }

  setSearch(query: string): void {
    this.search.set(query);
    if (this.activeTab() === 'uji') {
      this.ujiIndex.set(0);
    }
  }

  openDrawer(topicId: string): void {
    if (this.allTopics.some((t) => t.id === topicId)) {
      this.activeTopicId.set(topicId);
    }
  }

  closeDrawer(): void {
    this.activeTopicId.set(null);
  }

  navigateDrawer(delta: -1 | 1): void {
    const idx = this.activeTopicIndex();
    const next = idx + delta;
    if (next >= 0 && next < this.allTopics.length) {
      this.activeTopicId.set(this.allTopics[next].id);
    }
  }

  toggleSubtopic(topicId: string, subIndex: number, checked: boolean): void {
    const key = `${topicId}:${subIndex}`;
    this.savedState.update((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [key]: checked },
    }));
    this.persistRoadmapState();
  }

  jumpToTopicQuiz(topicId: string): void {
    this.quizFilter.set(topicId);
    this.quizOrder.set([]);
    this.quizIndex.set(0);
    this.closeDrawer();
    this.setTab('latihan');
  }

  jumpToTopicUji(topicId: string): void {
    this.ujiPaperFilter.set('all');
    this.ujiTypeFilter.set('all');
    this.ujiTopicFilter.set(topicId);
    this.ujiOrder.set([]);
    this.ujiIndex.set(0);
    this.closeDrawer();
    this.setTab('uji');
  }

  // Latihan mutations
  setQuizFilter(filter: string): void {
    this.quizFilter.set(filter);
    this.quizOrder.set([]);
    this.quizIndex.set(0);
  }

  answerQuiz(origIdx: number, optionIdx: number): void {
    this.savedState.update((prev) => ({
      ...prev,
      quizAnswers: { ...prev.quizAnswers, [origIdx]: optionIdx },
    }));
    this.persistRoadmapState();
  }

  clearQuizQuestionAnswer(origIdx: number): void {
    this.savedState.update((prev) => {
      const nextAnswers = { ...prev.quizAnswers };
      delete nextAnswers[origIdx];
      return { ...prev, quizAnswers: nextAnswers };
    });
    this.persistRoadmapState();
  }

  shuffleQuiz(): void {
    const arr = [...this.activeQuizIndices()];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.quizOrder.set(arr);
    this.quizIndex.set(0);
    this.showToast('Urutan soal latihan diacak');
  }

  restartActiveQuiz(): void {
    const indices = this.activeQuizIndices();
    this.savedState.update((prev) => {
      const nextAnswers = { ...prev.quizAnswers };
      for (const idx of indices) {
        delete nextAnswers[idx];
      }
      return { ...prev, quizAnswers: nextAnswers };
    });
    this.persistRoadmapState();
    this.quizIndex.set(0);
    this.showToast('Latihan diulang');
  }

  // Uji mutations
  setUjiPaperFilter(paperId: string): void {
    this.ujiPaperFilter.set(paperId);
    this.ujiOrder.set([]);
    this.ujiIndex.set(0);
  }

  setUjiTypeFilter(typeF: UjiTypeFilter): void {
    this.ujiTypeFilter.set(typeF);
    this.ujiOrder.set([]);
    this.ujiIndex.set(0);
  }

  setUjiTopicFilter(topicId: string): void {
    this.ujiTopicFilter.set(topicId);
    this.ujiOrder.set([]);
    this.ujiIndex.set(0);
  }

  updateUjiAnswer(questionId: string, updater: (prev: UjiAnswerRecord | undefined) => UjiAnswerRecord): void {
    this.ujiState.update((prev) => ({
      answers: {
        ...prev.answers,
        [questionId]: updater(prev.answers[questionId]),
      },
    }));
    this.persistUjiState();
  }

  clearUjiQuestionAnswer(questionId: string): void {
    this.ujiState.update((prev) => {
      const next = { ...prev.answers };
      delete next[questionId];
      return { answers: next };
    });
    this.persistUjiState();
  }

  shuffleUji(): void {
    const arr = this.filteredUjiQuestions().map((q) => q.id);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.ujiOrder.set(arr);
    this.ujiIndex.set(0);
    this.showToast('Urutan soal Uji diacak');
  }

  restartFilteredUji(): void {
    const ids = new Set(this.filteredUjiQuestions().map((q) => q.id));
    this.ujiState.update((prev) => {
      const next = { ...prev.answers };
      for (const id of ids) {
        delete next[id];
      }
      return { answers: next };
    });
    this.persistUjiState();
    this.ujiIndex.set(0);
    this.showToast('Jawaban Uji pada filter aktif diulang');
  }

  resetRoadmapAndLatihan(): void {
    this.savedState.set({ checklist: {}, quizAnswers: {} });
    this.persistRoadmapState();
    this.showToast('Progres Roadmap & Latihan direset');
  }

  resetUjiOnly(): void {
    this.ujiState.set({ answers: {} });
    this.persistUjiState();
    this.ujiIndex.set(0);
    this.showToast('Progres Uji direset');
  }

  exportBackupJson(): string {
    return JSON.stringify(
      {
        roadmap: this.savedState(),
        uji: this.ujiState(),
      },
      null,
      2
    );
  }

  importBackupJson(rawText: string): { ok: boolean; message: string } {
    try {
      const parsed = JSON.parse(rawText.trim()) as Record<string, unknown>;
      // Support both raw `dpp_uas_roadmap_state_v1` format (`{ checklist, quizAnswers }`)
      // and combined backup format (`{ roadmap, uji }`)
      if ('checklist' in parsed || 'quizAnswers' in parsed) {
        const restored = parseSavedState(JSON.stringify(parsed));
        this.savedState.set(restored);
        this.persistRoadmapState();
        this.showToast('Memori Roadmap & Latihan berhasil dipulihkan');
        return { ok: true, message: 'Memori Roadmap & Latihan dipulihkan.' };
      }
      if ('roadmap' in parsed || 'uji' in parsed) {
        if (parsed['roadmap']) {
          this.savedState.set(parseSavedState(JSON.stringify(parsed['roadmap'])));
          this.persistRoadmapState();
        }
        if (parsed['uji']) {
          this.ujiState.set(parseUjiSavedState(JSON.stringify(parsed['uji'])));
          this.persistUjiState();
        }
        this.showToast('Semua progres berhasil dipulihkan');
        return { ok: true, message: 'Progres Roadmap, Latihan, dan Uji dipulihkan.' };
      }
      return { ok: false, message: 'Format JSON tidak dikenali.' };
    } catch {
      return { ok: false, message: 'JSON tidak valid. Periksa kembali teks yang ditempel.' };
    }
  }

  showToast(msg: string): void {
    this.toastMessage.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toastMessage.set(null);
    }, 2200);
  }
}
