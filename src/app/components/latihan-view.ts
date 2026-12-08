import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { StudyState } from '../services/study-state';
import { formatRichText } from '../utils/study-logic';

@Component({
  selector: 'app-latihan-view',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="max-w-2xl" aria-label="Latihan Soal">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b hairline pb-3 mb-6">
        <div class="flex items-center gap-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Latihan</h2>
          <select
            aria-label="Filter topik latihan"
            [value]="state.quizFilter()"
            (change)="onFilterChange($event)"
            class="px-2 py-1 text-xs bg-white border hairline rounded text-[#1C1917] focus:outline-none focus:border-[#1C1917] max-w-[230px]"
          >
            <option value="all">Semua Materi ({{ state.quizQuestions.length }} soal)</option>
            @for (phase of state.phases; track phase.id) {
              <optgroup [label]="phase.number + ' ' + phase.title + ' (' + phaseQuestionCount(phase.id) + ' soal)'">
                @for (topic of phase.topics; track topic.id) {
                  <option [value]="topic.id">
                    {{ topic.title }} ({{ topicQuestionCount(topic.id) }})
                  </option>
                }
              </optgroup>
            }
          </select>
        </div>

        <div class="flex items-center gap-4 text-xs font-mono">
          <span class="text-[#1C1917] font-medium">Skor {{ scoreInfo().score }}/{{ scoreInfo().total }}</span>
          <button
            type="button"
            (click)="state.shuffleQuiz()"
            class="inline-flex items-center gap-1 text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
          >
            <mat-icon class="!text-[14px] !w-3.5 !h-3.5">shuffle</mat-icon>
            Acak
          </button>
          <button
            type="button"
            (click)="state.restartActiveQuiz()"
            class="inline-flex items-center gap-1 text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
          >
            <mat-icon class="!text-[14px] !w-3.5 !h-3.5">restart_alt</mat-icon>
            Ulangi
          </button>
        </div>
      </div>

      @if (currentQuestion(); as item) {
        <div>
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B655E] mb-3">
            <span>{{ item.q.topic }} / {{ item.q.subtopic }}</span>
            <span>{{ currentIndex() + 1 }} / {{ scoreInfo().total }}</span>
          </div>

          <pre class="bg-white border hairline rounded p-4 text-sm text-[#1C1917] whitespace-pre-wrap font-sans leading-relaxed mb-4">{{ item.q.question }}</pre>

          <div class="space-y-2">
            @for (opt of item.q.options; track $index) {
              <button
                type="button"
                [disabled]="item.answered"
                (click)="state.answerQuiz(item.origIdx, $index)"
                class="w-full text-left px-3.5 py-2.5 rounded border text-sm transition flex items-baseline gap-3"
                [class.cursor-pointer]="!item.answered"
                [class.border-[#E5E2DC]]="!item.answered || ($index !== item.q.answer && $index !== item.chosen)"
                [class.bg-white]="!item.answered"
                [class.hover:border-[#1C1917]]="!item.answered"
                [class.text-[#1C1917]]="!item.answered"
                [class.border-[#2E5E4E]]="item.answered && $index === item.q.answer"
                [class.bg-[#EEF4F1]]="item.answered && $index === item.q.answer"
                [class.text-[#2E5E4E]]="item.answered && $index === item.q.answer"
                [class.font-medium]="item.answered && $index === item.q.answer"
                [class.border-[#9B2C2C]]="item.answered && $index === item.chosen && $index !== item.q.answer"
                [class.bg-[#FDF2F2]]="item.answered && $index === item.chosen && $index !== item.q.answer"
                [class.text-[#9B2C2C]]="item.answered && $index === item.chosen && $index !== item.q.answer"
                [class.bg-[#FAF9F6]]="item.answered && $index !== item.q.answer && $index !== item.chosen"
                [class.text-[#9C968E]]="item.answered && $index !== item.q.answer && $index !== item.chosen"
              >
                <span class="font-mono text-xs shrink-0">{{ optionLetter($index) }}.</span>
                <span>{{ opt }}</span>
              </button>
            }
          </div>

          @if (item.answered) {
            <div class="mt-3 flex items-center gap-3">
              <button
                type="button"
                (click)="state.clearQuizQuestionAnswer(item.origIdx)"
                class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
              >
                <mat-icon class="!text-[14px] !w-3.5 !h-3.5">replay</mat-icon>
                Coba lagi soal ini
              </button>
            </div>
            <div class="mt-4 border-l-2 border-[#1C1917] pl-4 py-1 text-xs sm:text-sm text-[#1C1917] leading-relaxed">
              <span class="font-mono text-xs uppercase text-[#6B655E] block mb-0.5">
                {{ item.chosen === item.q.answer ? 'Benar' : 'Kurang tepat' }}
              </span>
              <div [innerHTML]="formattedExplanation(item.q.explanation)"></div>
            </div>
          }

          <div class="mt-6 pt-4 border-t hairline flex items-center justify-between text-xs font-mono">
            <button
              type="button"
              [disabled]="currentIndex() === 0"
              (click)="prev()"
              class="inline-flex items-center gap-1 text-[#1C1917] hover:underline disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              <mat-icon class="!text-[15px] !w-4 !h-4">arrow_back</mat-icon>
              Sebelumnya
            </button>
            <button
              type="button"
              [disabled]="currentIndex() >= scoreInfo().total - 1"
              (click)="next()"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              Berikutnya
              <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      }
    </section>
  `,
})
export class LatihanView {
  readonly state = inject(StudyState);

  readonly currentIndex = computed(() => {
    const total = this.state.activeQuizIndices().length;
    const idx = this.state.quizIndex();
    return idx >= total ? 0 : idx;
  });

  readonly scoreInfo = computed(() => {
    const indices = this.state.activeQuizIndices();
    const answers = this.state.savedState().quizAnswers;
    let score = 0;
    for (const origIdx of indices) {
      if (answers[origIdx] === this.state.quizQuestions[origIdx].answer) score++;
    }
    return { score, total: indices.length };
  });

  readonly currentQuestion = computed(() => {
    const indices = this.state.activeQuizIndices();
    if (indices.length === 0) return null;
    const origIdx = indices[this.currentIndex()];
    const q = this.state.quizQuestions[origIdx];
    const chosen = this.state.savedState().quizAnswers[origIdx];
    return {
      origIdx,
      q,
      chosen,
      answered: chosen !== undefined,
    };
  });

  phaseQuestionCount(phaseId: string): number {
    const phase = this.state.phases.find((p) => p.id === phaseId);
    if (!phase) return 0;
    const topicIds = new Set(phase.topics.map((t) => t.id));
    return this.state.quizQuestions.filter((q) => topicIds.has(q.topicId)).length;
  }

  topicQuestionCount(topicId: string): number {
    return this.state.quizQuestions.filter((q) => q.topicId === topicId).length;
  }

  onFilterChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.state.setQuizFilter(target.value);
  }

  optionLetter(idx: number): string {
    return String.fromCharCode(65 + idx);
  }

  formattedExplanation(text: string): string {
    return formatRichText(text);
  }

  prev(): void {
    const idx = this.currentIndex();
    if (idx > 0) this.state.quizIndex.set(idx - 1);
  }

  next(): void {
    const idx = this.currentIndex();
    if (idx < this.state.activeQuizIndices().length - 1) {
      this.state.quizIndex.set(idx + 1);
    }
  }
}
