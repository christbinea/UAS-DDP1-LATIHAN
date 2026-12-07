import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { TOPIC_RESOURCES } from '../data/roadmap.data';
import { StudyState } from '../services/study-state';
import { formatRichText, highlightPython } from '../utils/study-logic';

@Component({
  selector: 'app-topic-drawer',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (topic(); as t) {
      <div
        class="fixed inset-0 z-40 bg-[#1C1917]/25"
        (click)="state.closeDrawer()"
        aria-hidden="true"
      ></div>

      <aside
        class="fixed top-0 right-0 z-50 h-full w-full max-w-lg bg-[#FAF9F6] border-l hairline flex flex-col"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="t.title"
      >
        <div class="px-6 py-5 border-b hairline bg-white flex items-start justify-between gap-4">
          <div>
            <div class="flex items-center gap-2 text-[11px] font-mono text-[#6B655E] mb-1">
              <span>{{ t.phaseNumber }} {{ t.phaseTitle }}</span>
              <span>/</span>
              <span>{{ t.boardLabel }}</span>
            </div>
            <h2 class="text-lg font-semibold text-[#1C1917] leading-snug">{{ t.title }}</h2>
          </div>
          <button
            type="button"
            (click)="state.closeDrawer()"
            class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] px-2 py-1 border hairline rounded cursor-pointer"
            aria-label="Tutup panel"
          >
            <mat-icon class="!text-[14px] !w-3.5 !h-3.5">close</mat-icon>
            Tutup
          </button>
        </div>

        <div class="flex-1 overflow-y-auto px-6 py-6 space-y-7">
          <!-- Topic Understanding Progress -->
          <div>
            <div class="flex items-baseline justify-between text-[11px] font-mono text-[#6B655E] mb-1.5">
              <span class="uppercase tracking-wider">Pemahaman Topik</span>
              <span class="text-[#1C1917] font-medium">
                {{ mastery().pct }}% (materi {{ mastery().sub.done }}/{{ mastery().sub.total }}, latihan {{ mastery().quiz.correct }}/{{ mastery().quiz.total }})
              </span>
            </div>
            <div class="w-full h-1.5 bg-[#E5E2DC] overflow-hidden">
              <div
                class="h-full bg-[#2E5E4E] transition-all duration-200"
                [style.width.%]="mastery().pct"
              ></div>
            </div>
          </div>

          <!-- Description -->
          <div>
            <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-2">Konsep</h3>
            <p class="text-sm text-[#1C1917] leading-relaxed" [innerHTML]="rich(t.desc)"></p>
          </div>

          <!-- Checklist -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">Sub-Materi</h3>
              <span class="text-xs font-mono text-[#6B655E]">
                {{ mastery().sub.done }}/{{ mastery().sub.total }}
              </span>
            </div>

            <div class="divide-y hairline border hairline bg-white rounded">
              @for (item of t.subtopics; track $index) {
                <label class="flex items-start gap-2.5 px-3 py-2.5 cursor-pointer hover:bg-[#F4F2EE]">
                  <input
                    type="checkbox"
                    [checked]="isSubChecked(t.id, $index)"
                    (change)="onSubToggle(t.id, $index, $event)"
                    class="mt-0.5 accent-[#1C1917]"
                  />
                  <span
                    class="text-xs sm:text-sm leading-snug"
                    [class.line-through]="isSubChecked(t.id, $index)"
                    [class.text-[#9C968E]]="isSubChecked(t.id, $index)"
                    [class.text-[#1C1917]]="!isSubChecked(t.id, $index)"
                  >
                    {{ item }}
                  </span>
                </label>
              }
            </div>

            <div class="mt-2.5 space-y-2">
              <button
                type="button"
                (click)="state.jumpToTopicQuiz(t.id)"
                class="w-full py-2 px-3 rounded border hairline bg-white hover:border-[#1C1917] text-xs font-mono text-[#1C1917] flex items-center justify-between transition cursor-pointer"
              >
                <span class="inline-flex items-center gap-1.5">
                  <mat-icon class="!text-[15px] !w-4 !h-4 text-[#6B655E]">quiz</mat-icon>
                  Latihan topik ini ({{ mastery().quiz.correct }}/{{ mastery().quiz.total }} benar)
                </span>
                <span>&rarr;</span>
              </button>

              @if (ujiCountForTopic() > 0) {
                <button
                  type="button"
                  (click)="state.jumpToTopicUji(t.id)"
                  class="w-full py-2 px-3 rounded border hairline bg-white hover:border-[#1C1917] text-xs font-mono text-[#1C1917] flex items-center justify-between transition cursor-pointer"
                >
                  <span class="inline-flex items-center gap-1.5">
                    <mat-icon class="!text-[15px] !w-4 !h-4 text-[#2E5E4E]">assignment</mat-icon>
                    Soal UAS Asli di Uji ({{ ujiCountForTopic() }} soal)
                  </span>
                  <span>&rarr;</span>
                </button>
              }
            </div>
          </div>

          <!-- Exam Tips -->
          <div class="border-l-2 border-[#1C1917] pl-4 py-0.5">
            <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-2">
              Catatan &amp; Jebakan UAS
            </h3>
            <ul class="space-y-1.5 text-xs sm:text-sm text-[#1C1917] list-disc pl-4 leading-relaxed">
              @for (tip of t.tips; track $index) {
                <li [innerHTML]="rich(tip)"></li>
              }
            </ul>
          </div>

          <!-- Code -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">Contoh Python</h3>
              <button
                type="button"
                (click)="copyCode(t.code)"
                class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
              >
                <mat-icon class="!text-[14px] !w-3.5 !h-3.5">content_copy</mat-icon>
                Salin
              </button>
            </div>
            <pre class="code-block p-4 text-xs leading-relaxed"><code [innerHTML]="highlighted(t.code)"></code></pre>
          </div>

          <!-- Per-topic Resources -->
          <div>
            <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-2">
              Teori &amp; Latihan Gratis
            </h3>
            <div class="divide-y hairline border hairline bg-white rounded">
              @for (res of resources(); track res.title) {
                @if (res.links && res.links.length > 0) {
                  <details class="group">
                    <summary class="row-item list-none cursor-pointer flex items-baseline justify-between gap-3 px-3 py-2.5 select-none">
                      <span class="text-xs sm:text-sm text-[#1C1917] font-medium truncate">{{ res.title }}</span>
                      <span class="text-[11px] font-mono text-[#6B655E] shrink-0">
                        {{ res.type }}
                        <span class="inline-block transition-transform group-open:rotate-90">&rsaquo;</span>
                      </span>
                    </summary>
                    <div class="bg-[#FAF9F6] border-t hairline divide-y hairline">
                      @for (sub of res.links; track sub.url) {
                        <a
                          [href]="sub.url"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="row-item flex items-baseline justify-between gap-3 pl-6 pr-3 py-2 text-xs text-[#1C1917]"
                        >
                          <span class="truncate">{{ sub.label }}</span>
                          <span class="font-mono text-[#6B655E] shrink-0">&#8599;</span>
                        </a>
                      }
                    </div>
                  </details>
                } @else {
                  <a
                    [href]="res.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="row-item flex items-baseline justify-between gap-3 px-3 py-2.5"
                  >
                    <span class="text-xs sm:text-sm text-[#1C1917] truncate">{{ res.title }} &#8599;</span>
                    <span class="text-[11px] font-mono text-[#9C968E] shrink-0">{{ res.type }}</span>
                  </a>
                }
              }
            </div>
          </div>
        </div>

        <div class="px-6 py-3.5 border-t hairline bg-white flex items-center justify-between text-xs font-mono">
          <button
            type="button"
            [disabled]="state.activeTopicIndex() <= 0"
            (click)="state.navigateDrawer(-1)"
            class="inline-flex items-center gap-1 text-[#1C1917] hover:underline disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            <mat-icon class="!text-[15px] !w-4 !h-4">arrow_back</mat-icon>
            Sebelumnya
          </button>
          <button
            type="button"
            [disabled]="state.activeTopicIndex() >= state.allTopics.length - 1"
            (click)="state.navigateDrawer(1)"
            class="inline-flex items-center gap-1 text-[#1C1917] hover:underline disabled:opacity-30 cursor-pointer disabled:cursor-default"
          >
            Berikutnya
            <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
          </button>
        </div>
      </aside>
    }
  `,
})
export class TopicDrawer {
  readonly state = inject(StudyState);

  readonly topic = computed(() => this.state.activeTopic());

  readonly mastery = computed(() => {
    const t = this.topic();
    this.state.savedState();
    if (!t) {
      return { pct: 0, sub: { done: 0, total: 0 }, quiz: { correct: 0, answered: 0, total: 0 }, earned: 0, total: 0 };
    }
    return this.state.getTopicMastery(t);
  });

  readonly resources = computed(() => {
    const t = this.topic();
    return t ? TOPIC_RESOURCES[t.id] ?? [] : [];
  });

  readonly ujiCountForTopic = computed(() => {
    const t = this.topic();
    if (!t) return 0;
    return this.state.ujiQuestions.filter((q) => q.topicId === t.id).length;
  });

  onEscape(): void {
    if (this.topic()) this.state.closeDrawer();
  }

  isSubChecked(topicId: string, subIdx: number): boolean {
    return !!this.state.savedState().checklist[`${topicId}:${subIdx}`];
  }

  onSubToggle(topicId: string, subIdx: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    this.state.toggleSubtopic(topicId, subIdx, input.checked);
  }

  rich(text: string): string {
    return formatRichText(text);
  }

  highlighted(code: string): string {
    return highlightPython(code);
  }

  copyCode(code: string): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(code)
        .then(() => this.state.showToast('Kode disalin'))
        .catch(() => this.state.showToast('Gagal menyalin'));
    }
  }
}
