import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { StudyState } from '../services/study-state';

@Component({
  selector: 'app-mindmap-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="Mindmap Materi">
      <div class="mb-6 flex items-baseline justify-between border-b hairline pb-3">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Peta Cabang Materi</h2>
        <span class="text-xs font-mono text-[#9C968E]">Klik topik untuk detail</span>
      </div>

      @if (branches().length > 0) {
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          @for (branch of branches(); track branch.phase.id) {
            <div>
              <div class="flex items-baseline gap-2 mb-2.5">
                <span class="text-xs font-mono text-[#9C968E]">{{ branch.phase.number }}</span>
                <h3 class="text-sm font-semibold text-[#1C1917]">{{ branch.phase.title }}</h3>
              </div>

              <div class="border-l hairline ml-2 pl-4 space-y-1.5">
                @for (item of branch.topics; track item.topic.id) {
                  <button
                    type="button"
                    (click)="state.openDrawer(item.topic.id)"
                    class="row-item w-full text-left px-2.5 py-1.5 rounded flex items-baseline justify-between gap-3 cursor-pointer"
                  >
                    <div class="min-w-0 flex items-baseline gap-2">
                      <span
                        class="text-xs font-mono shrink-0"
                        [class.text-[#2E5E4E]]="item.pct === 100"
                        [class.text-[#8A5A19]]="item.pct > 0 && item.pct < 100"
                        [class.text-[#9C968E]]="item.pct === 0"
                      >
                        {{ item.mark }}
                      </span>
                      <span class="text-sm text-[#1C1917] truncate">{{ item.topic.title }}</span>
                    </div>
                    <span
                      class="text-[11px] font-mono shrink-0"
                      [class.text-[#2E5E4E]]="item.pct === 100"
                      [class.text-[#9C968E]]="item.pct !== 100"
                    >
                      {{ item.pct }}%
                    </span>
                  </button>
                }
              </div>
            </div>
          }
        </div>
      } @else {
        <p class="text-sm text-[#6B655E]">Tidak ada topik yang cocok.</p>
      }
    </section>
  `,
})
export class MindmapView {
  readonly state = inject(StudyState);

  readonly branches = computed(() => {
    const q = this.state.search().trim().toLowerCase();
    this.state.savedState();

    return this.state.phases
      .map((phase) => {
        const topics = phase.topics
          .filter((t) => {
            if (!q) return true;
            const hay = `${t.title} ${t.boardLabel} ${t.desc} ${t.subtopics.join(' ')}`.toLowerCase();
            return hay.includes(q);
          })
          .map((topic) => {
            const pct = this.state.getTopicMastery(topic).pct;
            const mark = pct === 100 ? '[x]' : pct > 0 ? '[-]' : '[ ]';
            return { topic, pct, mark };
          });
        return { phase, topics };
      })
      .filter((b) => b.topics.length > 0);
  });
}
