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
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
              <span>Judul</span>
              <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
            </div>
            <div class="p-3 space-y-2.5 text-center">
              <div class="text-xs text-[#1C1917]">Halo!</div>
              <div class="flex gap-2 justify-center">
                <div class="px-4 py-1 text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6] rounded-xs">
                  OK
                </div>
                <div class="px-4 py-1 text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6] rounded-xs">
                  NO
                </div>
              </div>
            </div>
          </div>
        }

        @case ('uas-2020-q13-randgui') {
          <div class="flex flex-wrap items-start gap-4">
            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>RandGUI</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-3 flex flex-col items-center gap-1.5 bg-[#F4F2EE]/40">
                <div class="text-xs font-mono text-[#1C1917]">0</div>
                <div class="px-2.5 py-1 text-[11px] font-sans border border-[#C9C4BC] bg-[#FFF566] text-[#1D4ED8] rounded-xs">
                  Generate Random Number
                </div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Tampilan Awal
              </div>
            </div>

            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>RandGUI</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-3 flex flex-col items-center gap-1.5 bg-[#F4F2EE]/40">
                <div class="text-xs font-mono text-[#1C1917]">82</div>
                <div class="px-2.5 py-1 text-[11px] font-sans border border-[#C9C4BC] bg-[#FFF566] text-[#1D4ED8] rounded-xs">
                  Generate Random Number
                </div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Setelah tombol ditekan
              </div>
            </div>
          </div>
        }

        @case ('uas-2020-q14-calcgui') {
          <div class="flex flex-wrap items-start gap-4">
            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>CalcGUI</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 bg-[#F4F2EE]/40">
                <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-xs font-mono">
                  <div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">2</div>
                  <div class="flex flex-col gap-0.5">
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">+</span>
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">-</span>
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">*</span>
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">/</span>
                  </div>
                  <div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">2</div>
                </div>
                <div class="mt-1.5 text-center text-xs font-mono text-[#1C1917]">Result:4</div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Contoh tombol [+]
              </div>
            </div>

            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>CalcGUI</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 bg-[#F4F2EE]/40">
                <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-xs font-mono">
                  <div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">10</div>
                  <div class="flex flex-col gap-0.5">
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">+</span>
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">-</span>
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">*</span>
                    <span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">/</span>
                  </div>
                  <div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">3</div>
                </div>
                <div class="mt-1.5 text-center text-xs font-mono text-[#1C1917]">Result:3</div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Contoh tombol [/]
              </div>
            </div>
          </div>
        }

        @case ('uas-2021-q2-triangle') {
          <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
              <span>tk</span>
              <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
            </div>
            <svg viewBox="0 0 200 100" class="w-full h-28 bg-white block">
              <polygon points="10,10 190,90 30,40" fill="#1C1917" />
              <text x="14" y="13" font-size="8" font-family="IBM Plex Mono" fill="#6B655E">(10,10)</text>
              <text x="145" y="96" font-size="8" font-family="IBM Plex Mono" fill="#6B655E">(190,90)</text>
              <text x="26" y="54" font-size="8" font-family="IBM Plex Mono" fill="#6B655E">(30,40)</text>
            </svg>
          </div>
        }

        @case ('uas-2021-q15-signin') {
          <div class="max-w-[240px] border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
            <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
              <span>Sign In</span>
              <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div>
                <div class="text-[11px] text-[#6B655E] mb-0.5">Email Address:</div>
                <div class="h-6 border border-[#C9C4BC] bg-white px-2 flex items-center text-[11px] font-mono text-[#9C968E]"></div>
              </div>
              <div>
                <div class="text-[11px] text-[#6B655E] mb-0.5">Password:</div>
                <div class="h-6 border border-[#C9C4BC] bg-white px-2 flex items-center text-[11px] font-mono text-[#9C968E]"></div>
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
          <div class="flex flex-wrap items-start gap-3">
            <div class="w-40 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
                BakungLapak
              </div>
              <div class="p-2.5 space-y-1.5 text-center text-[11px]">
                <div class="text-[#1C1917] font-medium">Selamat datang!</div>
                <div class="py-1 border border-[#C9C4BC] bg-[#FAF9F6] font-mono">Beli Barang</div>
              </div>
            </div>
            <div class="self-center text-xs font-mono text-[#6B655E]">&rarr;</div>
            <div class="w-52 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#EEF4F1] border-b hairline text-[11px] font-mono text-[#2E5E4E]">
                Beli Barang
              </div>
              <div class="p-2.5 space-y-1.5 text-[11px]">
                <div class="text-center font-medium text-[#1C1917]">Form Beli Barang</div>
                <div class="grid grid-cols-[auto_1fr] items-center gap-1.5 text-[#6B655E]">
                  <span>Nama Barang</span>
                  <span class="h-5 border border-[#C9C4BC] bg-white"></span>
                  <span>Jumlah</span>
                  <span class="h-5 border border-[#C9C4BC] bg-white"></span>
                </div>
                <div class="pt-0.5 text-center">
                  <span class="inline-block px-3 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] font-mono text-[#1C1917]">Beli</span>
                </div>
              </div>
            </div>
            <div class="self-center text-xs font-mono text-[#6B655E]">&rarr;</div>
            <div class="w-36 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">
                Berhasil
              </div>
              <div class="p-2.5 text-center space-y-1.5 text-[11px]">
                <div class="text-[#1C1917]">Berhasil membeli barang!</div>
                <span class="inline-block px-3 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] font-mono">OK</span>
              </div>
            </div>
          </div>
        }

        @case ('uas-2021-q22-drawline') {
          <div class="flex flex-wrap items-start gap-4">
            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>tk</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center">
                <div class="text-[11px] text-[#1C1917]">Input titik koordinat</div>
                <div class="h-5 border border-[#C9C4BC] bg-white"></div>
                <div class="h-20 border hairline bg-white"></div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-[#FAF9F6] border-t hairline">
                Tampilan Awal
              </div>
            </div>

            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>tk</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center">
                <div class="text-[11px] text-[#1C1917]">Input titik koordinat</div>
                <div class="px-1.5 py-0.5 text-[11px] font-mono border border-[#C9C4BC] bg-white text-left">
                  23,18,127,90
                </div>
                <svg viewBox="0 0 200 100" class="w-full h-20 border hairline bg-white block">
                  <line x1="23" y1="18" x2="127" y2="90" stroke="#1C1917" stroke-width="1.8" />
                </svg>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-[#FAF9F6] border-t hairline">
                Setelah tekan Enter
              </div>
            </div>
          </div>
        }

        @case ('tryout-2024-q8-mean') {
          <div class="flex flex-wrap items-start gap-4">
            <div class="w-64 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>tk</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40">
                <div class="text-[11px] text-[#1C1917]">Masukkan daftar angka dipisah ; (tidak boleh kosong)</div>
                <div class="h-5 border border-[#C9C4BC] bg-white"></div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Contoh tampilan GUI
              </div>
            </div>

            <div class="w-64 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>tk</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40">
                <div class="text-xs font-medium text-[#1C1917]">Mean 30.0</div>
                <div class="px-1.5 py-0.5 text-xs font-mono border border-[#C9C4BC] bg-white text-left">
                  10;20;30;40;50
                </div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Setelah diisi &amp; Enter ditekan
              </div>
            </div>
          </div>
        }

        @case ('uas-2024-q10-grid') {
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
            <!-- Option (a): Role row 0, Nama pengguna row 1 -->
            <div class="border border-[#C9C4BC] bg-white rounded overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E] flex justify-between">
                <span>(a) Formulir Pendaftaran</span>
                <span class="text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 grid grid-cols-3 gap-1.5 items-center bg-[#F4F2EE]/30">
                <span>Role:</span>
                <span>&#9673; Dosen</span>
                <span>&#9673; Mahasiswa</span>
                <span>Nama pengguna:</span>
                <span class="col-span-2 h-4 border border-[#C9C4BC] bg-white"></span>
                <span></span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Masuk</span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Daftar</span>
              </div>
            </div>

            <!-- Option (b): Mahasiswa left / Dosen right; Daftar left / Masuk right -->
            <div class="border border-[#C9C4BC] bg-white rounded overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E] flex justify-between">
                <span>(b) Formulir Pendaftaran</span>
                <span class="text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 grid grid-cols-3 gap-1.5 items-center bg-[#F4F2EE]/30">
                <span>Nama pengguna:</span>
                <span class="col-span-2 h-4 border border-[#C9C4BC] bg-white"></span>
                <span>Role:</span>
                <span>&#9673; Mahasiswa</span>
                <span>&#9673; Dosen</span>
                <span></span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Daftar</span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Masuk</span>
              </div>
            </div>

            <!-- Option (c): Masuk sticky W (far left of col 1), Daftar sticky E (far right of col 2) -->
            <div class="border border-[#C9C4BC] bg-white rounded overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E] flex justify-between">
                <span>(c) Formulir Pendaftaran</span>
                <span class="text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 grid grid-cols-3 gap-1.5 items-center bg-[#F4F2EE]/30">
                <span>Nama pengguna:</span>
                <span class="col-span-2 h-4 border border-[#C9C4BC] bg-white"></span>
                <span>Role:</span>
                <span>&#9673; Dosen</span>
                <span>&#9673; Mahasiswa</span>
                <span></span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Masuk</span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Daftar</span>
              </div>
            </div>

            <!-- Option (d) CORRECT: Masuk col=1 sticky=E, Daftar col=2 sticky=W -->
            <div class="border border-[#C9C4BC] bg-white rounded overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E] flex justify-between">
                <span>(d) Formulir Pendaftaran</span>
                <span class="text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-2.5 grid grid-cols-3 gap-1.5 items-center bg-[#F4F2EE]/30">
                <span>Nama pengguna:</span>
                <span class="col-span-2 h-4 border border-[#C9C4BC] bg-white"></span>
                <span>Role:</span>
                <span>&#9673; Dosen</span>
                <span>&#9673; Mahasiswa</span>
                <span></span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Masuk</span>
                <span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Daftar</span>
              </div>
            </div>
          </div>
        }

        @case ('uas-2024-q22-todo') {
          <div class="flex flex-wrap items-start gap-4">
            <div class="w-56 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>To-Do List App</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-3 space-y-2 text-center bg-[#F4F2EE]/30">
                <div class="h-5 border border-[#C9C4BC] bg-white"></div>
                <div class="text-[10px] text-[#6B655E]">Tekan &lt;ENTER&gt; untuk menambahkan To-Do</div>
              </div>
            </div>

            <div class="w-60 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center justify-between">
                <span>To-Do List App</span>
                <span class="tracking-widest text-[10px]">&#8211; &#9633; &times;</span>
              </div>
              <div class="p-3 space-y-2 text-center bg-[#F4F2EE]/30">
                <div class="h-5 border border-[#C9C4BC] bg-white"></div>
                <div class="text-[10px] text-[#6B655E]">Tekan &lt;ENTER&gt; untuk menambahkan To-Do</div>
                <div class="inline-block text-left border border-[#1C1917] bg-white px-3 py-1.5 space-y-0.5 text-[11px] text-[#1C1917]">
                  <div>&#9745; TP4 - DDP1</div>
                  <div>&#9744; Tugas 1 - Matdis</div>
                  <div>&#9745; Tugas 1 - Matdas</div>
                </div>
              </div>
            </div>
          </div>
        }

        @case ('uas-2024-q24-family') {
          <svg viewBox="0 0 440 215" class="w-full max-w-lg bg-white border hairline rounded-xs">
            <defs>
              <marker id="fam-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#6B655E" />
              </marker>
            </defs>
            <!-- Edges matching exact PDF tree: Tania -> Usep(1), Bambang(2); Usep -> Rahmat(3); Bambang -> Safira(4), Yusuf(5); Rahmat -> Huki(6), Cimi(7); Safira -> Ahmad(8) -->
            <line x1="220" y1="32" x2="120" y2="62" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="220" y1="32" x2="320" y2="62" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="120" y1="86" x2="120" y2="116" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="320" y1="86" x2="265" y2="116" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="320" y1="86" x2="375" y2="116" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="120" y1="140" x2="72" y2="174" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="120" y1="140" x2="168" y2="174" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />
            <line x1="265" y1="140" x2="265" y2="174" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arrow)" />

            <!-- Root: Tania -->
            <rect x="186" y="8" width="68" height="24" rx="2" fill="#EEF4F1" stroke="#2E5E4E" />
            <text x="220" y="24" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Tania</text>

            <!-- Gen 1: Usep (1), Bambang (2) -->
            <rect x="86" y="64" width="68" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917" />
            <text x="120" y="79" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Usep</text>
            <circle cx="74" cy="64" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="74" y="68" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">1</text>

            <rect x="282" y="64" width="76" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917" />
            <text x="320" y="79" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Bambang</text>
            <circle cx="370" cy="64" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="370" y="68" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">2</text>

            <!-- Gen 2: Rahmat (3), Safira (4), Yusuf (5) -->
            <rect x="84" y="118" width="72" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917" />
            <text x="120" y="133" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Rahmat</text>
            <circle cx="164" cy="118" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="164" y="122" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">3</text>

            <rect x="230" y="118" width="70" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917" />
            <text x="265" y="133" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Safira</text>
            <circle cx="222" cy="118" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="222" y="122" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">4</text>

            <rect x="342" y="118" width="66" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917" />
            <text x="375" y="133" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Yusuf</text>
            <circle cx="416" cy="118" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="416" y="122" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">5</text>

            <!-- Gen 3: Huki (6), Cimi (7), Ahmad (8) -->
            <rect x="42" y="176" width="60" height="22" rx="2" fill="#FFFFFF" stroke="#1C1917" />
            <text x="72" y="191" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Huki</text>
            <circle cx="32" cy="176" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="32" y="180" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">6</text>

            <rect x="138" y="176" width="60" height="22" rx="2" fill="#FFFFFF" stroke="#1C1917" />
            <text x="168" y="191" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Cimi</text>
            <circle cx="206" cy="176" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="206" y="180" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">7</text>

            <rect x="234" y="176" width="64" height="22" rx="2" fill="#FFFFFF" stroke="#1C1917" />
            <text x="266" y="191" text-anchor="middle" font-size="11" font-family="IBM Plex Mono" fill="#1C1917">Ahmad</text>
            <circle cx="306" cy="176" r="9" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.3" />
            <text x="306" y="180" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">8</text>
          </svg>
        }

        @case ('uas-2025-q7-memory') {
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
            <!-- (A): [x] -> 5 <- [y] -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(A)</div>
              <svg viewBox="0 0 200 44" class="w-full h-11">
                <defs>
                  <marker id="mem-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917" />
                  </marker>
                </defs>
                <text x="24" y="12" text-anchor="middle" font-size="10">x</text>
                <rect x="8" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <line x1="42" y1="26" x2="84" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr)" />
                <text x="100" y="30" text-anchor="middle" font-size="12" fill="#1C1917">5</text>
                <text x="174" y="12" text-anchor="middle" font-size="10">y</text>
                <rect x="158" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <line x1="158" y1="26" x2="116" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr)" />
              </svg>
            </div>

            <!-- (B): [x] -> 5 and [y] -> 18 -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(B)</div>
              <svg viewBox="0 0 200 68" class="w-full h-16">
                <text x="24" y="12" text-anchor="middle" font-size="10">x</text>
                <rect x="8" y="16" width="34" height="14" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <line x1="42" y1="23" x2="84" y2="23" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr)" />
                <text x="98" y="27" text-anchor="middle" font-size="11">5</text>

                <text x="24" y="46" text-anchor="middle" font-size="10">y</text>
                <rect x="8" y="50" width="34" height="14" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <line x1="42" y1="57" x2="84" y2="57" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr)" />
                <text x="100" y="61" text-anchor="middle" font-size="11">18</text>
              </svg>
            </div>

            <!-- (C): [y] -> [x] -> 5 -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(C)</div>
              <svg viewBox="0 0 200 44" class="w-full h-11">
                <text x="24" y="12" text-anchor="middle" font-size="10">y</text>
                <rect x="8" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <line x1="42" y1="26" x2="82" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr)" />
                <text x="102" y="12" text-anchor="middle" font-size="10">x</text>
                <rect x="86" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <line x1="120" y1="26" x2="158" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr)" />
                <text x="174" y="30" text-anchor="middle" font-size="12">5</text>
              </svg>
            </div>

            <!-- (D): [x: 5] and [y: 5] value directly inside boxes -->
            <div class="border hairline bg-white rounded p-3">
              <div class="text-[#6B655E] mb-2">(D)</div>
              <svg viewBox="0 0 200 68" class="w-full h-16">
                <text x="24" y="12" text-anchor="middle" font-size="10">x</text>
                <rect x="8" y="16" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <text x="25" y="28" text-anchor="middle" font-size="11">5</text>

                <text x="24" y="46" text-anchor="middle" font-size="10">y</text>
                <rect x="8" y="50" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5" />
                <text x="25" y="62" text-anchor="middle" font-size="11">5</text>
              </svg>
            </div>
          </div>
        }

        @case ('uas-2025-q13-sumapp') {
          <div class="flex flex-wrap items-start gap-3">
            <div class="w-52 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                <span class="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                <span class="mx-auto pr-6">tk</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40">
                <div class="text-[10px] text-[#1C1917]">Masukkan daftar angka dipisah koma:</div>
                <div class="h-5 border border-[#C9C4BC] bg-white"></div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                GUI Awal
              </div>
            </div>

            <div class="w-52 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                <span class="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                <span class="mx-auto pr-6">tk</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40">
                <div class="text-[10px] text-[#1C1917]">Masukkan daftar angka dipisah koma:</div>
                <div class="px-1.5 py-0.5 text-[11px] font-mono border border-[#3B82F6] bg-white text-left">
                  4,6,8,10,20
                </div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Saat pengisian input
              </div>
            </div>

            <div class="w-52 border border-[#C9C4BC] bg-white rounded shadow-xs overflow-hidden">
              <div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex items-center gap-1.5">
                <span class="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                <span class="w-2 h-2 rounded-full bg-[#F59E0B]"></span>
                <span class="w-2 h-2 rounded-full bg-[#22C55E]"></span>
                <span class="mx-auto pr-6">tk</span>
              </div>
              <div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40">
                <div class="text-xs font-medium text-[#1C1917]">Sum = 48</div>
                <div class="px-1.5 py-0.5 text-[11px] font-mono border border-[#3B82F6] bg-white text-left">
                  4,6,8,10,20
                </div>
              </div>
              <div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-white border-t hairline">
                Setelah tekan Enter
              </div>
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
