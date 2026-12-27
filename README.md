# Banua Research

**Evidence for Better Regional Policy.**  
Platform kelembagaan riset independen, pengetahuan, analisis data, dan kebijakan publik yang berfokus pada Provinsi Sulawesi Tengah.

## Arsitektur Infrastruktur

- **Source Code**: GitHub (`shadiqmuntashir21-ship-it/banuariset`, branch `main`).
- **Website Publik (Proxy Domain)**: Vercel — https://banuariset-gamma.vercel.app/ (diteruskan melalui `vercel.json` ke Worker).
- **Backend & SSR Engine**: Cloudflare Workers — https://banuariset.banua-research.workers.dev/ (binding `DB`, `PUBLIC_HOST`, secret `SETUP_KEY` & `RATE_SECRET`, dan siap binding R2 `ATTACHMENTS`).
- **Database Utama**: Cloudflare D1 (`banuariset`, ID `5c366036-e2e8-40cc-a0a2-40b7cb183025`).
- **Object Storage**: Cloudflare R2 (kode siap penuh dengan pemisahan prefix `public/` & `private/`, fallback aman ke D1 sampai R2 diaktifkan di Cloudflare Dashboard Billing).
- **Tanpa Supabase & tanpa dependency npm.**

## Struktur Proyek

```
src/
  config.mjs        # Konstanta, kategori, alur editorial, matriks RBAC
  utils.mjs         # Escape HTML, canonical origin, header keamanan, CSV aman
  db.mjs            # Helper D1, settings CMS, export backup JSON aman
  security.mjs      # PBKDF2, timing-safe compare, RBAC backend, CSRF, rate limit, audit log
  storage.mjs       # Dual R2/D1 engine, validasi magic-bytes, migrasi D1 -> R2
  markdown.mjs      # Renderer Markdown XSS-safe (heading, tabel, kutipan, gambar, referensi)
  svg.mjs           # Emblem SVG, peta skematik 13 kab/kota Sulawesi Tengah, grafik batang
  styles.mjs        # Design system (Deep Navy, Heritage Gold, Deep Forest Green)
  public-pages.mjs  # Website publik + SEO/OG/JSON-LD + Pusat Data Sulteng + formulir
  admin-pages.mjs   # Sidebar CMS 13 modul + editor publikasi + workflow editorial
  index.mjs         # Entrypoint router fetch, health check, error handling
scripts/
  build.mjs         # Bundler zero-dep src/*.mjs -> worker.mjs
tests/
  worker.test.mjs   # Pengujian otomatis node:test (SQLite D1 mock + R2 mock)
schema.sql          # Skema D1 idempotent (termasuk fondasi Pusat Data Sulawesi Tengah)
wrangler.jsonc      # Konfigurasi produksi Workers, observability, D1 & R2
```

## Modul Website Publik

- `/` — Beranda institusional lengkap (Hero, Publikasi Unggulan, Publikasi Terbaru, Policy Brief, Enam Bidang Kajian, Pusat Data teaser, Profil, Tim Peneliti, Kolaborasi).
- `/tentang` — Profil, sejarah, visi, misi, nilai, pendekatan riset, struktur organisasi, tujuan strategis (dikelola dari CMS).
- `/publikasi` & `/publikasi/:slug` — 4 kategori (`Artikel`, `Opini`, `Policy Brief`, `Laporan Riset`), pencarian, filter, pagination, Markdown aman, kutipan APA, unduh PDF, bacaan terkait.
- `/bidang-kajian` & `/bidang-kajian/:slug` — 6 bidang kajian utama Sulawesi Tengah beserta sub-topik, publikasi terkait, dan peneliti relevan.
- `/peneliti` & `/peneliti/:slug` — Direktori peneliti lengkap dengan biografi, pendidikan, kepakaran, tautan profesional, dan daftar publikasi.
- `/pusat-data` & `/api/data/:slug.{csv,json}` — Peta interaktif 13 kabupaten/kota, katalog indikator resmi, grafik perbandingan, metadata sumber, dan unduhan data.
- `/kerja-sama` — 8 layanan riset + formulir pengajuan dengan lampiran privat PDF/DOCX (maks. 10 MB).
- `/kontak` & `/privasi` — Pesan masuk & kebijakan privasi.
- `/robots.txt` & `/sitemap.xml` — SEO kanonis otomatis.

## Dashboard Admin CMS (`/admin`)

13 modul terstruktur dengan sidebar, proteksi CSRF, dan RBAC backend (`Super Admin`, `Editor`, `Peneliti`, `Reviewer`):
1. Overview
2. Analitik Website
3. Manajemen Publikasi (Rich Markdown Editor + Live Preview + Alur `Draft → Review → Revisi → Persetujuan → Terbit → Arsip`)
4. Manajemen Policy Brief (wajib nomor seri & PDF sebelum terbit)
5. Manajemen Bidang Kajian
6. Manajemen Tim Peneliti
7. Manajemen Pusat Data Sulawesi Tengah
8. Manajemen Media & Dokumen (+ diagnostik R2 & tombol migrasi D1 → R2)
9. Manajemen Pengajuan Kerja Sama
10. Manajemen Pesan Masuk
11. Manajemen Profil Lembaga
12. Pengaturan Website (+ unduh Backup JSON tanpa secret)
13. Manajemen Pengguna & Hak Akses + Log Audit Keamanan

## Aktivasi Cloudflare R2 (Menunggu Otorisasi Billing Pemilik Akun)

Saat audit dilakukan, API Cloudflare mengembalikan `HTTP 403 / Code 10042: Please enable R2 through the Cloudflare Dashboard`. Untuk menyelesaikannya tanpa mengaktifkan biaya sepihak:
1. Buka Cloudflare Dashboard → **R2 Object Storage** dan selesaikan otorisasi billing/aktivasi.
2. Buat bucket privat bernama **`banuariset-files`** (tanpa akses publik `r2.dev`).
3. Tambahkan binding R2 pada Worker `banuariset` dengan nama variabel **`ATTACHMENTS`** → bucket **`banuariset-files`** (atau aktifkan blok `r2_buckets` di `wrangler.jsonc` lalu deploy).
4. Verifikasi `/health` menampilkan `"storage": "r2"` dan `"r2_bound": true`.
5. Buka `/admin/media` → klik **Migrasikan Berkas D1 → R2** untuk memindahkan berkas lama tanpa kehilangan data.

## Perintah Pengembangan & Pengujian

```bash
# Build worker.mjs dari src/*.mjs
node scripts/build.mjs

# Jalankan test suite otomatis
node --test tests/worker.test.mjs
```

## Kebijakan Data & Keamanan

- Tidak ada password, API key, atau token disimpan di Git.
- Tidak ada publikasi, peneliti, atau statistik resmi fiktif yang di-seed ke database.
- Semua query menggunakan prepared statements (anti SQL injection), HTML & Markdown di-escape (anti XSS), form admin dilindungi CSRF + Origin validation, login memakai PBKDF2 SHA-256 (100.000 iterasi) + perbandingan timing-safe + rate limiting D1.
