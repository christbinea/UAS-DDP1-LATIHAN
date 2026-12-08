import fs from 'node:fs';
import path from 'node:path';
import {
  FREE_RESOURCES,
  PHASES,
  QUIZ_QUESTIONS,
  TOPIC_RESOURCES,
} from '../src/app/data/roadmap.data';
import { UJI_PAPERS, UJI_QUESTIONS } from '../src/app/data/uji-index.data';

// Safely escape JSON for embedding inside a <script> tag
function safeJson(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Roadmap UAS DPP (Python)</title>
  <script src="https://cdn.tailwindcss.com/3.4.17"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #FAF9F6;
      --surface: #FFFFFF;
      --surface-muted: #F4F2EE;
      --border: #E5E2DC;
      --border-strong: #C9C4BC;
      --ink: #1C1917;
      --ink-muted: #6B655E;
      --ink-faint: #9C968E;
      --done: #2E5E4E;
      --done-bg: #EEF4F1;
      --wip: #8A5A19;
      --wip-bg: #F8F2E7;
    }

    * { box-sizing: border-box; }

    body {
      font-family: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      background-color: var(--bg);
      color: var(--ink);
      -webkit-font-smoothing: antialiased;
      margin: 0;
    }

    code, pre, .font-mono {
      font-family: 'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .code-block {
      background: #1C1917;
      color: #EAE7E1;
      border-radius: 4px;
      overflow-x: auto;
    }
    .kw { color: #E2B887; }
    .fn { color: #9CC2B4; }
    .str { color: #B9C99B; }
    .cm { color: #8A847C; font-style: italic; }
    .num { color: #D99B78; }

    .hairline { border-color: var(--border); }

    .row-item { transition: background-color 0.12s ease; }
    .row-item:hover { background-color: var(--surface-muted); }

    ::-webkit-scrollbar { width: 6px; height: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #D6D2CB; border-radius: 3px; }
  </style>
</head>
<body class="min-h-screen bg-[#FAF9F6] text-[#1C1917]">

  <!-- Minimal Header -->
  <header class="border-b hairline bg-[#FAF9F6]">
    <div class="max-w-4xl mx-auto px-5 py-6">
      <div class="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4">
        <div>
          <h1 class="text-xl font-semibold tracking-tight text-[#1C1917]">Roadmap UAS DPP (Python)</h1>
          <p class="text-xs text-[#6B655E] mt-1 font-mono">6 fase / 20 topik / ${UJI_QUESTIONS.length} soal uji UAS</p>
        </div>

        <nav class="flex flex-wrap items-center gap-3.5 sm:gap-5 border-b sm:border-b-0 hairline pb-2 sm:pb-0 text-xs sm:text-sm" aria-label="Navigasi tampilan">
          <button id="tab-roadmap" type="button" class="view-tab pb-1 border-b-2 border-[#1C1917] font-medium text-[#1C1917]">Roadmap</button>
          <button id="tab-mindmap" type="button" class="view-tab pb-1 border-b-2 border-transparent text-[#6B655E] hover:text-[#1C1917]">Mindmap</button>
          <button id="tab-quiz" type="button" class="view-tab pb-1 border-b-2 border-transparent text-[#6B655E] hover:text-[#1C1917]">Latihan</button>
          <button id="tab-uji" type="button" class="view-tab pb-1 border-b-2 border-transparent text-[#6B655E] hover:text-[#1C1917]">Uji</button>
          <button id="tab-resources" type="button" class="view-tab pb-1 border-b-2 border-transparent text-[#6B655E] hover:text-[#1C1917]">Sumber Gratis</button>
        </nav>
      </div>

      <div class="mt-5 pt-4 border-t hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div class="flex items-center gap-3 flex-1 max-w-xs">
          <div class="flex-1 h-1.5 bg-[#E5E2DC] overflow-hidden flex">
            <div id="bar-mastered" class="h-full bg-[#2E5E4E] transition-all duration-200" style="width: 0%"></div>
          </div>
          <span id="progress-label" class="text-xs font-mono text-[#6B655E] whitespace-nowrap">0%</span>
        </div>

        <div class="flex items-center gap-2.5">
          <input id="search-input" type="text" placeholder="Cari topik..." class="w-44 sm:w-56 px-2.5 py-1 text-xs bg-white border hairline rounded text-[#1C1917] placeholder-[#9C968E] focus:outline-none focus:border-[#1C1917]" />
          <button id="btn-reset-open" type="button" class="px-2 py-1 text-xs text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Memori / Reset</button>
        </div>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="max-w-4xl mx-auto px-5 py-8">

    <!-- VIEW 1: ROADMAP -->
    <section id="view-roadmap">
      <div id="roadmap-container" class="space-y-10"></div>
      <div id="roadmap-empty" class="hidden py-12 text-center border hairline bg-white rounded">
        <p class="text-sm text-[#6B655E]">Tidak ada topik yang cocok.</p>
        <button id="btn-clear-filters" type="button" class="mt-3 px-3 py-1.5 text-xs font-medium bg-[#1C1917] text-[#FAF9F6] rounded hover:bg-[#332E2A]">
          Reset filter
        </button>
      </div>
    </section>

    <!-- VIEW 2: MINDMAP -->
    <section id="view-mindmap" class="hidden">
      <div class="mb-6 flex items-baseline justify-between border-b hairline pb-3">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Peta Cabang Materi</h2>
        <span class="text-xs font-mono text-[#9C968E]">Klik topik untuk detail</span>
      </div>
      <div id="mindmap-branches" class="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8"></div>
    </section>

    <!-- VIEW 3: LATIHAN -->
    <section id="view-quiz" class="hidden max-w-2xl">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b hairline pb-3 mb-6">
        <div class="flex items-center gap-3">
          <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Latihan</h2>
          <select id="quiz-topic-filter" aria-label="Filter topik latihan" class="px-2 py-1 text-xs bg-white border hairline rounded text-[#1C1917] focus:outline-none focus:border-[#1C1917] max-w-[230px]"></select>
        </div>
        <div class="flex items-center gap-4 text-xs font-mono">
          <span id="quiz-score-badge" class="text-[#1C1917] font-medium">Skor 0/80</span>
          <button id="btn-quiz-shuffle" type="button" class="text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Acak</button>
          <button id="btn-quiz-restart" type="button" class="text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Ulangi</button>
        </div>
      </div>
      <div id="quiz-body"></div>
    </section>

    <!-- VIEW 4: UJI (121 SOAL UAS ASLI) -->
    <section id="view-uji" class="hidden max-w-3xl">
      <div class="flex flex-col gap-3 border-b hairline pb-4 mb-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5">
            <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Uji</h2>
            <select id="uji-paper-filter" aria-label="Filter naskah UAS" class="px-2 py-1 text-xs bg-white border hairline rounded text-[#1C1917] focus:outline-none focus:border-[#1C1917] max-w-[240px]"></select>
            <select id="uji-type-filter" aria-label="Filter tipe soal Uji" class="px-2 py-1 text-xs bg-white border hairline rounded text-[#1C1917] focus:outline-none focus:border-[#1C1917]">
              <option value="all">Semua Tipe</option>
              <option value="mcq">Pilihan Ganda</option>
              <option value="fill">Isian &amp; Tracing</option>
              <option value="essay">Esai &amp; Rubrik</option>
            </select>
            <span id="uji-topic-chip"></span>
          </div>
          <div class="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span id="uji-score-badge" class="text-[#1C1917] font-medium">Skor 0/${UJI_QUESTIONS.length}</span>
            <span id="uji-points-badge" class="text-[#6B655E]">Poin 0/0</span>
            <button id="btn-uji-shuffle" type="button" class="text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Acak</button>
            <button id="btn-uji-restart" type="button" class="text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Ulangi</button>
          </div>
        </div>
        <div id="uji-subbar" class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#6B655E]"></div>
        <div id="uji-nav-grid" class="hidden pt-2 flex flex-wrap gap-1.5 max-h-36 overflow-y-auto"></div>
      </div>
      <div id="uji-body"></div>
    </section>

    <!-- VIEW 5: FREE RESOURCES -->
    <section id="view-resources" class="hidden">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b hairline pb-3 mb-6">
        <h2 class="text-sm font-semibold uppercase tracking-wider text-[#6B655E]">Situs Belajar &amp; Latihan Gratis</h2>
        <div id="resource-filters" class="flex flex-wrap items-center gap-3 text-xs">
          <button type="button" data-res-cat="all" class="res-cat-btn font-medium text-[#1C1917] underline underline-offset-4">Semua</button>
          <button type="button" data-res-cat="theory-practice" class="res-cat-btn text-[#6B655E] hover:text-[#1C1917]">Teori + Latihan</button>
          <button type="button" data-res-cat="practice" class="res-cat-btn text-[#6B655E] hover:text-[#1C1917]">Bank Soal</button>
          <button type="button" data-res-cat="visualizer" class="res-cat-btn text-[#6B655E] hover:text-[#1C1917]">Visualisasi</button>
        </div>
      </div>
      <div id="resources-grid" class="divide-y hairline border-t border-b hairline bg-white"></div>
    </section>

  </main>

  <!-- Topic Detail Slide-Over Panel -->
  <div id="drawer-backdrop" class="hidden fixed inset-0 z-40 bg-[#1C1917]/25"></div>
  <aside id="topic-drawer" class="hidden fixed top-0 right-0 z-50 h-full w-full max-w-lg bg-[#FAF9F6] border-l hairline flex flex-col">
    <div class="px-6 py-5 border-b hairline bg-white flex items-start justify-between gap-4">
      <div>
        <div class="flex items-center gap-2 text-[11px] font-mono text-[#6B655E] mb-1">
          <span id="drawer-phase-badge"></span>
          <span>/</span>
          <span id="drawer-board-tag"></span>
        </div>
        <h2 id="drawer-title" class="text-lg font-semibold text-[#1C1917] leading-snug"></h2>
      </div>
      <button id="btn-drawer-close" type="button" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] px-2 py-1 border hairline rounded" aria-label="Tutup panel">Tutup</button>
    </div>

    <div id="drawer-content" class="flex-1 overflow-y-auto px-6 py-6 space-y-7">
      <div>
        <div class="flex items-baseline justify-between text-[11px] font-mono text-[#6B655E] mb-1.5">
          <span class="uppercase tracking-wider">Pemahaman Topik</span>
          <span id="drawer-mastery-text" class="text-[#1C1917] font-medium">0%</span>
        </div>
        <div class="w-full h-1.5 bg-[#E5E2DC] overflow-hidden">
          <div id="drawer-mastery-bar" class="h-full bg-[#2E5E4E] transition-all duration-200" style="width: 0%"></div>
        </div>
      </div>

      <div>
        <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-2">Konsep</h3>
        <p id="drawer-desc" class="text-sm text-[#1C1917] leading-relaxed"></p>
      </div>

      <div>
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">Sub-Materi</h3>
          <span id="drawer-sub-progress" class="text-xs font-mono text-[#6B655E]"></span>
        </div>
        <div id="drawer-checklist" class="divide-y hairline border hairline bg-white rounded"></div>
        <div class="mt-2.5 space-y-2">
          <button id="btn-drawer-practice" type="button" class="w-full py-2 px-3 rounded border hairline bg-white hover:border-[#1C1917] text-xs font-mono text-[#1C1917] flex items-center justify-between transition">
            <span id="drawer-practice-label">Latihan topik ini (0/4 benar)</span>
            <span>&rarr;</span>
          </button>
          <button id="btn-drawer-uji" type="button" class="hidden w-full py-2 px-3 rounded border hairline bg-white hover:border-[#1C1917] text-xs font-mono text-[#1C1917] flex items-center justify-between transition">
            <span id="drawer-uji-label">Soal UAS Asli di Uji</span>
            <span>&rarr;</span>
          </button>
        </div>
      </div>

      <div class="border-l-2 border-[#1C1917] pl-4 py-0.5">
        <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-2">Catatan &amp; Jebakan UAS</h3>
        <ul id="drawer-tips" class="space-y-1.5 text-xs sm:text-sm text-[#1C1917] list-disc pl-4 leading-relaxed"></ul>
      </div>

      <div>
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">Contoh Python</h3>
          <button id="btn-copy-code" type="button" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Salin</button>
        </div>
        <pre class="code-block p-4 text-xs leading-relaxed"><code id="drawer-code"></code></pre>
      </div>

      <div>
        <h3 class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-2">Teori &amp; Latihan Gratis</h3>
        <div id="drawer-resources" class="divide-y hairline border hairline bg-white rounded"></div>
      </div>
    </div>

    <div class="px-6 py-3.5 border-t hairline bg-white flex items-center justify-between text-xs font-mono">
      <button id="btn-prev-topic" type="button" class="text-[#1C1917] hover:underline disabled:opacity-30">&larr; Sebelumnya</button>
      <button id="btn-next-topic" type="button" class="text-[#1C1917] hover:underline disabled:opacity-30">Berikutnya &rarr;</button>
    </div>
  </aside>

  <!-- Memory Backup / Import & Safe Reset Modal -->
  <div id="reset-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/30">
    <div class="bg-white border hairline rounded max-w-md w-full p-5 space-y-4">
      <div class="flex items-start justify-between gap-3">
        <div>
          <h3 class="text-sm font-semibold text-[#1C1917]">Memori Progres &amp; Reset</h3>
          <p class="text-xs text-[#6B655E] mt-1 leading-relaxed">
            Progres Roadmap &amp; Latihan tersimpan di <code class="font-mono text-[11px] bg-[#F4F2EE] px-1 rounded">dpp_uas_roadmap_state_v1</code>, terpisah dari progres Uji.
          </p>
        </div>
        <button id="btn-reset-cancel" type="button" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917]">Tutup</button>
      </div>

      <div class="border-t hairline pt-3 space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">Backup / Pulihkan Memori (JSON)</span>
          <button id="btn-copy-backup" type="button" class="text-xs font-mono text-[#1C1917] underline underline-offset-4 hover:text-[#2E5E4E]">Salin JSON</button>
        </div>
        <textarea id="import-json-input" rows="3" placeholder="Tempel JSON dari dpp_uas_roadmap_state_v1 atau backup gabungan..." class="w-full p-2.5 text-[11px] font-mono bg-[#FAF9F6] border hairline rounded text-[#1C1917] placeholder-[#9C968E] focus:outline-none focus:border-[#1C1917]"></textarea>
        <div class="flex items-center justify-between gap-2">
          <span id="import-feedback" class="text-[11px] font-mono"></span>
          <button id="btn-import-json" type="button" class="px-3 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A]">Pulihkan</button>
        </div>
      </div>

      <div class="border-t hairline pt-3 space-y-2">
        <span class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] block">Reset Terpisah</span>
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
          <button id="btn-reset-uji" type="button" class="px-3 py-1.5 border hairline rounded text-[#1C1917] hover:border-[#1C1917]">Reset Uji Saja</button>
          <button id="btn-reset-confirm" type="button" class="px-3 py-1.5 border border-[#9B2C2C]/40 rounded text-[#9B2C2C] hover:bg-[#FDF2F2]">Reset Roadmap &amp; Latihan</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Minimal Toast -->
  <div id="toast" class="hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-3.5 py-2 rounded bg-[#1C1917] text-[#FAF9F6] text-xs font-mono"></div>

  <script>
    const PHASES = ${safeJson(PHASES)};
    const QUIZ_QUESTIONS = ${safeJson(QUIZ_QUESTIONS)};
    const FREE_RESOURCES = ${safeJson(FREE_RESOURCES)};
    const TOPIC_RESOURCES = ${safeJson(TOPIC_RESOURCES)};
    const UJI_PAPERS = ${safeJson(UJI_PAPERS)};
    const UJI_QUESTIONS = ${safeJson(UJI_QUESTIONS)};

    const ALL_TOPICS = PHASES.flatMap(p =>
      p.topics.map(t => ({ ...t, phaseNumber: p.number, phaseTitle: p.title }))
    );

    const STORAGE_KEY = 'dpp_uas_roadmap_state_v1';
    const UJI_STORAGE_KEY = 'dpp_uas_uji_state_v1';

    const state = {
      view: 'roadmap',
      search: '',
      checklist: {},
      quizAnswers: {},
      quizFilter: 'all',
      quizOrder: [],
      quizIndex: 0,
      ujiAnswers: {},
      ujiPaperFilter: 'all',
      ujiTypeFilter: 'all',
      ujiTopicFilter: 'all',
      ujiOrder: [],
      ujiIndex: 0,
      ujiNavOverride: null,
      resourceCategory: 'all',
      activeTopicId: null,
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          state.checklist = parsed.checklist || {};
          state.quizAnswers = parsed.quizAnswers || {};
        }
      } catch (e) {}
      try {
        const rawUji = localStorage.getItem(UJI_STORAGE_KEY);
        if (rawUji) {
          const parsed = JSON.parse(rawUji);
          state.ujiAnswers = parsed.answers || {};
        }
      } catch (e) {}
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          checklist: state.checklist,
          quizAnswers: state.quizAnswers,
        }));
      } catch (e) {}
    }

    function saveUjiState() {
      try {
        localStorage.setItem(UJI_STORAGE_KEY, JSON.stringify({
          answers: state.ujiAnswers,
        }));
      } catch (e) {}
    }

    function escapeHtml(str) {
      return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function formatRichText(str) {
      return escapeHtml(str)
        .replace(/\`([^\`]+)\`/g, '<code class="px-1 py-0.5 rounded bg-[#F4F2EE] text-[#1C1917] text-[0.88em] font-mono">$1</code>')
        .replace(/\\*\\*([^*]+)\\*\\*/g, '<strong class="font-semibold">$1</strong>')
        .replace(/\\n/g, '<br />');
    }

    const PY_KW = new Set(['def','class','return','if','elif','else','for','in','while','break','continue','try','except','finally','raise','with','as','import','from','lambda','and','or','not','True','False','None','pass','yield','global','del','match','case']);
    const PY_FN = new Set(['self','super','print','len','range','int','float','str','list','dict','set','tuple','open','isinstance','type','min','max','sum','round','sorted','iter','next','zip','hex','bytes']);

    function highlightPython(code) {
      const tokenRegex = /(#[^\\n]*)|([frbuFRBU]{0,2}(?:"""[\\s\\S]*?"""|'''[\\s\\S]*?'''|"(?:\\\\.|[^"\\\\\\n])*"|'(?:\\\\.|[^'\\\\\\n])*'))|\\b([A-Za-z_][A-Za-z0-9_]*)\\b|\\b(\\d+(?:\\.\\d+)?)\\b/g;
      let out = '';
      let lastIndex = 0;
      let match;
      while ((match = tokenRegex.exec(code)) !== null) {
        if (match.index > lastIndex) out += escapeHtml(code.slice(lastIndex, match.index));
        const [full, comment, strLit, ident, num] = match;
        if (comment !== undefined) out += '<span class="cm">' + escapeHtml(comment) + '</span>';
        else if (strLit !== undefined) out += '<span class="str">' + escapeHtml(strLit) + '</span>';
        else if (ident !== undefined) {
          if (PY_KW.has(ident)) out += '<span class="kw">' + escapeHtml(ident) + '</span>';
          else if (PY_FN.has(ident)) out += '<span class="fn">' + escapeHtml(ident) + '</span>';
          else out += escapeHtml(ident);
        } else if (num !== undefined) out += '<span class="num">' + escapeHtml(num) + '</span>';
        else out += escapeHtml(full);
        lastIndex = tokenRegex.lastIndex;
      }
      if (lastIndex < code.length) out += escapeHtml(code.slice(lastIndex));
      return out;
    }

    function showToast(msg) {
      const el = document.getElementById('toast');
      el.textContent = msg;
      el.classList.remove('hidden');
      clearTimeout(window._toastTimer);
      window._toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
    }

    function getSubProgress(topic) {
      let done = 0;
      topic.subtopics.forEach((_, idx) => {
        if (state.checklist[topic.id + ':' + idx]) done++;
      });
      return { done, total: topic.subtopics.length };
    }

    function getQuizProgress(topicId) {
      let correct = 0, answered = 0, total = 0;
      QUIZ_QUESTIONS.forEach((q, idx) => {
        if (q.topicId === topicId) {
          total++;
          if (state.quizAnswers[idx] !== undefined) {
            answered++;
            if (state.quizAnswers[idx] === q.answer) correct++;
          }
        }
      });
      return { correct, answered, total };
    }

    function getTopicMastery(topic) {
      const sub = getSubProgress(topic);
      const quiz = getQuizProgress(topic.id);
      const earned = sub.done + quiz.correct;
      const total = sub.total + quiz.total;
      const pct = total ? Math.round((earned / total) * 100) : 0;
      return { pct, sub, quiz, earned, total };
    }

    function updateProgressBar() {
      let totalEarned = 0, totalPossible = 0;
      ALL_TOPICS.forEach(t => {
        const m = getTopicMastery(t);
        totalEarned += m.earned;
        totalPossible += m.total;
      });
      const pct = totalPossible ? Math.round((totalEarned / totalPossible) * 100) : 0;
      document.getElementById('progress-label').textContent = pct + '%';
      document.getElementById('bar-mastered').style.width = pct + '%';
    }

    function matchesFilters(topic) {
      if (state.search.trim()) {
        const q = state.search.toLowerCase();
        const hay = (topic.title + ' ' + topic.boardLabel + ' ' + topic.desc + ' ' + topic.subtopics.join(' ')).toLowerCase();
        return hay.includes(q);
      }
      return true;
    }

    // ---- UJI EVALUATION LOGIC ----
    function normalizeFill(input, ci) {
      let s = String(input || '').trim().replace(/\\s+/g, ' ');
      s = s.replace(/\\s*([(),[\\]{}:.=<>!+\\-*/%])\\s*/g, '$1').replace(/'/g, '"');
      return ci ? s.toLowerCase() : s;
    }

    function parseSetTokens(raw, ci) {
      const t = String(raw || '').trim();
      if (!t.startsWith('{') || !t.endsWith('}')) return null;
      const inner = t.slice(1, -1).trim();
      if (!inner) return [];
      const items = [];
      let depth = 0, inQ = null, buf = '';
      for (let i = 0; i < inner.length; i++) {
        const ch = inner[i];
        if (inQ) { buf += ch; if (ch === inQ && inner[i-1] !== '\\\\') inQ = null; continue; }
        if (ch === '"' || ch === "'") { inQ = ch; buf += ch; }
        else if ('([{'.includes(ch)) { depth++; buf += ch; }
        else if (')]}'.includes(ch)) { depth--; buf += ch; }
        else if (ch === ',' && depth === 0) { items.push(normalizeFill(buf, ci)); buf = ''; }
        else buf += ch;
      }
      if (buf.trim()) items.push(normalizeFill(buf, ci));
      return items.sort();
    }

    function isBlankCorrect(blank, userInput) {
      if (!userInput || !userInput.trim()) return false;
      const ci = !!blank.caseInsensitive;
      if (blank.isSet) {
        const ut = parseSetTokens(userInput, ci);
        if (ut) {
          for (const exp of blank.answers) {
            const et = parseSetTokens(exp, ci);
            if (et && et.length === ut.length && et.every((v, i) => v === ut[i])) return true;
          }
        }
      }
      const nu = normalizeFill(userInput, ci);
      return blank.answers.some(a => normalizeFill(a, ci) === nu);
    }

    function evaluateUjiQuestion(q, rec) {
      const maxPoints = q.points;
      if (!rec) return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
      if (q.type === 'single') {
        if (rec.single === undefined) return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
        const ok = rec.single === q.answer;
        return { answered: true, isCorrect: ok, earnedPoints: ok ? maxPoints : 0, maxPoints };
      }
      if (q.type === 'multi') {
        if (!rec.checked) return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
        const sel = [...(rec.multi || [])].sort((a,b) => a - b);
        const exp = [...(q.answers || [])].sort((a,b) => a - b);
        const ok = sel.length === exp.length && sel.every((v, i) => v === exp[i]);
        return { answered: true, isCorrect: ok, earnedPoints: ok ? maxPoints : 0, maxPoints };
      }
      if (q.type === 'fill') {
        const blanks = q.blanks || [];
        if (!rec.checked || !blanks.length) return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
        const blankResults = {};
        let c = 0;
        blanks.forEach(b => {
          const ok = isBlankCorrect(b, (rec.fill || {})[b.id]);
          blankResults[b.id] = ok;
          if (ok) c++;
        });
        const ok = c === blanks.length;
        const earnedPoints = Math.round((c / blanks.length) * maxPoints * 10) / 10;
        return { answered: true, isCorrect: ok, earnedPoints, maxPoints, blankResults };
      }
      if (!rec.selfGrade) return { answered: false, isCorrect: false, earnedPoints: 0, maxPoints };
      const ok = rec.selfGrade === 'correct';
      return { answered: true, isCorrect: ok, earnedPoints: ok ? maxPoints : 0, maxPoints };
    }

    function renderUjiDiagram(diagramId) {
      const wrap = (inner) => '<div class="my-4 p-4 bg-[#FAF9F6] border hairline rounded"><div class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-3">Ilustrasi Soal</div>' + inner + '</div>';
      switch (diagramId) {
        case 'uas-2018-q6-okno':
          return wrap('<div class="max-w-[220px] border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>Judul</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-3 space-y-2.5 text-center"><div class="text-xs">Halo!</div><div class="flex gap-2 justify-center"><div class="px-4 py-1 text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6]">OK</div><div class="px-4 py-1 text-xs font-mono border border-[#C9C4BC] bg-[#FAF9F6]">NO</div></div></div></div>');
        case 'uas-2020-q13-randgui':
          return wrap('<div class="flex flex-wrap gap-4"><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>RandGUI</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-3 flex flex-col items-center gap-1.5 bg-[#F4F2EE]/40"><div class="text-xs font-mono">0</div><div class="px-2.5 py-1 text-[11px] border border-[#C9C4BC] bg-[#FFF566] text-[#1D4ED8]">Generate Random Number</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Tampilan Awal</div></div><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>RandGUI</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-3 flex flex-col items-center gap-1.5 bg-[#F4F2EE]/40"><div class="text-xs font-mono">82</div><div class="px-2.5 py-1 text-[11px] border border-[#C9C4BC] bg-[#FFF566] text-[#1D4ED8]">Generate Random Number</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Setelah tombol ditekan</div></div></div>');
        case 'uas-2020-q14-calcgui':
          return wrap('<div class="flex flex-wrap gap-4"><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>CalcGUI</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-2.5 bg-[#F4F2EE]/40"><div class="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-xs font-mono"><div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">2</div><div class="flex flex-col gap-0.5"><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">+</span><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">-</span><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">*</span><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">/</span></div><div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">2</div></div><div class="mt-1.5 text-center text-xs font-mono">Result:4</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Contoh tombol [+]</div></div><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>CalcGUI</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-2.5 bg-[#F4F2EE]/40"><div class="grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 text-xs font-mono"><div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">10</div><div class="flex flex-col gap-0.5"><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">+</span><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">-</span><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">*</span><span class="px-1.5 py-0.5 text-center border border-[#C9C4BC] bg-[#FAF9F6] text-[10px]">/</span></div><div class="px-1.5 py-0.5 border border-[#C9C4BC] bg-white">3</div></div><div class="mt-1.5 text-center text-xs font-mono">Result:3</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Contoh tombol [/]</div></div></div>');
        case 'uas-2021-q2-triangle':
          return wrap('<div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>tk</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><svg viewBox="0 0 200 100" class="w-full h-28 bg-white block"><polygon points="10,10 190,90 30,40" fill="#1C1917"/><text x="14" y="13" font-size="8" font-family="IBM Plex Mono" fill="#6B655E">(10,10)</text><text x="145" y="96" font-size="8" font-family="IBM Plex Mono" fill="#6B655E">(190,90)</text><text x="26" y="54" font-size="8" font-family="IBM Plex Mono" fill="#6B655E">(30,40)</text></svg></div>');
        case 'uas-2021-q15-signin':
          return wrap('<div class="max-w-[240px] border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>Sign In</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-3 space-y-2 text-xs"><div><div class="text-[11px] text-[#6B655E]">Email Address:</div><div class="h-6 border border-[#C9C4BC] bg-white"></div></div><div><div class="text-[11px] text-[#6B655E]">Password:</div><div class="h-6 border border-[#C9C4BC] bg-white"></div></div><div class="py-1 text-center font-mono border border-[#C9C4BC] bg-[#FAF9F6]">Login</div></div></div>');
        case 'uas-2021-q16-bakung':
          return wrap('<div class="flex flex-wrap items-center gap-3 text-[11px]"><div class="w-40 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E]">BakungLapak</div><div class="p-2.5 space-y-1.5 text-center"><div class="font-medium">Selamat datang!</div><div class="py-1 border border-[#C9C4BC] bg-[#FAF9F6] font-mono">Beli Barang</div></div></div><span class="font-mono text-[#6B655E]">&rarr;</span><div class="w-52 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#EEF4F1] border-b hairline font-mono text-[#2E5E4E]">Beli Barang</div><div class="p-2.5 space-y-1.5"><div class="text-center font-medium">Form Beli Barang</div><div class="grid grid-cols-[auto_1fr] items-center gap-1.5 text-[#6B655E]"><span>Nama Barang</span><span class="h-5 border border-[#C9C4BC] bg-white"></span><span>Jumlah</span><span class="h-5 border border-[#C9C4BC] bg-white"></span></div><div class="text-center"><span class="inline-block px-3 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] font-mono">Beli</span></div></div></div><span class="font-mono text-[#6B655E]">&rarr;</span><div class="w-36 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E]">Berhasil</div><div class="p-2.5 text-center space-y-1.5"><div>Berhasil membeli barang!</div><span class="inline-block px-3 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] font-mono">OK</span></div></div></div>');
        case 'uas-2021-q22-drawline':
          return wrap('<div class="flex flex-wrap gap-4"><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>tk</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-2.5 space-y-1.5 text-center"><div class="text-[11px]">Input titik koordinat</div><div class="h-5 border border-[#C9C4BC] bg-white"></div><div class="h-20 border hairline bg-white"></div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-[#FAF9F6] border-t hairline">Tampilan Awal</div></div><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>tk</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-2.5 space-y-1.5 text-center"><div class="text-[11px]">Input titik koordinat</div><div class="px-1.5 py-0.5 text-[11px] font-mono border border-[#C9C4BC] text-left">23,18,127,90</div><svg viewBox="0 0 200 100" class="w-full h-20 border hairline bg-white block"><line x1="23" y1="18" x2="127" y2="90" stroke="#1C1917" stroke-width="1.8"/></svg></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center bg-[#FAF9F6] border-t hairline">Setelah tekan Enter</div></div></div>');
        case 'tryout-2024-q8-mean':
          return wrap('<div class="flex flex-wrap gap-4"><div class="w-64 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>tk</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40"><div class="text-[11px]">Masukkan daftar angka dipisah ; (tidak boleh kosong)</div><div class="h-5 border border-[#C9C4BC] bg-white"></div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Contoh tampilan GUI</div></div><div class="w-64 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E] flex justify-between"><span>tk</span><span class="text-[10px]">&#8211; &#9633; &times;</span></div><div class="p-2.5 space-y-1.5 text-center bg-[#F4F2EE]/40"><div class="text-xs font-medium">Mean 30.0</div><div class="px-1.5 py-0.5 text-xs font-mono border border-[#C9C4BC] bg-white text-left">10;20;30;40;50</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Setelah diisi &amp; Enter ditekan</div></div></div>');
        case 'uas-2024-q10-grid':
          return wrap('<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]"><div class="border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E]">(a) Formulir Pendaftaran</div><div class="p-2.5 grid grid-cols-3 gap-1.5 items-center"><span>Role:</span><span>&#9673; Dosen</span><span>&#9673; Mahasiswa</span><span>Nama pengguna:</span><span class="col-span-2 h-4 border border-[#C9C4BC]"></span><span></span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Masuk</span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Daftar</span></div></div><div class="border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E]">(b) Formulir Pendaftaran</div><div class="p-2.5 grid grid-cols-3 gap-1.5 items-center"><span>Nama pengguna:</span><span class="col-span-2 h-4 border border-[#C9C4BC]"></span><span>Role:</span><span>&#9673; Mahasiswa</span><span>&#9673; Dosen</span><span></span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Daftar</span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Masuk</span></div></div><div class="border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E]">(c) Formulir Pendaftaran</div><div class="p-2.5 grid grid-cols-3 gap-1.5 items-center"><span>Nama pengguna:</span><span class="col-span-2 h-4 border border-[#C9C4BC]"></span><span>Role:</span><span>&#9673; Dosen</span><span>&#9673; Mahasiswa</span><span></span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Masuk</span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Daftar</span></div></div><div class="border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline font-mono text-[#6B655E]">(d) Formulir Pendaftaran</div><div class="p-2.5 grid grid-cols-3 gap-1.5 items-center"><span>Nama pengguna:</span><span class="col-span-2 h-4 border border-[#C9C4BC]"></span><span>Role:</span><span>&#9673; Dosen</span><span>&#9673; Mahasiswa</span><span></span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-end">Masuk</span><span class="px-2 py-0.5 border border-[#C9C4BC] bg-[#FAF9F6] justify-self-start">Daftar</span></div></div></div>');
        case 'uas-2024-q22-todo':
          return wrap('<div class="flex flex-wrap gap-4"><div class="w-56 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">To-Do List App</div><div class="p-3 space-y-2 text-center"><div class="h-5 border border-[#C9C4BC]"></div><div class="text-[10px] text-[#6B655E]">Tekan &lt;ENTER&gt; untuk menambahkan To-Do</div></div></div><div class="w-60 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2.5 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">To-Do List App</div><div class="p-3 space-y-2 text-center"><div class="h-5 border border-[#C9C4BC]"></div><div class="text-[10px] text-[#6B655E]">Tekan &lt;ENTER&gt; untuk menambahkan To-Do</div><div class="inline-block text-left border border-[#1C1917] bg-white px-3 py-1.5 text-[11px]"><div>&#9745; TP4 - DDP1</div><div>&#9744; Tugas 1 - Matdis</div><div>&#9745; Tugas 1 - Matdas</div></div></div></div></div>');
        case 'uas-2024-q24-family':
          return wrap('<svg viewBox="0 0 440 215" class="w-full max-w-lg bg-white border hairline"><defs><marker id="fam-arr-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#6B655E"/></marker></defs><line x1="220" y1="32" x2="120" y2="62" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="220" y1="32" x2="320" y2="62" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="120" y1="86" x2="120" y2="116" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="320" y1="86" x2="265" y2="116" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="320" y1="86" x2="375" y2="116" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="120" y1="140" x2="72" y2="174" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="120" y1="140" x2="168" y2="174" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><line x1="265" y1="140" x2="265" y2="174" stroke="#6B655E" stroke-width="1.3" marker-end="url(#fam-arr-s)"/><rect x="186" y="8" width="68" height="24" rx="2" fill="#EEF4F1" stroke="#2E5E4E"/><text x="220" y="24" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Tania</text><rect x="86" y="64" width="68" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917"/><text x="120" y="79" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Usep</text><circle cx="74" cy="64" r="9" fill="#FFF" stroke="#B91C1C"/><text x="74" y="68" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">1</text><rect x="282" y="64" width="76" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917"/><text x="320" y="79" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Bambang</text><circle cx="370" cy="64" r="9" fill="#FFF" stroke="#B91C1C"/><text x="370" y="68" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">2</text><rect x="84" y="118" width="72" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917"/><text x="120" y="133" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Rahmat</text><circle cx="164" cy="118" r="9" fill="#FFF" stroke="#B91C1C"/><text x="164" y="122" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">3</text><rect x="230" y="118" width="70" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917"/><text x="265" y="133" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Safira</text><circle cx="222" cy="118" r="9" fill="#FFF" stroke="#B91C1C"/><text x="222" y="122" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">4</text><rect x="342" y="118" width="66" height="22" rx="2" fill="#FAF9F6" stroke="#1C1917"/><text x="375" y="133" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Yusuf</text><circle cx="416" cy="118" r="9" fill="#FFF" stroke="#B91C1C"/><text x="416" y="122" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">5</text><rect x="42" y="176" width="60" height="22" rx="2" fill="#FFF" stroke="#1C1917"/><text x="72" y="191" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Huki</text><circle cx="32" cy="176" r="9" fill="#FFF" stroke="#B91C1C"/><text x="32" y="180" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">6</text><rect x="138" y="176" width="60" height="22" rx="2" fill="#FFF" stroke="#1C1917"/><text x="168" y="191" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Cimi</text><circle cx="206" cy="176" r="9" fill="#FFF" stroke="#B91C1C"/><text x="206" y="180" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">7</text><rect x="234" y="176" width="64" height="22" rx="2" fill="#FFF" stroke="#1C1917"/><text x="266" y="191" text-anchor="middle" font-size="11" font-family="IBM Plex Mono">Ahmad</text><circle cx="306" cy="176" r="9" fill="#FFF" stroke="#B91C1C"/><text x="306" y="180" text-anchor="middle" font-size="10" font-family="IBM Plex Mono" fill="#B91C1C">8</text></svg>');
        case 'uas-2025-q7-memory':
          return wrap('<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono"><div class="border hairline bg-white rounded p-3"><div class="text-[#6B655E] mb-2">(A)</div><svg viewBox="0 0 200 44" class="w-full h-11"><defs><marker id="mem-arr-s" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1C1917"/></marker></defs><text x="24" y="12" text-anchor="middle" font-size="10">x</text><rect x="8" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><line x1="42" y1="26" x2="84" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr-s)"/><text x="100" y="30" text-anchor="middle" font-size="12">5</text><text x="174" y="12" text-anchor="middle" font-size="10">y</text><rect x="158" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><line x1="158" y1="26" x2="116" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr-s)"/></svg></div><div class="border hairline bg-white rounded p-3"><div class="text-[#6B655E] mb-2">(B)</div><svg viewBox="0 0 200 68" class="w-full h-16"><text x="24" y="12" text-anchor="middle" font-size="10">x</text><rect x="8" y="16" width="34" height="14" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><line x1="42" y1="23" x2="84" y2="23" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr-s)"/><text x="98" y="27" text-anchor="middle" font-size="11">5</text><text x="24" y="46" text-anchor="middle" font-size="10">y</text><rect x="8" y="50" width="34" height="14" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><line x1="42" y1="57" x2="84" y2="57" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr-s)"/><text x="100" y="61" text-anchor="middle" font-size="11">18</text></svg></div><div class="border hairline bg-white rounded p-3"><div class="text-[#6B655E] mb-2">(C)</div><svg viewBox="0 0 200 44" class="w-full h-11"><text x="24" y="12" text-anchor="middle" font-size="10">y</text><rect x="8" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><line x1="42" y1="26" x2="82" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr-s)"/><text x="102" y="12" text-anchor="middle" font-size="10">x</text><rect x="86" y="18" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><line x1="120" y1="26" x2="158" y2="26" stroke="#1C1917" stroke-width="1.5" marker-end="url(#mem-arr-s)"/><text x="174" y="30" text-anchor="middle" font-size="12">5</text></svg></div><div class="border hairline bg-white rounded p-3"><div class="text-[#6B655E] mb-2">(D)</div><svg viewBox="0 0 200 68" class="w-full h-16"><text x="24" y="12" text-anchor="middle" font-size="10">x</text><rect x="8" y="16" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><text x="25" y="28" text-anchor="middle" font-size="11">5</text><text x="24" y="46" text-anchor="middle" font-size="10">y</text><rect x="8" y="50" width="34" height="16" fill="#FAF9F6" stroke="#1D4ED8" stroke-width="1.5"/><text x="25" y="62" text-anchor="middle" font-size="11">5</text></svg></div></div>');
        case 'uas-2025-q13-sumapp':
          return wrap('<div class="flex flex-wrap gap-3"><div class="w-52 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">tk</div><div class="p-2.5 space-y-1.5 text-center"><div class="text-[10px]">Masukkan daftar angka dipisah koma:</div><div class="h-5 border border-[#C9C4BC]"></div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">GUI Awal</div></div><div class="w-52 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">tk</div><div class="p-2.5 space-y-1.5 text-center"><div class="text-[10px]">Masukkan daftar angka dipisah koma:</div><div class="px-1.5 py-0.5 text-[11px] font-mono border border-[#3B82F6] text-left">4,6,8,10,20</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Saat pengisian input</div></div><div class="w-52 border border-[#C9C4BC] bg-white rounded overflow-hidden"><div class="px-2 py-1 bg-[#F4F2EE] border-b hairline text-[11px] font-mono text-[#6B655E]">tk</div><div class="p-2.5 space-y-1.5 text-center"><div class="text-xs font-medium">Sum = 48</div><div class="px-1.5 py-0.5 text-[11px] font-mono border border-[#3B82F6] text-left">4,6,8,10,20</div></div><div class="px-2 py-1 text-[10px] font-mono text-[#6B655E] text-center border-t hairline">Setelah tekan Enter</div></div></div>');
        default:
          return '';
      }
    }

    // ---- VIEWS RENDERING ----
    function renderRoadmap() {
      const container = document.getElementById('roadmap-container');
      const emptyEl = document.getElementById('roadmap-empty');
      let html = '', visibleCount = 0;
      PHASES.forEach(phase => {
        const filtered = phase.topics.filter(matchesFilters);
        if (!filtered.length) return;
        visibleCount += filtered.length;
        let pE = 0, pT = 0;
        phase.topics.forEach(t => { const m = getTopicMastery(t); pE += m.earned; pT += m.total; });
        const pPct = pT ? Math.round((pE / pT) * 100) : 0;
        html += '<div><div class="flex items-baseline justify-between mb-2.5"><div class="flex items-baseline gap-2.5"><span class="text-xs font-mono text-[#9C968E]">' + phase.number + '</span><h2 class="text-sm font-semibold text-[#1C1917]">' + escapeHtml(phase.title) + '</h2></div><span class="text-xs font-mono text-[#9C968E]">' + pPct + '%</span></div><div class="divide-y hairline border hairline bg-white rounded">' +
          filtered.map(topic => {
            const m = getTopicMastery(topic);
            return '<button type="button" data-topic-id="' + topic.id + '" class="row-item w-full text-left px-4 py-3 flex items-center justify-between gap-4"><div class="min-w-0 flex items-baseline gap-3"><span class="text-sm font-medium ' + (m.pct === 100 ? 'text-[#6B655E]' : 'text-[#1C1917]') + ' truncate">' + escapeHtml(topic.title) + '</span><span class="hidden sm:inline text-xs font-mono text-[#9C968E] truncate">' + escapeHtml(topic.boardLabel) + '</span></div><span class="text-xs font-mono ' + (m.pct === 100 ? 'text-[#2E5E4E]' : m.pct > 0 ? 'text-[#1C1917]' : 'text-[#9C968E]') + ' shrink-0">' + m.pct + '%</span></button>';
          }).join('') + '</div></div>';
      });
      container.innerHTML = html;
      emptyEl.classList.toggle('hidden', visibleCount > 0);
    }

    function renderMindmap() {
      const el = document.getElementById('mindmap-branches');
      let html = '';
      PHASES.forEach(phase => {
        const topics = phase.topics.filter(matchesFilters);
        if (!topics.length) return;
        html += '<div><div class="flex items-baseline gap-2 mb-2.5"><span class="text-xs font-mono text-[#9C968E]">' + phase.number + '</span><h3 class="text-sm font-semibold text-[#1C1917]">' + escapeHtml(phase.title) + '</h3></div><div class="border-l hairline ml-2 pl-4 space-y-1.5">' +
          topics.map(t => {
            const m = getTopicMastery(t);
            const mark = m.pct === 100 ? '[x]' : m.pct > 0 ? '[-]' : '[ ]';
            const mc = m.pct === 100 ? 'text-[#2E5E4E]' : m.pct > 0 ? 'text-[#8A5A19]' : 'text-[#9C968E]';
            return '<button type="button" data-topic-id="' + t.id + '" class="row-item w-full text-left px-2.5 py-1.5 rounded flex items-baseline justify-between gap-3"><div class="min-w-0 flex items-baseline gap-2"><span class="text-xs font-mono ' + mc + ' shrink-0">' + mark + '</span><span class="text-sm text-[#1C1917] truncate">' + escapeHtml(t.title) + '</span></div><span class="text-[11px] font-mono ' + (m.pct === 100 ? 'text-[#2E5E4E]' : 'text-[#9C968E]') + ' shrink-0">' + m.pct + '%</span></button>';
          }).join('') + '</div></div>';
      });
      el.innerHTML = html || '<p class="text-sm text-[#6B655E]">Tidak ada topik yang cocok.</p>';
    }

    function populateQuizFilter() {
      const sel = document.getElementById('quiz-topic-filter');
      if (sel.options.length > 0) return;
      let html = '<option value="all">Semua Materi (' + QUIZ_QUESTIONS.length + ' soal)</option>';
      PHASES.forEach(p => {
        const cnt = p.topics.reduce((acc, t) => acc + QUIZ_QUESTIONS.filter(q => q.topicId === t.id).length, 0);
        html += '<optgroup label="' + p.number + ' ' + escapeHtml(p.title) + ' (' + cnt + ' soal)">';
        p.topics.forEach(t => {
          const tc = QUIZ_QUESTIONS.filter(q => q.topicId === t.id).length;
          html += '<option value="' + t.id + '">' + escapeHtml(t.title) + ' (' + tc + ')</option>';
        });
        html += '</optgroup>';
      });
      sel.innerHTML = html;
    }

    function getActiveQuizIndices() {
      const base = [];
      QUIZ_QUESTIONS.forEach((q, idx) => {
        if (state.quizFilter === 'all' || q.topicId === state.quizFilter) base.push(idx);
      });
      if (state.quizOrder.length === base.length && state.quizOrder.every(i => base.includes(i))) return state.quizOrder;
      state.quizOrder = base;
      return base;
    }

    function renderQuiz() {
      populateQuizFilter();
      document.getElementById('quiz-topic-filter').value = state.quizFilter;
      const body = document.getElementById('quiz-body');
      const indices = getActiveQuizIndices();
      const total = indices.length;
      if (state.quizIndex >= total) state.quizIndex = 0;
      let score = 0;
      indices.forEach(i => { if (state.quizAnswers[i] === QUIZ_QUESTIONS[i].answer) score++; });
      document.getElementById('quiz-score-badge').textContent = 'Skor ' + score + '/' + total;

      const origIdx = indices[state.quizIndex];
      const q = QUIZ_QUESTIONS[origIdx];
      const chosen = state.quizAnswers[origIdx];
      const answered = chosen !== undefined;

      body.innerHTML =
        '<div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B655E] mb-3"><span>' + escapeHtml(q.topic) + ' / ' + escapeHtml(q.subtopic) + '</span><span>' + (state.quizIndex + 1) + ' / ' + total + '</span></div>' +
        '<pre class="bg-white border hairline rounded p-4 text-sm text-[#1C1917] whitespace-pre-wrap font-sans leading-relaxed mb-4">' + escapeHtml(q.question) + '</pre>' +
        '<div class="space-y-2">' + q.options.map((opt, idx) => {
          let cls = 'border-[#E5E2DC] bg-white hover:border-[#1C1917] text-[#1C1917]';
          if (answered) {
            if (idx === q.answer) cls = 'border-[#2E5E4E] bg-[#EEF4F1] text-[#2E5E4E] font-medium';
            else if (idx === chosen) cls = 'border-[#9B2C2C] bg-[#FDF2F2] text-[#9B2C2C]';
            else cls = 'border-[#E5E2DC] bg-[#FAF9F6] text-[#9C968E]';
          }
          return '<button type="button" data-quiz-opt="' + idx + '" data-orig-idx="' + origIdx + '" ' + (answered ? 'disabled' : '') + ' class="quiz-opt-btn w-full text-left px-3.5 py-2.5 rounded border text-sm transition flex items-baseline gap-3 ' + cls + '"><span class="font-mono text-xs shrink-0">' + String.fromCharCode(65 + idx) + '.</span><span>' + escapeHtml(opt) + '</span></button>';
        }).join('') + '</div>' +
        (answered ? '<div class="mt-3"><button type="button" data-quiz-retry="' + origIdx + '" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Coba lagi soal ini</button></div><div class="mt-4 border-l-2 border-[#1C1917] pl-4 py-1 text-xs sm:text-sm text-[#1C1917] leading-relaxed"><span class="font-mono text-xs uppercase text-[#6B655E] block mb-0.5">' + (chosen === q.answer ? 'Benar' : 'Kurang tepat') + '</span>' + formatRichText(q.explanation) + '</div>' : '') +
        '<div class="mt-6 pt-4 border-t hairline flex items-center justify-between text-xs font-mono"><button id="btn-quiz-prev" type="button" ' + (state.quizIndex === 0 ? 'disabled' : '') + ' class="text-[#1C1917] hover:underline disabled:opacity-30">&larr; Sebelumnya</button><button id="btn-quiz-next" type="button" ' + (state.quizIndex === total - 1 ? 'disabled' : '') + ' class="px-3 py-1.5 rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] disabled:opacity-30">Berikutnya &rarr;</button></div>';
    }

    function populateUjiPaperFilter() {
      const sel = document.getElementById('uji-paper-filter');
      if (sel.options.length > 0) return;
      let html = '<option value="all">Semua Naskah (' + UJI_QUESTIONS.length + ' soal)</option>';
      UJI_PAPERS.forEach(p => {
        html += '<option value="' + p.id + '">' + escapeHtml(p.shortTitle) + ' (' + p.questionCount + ' soal)</option>';
      });
      sel.innerHTML = html;
    }

    function getFilteredUjiQuestions() {
      const q = state.search.trim().toLowerCase();
      const base = UJI_QUESTIONS.filter(item => {
        if (state.ujiPaperFilter !== 'all' && item.paperId !== state.ujiPaperFilter) return false;
        if (state.ujiTopicFilter !== 'all' && item.topicId !== state.ujiTopicFilter) return false;
        if (state.ujiTypeFilter === 'mcq' && item.type !== 'single' && item.type !== 'multi') return false;
        if (state.ujiTypeFilter === 'fill' && item.type !== 'fill') return false;
        if (state.ujiTypeFilter === 'essay' && item.type !== 'essay') return false;
        if (q) {
          const hay = (item.numberLabel + ' ' + item.prompt + ' ' + (item.code || '') + ' ' + item.topicId).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      if (state.ujiOrder.length === base.length && base.length > 0 && state.ujiOrder.every(id => base.some(b => b.id === id))) {
        const map = new Map(base.map(b => [b.id, b]));
        return state.ujiOrder.map(id => map.get(id)).filter(Boolean);
      }
      return base;
    }

    function getPaperById(id) { return UJI_PAPERS.find(p => p.id === id); }
    function getTopicTitle(id) { const t = ALL_TOPICS.find(x => x.id === id); return t ? t.title : id; }
    function ujiTypeLabel(type) {
      return type === 'single' ? 'Pilihan Ganda' : type === 'multi' ? 'Multi-Pilih' : type === 'fill' ? 'Isian & Tracing' : 'Esai';
    }

    function renderUji() {
      populateUjiPaperFilter();
      document.getElementById('uji-paper-filter').value = state.ujiPaperFilter;
      document.getElementById('uji-type-filter').value = state.ujiTypeFilter;

      const topicChip = document.getElementById('uji-topic-chip');
      if (state.ujiTopicFilter !== 'all') {
        topicChip.innerHTML = '<button id="btn-clear-uji-topic" type="button" class="px-2 py-1 text-[11px] font-mono bg-[#F4F2EE] border hairline rounded text-[#1C1917] hover:border-[#1C1917]">Topik: ' + escapeHtml(getTopicTitle(state.ujiTopicFilter)) + ' &times;</button>';
      } else {
        topicChip.innerHTML = '';
      }

      const list = getFilteredUjiQuestions();
      const total = list.length;
      if (state.ujiIndex >= total) state.ujiIndex = 0;

      let answered = 0, correct = 0, earnedPts = 0, maxPts = 0;
      list.forEach(q => {
        maxPts += q.points;
        const ev = evaluateUjiQuestion(q, state.ujiAnswers[q.id]);
        if (ev.answered) answered++;
        if (ev.isCorrect) correct++;
        earnedPts += ev.earnedPoints;
      });
      earnedPts = Math.round(earnedPts * 10) / 10;
      maxPts = Math.round(maxPts * 10) / 10;

      document.getElementById('uji-score-badge').textContent = 'Skor ' + correct + '/' + total;
      document.getElementById('uji-points-badge').textContent = 'Poin ' + earnedPts + '/' + maxPts;

      const isNavOpen = state.ujiNavOverride !== null ? state.ujiNavOverride : (total > 0 && total <= 30);
      const selectedPaper = state.ujiPaperFilter === 'all' ? null : getPaperById(state.ujiPaperFilter);

      document.getElementById('uji-subbar').innerHTML =
        '<div>' + (selectedPaper ? escapeHtml(selectedPaper.title + ' (' + selectedPaper.dateLabel + ')') : '7 Naskah UAS DDP1 Python (2017–2025) &middot; Terjawab ' + answered + '/' + total) + '</div>' +
        (total > 0 ? '<button id="btn-toggle-uji-nav" type="button" class="text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">' + (isNavOpen ? 'Sembunyikan nomor' : 'Daftar nomor (' + total + ')') + '</button>' : '');

      const navGrid = document.getElementById('uji-nav-grid');
      if (isNavOpen && total > 0) {
        navGrid.classList.remove('hidden');
        navGrid.innerHTML = list.map((q, idx) => {
          const ev = evaluateUjiQuestion(q, state.ujiAnswers[q.id]);
          let cls = 'bg-white text-[#6B655E] border-[#E5E2DC] hover:border-[#1C1917]';
          if (idx === state.ujiIndex) cls = 'bg-[#1C1917] text-[#FAF9F6] border-[#1C1917]';
          else if (ev.answered && ev.isCorrect) cls = 'bg-[#EEF4F1] text-[#2E5E4E] border-[#2E5E4E]';
          else if (ev.answered && !ev.isCorrect) cls = 'bg-[#FDF2F2] text-[#9B2C2C] border-[#9B2C2C]';
          return '<button type="button" data-uji-jump="' + idx + '" title="' + escapeHtml(q.numberLabel + ' — ' + (getPaperById(q.paperId)?.shortTitle || '')) + '" class="w-7 h-7 text-[11px] font-mono rounded border transition flex items-center justify-center ' + cls + '">' + (idx + 1) + '</button>';
        }).join('');
      } else {
        navGrid.classList.add('hidden');
      }

      const body = document.getElementById('uji-body');
      if (total === 0) {
        body.innerHTML = '<div class="py-12 text-center border hairline bg-white rounded"><p class="text-sm text-[#6B655E]">Tidak ada soal Uji yang cocok dengan filter saat ini.</p><button id="btn-uji-reset-filters" type="button" class="mt-3 px-3 py-1.5 text-xs font-medium bg-[#1C1917] text-[#FAF9F6] rounded">Tampilkan semua soal Uji</button></div>';
        return;
      }

      const q = list[state.ujiIndex];
      const rec = state.ujiAnswers[q.id] || {};
      const ev = evaluateUjiQuestion(q, state.ujiAnswers[q.id]);
      const paper = getPaperById(q.paperId);

      let html = '<div class="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#6B655E] mb-3">' +
        '<div class="flex flex-wrap items-center gap-2"><span class="text-[#1C1917] font-medium">' + escapeHtml(paper ? paper.shortTitle : q.paperId) + '</span><span>/</span><span>' + escapeHtml(q.numberLabel) + '</span><span>&middot;</span><span>' + q.points + ' poin</span><span>&middot;</span><span>' + ujiTypeLabel(q.type) + '</span></div>' +
        '<span>' + (state.ujiIndex + 1) + ' / ' + total + '</span></div>';

      html += '<div class="mb-3"><button type="button" data-open-topic="' + q.topicId + '" class="text-[11px] font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Materi terkait: ' + escapeHtml(getTopicTitle(q.topicId)) + ' &rarr;</button></div>';

      html += '<div class="bg-white border hairline rounded p-4 mb-4"><div class="text-sm text-[#1C1917] leading-relaxed">' + formatRichText(q.prompt) + '</div>';
      if (q.code) {
        html += '<pre class="code-block p-3.5 mt-3.5 text-xs leading-relaxed"><code>' + highlightPython(q.code) + '</code></pre>';
      }
      if (q.referenceTable && q.referenceTable.length) {
        html += '<div class="mt-4 border hairline rounded overflow-hidden"><div class="px-3 py-1.5 bg-[#F4F2EE] border-b hairline text-[11px] font-mono uppercase tracking-wider text-[#6B655E]">Tabel Pilihan Jawaban</div><div class="divide-y hairline bg-[#FAF9F6] text-xs font-mono">' +
          q.referenceTable.map(r => '<div class="px-3 py-1.5 flex items-baseline gap-3"><span class="font-semibold text-[#1C1917] min-w-8 shrink-0">' + escapeHtml(r.label) + '</span><span class="text-[#1C1917] break-all">' + escapeHtml(r.value) + '</span></div>').join('') +
          '</div></div>';
      }
      if (q.diagramId) html += renderUjiDiagram(q.diagramId);
      html += '</div>';

      if (q.type === 'single' && q.options) {
        html += '<div class="space-y-2">' + q.options.map((opt, idx) => {
          let cls = 'border-[#E5E2DC] bg-white hover:border-[#1C1917] text-[#1C1917]';
          if (ev.answered) {
            if (idx === q.answer) cls = 'border-[#2E5E4E] bg-[#EEF4F1] text-[#2E5E4E] font-medium';
            else if (idx === rec.single) cls = 'border-[#9B2C2C] bg-[#FDF2F2] text-[#9B2C2C]';
            else cls = 'border-[#E5E2DC] bg-[#FAF9F6] text-[#9C968E]';
          }
          const optCls = opt.includes('\\n') ? 'leading-relaxed whitespace-pre-wrap font-mono text-xs' : 'leading-relaxed whitespace-pre-wrap';
          return '<button type="button" data-uji-single="' + idx + '" data-qid="' + q.id + '" ' + (ev.answered ? 'disabled' : '') + ' class="w-full text-left px-3.5 py-2.5 rounded border text-sm transition ' + cls + '"><span class="' + optCls + '">' + escapeHtml(opt) + '</span></button>';
        }).join('') + '</div>' +
        (ev.answered ? '<div class="mt-3"><button type="button" data-uji-retry="' + q.id + '" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Coba lagi soal ini</button></div>' : '');
      } else if (q.type === 'multi' && q.options) {
        const sel = rec.multi || [];
        const checked = !!rec.checked;
        html += '<div class="text-xs font-mono text-[#6B655E] mb-2">Pilih satu atau lebih jawaban yang benar, lalu klik Periksa Jawaban.</div><div class="space-y-2">' +
          q.options.map((opt, idx) => {
            const isSel = sel.includes(idx);
            const isExp = (q.answers || []).includes(idx);
            let cls = isSel ? 'border-[#1C1917] bg-[#F4F2EE]' : 'border-[#E5E2DC] bg-white hover:border-[#1C1917]';
            if (checked) {
              if (isExp) cls = 'border-[#2E5E4E] bg-[#EEF4F1] text-[#2E5E4E]';
              else if (isSel) cls = 'border-[#9B2C2C] bg-[#FDF2F2] text-[#9B2C2C]';
              else cls = 'border-[#E5E2DC] bg-[#FAF9F6] text-[#9C968E]';
            }
            const optCls = opt.includes('\\n') ? 'leading-relaxed whitespace-pre-wrap font-mono text-xs' : 'leading-relaxed whitespace-pre-wrap';
            return '<button type="button" data-uji-multi="' + idx + '" data-qid="' + q.id + '" ' + (checked ? 'disabled' : '') + ' class="w-full text-left px-3.5 py-2.5 rounded border text-sm transition flex items-start gap-3 ' + cls + '"><span class="font-mono text-xs mt-0.5 shrink-0">' + (isSel ? '[x]' : '[ ]') + '</span><span class="' + optCls + '">' + escapeHtml(opt) + '</span></button>';
          }).join('') + '</div>' +
          '<div class="mt-3 flex items-center gap-3">' +
          (!checked
            ? '<button type="button" data-uji-submit-multi="' + q.id + '" ' + (sel.length === 0 ? 'disabled' : '') + ' class="px-3.5 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] disabled:opacity-35">Periksa Jawaban</button>'
            : '<button type="button" data-uji-retry="' + q.id + '" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Coba lagi soal ini</button>') +
          '</div>';
      } else if (q.type === 'fill' && q.blanks) {
        const fillVals = rec.fill || {};
        const checked = !!rec.checked;
        html += '<div class="space-y-2.5 bg-white border hairline rounded p-4"><div class="text-xs font-mono text-[#6B655E] mb-1">Isi setiap kotak jawaban di bawah ini (spasi operator dan jenis kutip dinormalisasi otomatis).</div>' +
          q.blanks.map(b => {
            const ok = ev.blankResults ? ev.blankResults[b.id] : undefined;
            let icls = 'bg-white border-[#E5E2DC] focus:border-[#1C1917]';
            if (checked && ok === true) icls = 'bg-[#EEF4F1] border-[#2E5E4E] text-[#2E5E4E]';
            else if (checked && ok === false) icls = 'bg-[#FDF2F2] border-[#9B2C2C] text-[#9B2C2C]';
            return '<div class="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3"><label class="text-xs font-mono text-[#6B655E] sm:w-52 shrink-0">' + escapeHtml(b.label) + '</label><div class="flex-1 flex flex-col gap-1"><input type="text" data-uji-fill-qid="' + q.id + '" data-uji-fill-bid="' + b.id + '" value="' + escapeHtml(fillVals[b.id] || '') + '" placeholder="' + escapeHtml(b.placeholder || 'Ketik jawaban...') + '" ' + (checked ? 'disabled' : '') + ' class="uji-fill-input w-full px-2.5 py-1.5 text-xs font-mono rounded border focus:outline-none ' + icls + '" />' +
              (checked && ok === false ? '<div class="text-[11px] font-mono text-[#2E5E4E]">Kunci: <span class="font-medium">' + escapeHtml(b.displayAnswer) + '</span></div>' : '') +
              '</div></div>';
          }).join('') +
          '<div class="pt-2 flex flex-wrap items-center gap-3">' +
          (!checked
            ? '<button type="button" data-uji-submit-fill="' + q.id + '" class="px-3.5 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A]">Periksa Jawaban</button>'
            : '<span class="text-xs font-mono text-[#6B655E]">Skor soal ini: ' + ev.earnedPoints + ' / ' + ev.maxPoints + ' poin</span><button type="button" data-uji-retry="' + q.id + '" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Coba lagi soal ini</button>') +
          '</div></div>';
      } else if (q.type === 'essay') {
        const revealed = !!rec.revealed;
        const hasEssayProgress = revealed || !!rec.selfGrade || !!(rec.essayText && rec.essayText.length > 0);
        html += '<div class="bg-white border hairline rounded p-4 space-y-3">' +
          '<label class="block text-xs font-mono text-[#6B655E]">Catatan / Draft Kode Jawaban Anda (tersimpan otomatis)</label>' +
          '<textarea rows="6" data-uji-essay-qid="' + q.id + '" placeholder="Tulis solusi Python atau penjelasan Anda di sini..." class="uji-essay-input w-full p-3 text-xs font-mono bg-[#FAF9F6] border hairline rounded text-[#1C1917] placeholder-[#9C968E] focus:outline-none focus:border-[#1C1917]">' + escapeHtml(rec.essayText || '') + '</textarea>' +
          '<div class="flex flex-wrap items-center justify-between gap-3"><button type="button" data-uji-reveal="' + q.id + '" class="px-3.5 py-1.5 text-xs font-mono rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A]">' + (revealed ? 'Sembunyikan Kunci' : 'Tampilkan Kunci & Rubrik') + '</button>' +
          (revealed ? '<div class="flex flex-wrap items-center gap-2 text-xs font-mono"><span class="text-[#6B655E]">Penilaian mandiri:</span><button type="button" data-uji-grade="correct" data-qid="' + q.id + '" class="px-2.5 py-1 rounded border ' + (rec.selfGrade === 'correct' ? 'border-[#2E5E4E] bg-[#EEF4F1] text-[#2E5E4E]' : 'border-[#E5E2DC] text-[#6B655E]') + '">Sudah Benar / Paham</button><button type="button" data-uji-grade="review" data-qid="' + q.id + '" class="px-2.5 py-1 rounded border ' + (rec.selfGrade === 'review' ? 'border-[#9B2C2C] bg-[#FDF2F2] text-[#9B2C2C]' : 'border-[#E5E2DC] text-[#6B655E]') + '">Perlu Ulang</button></div>' : '') +
          (hasEssayProgress ? '<button type="button" data-uji-retry="' + q.id + '" class="text-xs font-mono text-[#6B655E] hover:text-[#1C1917] underline underline-offset-4">Coba lagi soal ini</button>' : '') +
          '</div>';
        if (revealed && q.modelSolution) {
          html += '<div class="pt-3 border-t hairline space-y-3"><div><div class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-1.5">Kunci / Solusi Referensi</div><pre class="code-block p-3.5 text-xs leading-relaxed"><code>' + highlightPython(q.modelSolution) + '</code></pre></div>';
          if (q.rubric && q.rubric.length) {
            html += '<div><div class="text-[11px] font-mono uppercase tracking-wider text-[#6B655E] mb-1.5">Rubrik Penilaian</div><ul class="space-y-1 text-xs text-[#1C1917] list-disc pl-4 leading-relaxed">' + q.rubric.map(r => '<li>' + formatRichText(r) + '</li>').join('') + '</ul></div>';
          }
          html += '</div>';
        }
        html += '</div>';
      }

      const showExplain = q.type === 'essay' ? !!rec.revealed : ev.answered;
      if (showExplain) {
        const heading = q.type === 'essay' ? 'Pembahasan' : (ev.isCorrect ? 'Benar (' + ev.earnedPoints + '/' + ev.maxPoints + ' poin)' : 'Kurang tepat (' + ev.earnedPoints + '/' + ev.maxPoints + ' poin)');
        html += '<div class="mt-4 border-l-2 border-[#1C1917] pl-4 py-1 text-xs sm:text-sm text-[#1C1917] leading-relaxed"><span class="font-mono text-xs uppercase text-[#6B655E] block mb-0.5">' + heading + '</span>' + formatRichText(q.explain) + '</div>';
      }

      html += '<div class="mt-6 pt-4 border-t hairline flex items-center justify-between text-xs font-mono"><button id="btn-uji-prev" type="button" ' + (state.ujiIndex === 0 ? 'disabled' : '') + ' class="text-[#1C1917] hover:underline disabled:opacity-30">&larr; Sebelumnya</button><span class="hidden sm:inline text-[11px] text-[#9C968E]">Gunakan &larr; / &rarr; untuk berpindah soal</span><button id="btn-uji-next" type="button" ' + (state.ujiIndex >= total - 1 ? 'disabled' : '') + ' class="px-3 py-1.5 rounded bg-[#1C1917] text-[#FAF9F6] hover:bg-[#332E2A] disabled:opacity-30">Berikutnya &rarr;</button></div>';
      body.innerHTML = html;
    }

    function renderResources() {
      const grid = document.getElementById('resources-grid');
      const q = state.search.trim().toLowerCase();
      const filtered = FREE_RESOURCES.filter(r => {
        if (state.resourceCategory !== 'all' && r.category !== state.resourceCategory) return false;
        if (q) {
          const hay = (r.name + ' ' + r.desc + ' ' + r.bestFor.join(' ') + ' ' + r.categoryLabel).toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
      if (!filtered.length) {
        grid.innerHTML = '<div class="py-10 text-center text-sm text-[#6B655E]">Tidak ada situs yang cocok.</div>';
        return;
      }
      grid.innerHTML = filtered.map(r => '<a href="' + r.url + '" target="_blank" rel="noopener noreferrer" class="row-item block px-4 py-4"><div class="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1"><h3 class="text-sm font-medium text-[#1C1917] underline-offset-4 hover:underline">' + escapeHtml(r.name) + ' &#8599;</h3><span class="text-[11px] font-mono text-[#6B655E] shrink-0">' + escapeHtml(r.categoryLabel) + '</span></div><p class="text-xs text-[#6B655E] mt-1 leading-relaxed">' + escapeHtml(r.desc) + '</p><div class="mt-2 text-[11px] font-mono text-[#9C968E]">' + r.bestFor.map(escapeHtml).join(' / ') + '</div></a>').join('');
    }

    function openDrawer(topicId) {
      const idx = ALL_TOPICS.findIndex(t => t.id === topicId);
      if (idx === -1) return;
      state.activeTopicId = topicId;
      const topic = ALL_TOPICS[idx];
      document.getElementById('drawer-phase-badge').textContent = topic.phaseNumber + ' ' + topic.phaseTitle;
      document.getElementById('drawer-board-tag').textContent = topic.boardLabel;
      document.getElementById('drawer-title').textContent = topic.title;
      document.getElementById('drawer-desc').innerHTML = formatRichText(topic.desc);
      const m = getTopicMastery(topic);
      document.getElementById('drawer-mastery-text').textContent = m.pct + '% (materi ' + m.sub.done + '/' + m.sub.total + ', latihan ' + m.quiz.correct + '/' + m.quiz.total + ')';
      document.getElementById('drawer-mastery-bar').style.width = m.pct + '%';
      document.getElementById('drawer-practice-label').textContent = 'Latihan topik ini (' + m.quiz.correct + '/' + m.quiz.total + ' benar)';
      const ujiCount = UJI_QUESTIONS.filter(q => q.topicId === topic.id).length;
      const ujiBtn = document.getElementById('btn-drawer-uji');
      if (ujiCount > 0) {
        ujiBtn.classList.remove('hidden');
        document.getElementById('drawer-uji-label').textContent = 'Soal UAS Asli di Uji (' + ujiCount + ' soal)';
      } else {
        ujiBtn.classList.add('hidden');
      }
      document.getElementById('drawer-sub-progress').textContent = m.sub.done + '/' + m.sub.total;
      document.getElementById('drawer-checklist').innerHTML = topic.subtopics.map((item, sIdx) => {
        const key = topic.id + ':' + sIdx;
        const checked = !!state.checklist[key];
        return '<label class="flex items-start gap-2.5 px-3 py-2.5 cursor-pointer hover:bg-[#F4F2EE]"><input type="checkbox" data-sub-key="' + key + '" ' + (checked ? 'checked' : '') + ' class="sub-checkbox mt-0.5 accent-[#1C1917]" /><span class="text-xs sm:text-sm ' + (checked ? 'line-through text-[#9C968E]' : 'text-[#1C1917]') + ' leading-snug">' + escapeHtml(item) + '</span></label>';
      }).join('');
      document.getElementById('drawer-tips').innerHTML = topic.tips.map(tip => '<li>' + formatRichText(tip) + '</li>').join('');
      document.getElementById('drawer-code').innerHTML = highlightPython(topic.code);
      document.getElementById('btn-copy-code').dataset.rawCode = topic.code;
      const resList = TOPIC_RESOURCES[topic.id] || [];
      document.getElementById('drawer-resources').innerHTML = resList.map(r => {
        if (r.links && r.links.length) {
          return '<details class="group"><summary class="row-item list-none cursor-pointer flex items-baseline justify-between gap-3 px-3 py-2.5 select-none"><span class="text-xs sm:text-sm text-[#1C1917] font-medium truncate">' + escapeHtml(r.title) + '</span><span class="text-[11px] font-mono text-[#6B655E] shrink-0">' + escapeHtml(r.type) + ' <span class="inline-block transition-transform group-open:rotate-90">&rsaquo;</span></span></summary><div class="bg-[#FAF9F6] border-t hairline divide-y hairline">' +
            r.links.map(sub => '<a href="' + sub.url + '" target="_blank" rel="noopener noreferrer" class="row-item flex items-baseline justify-between gap-3 pl-6 pr-3 py-2 text-xs text-[#1C1917]"><span class="truncate">' + escapeHtml(sub.label) + '</span><span class="font-mono text-[#6B655E] shrink-0">&#8599;</span></a>').join('') +
            '</div></details>';
        }
        return '<a href="' + r.url + '" target="_blank" rel="noopener noreferrer" class="row-item flex items-baseline justify-between gap-3 px-3 py-2.5"><span class="text-xs sm:text-sm text-[#1C1917] truncate">' + escapeHtml(r.title) + ' &#8599;</span><span class="text-[11px] font-mono text-[#9C968E] shrink-0">' + escapeHtml(r.type) + '</span></a>';
      }).join('');
      document.getElementById('btn-prev-topic').disabled = idx === 0;
      document.getElementById('btn-next-topic').disabled = idx === ALL_TOPICS.length - 1;
      document.getElementById('drawer-backdrop').classList.remove('hidden');
      document.getElementById('topic-drawer').classList.remove('hidden');
      document.getElementById('drawer-content').scrollTop = 0;
    }

    function closeDrawer() {
      state.activeTopicId = null;
      document.getElementById('drawer-backdrop').classList.add('hidden');
      document.getElementById('topic-drawer').classList.add('hidden');
    }

    function switchView(viewName) {
      state.view = viewName;
      document.getElementById('search-input').placeholder = viewName === 'uji' ? 'Cari soal uji...' : 'Cari topik...';
      ['roadmap', 'mindmap', 'quiz', 'uji', 'resources'].forEach(v => {
        document.getElementById('view-' + v).classList.toggle('hidden', v !== viewName);
        const tab = document.getElementById('tab-' + v);
        tab.className = v === viewName
          ? 'view-tab pb-1 border-b-2 border-[#1C1917] font-medium text-[#1C1917]'
          : 'view-tab pb-1 border-b-2 border-transparent text-[#6B655E] hover:text-[#1C1917]';
      });
      renderAll();
    }

    function renderAll() {
      updateProgressBar();
      if (state.view === 'roadmap') renderRoadmap();
      else if (state.view === 'mindmap') renderMindmap();
      else if (state.view === 'quiz') renderQuiz();
      else if (state.view === 'uji') renderUji();
      else if (state.view === 'resources') renderResources();
    }

    // ---- EVENT WIRING ----
    ['roadmap', 'mindmap', 'quiz', 'uji', 'resources'].forEach(v => {
      document.getElementById('tab-' + v).addEventListener('click', () => switchView(v));
    });

    document.getElementById('search-input').addEventListener('input', e => {
      state.search = e.target.value;
      if (state.view === 'uji') state.ujiIndex = 0;
      renderAll();
    });

    document.getElementById('btn-clear-filters').addEventListener('click', () => {
      state.search = '';
      document.getElementById('search-input').value = '';
      renderAll();
    });

    document.getElementById('roadmap-container').addEventListener('click', e => {
      const c = e.target.closest('[data-topic-id]');
      if (c) openDrawer(c.getAttribute('data-topic-id'));
    });

    document.getElementById('mindmap-branches').addEventListener('click', e => {
      const c = e.target.closest('[data-topic-id]');
      if (c) openDrawer(c.getAttribute('data-topic-id'));
    });

    document.getElementById('btn-drawer-close').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.activeTopicId) { closeDrawer(); return; }
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || state.activeTopicId) return;
      if (state.view === 'uji') {
        const total = getFilteredUjiQuestions().length;
        if (e.key === 'ArrowLeft' && state.ujiIndex > 0) { state.ujiIndex--; renderUji(); }
        else if (e.key === 'ArrowRight' && state.ujiIndex < total - 1) { state.ujiIndex++; renderUji(); }
      }
    });

    document.getElementById('drawer-checklist').addEventListener('change', e => {
      const cb = e.target.closest('.sub-checkbox');
      if (!cb || !state.activeTopicId) return;
      state.checklist[cb.getAttribute('data-sub-key')] = cb.checked;
      saveState();
      openDrawer(state.activeTopicId);
      renderAll();
    });

    document.getElementById('btn-prev-topic').addEventListener('click', () => {
      const i = ALL_TOPICS.findIndex(t => t.id === state.activeTopicId);
      if (i > 0) openDrawer(ALL_TOPICS[i - 1].id);
    });
    document.getElementById('btn-next-topic').addEventListener('click', () => {
      const i = ALL_TOPICS.findIndex(t => t.id === state.activeTopicId);
      if (i >= 0 && i < ALL_TOPICS.length - 1) openDrawer(ALL_TOPICS[i + 1].id);
    });
    document.getElementById('btn-copy-code').addEventListener('click', () => {
      const text = document.getElementById('btn-copy-code').dataset.rawCode || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast('Kode disalin'));
      }
    });

    document.getElementById('btn-drawer-practice').addEventListener('click', () => {
      if (!state.activeTopicId) return;
      state.quizFilter = state.activeTopicId;
      state.quizOrder = [];
      state.quizIndex = 0;
      closeDrawer();
      switchView('quiz');
    });

    document.getElementById('btn-drawer-uji').addEventListener('click', () => {
      if (!state.activeTopicId) return;
      state.ujiPaperFilter = 'all';
      state.ujiTypeFilter = 'all';
      state.ujiTopicFilter = state.activeTopicId;
      state.ujiOrder = [];
      state.ujiIndex = 0;
      closeDrawer();
      switchView('uji');
    });

    // Latihan events
    document.getElementById('quiz-topic-filter').addEventListener('change', e => {
      state.quizFilter = e.target.value; state.quizOrder = []; state.quizIndex = 0; renderQuiz();
    });
    document.getElementById('btn-quiz-shuffle').addEventListener('click', () => {
      const arr = [...getActiveQuizIndices()];
      for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
      state.quizOrder = arr; state.quizIndex = 0; renderQuiz(); showToast('Urutan soal diacak');
    });
    document.getElementById('btn-quiz-restart').addEventListener('click', () => {
      getActiveQuizIndices().forEach(i => { delete state.quizAnswers[i]; });
      saveState(); state.quizIndex = 0; updateProgressBar(); renderQuiz(); showToast('Latihan diulang');
    });
    document.getElementById('quiz-body').addEventListener('click', e => {
      const opt = e.target.closest('.quiz-opt-btn');
      if (opt) {
        state.quizAnswers[Number(opt.getAttribute('data-orig-idx'))] = Number(opt.getAttribute('data-quiz-opt'));
        saveState(); updateProgressBar(); renderQuiz(); return;
      }
      const quizRetry = e.target.closest('[data-quiz-retry]');
      if (quizRetry) {
        delete state.quizAnswers[Number(quizRetry.getAttribute('data-quiz-retry'))];
        saveState(); updateProgressBar(); renderQuiz(); return;
      }
      const total = getActiveQuizIndices().length;
      if (e.target.closest('#btn-quiz-prev') && state.quizIndex > 0) { state.quizIndex--; renderQuiz(); }
      else if (e.target.closest('#btn-quiz-next') && state.quizIndex < total - 1) { state.quizIndex++; renderQuiz(); }
    });

    // Uji events
    document.getElementById('uji-paper-filter').addEventListener('change', e => {
      state.ujiPaperFilter = e.target.value; state.ujiOrder = []; state.ujiIndex = 0; state.ujiNavOverride = null; renderUji();
    });
    document.getElementById('uji-type-filter').addEventListener('change', e => {
      state.ujiTypeFilter = e.target.value; state.ujiOrder = []; state.ujiIndex = 0; renderUji();
    });
    document.getElementById('uji-topic-chip').addEventListener('click', e => {
      if (e.target.closest('#btn-clear-uji-topic')) { state.ujiTopicFilter = 'all'; state.ujiOrder = []; state.ujiIndex = 0; renderUji(); }
    });
    document.getElementById('btn-uji-shuffle').addEventListener('click', () => {
      const arr = getFilteredUjiQuestions().map(q => q.id);
      for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
      state.ujiOrder = arr; state.ujiIndex = 0; renderUji(); showToast('Urutan soal Uji diacak');
    });
    document.getElementById('btn-uji-restart').addEventListener('click', () => {
      getFilteredUjiQuestions().forEach(q => { delete state.ujiAnswers[q.id]; });
      saveUjiState(); state.ujiIndex = 0; renderUji(); showToast('Jawaban Uji diulang');
    });
    document.getElementById('uji-subbar').addEventListener('click', e => {
      if (e.target.closest('#btn-toggle-uji-nav')) {
        const total = getFilteredUjiQuestions().length;
        const curr = state.ujiNavOverride !== null ? state.ujiNavOverride : (total > 0 && total <= 30);
        state.ujiNavOverride = !curr;
        renderUji();
      }
    });
    document.getElementById('uji-nav-grid').addEventListener('click', e => {
      const b = e.target.closest('[data-uji-jump]');
      if (b) { state.ujiIndex = Number(b.getAttribute('data-uji-jump')); renderUji(); }
    });
    document.getElementById('uji-body').addEventListener('click', e => {
      const openTopic = e.target.closest('[data-open-topic]');
      if (openTopic) { openDrawer(openTopic.getAttribute('data-open-topic')); return; }

      const resetF = e.target.closest('#btn-uji-reset-filters');
      if (resetF) {
        state.ujiPaperFilter = 'all'; state.ujiTypeFilter = 'all'; state.ujiTopicFilter = 'all'; state.search = '';
        document.getElementById('search-input').value = ''; state.ujiIndex = 0; renderUji(); return;
      }

      const singleBtn = e.target.closest('[data-uji-single]');
      if (singleBtn) {
        const qid = singleBtn.getAttribute('data-qid');
        state.ujiAnswers[qid] = { single: Number(singleBtn.getAttribute('data-uji-single')) };
        saveUjiState(); renderUji(); return;
      }

      const multiBtn = e.target.closest('[data-uji-multi]');
      if (multiBtn) {
        const qid = multiBtn.getAttribute('data-qid');
        const idx = Number(multiBtn.getAttribute('data-uji-multi'));
        const prev = state.ujiAnswers[qid] || {};
        const arr = prev.multi || [];
        const next = arr.includes(idx) ? arr.filter(v => v !== idx) : [...arr, idx];
        state.ujiAnswers[qid] = { ...prev, multi: next, checked: false };
        saveUjiState(); renderUji(); return;
      }

      const submitMulti = e.target.closest('[data-uji-submit-multi]');
      if (submitMulti) {
        const qid = submitMulti.getAttribute('data-uji-submit-multi');
        state.ujiAnswers[qid] = { ...(state.ujiAnswers[qid] || {}), checked: true };
        saveUjiState(); renderUji(); return;
      }

      const submitFill = e.target.closest('[data-uji-submit-fill]');
      if (submitFill) {
        const qid = submitFill.getAttribute('data-uji-submit-fill');
        state.ujiAnswers[qid] = { ...(state.ujiAnswers[qid] || {}), checked: true };
        saveUjiState(); renderUji(); return;
      }

      const retryBtn = e.target.closest('[data-uji-retry]');
      if (retryBtn) {
        delete state.ujiAnswers[retryBtn.getAttribute('data-uji-retry')];
        saveUjiState(); renderUji(); return;
      }

      const revealBtn = e.target.closest('[data-uji-reveal]');
      if (revealBtn) {
        const qid = revealBtn.getAttribute('data-uji-reveal');
        const prev = state.ujiAnswers[qid] || {};
        state.ujiAnswers[qid] = { ...prev, revealed: !prev.revealed };
        saveUjiState(); renderUji(); return;
      }

      const gradeBtn = e.target.closest('[data-uji-grade]');
      if (gradeBtn) {
        const qid = gradeBtn.getAttribute('data-qid');
        state.ujiAnswers[qid] = { ...(state.ujiAnswers[qid] || {}), revealed: true, selfGrade: gradeBtn.getAttribute('data-uji-grade') };
        saveUjiState(); renderUji(); return;
      }

      const total = getFilteredUjiQuestions().length;
      if (e.target.closest('#btn-uji-prev') && state.ujiIndex > 0) { state.ujiIndex--; renderUji(); }
      else if (e.target.closest('#btn-uji-next') && state.ujiIndex < total - 1) { state.ujiIndex++; renderUji(); }
    });

    document.getElementById('uji-body').addEventListener('input', e => {
      const fill = e.target.closest('.uji-fill-input');
      if (fill) {
        const qid = fill.getAttribute('data-uji-fill-qid');
        const bid = fill.getAttribute('data-uji-fill-bid');
        const prev = state.ujiAnswers[qid] || {};
        state.ujiAnswers[qid] = { ...prev, fill: { ...(prev.fill || {}), [bid]: fill.value } };
        saveUjiState(); return;
      }
      const essay = e.target.closest('.uji-essay-input');
      if (essay) {
        const qid = essay.getAttribute('data-uji-essay-qid');
        state.ujiAnswers[qid] = { ...(state.ujiAnswers[qid] || {}), essayText: essay.value };
        saveUjiState();
      }
    });

    document.getElementById('uji-body').addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.classList.contains('uji-fill-input')) {
        const qid = e.target.getAttribute('data-uji-fill-qid');
        state.ujiAnswers[qid] = { ...(state.ujiAnswers[qid] || {}), checked: true };
        saveUjiState(); renderUji();
      }
    });

    // Resources filter
    document.getElementById('resource-filters').addEventListener('click', e => {
      const btn = e.target.closest('.res-cat-btn');
      if (!btn) return;
      state.resourceCategory = btn.getAttribute('data-res-cat');
      document.querySelectorAll('#resource-filters .res-cat-btn').forEach(b => {
        b.className = b.getAttribute('data-res-cat') === state.resourceCategory
          ? 'res-cat-btn font-medium text-[#1C1917] underline underline-offset-4'
          : 'res-cat-btn text-[#6B655E] hover:text-[#1C1917]';
      });
      renderResources();
    });

    // Memory / Reset modal
    document.getElementById('btn-reset-open').addEventListener('click', () => {
      document.getElementById('import-feedback').textContent = '';
      document.getElementById('import-json-input').value = '';
      document.getElementById('reset-modal').classList.remove('hidden');
    });
    document.getElementById('btn-reset-cancel').addEventListener('click', () => {
      document.getElementById('reset-modal').classList.add('hidden');
    });
    document.getElementById('btn-copy-backup').addEventListener('click', () => {
      const json = JSON.stringify({ roadmap: { checklist: state.checklist, quizAnswers: state.quizAnswers }, uji: { answers: state.ujiAnswers } }, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(json).then(() => showToast('Backup JSON memori disalin'));
      }
    });
    document.getElementById('btn-import-json').addEventListener('click', () => {
      const raw = document.getElementById('import-json-input').value.trim();
      const fb = document.getElementById('import-feedback');
      try {
        const parsed = JSON.parse(raw);
        if ('checklist' in parsed || 'quizAnswers' in parsed) {
          state.checklist = parsed.checklist || {};
          state.quizAnswers = parsed.quizAnswers || {};
          saveState(); renderAll();
          fb.className = 'text-[11px] font-mono text-[#2E5E4E]';
          fb.textContent = 'Memori Roadmap & Latihan dipulihkan.';
          showToast('Memori dipulihkan');
        } else if ('roadmap' in parsed || 'uji' in parsed) {
          if (parsed.roadmap) {
            state.checklist = parsed.roadmap.checklist || {};
            state.quizAnswers = parsed.roadmap.quizAnswers || {};
            saveState();
          }
          if (parsed.uji) {
            state.ujiAnswers = parsed.uji.answers || {};
            saveUjiState();
          }
          renderAll();
          fb.className = 'text-[11px] font-mono text-[#2E5E4E]';
          fb.textContent = 'Semua progres dipulihkan.';
          showToast('Semua progres dipulihkan');
        } else {
          fb.className = 'text-[11px] font-mono text-[#9B2C2C]';
          fb.textContent = 'Format JSON tidak dikenali.';
        }
      } catch (err) {
        fb.className = 'text-[11px] font-mono text-[#9B2C2C]';
        fb.textContent = 'JSON tidak valid.';
      }
    });
    document.getElementById('btn-reset-uji').addEventListener('click', () => {
      state.ujiAnswers = {}; saveUjiState(); state.ujiIndex = 0;
      document.getElementById('reset-modal').classList.add('hidden');
      renderAll(); showToast('Progres Uji direset');
    });
    document.getElementById('btn-reset-confirm').addEventListener('click', () => {
      state.checklist = {}; state.quizAnswers = {}; saveState();
      document.getElementById('reset-modal').classList.add('hidden');
      if (state.activeTopicId) openDrawer(state.activeTopicId);
      renderAll(); showToast('Progres Roadmap & Latihan direset');
    });

    loadState();
    renderAll();
  </script>
</body>
</html>
`;

const outPath = path.resolve('public/uas_dpp_python_standalone.html');
fs.writeFileSync(outPath, html, 'utf8');
console.log('Generated standalone HTML:', outPath, '(' + Math.round(html.length / 1024) + ' KB)');
