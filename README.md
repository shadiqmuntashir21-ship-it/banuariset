# Banua Research

Website institusional dan portal publikasi Sulawesi Tengah. MVP menggunakan Cloudflare Workers (server-rendered HTML), D1, dan Vercel external rewrite. Tidak menggunakan Supabase. Tidak ada dependency npm.

## Infrastruktur
- Worker: banuariset — https://banuariset.banua-research.workers.dev/
- D1: banuariset — APAC. Binding Worker: DB.
- Vercel: https://banuariset-gamma.vercel.app/ meneruskan permintaan ke Worker; konfigurasi di vercel.json.
- Sumber web: worker.mjs; database: schema.sql (idempotent).

Deploy melalui API Cloudflare dengan module worker.mjs, compatibility_date 2026-12-26, D1 binding DB, secret SETUP_KEY dan RATE_SECRET, serta plain text PUBLIC_HOST (daftar hostname proxy dipisahkan koma). Jangan menyimpan secret di Git. Setup admin di /admin: setelah admin pertama dibuat kode setup tidak dapat dipakai kembali. Password disimpan dengan PBKDF2 dan salt. Sesi 8 jam.

## Fase 1 (MVP)
Halaman beranda, profil, publikasi (filter, pencarian, pagination, detail), bidang, peneliti, kerja sama, kontak, privasi sementara, admin tunggal, draft/terbit, PDF, status pengajuan. Konten asli belum ditambahkan agar tidak menerbitkan riset rekaan. Dokumen disimpan privat sebagai chunk di D1 sementara R2 belum aktif. Jangan gunakan untuk volume dokumen besar sebelum migrasi R2 dan uji beban.

## Sebelum peluncuran resmi
- Logo/foto resmi berizin, kontak, kebijakan privasi/retensi, naskah publikasi dan profil peneliti disetujui.
- Aktifkan R2 dan migrasikan dokumen, verifikasi upload/unduh sampai 10 MB.
- Implementasi multi-user RBAC, revisi publikasi terbit, metadata lengkap, relasi banyak bidang, rich-text editor, audit dan review formal, notifikasi, backup dan pemulihan, staging terpisah, monitoring dan tes end-to-end.
- Deployment Worker masih melalui API, commit GitHub tidak otomatis memperbarui Worker; konfigurasi CI setelah kredensial deploy disiapkan.
