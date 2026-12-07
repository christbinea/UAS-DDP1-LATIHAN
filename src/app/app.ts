import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ActiveTab } from './models/study.models';
import { StudyState } from './services/study-state';
import { RoadmapView } from './components/roadmap-view';
import { MindmapView } from './components/mindmap-view';
import { LatihanView } from './components/latihan-view';
import { UjiView } from './components/uji-view';
import { ResourcesView } from './components/resources-view';
import { TopicDrawer } from './components/topic-drawer';

@Component({
  selector: 'app-root',
  imports: [
    MatIconModule,
    RoadmapView,
    MindmapView,
    LatihanView,
    UjiView,
    ResourcesView,
    TopicDrawer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly state = inject(StudyState);

  readonly showMemoryModal = signal(false);
  readonly importText = signal('');
  readonly importFeedback = signal<{ ok: boolean; message: string } | null>(null);

  readonly navTabs: { id: ActiveTab; label: string }[] = [
    { id: 'roadmap', label: 'Roadmap' },
    { id: 'mindmap', label: 'Mindmap' },
    { id: 'latihan', label: 'Latihan' },
    { id: 'uji', label: 'Uji' },
    { id: 'resources', label: 'Sumber Gratis' },
  ];

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.state.setSearch(value);
  }

  openMemoryModal(): void {
    this.importFeedback.set(null);
    this.importText.set('');
    this.showMemoryModal.set(true);
  }

  closeMemoryModal(): void {
    this.showMemoryModal.set(false);
  }

  onImportTextInput(event: Event): void {
    this.importText.set((event.target as HTMLTextAreaElement).value);
  }

  copyBackupJson(): void {
    const json = this.state.exportBackupJson();
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(json)
        .then(() => this.state.showToast('Backup JSON memori disalin'))
        .catch(() => this.state.showToast('Gagal menyalin JSON'));
    }
  }

  submitImport(): void {
    const res = this.state.importBackupJson(this.importText());
    this.importFeedback.set(res);
    if (res.ok) {
      this.importText.set('');
    }
  }

  confirmResetRoadmap(): void {
    this.state.resetRoadmapAndLatihan();
    this.closeMemoryModal();
  }

  confirmResetUji(): void {
    this.state.resetUjiOnly();
    this.closeMemoryModal();
  }
}
