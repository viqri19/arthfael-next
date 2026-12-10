# ARTHFAEL.ID — Next.js (Full-stack)

Migrasi bertahap situs **ARTHFAEL.ID** (PT Arthfael Creative Media) dari versi
vanilla (HTML + `node:http` + SQLite) ke **Next.js 16 (App Router) + React 19 +
TypeScript + Tailwind CSS 4**, tetap memakai **SQLite** (`node:sqlite` bawaan Node 22+).

> Repo vanilla lama tetap utuh. Proyek ini adalah tujuan migrasi bertahap.

## Status migrasi

Semua halaman + panel admin **selesai**:

| Halaman | Route | Status |
|---|---|---|
| **Beranda** | `/` | ✅ Hero, About, Portofolio (filter), Layanan, Solusi (carousel), Tim, Testimoni, Klien, Kontak (form → WhatsApp + API), Footer, preloader, custom cursor, GSAP/ScrollTrigger |
| Layanan | `/layanan` | ✅ Hero, pilar, layanan (zig-zag dari DB), grid produk, CTA |
| Portofolio | `/portofolio` | ✅ Hero, filter grid karya dari DB, CTA, footer marquee |
| Tentang | `/tentang` | ✅ Hero, Visi & Misi, grid tim dari DB, CTA |
| Kontak | `/kontak` | ✅ Hero, info kontak, form interaktif → WhatsApp/DB, peta opsional |
| Produk | `/produk/[slug]` | ✅ POS / HRIS / WENATA — hero, fitur dari DB, CTA |
| Proyek (detail) | `/proyek?id=` | ✅ Detail by id, screenshot browser, "proyek lainnya", CTA |
| Admin | `/admin` | ✅ Login, dashboard, pengaturan, CRUD (layanan/produk/solusi/portofolio/tim/testimoni/klien), pesan, upload gambar |

**URL lama tetap berfungsi** lewat rewrites: `/layanan.html`, `/portofolio.html`,
`/tentang.html`, `/kontak.html`, `/produk-<slug>.html`, `/proyek.html?id=`,
`/admin` → `/admin.html`.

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

Aplikasi membaca database SQLite yang **sudah ada** (`data/arthfael.db`) — tidak
melakukan seed. Sediakan DB lewat volume, dan mount juga folder `uploads` agar
gambar yang diunggah admin tetap tersimpan (persisten):

```bash
docker build -t arthfael-next .
docker run -p 8080:3000 \
  -v "D:\Arthfael\arthfael-next\data:/app/data" \
  -v arthfael_uploads:/app/public/uploads \
  arthfael-next
```

> Gambar hasil upload disajikan oleh route dinamis `/uploads/[...path]` (membaca
> langsung dari `public/uploads`), sehingga file yang diunggah saat runtime tetap
> tampil meski Next standalone hanya meng-indeks `public/` saat start.

## Arsitektur

- `src/lib/db.ts` — koneksi `node:sqlite` tunggal.
- `src/lib/content.ts` — query konten publik (identik dengan server lama, termasuk
  filter testimoni & solusi).
- `src/lib/auth.ts` — sesi (HMAC cookie `sid`), `hashPassword`/`verifyPassword` (scrypt).
- `src/lib/admin.ts` — daftar kolom CRUD per tabel + setting keys yang diizinkan.
- `src/lib/motion.ts` — mesin animasi GSAP + ScrollTrigger (fallback bila
  `prefers-reduced-motion`).
- `src/app/api/content` & `src/app/api/contact` — Route Handlers publik.
- `src/app/api/admin/*` — auth, settings, upload, messages, dan CRUD generik
  (`/api/admin/[table]` & `/api/admin/[table]/[id]`).
- `src/app/uploads/[...path]/route.ts` — penyaji berkas upload runtime.
- `src/components/home/*` — komponen per-seksi Beranda.
- `src/app/globals.css` — CSS asli (diporting verbatim) + Tailwind.

## Panel Admin

- URL: `/admin` (disajikan sebagai `public/admin.html` + `assets/js/admin.js` +
  `assets/css/admin.css` — SPA vanilla asli, tersambung ke API Next).
- Login default (dari DB): `admin` / (password seed awal DB). Ganti lewat tab
  **Keamanan** di Pengaturan.
- Semua gambar pada form admin menampilkan **petunjuk ukuran** (rasio & dimensi).

## Prinsip yang dipertahankan

- Identitas visual: hitam, font **Inter**, aksen `#ff7425`.
- Konten tetap terlihat tanpa JS (SSR), animasi menghormati `prefers-reduced-motion`.
- Konten dapat diedit via DB/admin (panel `/admin`).
