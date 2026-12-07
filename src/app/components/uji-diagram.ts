import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { UjiDiagramId } from '../models/study.models';

@Component({
  selector: 'app-uji-diagram',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="my-4 p-4 bg-[#FAF9F6] border hairline rounded">
      <div class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-3">
        Ilustrasi Soal
      </div>

      @switch (diagramId()) {
        @case ('uas-2018-q6-okno') {
          <div class="max-w-[220px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              tk
            </div>
            <div class="p-3 flex gap-2">
              <div class="flex-1 py-1.5 text-center text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6] rounded-xs">
                OK
              </div>
              <div class="flex-1 py-1.5 text-center text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6] rounded-xs">
                No
              </div>
            </div>
          </div>
        }

        @case ('uas-2020-q13-randgui') {
          <div class="max-w-[200px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              RandGUI
            </div>
            <div class="p-3 flex flex-col items-center gap-2">
              <div class="w-full py-2 text-center text-lg font-mono font-semibold bg-[#EEF4F1] text-[#2E5E4E] border hairline rounded-xs">
                42
              </div>
              <div class="px-4 py-1 text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6] rounded-xs">
                Acak!
              </div>
            </div>
          </div>
        }

        @case ('uas-2020-q14-calcgui') {
          <div class="max-w-[260px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              CalcGUI (grid)
            </div>
            <div class="p-3 grid grid-cols-2 gap-1.5 text-xs font-mono">
              <div class="px-2 py-1 border border-[#C9C4BC] bg-white text-[#6B655E]">15</div>
              <div class="px-2 py-1 border border-[#C9C4BC] bg-white text-[#6B655E]">4</div>
              <div class="py-1 text-center border hairline bg-[#FAF9F6]">+</div>
              <div class="row-span-4 flex items-center justify-center border hairline bg-[#F4F2EE] text-base font-semibold text-[#1C1917]">
                3
              </div>
              <div class="py-1 text-center border hairline bg-[#FAF9F6]">-</div>
              <div class="py-1 text-center border hairline bg-[#FAF9F6]">*</div>
              <div class="py-1 text-center border hairline bg-[#FAF9F6]">//</div>
            </div>
          </div>
        }

        @case ('uas-2021-q2-triangle') {
          <svg viewBox="0 0 220 110" class="w-56 h-28 bg-white border border-[#C9C4BC] rounded-xs">
            <polygon points="10,10 190,90 30,40" fill="#2E5E4E" fill-opacity="0.22" stroke="#2E5E4E" stroke-width="2" />
            <circle cx="10" cy="10" r="2.5" fill="#1C1917" />
            <circle cx="190" cy="90" r="2.5" fill="#1C1917" />
            <circle cx="30" cy="40" r="2.5" fill="#1C1917" />
            <text x="16" y="14" font-size="9" font-family="IBM Plex Mono" fill="#6B655E">(10,10)</text>
            <text x="142" y="102" font-size="9" font-family="IBM Plex Mono" fill="#6B655E">(190,90)</text>
            <text x="34" y="52" font-size="9" font-family="IBM Plex Mono" fill="#6B655E">(30,40)</text>
          </svg>
        }

        @case ('uas-2021-q15-signin') {
          <div class="max-w-[240px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              Sign In
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div>
                <div class="text-[11px] text-[#6B655E] mb-0.5">Email Address:</div>
                <div class="h-6 border border-[#C9C4BC] bg-white px-2 flex items-center text-[11px] font-mono text-[#9C968E]">
                  user&#64;ui.ac.id
                </div>
              </div>
              <div>
                <div class="text-[11px] text-[#6B655E] mb-0.5">Password:</div>
                <div class="h-6 border border-[#C9C4BC] bg-white px-2 flex items-center text-[11px] font-mono text-[#9C968E]">
                  ••••••••
                </div>
              </div>
              <div class="pt-1">
                <div class="py-1 text-center text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6] rounded-xs">
                  Login
                </div>
              </div>
            </div>
          </div>
        }

        @case ('uas-2021-q16-bakung') {
          <div class="flex flex-wrap items-start gap-4">
            <div class="w-44 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
                BakungLapak (Main)
              </div>
              <div class="p-3 space-y-1.5 text-center text-xs">
                <div class="text-[11px] text-[#1C1917] font-medium">Selamat datang!</div>
                <div class="py-1 border border-[#C9C4BC] bg-[#FAF9F6] font-mono text-[11px]">Beli Barang</div>
              </div>
            </div>
            <div class="self-center text-xs font-mono text-[#6B655E]">&rarr;</div>
            <div class="w-44 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#EEF4F1] border-b hairline text-[11px] font-mono text-[#2E5E4E]">
                Beli Barang (Window Baru)
              </div>
              <div class="p-3 space-y-1.5 text-[11px] text-[#6B655E]">
                <div class="h-5 border hairline bg-white px-1.5 flex items-center font-mono">Nama item</div>
                <div class="py-1 text-center border border-[#C9C4BC] bg-[#FAF9F6] font-mono text-[#1C1917]">Checkout</div>
              </div>
            </div>
          </div>
        }

        @case ('uas-2021-q22-drawline') {
          <div class="max-w-[260px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              drawLine
            </div>
            <div class="p-2.5 space-y-2">
              <div class="px-2 py-1 text-[11px] font-mono border border-[#C9C4BC] bg-white text-[#1C1917]">
                20,20,180,90 &#8629;
              </div>
              <svg viewBox="0 0 220 95" class="w-full h-24 border hairline bg-[#FAF9F6]">
                <line x1="20" y1="20" x2="180" y2="80" stroke="#1C1917" stroke-width="2" />
              </svg>
            </div>
          </div>
        }

        @case ('tryout-2024-q8-mean') {
          <div class="max-w-[240px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              Mean App
            </div>
            <div class="p-3 space-y-2 text-center">
              <div class="px-2 py-1 text-xs font-mono border border-[#C9C4BC] bg-white text-left">
                10;20;30
              </div>
              <div class="inline-block px-3 py-1 text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6]">
                Hitung Mean
              </div>
              <div class="text-xs font-mono text-[#2E5E4E] font-medium">Mean: 20.00</div>
            </div>
          </div>
        }

        @case ('uas-2024-q10-grid') {
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
            <!-- Option (a) -->
            <div class="border hairline bg-white rounded p-2.5">
              <div class="font-mono text-[#6B655E] mb-1.5">(a)</div>
              <div class="space-y-1.5">
                <div class="flex items-center gap-2">
                  <span class="w-24">Nama pengguna</span>
                  <span class="flex-1 h-4 border border-[#C9C4BC]"></span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="w-24">Role</span>
                  <span>( ) Dosen</span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="w-24"></span>
                  <span>( ) Mahasiswa</span>
                </div>
                <div class="flex justify-between pt-1">
                  <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6]">Masuk</span>
                  <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6]">Daftar</span>
                </div>
              </div>
            </div>

            <!-- Option (b) -->
            <div class="border hairline bg-white rounded p-2.5">
              <div class="font-mono text-[#6B655E] mb-1.5">(b)</div>
              <div class="space-y-1.5">
                <div class="flex items-center gap-2">
                  <span class="w-24">Nama pengguna</span>
                  <span class="w-16 h-4 border border-[#C9C4BC]"></span>
                </div>
                <div class="flex items-center gap-2">
                  <span class="w-24">Role</span>
                  <span>( ) Dosen</span>
                  <span>( ) Mahasiswa</span>
                </div>
                <div class="flex gap-1 pl-1">
                  <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6]">Masuk</span>
                  <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6]">Daftar</span>
                </div>
              </div>
            </div>

            <!-- Option (c) -->
            <div class="border hairline bg-white rounded p-2.5">
              <div class="font-mono text-[#6B655E] mb-1.5">(c)</div>
              <div class="grid grid-cols-3 gap-1.5 items-center">
                <span>Nama pengguna</span>
                <span class="col-span-2 h-4 border border-[#C9C4BC]"></span>
                <span>Role</span>
                <span>( ) Dosen</span>
                <span>( ) Mahasiswa</span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Masuk</span>
                <span></span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Daftar</span>
              </div>
            </div>

            <!-- Option (d) CORRECT -->
            <div class="border hairline bg-white rounded p-2.5">
              <div class="font-mono text-[#6B655E] mb-1.5">(d)</div>
              <div class="grid grid-cols-3 gap-1.5 items-center">
                <span>Nama pengguna</span>
                <span class="col-span-2 h-4 border border-[#C9C4BC]"></span>
                <span>Role</span>
                <span>( ) Dosen</span>
                <span>( ) Mahasiswa</span>
                <span></span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Masuk</span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Daftar</span>
              </div>
            </div>
          </div>
        }

        @case ('uas-2024-q22-todo') {
          <div class="max-w-[240px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              ToDoApp
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div class="px-2 py-1 border border-[#C9C4BC] bg-white font-mono text-[11px] text-[#9C968E]">
                Ketik tugas lalu Enter...
              </div>
              <div class="space-y-1 text-[#1C1917]">
                <div>[x] Review Rekursi</div>
                <div>[ ] Latihan OOP &amp; GUI</div>
              </div>
            </div>
          </div>
        }

        @case ('uas-2024-q24-family') {
          <svg viewBox="0 0 420 190" class="w-full max-w-md bg-white border hairline rounded-xs">
            <!-- Edges -->
            <line x1="210" y1="26" x2="120" y2="66" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="210" y1="26" x2="300" y2="66" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="120" y1="86" x2="70" y2="122" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="120" y1="86" x2="170" y2="122" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="300" y1="86" x2="300" y2="122" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="70" y1="142" x2="50" y2="168" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="70" y1="142" x2="125" y2="168" stroke="#C9C4BC" stroke-width="1.5" />
            <line x1="300" y1="142" x2="300" y2="168" stroke="#C9C4BC" stroke-width="1.5" />

            <!-- Root -->
            <rect x="176" y="8" width="68" height="22" rx="3" fill="#EEF4F1" stroke="#2E5E4E" />
            <text x="210" y="23" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Tania</text>

            <!-- Gen 1 -->
            <rect x="86" y="64" width="68" height="22" rx="3" fill="#FAF9F6" stroke="#C9C4BC" />
            <text x="120" y="79" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Usep</text>
            <rect x="262" y="64" width="76" height="22" rx="3" fill="#FAF9F6" stroke="#C9C4BC" />
            <text x="300" y="79" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Bambang</text>

            <!-- Gen 2 -->
            <rect x="34" y="120" width="72" height="22" rx="3" fill="#FAF9F6" stroke="#C9C4BC" />
            <text x="70" y="135" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Rahmat</text>
            <rect x="134" y="120" width="72" height="22" rx="3" fill="#FAF9F6" stroke="#C9C4BC" />
            <text x="170" y="135" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Safira</text>
            <rect x="266" y="120" width="68" height="22" rx="3" fill="#FAF9F6" stroke="#C9C4BC" />
            <text x="300" y="135" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Yusuf</text>

            <!-- Gen 3 -->
            <rect x="18" y="164" width="60" height="20" rx="3" fill="#FFFFFF" stroke="#E5E2DC" />
            <text x="48" y="178" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#6B655E">Huki</text>
            <rect x="96" y="164" width="60" height="20" rx="3" fill="#FFFFFF" stroke="#E5E2DC" />
            <text x="126" y="178" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#6B655E">Cimi</text>
            <rect x="268" y="164" width="64" height="20" rx="3" fill="#FFFFFF" stroke="#E5E2DC" />
            <text x="300" y="178" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#6B655E">Ahmad</text>
          </svg>
        }

        @case ('uas-2025-q7-memory') {
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <!-- (A) Both x and y point to 5 -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(A)</div>
              <svg viewBox="0 0 180 70" class="w-full h-16">
                <rect x="8" y="8" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="22" text-anchor="middle" font-size="11">x</text>
                <rect x="8" y="42" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="56" text-anchor="middle" font-size="11">y</text>
                <circle cx="118" cy="18" r="14" fill="#EEF4F1" stroke="#2E5E4E" />
                <text x="118" y="22" text-anchor="middle" font-size="11">5</text>
                <circle cx="118" cy="52" r="14" fill="#F4F2EE" stroke="#C9C4BC" stroke-dasharray="3 2" />
                <text x="118" y="56" text-anchor="middle" font-size="11" fill="#9C968E">18</text>
                <line x1="36" y1="18" x2="100" y2="18" stroke="#1C1917" stroke-width="1.5" />
                <line x1="36" y1="52" x2="102" y2="23" stroke="#1C1917" stroke-width="1.5" />
              </svg>
            </div>

            <!-- (B) Both point to 18 -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(B)</div>
              <svg viewBox="0 0 180 70" class="w-full h-16">
                <rect x="8" y="8" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="22" text-anchor="middle" font-size="11">x</text>
                <rect x="8" y="42" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="56" text-anchor="middle" font-size="11">y</text>
                <circle cx="118" cy="18" r="14" fill="#F4F2EE" stroke="#C9C4BC" stroke-dasharray="3 2" />
                <text x="118" y="22" text-anchor="middle" font-size="11" fill="#9C968E">5</text>
                <circle cx="118" cy="52" r="14" fill="#EEF4F1" stroke="#2E5E4E" />
                <text x="118" y="56" text-anchor="middle" font-size="11">18</text>
                <line x1="36" y1="18" x2="102" y2="48" stroke="#1C1917" stroke-width="1.5" />
                <line x1="36" y1="52" x2="100" y2="52" stroke="#1C1917" stroke-width="1.5" />
              </svg>
            </div>

            <!-- (C) Separate unchanged -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(C)</div>
              <svg viewBox="0 0 180 70" class="w-full h-16">
                <rect x="8" y="8" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="22" text-anchor="middle" font-size="11">x</text>
                <rect x="8" y="42" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="56" text-anchor="middle" font-size="11">y</text>
                <circle cx="118" cy="18" r="14" fill="#FAF9F6" stroke="#1C1917" />
                <text x="118" y="22" text-anchor="middle" font-size="11">5</text>
                <circle cx="118" cy="52" r="14" fill="#FAF9F6" stroke="#1C1917" />
                <text x="118" y="56" text-anchor="middle" font-size="11">18</text>
                <line x1="36" y1="18" x2="100" y2="18" stroke="#1C1917" stroke-width="1.5" />
                <line x1="36" y1="52" x2="100" y2="52" stroke="#1C1917" stroke-width="1.5" />
              </svg>
            </div>

            <!-- (D) Swapped -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(D)</div>
              <svg viewBox="0 0 180 70" class="w-full h-16">
                <rect x="8" y="8" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="22" text-anchor="middle" font-size="11">x</text>
                <rect x="8" y="42" width="28" height="20" fill="#FAF9F6" stroke="#1C1917" />
                <text x="22" y="56" text-anchor="middle" font-size="11">y</text>
                <circle cx="118" cy="18" r="14" fill="#FAF9F6" stroke="#1C1917" />
                <text x="118" y="22" text-anchor="middle" font-size="11">5</text>
                <circle cx="118" cy="52" r="14" fill="#FAF9F6" stroke="#1C1917" />
                <text x="118" y="56" text-anchor="middle" font-size="11">18</text>
                <line x1="36" y1="18" x2="102" y2="48" stroke="#1C1917" stroke-width="1.5" />
                <line x1="36" y1="52" x2="102" y2="22" stroke="#1C1917" stroke-width="1.5" />
              </svg>
            </div>
          </div>
        }

        @case ('uas-2025-q13-sumapp') {
          <div class="max-w-[230px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
              SumApp
            </div>
            <div class="p-3 space-y-2 text-center">
              <div class="px-2 py-1 text-xs font-mono border border-[#C9C4BC] bg-white text-left">
                4 10 6 &#8629;
              </div>
              <div class="text-xs font-mono text-[#2E5E4E] font-medium">Jumlah: 20</div>
            </div>
          </div>
        }
      }
    </div>
  `,
})
export class UjiDiagram {
  readonly diagramId = input.required<UjiDiagramId>();
}
