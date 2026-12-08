import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { StudyState, UjiTypeFilter } from '../services/study-state';
import {
  calculateUjiStats,
  evaluateUjiQuestion,
  formatRichText,
  highlightPython,
} from '../utils/study-logic';
import { UjiDiagram } from './uji-diagram';

@Component({
  selector: 'app-uji-view',
  imports: [MatIconModule, UjiDiagram],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown)': 'onKeydown($event)',
  },
  template: `
    <section class="max-w-3xl" aria-label="Bank Soal Uji UAS Asli">
      <!-- Top Control Bar (matching Latihan editorial structure) -->
      <div class="flex flex-col gap-3 border-b hairline pb-4 mb-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Uji</h2>

            <select
              aria-label="Filter naskah UAS"
              [value]="state.ujiPaperFilter()"
              (change)="onPaperChange($event)"
              class="px-2 py-1 text-xs bg-white border hairline rounded text-[#1C1917] focus:outline-none focus:border-[#1C1917] max-w-[240px]"
            >
              <option value="all">Semua Naskah ({{ state.ujiQuestions.length }} soal)</option>
              @for (paper of state.ujiPapers; track paper.id) {
                <option [value]="paper.id">
                  {{ paper.shortTitle }} ({{ paper.questionCount }} soal)
                </option>
              }
            </select>

            <select
              aria-label="Filter tipe soal Uji"
              [value]="state.ujiTypeFilter()"
              (change)="onTypeChange($event)"
              class="px-2 py-1 text-xs bg-white border hairline rounded text-[#1C1917] focus:outline-none focus:border-[#1C1917]"
            >
              <option value="all">Semua Tipe</option>
              <option value="mcq">Pilihan Ganda</option>
              <option value="fill">Isian &amp; Tracing</option>
              <option value="essay">Esai &amp; Rubrik</option>
            </select>

            @if (state.ujiTopicFilter() !== 'all') {
              <button
                type="button"
                (click)="state.setUjiTopicFilter('all')"
                class="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-mono bg-[#F4F2EE] border hairline rounded text-[#1C1917] hover:border-[#1C1917] cursor-pointer"
                title="Hapus filter topik"
              >
                <span>Topik: {{ state.getTopicTitleById(state.ujiTopicFilter()) }}</span>
                <mat-icon class="!text-[13px] !w-3.5 !h-3.5">close</mat-icon>
              </button>
            }
          </div>

          <div class="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span class="text-[#1C1917] font-medium" data-testid="uji-score-badge">
              Skor {{ stats().correct }}/{{ stats().total }}
            </span>
            <span class="text-[#6B655E]">
              Poin {{ stats().earnedPoints }}/{{ stats().maxPoints }}
            </span>
            <button
              type="button"
              (click)="state.shuffleUji()"
              class="inline-flex items-center gap-1 text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
            >
              <mat-icon class="!text-[14px] !w-3.5 !h-3.5">shuffle</mat-icon>
              Acak
            </button>
            <button
              type="button"
              (click)="state.restartFilteredUji()"
              class="inline-flex items-center gap-1 text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
            >
              <mat-icon class="!text-[14px] !w-3.5 !h-3.5">restart_alt</mat-icon>
              Ulangi
            </button>
          </div>
        </div>

        <!-- Compact Paper Context & Toggleable Number Navigator -->
        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#6B655E]">
          <div class="flex flex-wrap items-center gap-2">
            @if (selectedPaper(); as p) {
              <span>{{ p.title }} ({{ p.dateLabel }})</span>
              <span>&middot;</span>
              <a
                [href]="p.pdfUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-[#1C1917] underline underline-offset-4 hover:text-[#2E5E4E]"
              >
                Buka PDF Naskah &#8599;
              </a>
            } @else {
              <span>7 Naskah UAS DDP1 Python (2017–2025) &middot; Terjawab {{ stats().answered }}/{{ stats().total }}</span>
            }
          </div>

          @if (questions().length > 0) {
            <button
              type="button"
              (click)="toggleNavigator()"
              class="inline-flex items-center gap-1 text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
            >
              <mat-icon class="!text-[14px] !w-3.5 !h-3.5">
                {{ isNavigatorOpen() ? 'expand_less' : 'apps' }}
              </mat-icon>
              {{ isNavigatorOpen() ? 'Sembunyikan nomor' : 'Daftar nomor (' + questions().length + ')' }}
            </button>
          }
        </div>

        @if (isNavigatorOpen() && questions().length > 0) {
          <div class="pt-2 flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
            @for (q of questions(); track q.id; let idx = $index) {
              @let ev = getEval(q.id);
              <button
                type="button"
                (click)="jumpTo(idx)"
                [title]="q.numberLabel + ' — ' + paperShortTitle(q.paperId)"
                class="w-7 h-7 text-[11px] font-mono rounded border transition cursor-pointer flex items-center justify-center"
                [class.bg-[#1C1917]]="idx === currentIndex()"
                [class.text-[#FAF9F6]]="idx === currentIndex()"
                [class.border-[#1C1917]]="idx === currentIndex()"
                [class.bg-[#EEF4F1]]="idx !== currentIndex() && ev.answered && ev.isCorrect"
                [class.text-[#2E5E4E]]="idx !== currentIndex() && ev.answered && ev.isCorrect"
                [class.border-[#2E5E4E]]="idx !== currentIndex() && ev.answered && ev.isCorrect"
                [class.bg-[#FDF2F2]]="idx !== currentIndex() && ev.answered && !ev.isCorrect"
                [class.text-[#9B2C2C]]="idx !== currentIndex() && ev.answered && !ev.isCorrect"
                [class.border-[#9B2C2C]]="idx !== currentIndex() && ev.answered && !ev.isCorrect"
                [class.bg-white]="idx !== currentIndex() && !ev.answered"
                [class.text-[#6B655E]]="idx !== currentIndex() && !ev.answered"
                [class.border-[#E5E2DC]]="idx !== currentIndex() && !ev.answered"
                [class.hover:border-[#1C1917]]="idx !== currentIndex()"
              >
                {{ idx + 1 }}
              </button>
            }
          </div>
        }
      </div>

      <!-- Question Body -->
      @if (currentItem(); as item) {
        @let q = item.q;
        @let rec = item.rec;
        @let ev = item.ev;

        <div>
          <!-- Meta Row -->
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B655E] mb-3">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[#1C1917] font-medium">{{ paperShortTitle(q.paperId) }}</span>
              <span>/</span>
              <span>{{ q.numberLabel }}</span>
              <span>&middot;</span>
              <span>{{ q.points }} poin</span>
              <span>&middot;</span>
              <span>{{ typeLabel(q.type) }}</span>
              @if (item.paperPdfUrl) {
                <span>&middot;</span>
                <a
                  [href]="item.paperPdfUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="hover:text-[#1C1917] underline underline-offset-4"
                >
                  PDF &#8599;
                </a>
              }
            </div>
            <span>{{ currentIndex() + 1 }} / {{ questions().length }}</span>
          </div>

          <!-- Topic Link -->
          <div class="mb-3">
            <button
              type="button"
              (click)="state.openDrawer(q.topicId)"
              class="text-[11px] font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
            >
              Materi terkait: {{ state.getTopicTitleById(q.topicId) }} &rarr;
            </button>
          </div>

          <!-- Prompt Card -->
          <div class="bg-white border hairline rounded p-4 mb-4">
            <div
              class="text-sm text-[#1C1917] leading-relaxed"
              [innerHTML]="rich(q.prompt)"
            ></div>

            @if (q.code) {
              <pre class="code-block p-3.5 mt-3.5 text-xs leading-relaxed"><code [innerHTML]="highlighted(q.code)"></code></pre>
            }

            @if (q.referenceTable && q.referenceTable.length > 0) {
              <div class="mt-4 border hairline rounded overflow-hidden">
                <div class="px-3 py-1.5 bg-[#F4F2EE] border-b hairline text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">
                  Tabel Pilihan Jawaban
                </div>
                <div class="divide-y hairline bg-[#FAF9F6] text-xs font-mono">
                  @for (row of q.referenceTable; track row.label) {
                    <div class="px-3 py-1.5 flex items-baseline gap-3">
                      <span class="font-semibold text-[#1C1917] min-w-8 shrink-0">{{ row.label }}</span>
                      <span class="text-[#1C1917] break-all">{{ row.value }}</span>
                    </div>
                  }
                </div>
              </div>
            }

            @if (q.diagramId) {
              <app-uji-diagram [diagramId]="q.diagramId" />
            }
          </div>

          <!-- INTERACTIVE AREA BY TYPE -->

          <!-- 1. SINGLE CHOICE -->
          @if (q.type === 'single' && q.options) {
            <div class="space-y-2">
              @for (opt of q.options; track $index) {
                <button
                  type="button"
                  [disabled]="ev.answered"
                  (click)="chooseSingle(q.id, $index)"
                  class="w-full text-left px-3.5 py-2.5 rounded border text-sm transition flex items-baseline gap-3"
                  [class.cursor-pointer]="!ev.answered"
                  [class.border-[#E5E2DC]]="!ev.answered || ($index !== q.answer && $index !== rec?.single)"
                  [class.bg-white]="!ev.answered"
                  [class.hover:border-[#1C1917]]="!ev.answered"
                  [class.text-[#1C1917]]="!ev.answered"
                  [class.border-[#2E5E4E]]="ev.answered && $index === q.answer"
                  [class.bg-[#EEF4F1]]="ev.answered && $index === q.answer"
                  [class.text-[#2E5E4E]]="ev.answered && $index === q.answer"
                  [class.font-medium]="ev.answered && $index === q.answer"
                  [class.border-[#9B2C2C]]="ev.answered && $index === rec?.single && $index !== q.answer"
                  [class.bg-[#FDF2F2]]="ev.answered && $index === rec?.single && $index !== q.answer"
                  [class.text-[#9B2C2C]]="ev.answered && $index === rec?.single && $index !== q.answer"
                  [class.bg-[#FAF9F6]]="ev.answered && $index !== q.answer && $index !== rec?.single"
                  [class.text-[#9C968E]]="ev.answered && $index !== q.answer && $index !== rec?.single"
                >
                  <span
                    class="leading-relaxed whitespace-pre-wrap"
                    [class.font-mono]="opt.includes('\n')"
                    [class.text-xs]="opt.includes('\n')"
                  >{{ opt }}</span>
                </button>
              }
            </div>
            @if (ev.answered) {
              <div class="mt-3 flex items-center gap-3">
                <button
                  type="button"
                  (click)="state.clearUjiQuestionAnswer(q.id)"
                  class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
                >
                  <mat-icon class="!text-[14px] !w-3.5 !h-3.5">replay</mat-icon>
                  Coba lagi soal ini
                </button>
              </div>
            }
          }

          <!-- 2. MULTI SELECT -->
          @if (q.type === 'multi' && q.options) {
            <div class="text-xs font-mono text-[#6B655E] mb-2">
              Pilih satu atau lebih jawaban yang benar, lalu klik Periksa Jawaban.
            </div>
            <div class="space-y-2">
              @for (opt of q.options; track $index) {
                @let isSel = isMultiSelected(rec?.multi, $index);
                @let isExpected = isMultiExpected(q.answers, $index);
                <button
                  type="button"
                  [disabled]="!!rec?.checked"
                  (click)="toggleMulti(q.id, $index)"
                  class="w-full text-left px-3.5 py-2.5 rounded border text-sm transition flex items-start gap-3"
                  [class.cursor-pointer]="!rec?.checked"
                  [class.border-[#1C1917]]="!rec?.checked && isSel"
                  [class.bg-[#F4F2EE]]="!rec?.checked && isSel"
                  [class.border-[#E5E2DC]]="(!rec?.checked && !isSel) || (!!rec?.checked && !isExpected && !isSel)"
                  [class.bg-white]="!rec?.checked && !isSel"
                  [class.hover:border-[#1C1917]]="!rec?.checked"
                  [class.border-[#2E5E4E]]="!!rec?.checked && isExpected"
                  [class.bg-[#EEF4F1]]="!!rec?.checked && isExpected"
                  [class.text-[#2E5E4E]]="!!rec?.checked && isExpected"
                  [class.border-[#9B2C2C]]="!!rec?.checked && isSel && !isExpected"
                  [class.bg-[#FDF2F2]]="!!rec?.checked && isSel && !isExpected"
                  [class.text-[#9B2C2C]]="!!rec?.checked && isSel && !isExpected"
                  [class.bg-[#FAF9F6]]="!!rec?.checked && !isExpected && !isSel"
                  [class.text-[#9C968E]]="!!rec?.checked && !isExpected && !isSel"
                >
                  <span class="font-mono text-xs mt-0.5 shrink-0">
                    {{ isSel ? '[x]' : '[ ]' }}
                  </span>
                  <span
                    class="leading-relaxed whitespace-pre-wrap"
                    [class.font-mono]="opt.includes('\n')"
                    [class.text-xs]="opt.includes('\n')"
                  >{{ opt }}</span>
                </button>
              }
            </div>

            <div class="mt-3 flex items-center gap-3">
              @if (!rec?.checked) {
                <button
                  type="button"
                  [disabled]="(rec?.multi?.length ?? 0) === 0"
                  (click)="submitMulti(q.id)"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <mat-icon class="!text-[15px] !w-4 !h-4">check</mat-icon>
                  Periksa Jawaban
                </button>
              } @else {
                <button
                  type="button"
                  (click)="state.clearUjiQuestionAnswer(q.id)"
                  class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
                >
                  <mat-icon class="!text-[14px] !w-3.5 !h-3.5">replay</mat-icon>
                  Coba lagi soal ini
                </button>
              }
            </div>
          }

          <!-- 3. FILL IN THE BLANK / CODE TRACING -->
          @if (q.type === 'fill' && q.blanks) {
            <div class="space-y-2.5 bg-white border hairline rounded p-4">
              <div class="text-xs font-mono text-[#6B655E] mb-1">
                Isi setiap kotak jawaban di bawah ini (spasi operator dan jenis kutip dinormalisasi otomatis).
              </div>

              @for (blank of q.blanks; track blank.id) {
                @let blankOk = ev.blankResults?.[blank.id];
                <div class="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
                  <label
                    [for]="'blank-' + q.id + '-' + blank.id"
                    class="text-xs font-mono text-[#6B655E] sm:w-52 shrink-0"
                  >
                    {{ blank.label }}
                  </label>
                  <div class="flex-1 flex flex-col gap-1">
                    <input
                      [id]="'blank-' + q.id + '-' + blank.id"
                      type="text"
                      [value]="rec?.fill?.[blank.id] ?? ''"
                      [disabled]="!!rec?.checked"
                      [placeholder]="blank.placeholder ?? 'Ketik jawaban...'"
                      (input)="onFillInput(q.id, blank.id, $event)"
                      (keydown.enter)="submitFill(q.id)"
                      class="w-full px-2.5 py-1.5 text-xs font-mono rounded border focus:outline-none"
                      [class.bg-white]="!rec?.checked"
                      [class.border-[#E5E2DC]]="!rec?.checked"
                      [class.focus:border-[#1C1917]]="!rec?.checked"
                      [class.bg-[#EEF4F1]]="!!rec?.checked && blankOk === true"
                      [class.border-[#2E5E4E]]="!!rec?.checked && blankOk === true"
                      [class.text-[#2E5E4E]]="!!rec?.checked && blankOk === true"
                      [class.bg-[#FDF2F2]]="!!rec?.checked && blankOk === false"
                      [class.border-[#9B2C2C]]="!!rec?.checked && blankOk === false"
                      [class.text-[#9B2C2C]]="!!rec?.checked && blankOk === false"
                    />
                    @if (rec?.checked && blankOk === false) {
                      <div class="text-[11px] font-mono text-[#2E5E4E]">
                        Kunci: <span class="font-medium">{{ blank.displayAnswer }}</span>
                      </div>
                    }
                  </div>
                </div>
              }

              <div class="pt-2 flex flex-wrap items-center gap-3">
                @if (!rec?.checked) {
                  <button
                    type="button"
                    (click)="submitFill(q.id)"
                    class="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] cursor-pointer"
                  >
                    <mat-icon class="!text-[15px] !w-4 !h-4">check</mat-icon>
                    Periksa Jawaban
                  </button>
                } @else {
                  <span class="text-xs font-mono text-[#6B655E]">
                    Skor soal ini: {{ ev.earnedPoints }} / {{ ev.maxPoints }} poin
                  </span>
                  <button
                    type="button"
                    (click)="state.clearUjiQuestionAnswer(q.id)"
                    class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
                  >
                    <mat-icon class="!text-[14px] !w-3.5 !h-3.5">replay</mat-icon>
                    Coba lagi soal ini
                  </button>
                }
              </div>
            </div>
          }

          <!-- 4. ESSAY / CODING WITH RUBRIC -->
          @if (q.type === 'essay') {
            <div class="bg-white border hairline rounded p-4 space-y-3">
              <label [for]="'essay-' + q.id" class="block text-xs font-mono text-[#6B655E]">
                Catatan / Draft Kode Jawaban Anda (tersimpan otomatis)
              </label>
              <textarea
                [id]="'essay-' + q.id"
                rows="6"
                [value]="rec?.essayText ?? ''"
                (input)="onEssayInput(q.id, $event)"
                placeholder="Tulis solusi Python atau penjelasan Anda di sini sebelum membuka kunci..."
                class="w-full p-3 text-xs font-mono bg-[#FAF9F6] border hairline rounded text-[#1C1917] placeholder-[#9C968E] focus:outline-none focus:border-[#1C1917]"
              ></textarea>

              <div class="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  (click)="toggleEssayReveal(q.id)"
                  class="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] cursor-pointer"
                >
                  <mat-icon class="!text-[15px] !w-4 !h-4">
                    {{ rec?.revealed ? 'visibility_off' : 'visibility' }}
                  </mat-icon>
                  {{ rec?.revealed ? 'Sembunyikan Kunci' : 'Tampilkan Kunci & Rubrik' }}
                </button>

                @if (rec?.revealed) {
                  <div class="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span class="text-[#6B655E]">Penilaian mandiri:</span>
                    <button
                      type="button"
                      (click)="setEssayGrade(q.id, 'correct')"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded border cursor-pointer"
                      [class.border-[#2E5E4E]]="rec?.selfGrade === 'correct'"
                      [class.bg-[#EEF4F1]]="rec?.selfGrade === 'correct'"
                      [class.text-[#2E5E4E]]="rec?.selfGrade === 'correct'"
                      [class.border-[#E5E2DC]]="rec?.selfGrade !== 'correct'"
                      [class.text-[#6B655E]]="rec?.selfGrade !== 'correct'"
                      [class.hover:border-[#2E5E4E]]="rec?.selfGrade !== 'correct'"
                    >
                      <mat-icon class="!text-[14px] !w-3.5 !h-3.5">check_circle</mat-icon>
                      Sudah Benar / Paham
                    </button>
                    <button
                      type="button"
                      (click)="setEssayGrade(q.id, 'review')"
                      class="inline-flex items-center gap-1 px-2.5 py-1 rounded border cursor-pointer"
                      [class.border-[#9B2C2C]]="rec?.selfGrade === 'review'"
                      [class.bg-[#FDF2F2]]="rec?.selfGrade === 'review'"
                      [class.text-[#9B2C2C]]="rec?.selfGrade === 'review'"
                      [class.border-[#E5E2DC]]="rec?.selfGrade !== 'review'"
                      [class.text-[#6B655E]]="rec?.selfGrade !== 'review'"
                      [class.hover:border-[#9B2C2C]]="rec?.selfGrade !== 'review'"
                    >
                      <mat-icon class="!text-[14px] !w-3.5 !h-3.5">flag</mat-icon>
                      Perlu Ulang
                    </button>
                  </div>
                }

                @if (rec?.revealed || rec?.selfGrade || !!rec?.essayText) {
                  <button
                    type="button"
                    (click)="state.clearUjiQuestionAnswer(q.id)"
                    class="inline-flex items-center gap-1 text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4 cursor-pointer"
                  >
                    <mat-icon class="!text-[14px] !w-3.5 !h-3.5">replay</mat-icon>
                    Coba lagi soal ini
                  </button>
                }
              </div>

              @if (rec?.revealed && q.modelSolution) {
                <div class="pt-3 border-t hairline space-y-3">
                  <div>
                    <div class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-1.5">
                      Kunci / Solusi Referensi
                    </div>
                    <pre class="code-block p-3.5 text-xs leading-relaxed"><code [innerHTML]="highlighted(q.modelSolution)"></code></pre>
                  </div>

                  @if (q.rubric && q.rubric.length > 0) {
                    <div>
                      <div class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-1.5">
                        Rubrik Penilaian
                      </div>
                      <ul class="space-y-1 text-xs text-[#1C1917] list-disc pl-4 leading-relaxed">
                        @for (item of q.rubric; track $index) {
                          <li [innerHTML]="rich(item)"></li>
                        }
                      </ul>
                    </div>
                  }
                </div>
              }
            </div>
          }

          <!-- Explanation Block -->
          @if (showExplanation(q.type, rec, ev.answered)) {
            <div class="mt-4 border-l-2 border-[#1C1917] pl-4 py-1 text-xs sm:text-sm text-[#1C1917] leading-relaxed">
              <span class="font-mono text-xs uppercase text-[#6B655E] block mb-0.5">
                @if (q.type === 'essay') {
                  Pembahasan
                } @else if (ev.isCorrect) {
                  Benar ({{ ev.earnedPoints }}/{{ ev.maxPoints }} poin)
                } @else {
                  Kurang tepat ({{ ev.earnedPoints }}/{{ ev.maxPoints }} poin)
                }
              </span>
              <div [innerHTML]="rich(q.explain)"></div>
            </div>
          }

          <!-- Prev / Next Footer -->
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

            <span class="hidden sm:inline text-[11px] text-[#9C968E]">
              Gunakan &larr; / &rarr; untuk berpindah soal
            </span>

            <button
              type="button"
              [disabled]="currentIndex() >= questions().length - 1"
              (click)="next()"
              class="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] disabled:opacity-30 cursor-pointer disabled:cursor-default"
            >
              Berikutnya
              <mat-icon class="!text-[15px] !w-4 !h-4">arrow_forward</mat-icon>
            </button>
          </div>
        </div>
      } @else {
        <div class="py-12 text-center border hairline bg-white rounded">
          <p class="text-sm text-[#6B655E]">Tidak ada soal Uji yang cocok dengan filter saat ini.</p>
          <button
            type="button"
            (click)="resetFilters()"
            class="mt-3 px-3 py-1.5 text-xs font-medium bg-[#1C1917] text-[#FAF9F6] rounded hover:bg-[#332E2A] cursor-pointer"
          >
            Tampilkan semua soal Uji
          </button>
        </div>
      }
    </section>
  `,
})
export class UjiView {
  readonly state = inject(StudyState);
  private readonly navigatorOverride = signal<boolean | null>(null);

  readonly questions = computed(() => this.state.filteredUjiQuestions());

  readonly isNavigatorOpen = computed(() => {
    const ov = this.navigatorOverride();
    if (ov !== null) return ov;
    return this.questions().length <= 30;
  });

  toggleNavigator(): void {
    this.navigatorOverride.set(!this.isNavigatorOpen());
  }

  readonly selectedPaper = computed(() => {
    const id = this.state.ujiPaperFilter();
    return id === 'all' ? null : (this.state.getPaperById(id) ?? null);
  });

  readonly currentIndex = computed(() => {
    const total = this.questions().length;
    const idx = this.state.ujiIndex();
    return idx >= total ? 0 : idx;
  });

  readonly stats = computed(() =>
    calculateUjiStats(this.questions(), this.state.ujiState().answers)
  );

  readonly currentItem = computed(() => {
    const list = this.questions();
    if (list.length === 0) return null;
    const q = list[this.currentIndex()];
    const rec = this.state.ujiState().answers[q.id];
    const ev = evaluateUjiQuestion(q, rec);
    const paper = this.state.getPaperById(q.paperId);
    return {
      q,
      rec,
      ev,
      paperPdfUrl: paper?.pdfUrl ?? '',
    };
  });

  onKeydown(event: KeyboardEvent): void {
    const tag = (event.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (this.state.activeTopicId()) return;
    if (event.key === 'ArrowLeft') {
      this.prev();
    } else if (event.key === 'ArrowRight') {
      this.next();
    }
  }

  onPaperChange(event: Event): void {
    const sel = event.target as HTMLSelectElement;
    this.navigatorOverride.set(null);
    this.state.setUjiPaperFilter(sel.value);
  }

  onTypeChange(event: Event): void {
    const sel = event.target as HTMLSelectElement;
    this.state.setUjiTypeFilter(sel.value as UjiTypeFilter);
  }

  resetFilters(): void {
    this.state.setUjiPaperFilter('all');
    this.state.setUjiTypeFilter('all');
    this.state.setUjiTopicFilter('all');
    this.state.setSearch('');
  }

  getEval(questionId: string) {
    const q = this.state.ujiQuestions.find((item) => item.id === questionId);
    if (!q) return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints: 0 };
    return evaluateUjiQuestion(q, this.state.ujiState().answers[questionId]);
  }

  paperShortTitle(paperId: string): string {
    return this.state.getPaperById(paperId)?.shortTitle ?? paperId;
  }

  typeLabel(type: string): string {
    if (type === 'single') return 'Pilihan Ganda';
    if (type === 'multi') return 'Multi-Pilih';
    if (type === 'fill') return 'Isian & Tracing';
    return 'Esai';
  }

  chooseSingle(questionId: string, optionIndex: number): void {
    this.state.updateUjiAnswer(questionId, () => ({ single: optionIndex }));
  }

  isMultiSelected(selected: number[] | undefined, idx: number): boolean {
    return !!selected && selected.includes(idx);
  }

  isMultiExpected(expected: number[] | undefined, idx: number): boolean {
    return !!expected && expected.includes(idx);
  }

  toggleMulti(questionId: string, idx: number): void {
    this.state.updateUjiAnswer(questionId, (prev) => {
      const current = prev?.multi ?? [];
      const next = current.includes(idx)
        ? current.filter((v) => v !== idx)
        : [...current, idx];
      return { ...prev, multi: next, checked: false };
    });
  }

  submitMulti(questionId: string): void {
    this.state.updateUjiAnswer(questionId, (prev) => ({
      ...prev,
      checked: true,
    }));
  }

  onFillInput(questionId: string, blankId: string, event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.state.updateUjiAnswer(questionId, (prev) => ({
      ...prev,
      fill: { ...(prev?.fill ?? {}), [blankId]: value },
    }));
  }

  submitFill(questionId: string): void {
    this.state.updateUjiAnswer(questionId, (prev) => ({
      ...prev,
      checked: true,
    }));
  }

  onEssayInput(questionId: string, event: Event): void {
    const value = (event.target as HTMLTextAreaElement).value;
    this.state.updateUjiAnswer(questionId, (prev) => ({
      ...prev,
      essayText: value,
    }));
  }

  toggleEssayReveal(questionId: string): void {
    this.state.updateUjiAnswer(questionId, (prev) => ({
      ...prev,
      revealed: !prev?.revealed,
    }));
  }

  setEssayGrade(questionId: string, grade: 'correct' | 'review'): void {
    this.state.updateUjiAnswer(questionId, (prev) => ({
      ...prev,
      revealed: true,
      selfGrade: grade,
    }));
  }

  showExplanation(
    type: string,
    rec: { revealed?: boolean } | undefined,
    answered: boolean
  ): boolean {
    if (type === 'essay') return !!rec?.revealed;
    return answered;
  }

  rich(text: string): string {
    return formatRichText(text);
  }

  highlighted(code: string): string {
    return highlightPython(code);
  }

  jumpTo(idx: number): void {
    this.state.ujiIndex.set(idx);
  }

  prev(): void {
    const idx = this.currentIndex();
    if (idx > 0) this.state.ujiIndex.set(idx - 1);
  }

  next(): void {
    const idx = this.currentIndex();
    if (idx < this.questions().length - 1) this.state.ujiIndex.set(idx + 1);
  }
}
