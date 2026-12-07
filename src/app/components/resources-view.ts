import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FREE_RESOURCES } from '../data/roadmap.data';
import { StudyState } from '../services/study-state';

@Component({
  selector: 'app-resources-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="Sumber Belajar Gratis">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b hairline pb-3 mb-6">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">
          Situs Belajar &amp; Latihan Gratis
        </h2>
        <div class="flex flex-wrap items-center gap-3 text-xs">
          @for (cat of categories; track cat.key) {
            <button
              type="button"
              (click)="state.resourceCategory.set(cat.key)"
              class="cursor-pointer"
              [class.font-medium]="state.resourceCategory() === cat.key"
              [class.text-[#1C1917]]="state.resourceCategory() === cat.key"
              [class.underline]="state.resourceCategory() === cat.key"
              [class.underline-offset-4]="state.resourceCategory() === cat.key"
              [class.text-[#6B655E]]="state.resourceCategory() !== cat.key"
              [class.hover:text-[#1C1917]]="state.resourceCategory() !== cat.key"
            >
              {{ cat.label }}
            </button>
          }
        </div>
      </div>

      <div class="divide-y hairline border-t border-b hairline bg-white">
        @if (filteredResources().length === 0) {
          <div class="py-10 text-center text-sm text-[#6B655E]">Tidak ada situs yang cocok.</div>
        } @else {
          @for (res of filteredResources(); track res.id) {
            <a
              [href]="res.url"
              target="_blank"
              rel="noopener noreferrer"
              class="row-item block px-4 py-4"
            >
              <div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 class="text-sm font-medium text-[#1C1917] underline-offset-4 hover:underline">
                  {{ res.name }} &#8599;
                </h3>
                <span class="text-[11px] font-mono text-[#6B655E] shrink-0">
                  {{ res.categoryLabel }}
                </span>
              </div>
              <p class="text-xs text-[#6B655E] mt-1 leading-relaxed">{{ res.desc }}</p>
              <div class="mt-2 text-[11px] font-mono text-[#9C968E]">
                {{ res.bestFor.join(' / ') }}
              </div>
            </a>
          }
        }
      </div>
    </section>
  `,
})
export class ResourcesView {
  readonly state = inject(StudyState);

  readonly categories: {
    key: 'all' | 'theory-practice' | 'practice' | 'visualizer';
    label: string;
  }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'theory-practice', label: 'Teori + Latihan' },
    { key: 'practice', label: 'Bank Soal' },
    { key: 'visualizer', label: 'Visualisasi' },
  ];

  readonly filteredResources = computed(() => {
    const cat = this.state.resourceCategory();
    const q = this.state.search().trim().toLowerCase();
    return FREE_RESOURCES.filter((r) => {
      if (cat !== 'all' && r.category !== cat) return false;
      if (q) {
        const hay = `${r.name} ${r.desc} ${r.bestFor.join(' ')} ${r.categoryLabel}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  });
}
