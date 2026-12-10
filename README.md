# ARTHFAEL.ID — Next.js (Full-stack)

Migrasi bertahap situs **ARTHFAEL.ID** (PT Arthfael Creative Media) dari versi
vanilla (HTML + `node:http` + SQLite) ke **Next.js 16 (App Router) + React 19 +
TypeScript + Tailwind CSS 4**, tetap memakai **SQLite** (`node:sqlite` bawaan Node 22+).

> Repo vanilla lama tetap utuh. Proyek ini adalah tujuan migrasi bertahap.

## Status migrasi

| Halaman | Status |
|---|---|
| **Beranda** (`/`) | ✅ Selesai — Hero, About (visi/misi), Portofolio (filter), Layanan, Solusi (carousel), Tim, Testimoni, Klien, Kontak (form → WhatsApp + API), Footer, preloader, custom cursor, GSAP/ScrollTrigger |
| Layanan | ⏳ Belum |
| Portofolio | ⏳ Belum |
| Tentang | ⏳ Belum |
| Kontak | ⏳ Belum |
| Produk (POS/HRIS/WENATA) | ⏳ Belum |
| Proyek (detail) | ⏳ Belum |
| Admin (login + CRUD + upload) | ⏳ Belum |

## Menjalankan (development)

```bash
npm install
npm run dev            # http://localhost:3000
```

> Catatan: buka lewat **http://localhost:3000** (bukan `127.0.0.1`) agar resource
> dev Next tidak diblokir. `allowedDevOrigins` sudah diatur untuk mengizinkan
> `127.0.0.1` juga.

Database dibaca dari `data/arthfael.db` (salinan dari versi lama). Bisa dioverride
lewat env `DB_PATH`.

## Build & produksi

```bash
npm run build
node .next/standalone/server.js   # setelah menyalin .next/static & public
```

## Docker

```bash
docker build -t arthfael-next .
docker run -p 8080:3000 -v arthfael_data:/app/data -v arthfael_uploads:/app/public/uploads \
  -e ADMIN_PASSWORD=rahasia arthfael-next
```

## Arsitektur

- `src/lib/db.ts` — koneksi `node:sqlite` tunggal.
- `src/lib/content.ts` — query konten publik (identik dengan server lama, termasuk
  filter testimoni & solusi).
- `src/lib/motion.ts` — mesin animasi GSAP + ScrollTrigger (fallback bila
  `prefers-reduced-motion`).
- `src/app/api/content` & `src/app/api/contact` — Route Handlers.
- `src/components/home/*` — komponen per-seksi Beranda.
- `src/app/globals.css` — CSS asli (diporting verbatim) + Tailwind.

## Prinsip yang dipertahankan

- Identitas visual: hitam, font **Inter**, aksen `#ff7425`.
- Konten tetap terlihat tanpa JS (SSR), animasi menghormati `prefers-reduced-motion`.
- Konten dapat diedit via DB/admin (di fase berikutnya).
