# Roadmap UAS DPP (Python)

Portal belajar UAS Dasar-Dasar Pemrograman 1 (Python) berisi **Roadmap** (6 fase / 20 topik), **Mindmap**, **Latihan** (80 soal), **Uji** (121 soal dari 7 naskah asli UAS 2017–2025 lengkap dengan ilustrasi soal & rubrik esai), dan **Sumber Gratis**.

---

## Opsi 1: Langsung Klik 1 File HTML (Tanpa Install / Deploy)

Tersedia versi mandiri dalam satu file HTML siap klik di:

```
public/uas_dpp_python_standalone.html
```

**Cara pakai:**
1. Unduh file `public/uas_dpp_python_standalone.html` (atau klik **Memori / Reset → Unduh HTML** di dalam aplikasi ini).
2. Klik dua kali (`double-click`) file tersebut di komputer Anda — langsung terbuka di Chrome/Edge/Firefox dengan seluruh 20 topik, 80 soal Latihan, dan 121 soal Uji.

> Jika suatu saat Anda mengubah data soal di `src/app/data/`, bangun ulang file standalone-nya dengan:
> ```bash
> npx tsx scripts/build-standalone-html.mts
> ```

---

## Memindahkan Memori Progres Lama (~51%)

Aplikasi ini tetap memakai kunci `localStorage` asli `dpp_uas_roadmap_state_v1` (terpisah dari progres Uji di `dpp_uas_uji_state_v1`).

Jika Anda sebelumnya membuka file HTML lama di browser yang sama tetapi progres tidak otomatis terbaca karena nama/lokasi file atau domain berbeda:
1. Buka file HTML lama Anda di browser → tekan `F12` (DevTools) → tab **Console** → jalankan:
   ```js
   copy(localStorage.getItem('dpp_uas_roadmap_state_v1'))
   ```
2. Buka versi baru (baik file standalone maupun versi web) → klik **Memori / Reset** di pojok kanan atas → tempel (`Ctrl+V` / `Cmd+V`) ke kotak **Backup / Pulihkan Memori (JSON)** → klik **Pulihkan**.

---

## Opsi 2: Menjalankan & Deploy Aplikasi Angular Penuh

### Menjalankan di Lokal
Prasyarat: **Node.js 20+** dan **npm**.

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

### Build & Jalankan Mode Produksi (Node SSR)
```bash
npm run build
npm run serve:ssr:app
```

Server Express SSR akan mendengarkan di port `PORT` (default `4000`, bisa diatur lewat `PORT=3000 npm run serve:ssr:app`).

### Deploy ke Layanan Cloud / Hosting
- **Google Cloud Run / Railway / Render / Fly.io (Node.js):**
  - Build command: `npm install && npm run build`
  - Start command: `npm run serve:ssr:app`
- **Hosting Statis (Netlify / Vercel / Cloudflare Pages / GitHub Pages):**
  - Jika Anda hanya butuh halaman statis paling ringan tanpa server Node, cukup unggah `public/uas_dpp_python_standalone.html` (ganti namanya menjadi `index.html`) beserta folder `public/assets/` agar tautan PDF naskah ikut aktif.

---

## Verifikasi & Pengujian

```bash
npx tsx --test src/app/utils/study-logic.test.ts
npm run lint
npm run build
```
