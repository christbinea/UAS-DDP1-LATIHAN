import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { StudyState } from '../services/study-state';

@Component({
  selector: 'app-roadmap-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="Roadmap Materi">
      @if (filteredPhases().length > 0) {
        <div class="space-y-10">
          @for (entry of filteredPhases(); track entry.phase.id) {
            <div>
              <div class="flex items-baseline justify-between mb-2.5">
                <div class="flex items-baseline gap-2.5">
                  <span class="text-xs font-mono text-[#9C968E]">{{ entry.phase.number }}</span>
                  <h2 class="text-sm font-semibold text-[#1C1917]">{{ entry.phase.title }}</h2>
                </div>
                <span class="text-xs font-mono text-[#9C968E]">{{ entry.phasePct }}%</span>
              </div>

              <div class="divide-y hairline border hairline bg-white rounded">
                @for (item of entry.topics; track item.topic.id) {
                  <button
                    type="button"
                    (click)="state.openDrawer(item.topic.id)"
                    class="row-item w-full text-left px-4 py-3 flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div class="min-w-0 flex items-baseline gap-3">
                      <span
                        class="text-sm font-medium truncate"
                        [class.text-[#6B655E]]="item.pct === 100"
                        [class.text-[#1C1917]]="item.pct !== 100"
                      >
                        {{ item.topic.title }}
                      </span>
                      <span class="hidden sm:inline text-xs font-mono text-[#9C968E] truncate">
                        {{ item.topic.boardLabel }}
                      </span>
                    </div>
                    <span
                      class="text-xs font-mono shrink-0"
                      [class.text-[#2E5E4E]]="item.pct === 100"
                      [class.text-[#1C1917]]="item.pct > 0 && item.pct < 100"
                      [class.text-[#9C968E]]="item.pct === 0"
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
        <div class="py-12 text-center border hairline bg-white rounded">
          <p class="text-sm text-[#6B655E]">Tidak ada topik yang cocok.</p>
          <button
            type="button"
            (click)="state.setSearch('')"
            class="mt-3 px-3 py-1.5 text-xs font-medium bg-[#1C1917] text-[#FAF9F6] rounded hover:bg-[#332E2A] cursor-pointer"
          >
            Reset filter
          </button>
        </div>
      }
    </section>
  `,
})
export class RoadmapView {
  readonly state = inject(StudyState);

  readonly filteredPhases = computed(() => {
    const q = this.state.search().trim().toLowerCase();
    // Subscribe to savedState changes for reactive percentage updates
    this.state.savedState();

    return this.state.phases
      .map((phase) => {
        let pEarned = 0;
        let pTotal = 0;
        phase.topics.forEach((t) => {
          const m = this.state.getTopicMastery(t);
          pEarned += m.earned;
          pTotal += m.total;
        });
        const phasePct = pTotal ? Math.round((pEarned / pTotal) * 100) : 0;

        const matching = phase.topics
          .filter((t) => {
            if (!q) return true;
            const hay = `${t.title} ${t.boardLabel} ${t.desc} ${t.subtopics.join(' ')}`.toLowerCase();
            return hay.includes(q);
          })
          .map((topic) => ({
            topic,
            pct: this.state.getTopicMastery(topic).pct,
          }));

        return { phase, phasePct, topics: matching };
      })
      .filter((entry) => entry.topics.length > 0);
  });
}
