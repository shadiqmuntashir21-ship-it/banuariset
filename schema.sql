-- Banua Research — Idempotent Cloudflare D1 Schema (Fase 2 Production)
-- Zero fictional publications, researchers, or official statistics.

-- 1. Bidang Kajian (6 bidang utama Sulawesi Tengah)
CREATE TABLE IF NOT EXISTS fields (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  tagline TEXT,
  overview TEXT,
  focus_areas TEXT,
  display_order INTEGER DEFAULT 0,
  updated_at TEXT
);

-- 2. Tim Peneliti
CREATE TABLE IF NOT EXISTS researchers (
  slug TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  bio TEXT NOT NULL,
  expertise TEXT NOT NULL,
  title TEXT,
  photo TEXT,
  education TEXT,
  field_slug TEXT,
  email TEXT,
  orcid TEXT,
  scholar_url TEXT,
  linkedin_url TEXT,
  display_order INTEGER DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  updated_at TEXT
);

-- 3. Pengguna & RBAC (Multi-user)
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK(role IN ('super_admin','editor','researcher','reviewer')),
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  last_login_at TEXT
);

-- 4. Publikasi & Alur Editorial (Draft -> Review -> Revisi -> Persetujuan -> Terbit -> Arsip)
CREATE TABLE IF NOT EXISTS publications (
  slug TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  subtitle TEXT,
  kind TEXT NOT NULL CHECK(kind IN ('Artikel','Opini','Policy Brief','Laporan Riset')),
  summary TEXT NOT NULL,
  body TEXT NOT NULL,
  references_text TEXT,
  author TEXT NOT NULL,
  author_slug TEXT,
  co_authors TEXT,
  field TEXT NOT NULL REFERENCES fields(slug),
  number TEXT UNIQUE,
  cover TEXT,
  cover_media_id TEXT,
  pdf TEXT,
  pdf_media_id TEXT,
  tags TEXT,
  featured INTEGER DEFAULT 0,
  reading_time INTEGER,
  seo_title TEXT,
  seo_description TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft','review','revision','approved','published','archived')),
  review_notes TEXT,
  reviewed_by TEXT,
  created_by TEXT,
  updated_by TEXT,
  published_at TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT
);

-- 5. Riwayat Alur Editorial Publikasi
CREATE TABLE IF NOT EXISTS publication_revisions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  publication_slug TEXT NOT NULL,
  action TEXT NOT NULL,
  from_status TEXT,
  to_status TEXT,
  note TEXT,
  actor_id TEXT,
  actor_name TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 6. Registri Media & Dokumen (Dual R2 + D1 Fallback)
CREATE TABLE IF NOT EXISTS media (
  id TEXT PRIMARY KEY,
  storage_key TEXT NOT NULL,
  filename TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  visibility TEXT NOT NULL CHECK(visibility IN ('public','private')),
  category TEXT NOT NULL,
  storage_backend TEXT NOT NULL CHECK(storage_backend IN ('r2','d1')),
  alt_text TEXT,
  uploaded_by TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 7. Pengajuan Kerja Sama & Pesan Masuk
CREATE TABLE IF NOT EXISTS inquiries (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL DEFAULT 'cooperation',
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  institution TEXT,
  service TEXT,
  topic TEXT NOT NULL,
  message TEXT NOT NULL,
  file_name TEXT,
  status TEXT NOT NULL DEFAULT 'Baru',
  admin_notes TEXT,
  handled_by TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT
);

-- 8. Penyimpanan Chunk D1 (Legacy & Fallback sebelum R2 aktif)
CREATE TABLE IF NOT EXISTS attachments (
  id TEXT NOT NULL,
  chunk INTEGER NOT NULL,
  data TEXT NOT NULL,
  PRIMARY KEY(id, chunk)
);

-- 9. Analitik Event Publikasi
CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  publication TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 10. Tabel Legacy Admin (dipertahankan untuk kompatibilitas migrasi)
CREATE TABLE IF NOT EXISTS admin (
  id INTEGER PRIMARY KEY CHECK(id=1),
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL
);

-- 11. Sesi Admin (dengan dukungan user_id & CSRF token)
CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  expires INTEGER NOT NULL,
  user_id TEXT,
  csrf_token TEXT,
  created_at TEXT
);

-- 12. Pembatasan Laju Permintaan (Rate Limiting)
CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  expires INTEGER NOT NULL
);

-- 13. Pengaturan Website & Profil Lembaga (CMS)
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_by TEXT
);

-- 14. Log Audit Keamanan & Editorial
CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_id TEXT,
  actor_name TEXT,
  action TEXT NOT NULL,
  target TEXT,
  detail TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- 15. Fondasi Pusat Data Sulawesi Tengah
CREATE TABLE IF NOT EXISTS regions (
  code TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  kind TEXT NOT NULL CHECK(kind IN ('provinsi','kabupaten','kota')),
  capital TEXT,
  area_km2 REAL,
  svg_x INTEGER,
  svg_y INTEGER
);

CREATE TABLE IF NOT EXISTS data_indicators (
  slug TEXT PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  unit TEXT NOT NULL,
  source_agency TEXT NOT NULL,
  source_url TEXT,
  methodology TEXT,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS data_points (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  indicator_slug TEXT NOT NULL REFERENCES data_indicators(slug) ON DELETE CASCADE,
  region_code TEXT NOT NULL REFERENCES regions(code),
  period TEXT NOT NULL,
  value REAL NOT NULL,
  notes TEXT,
  source_note TEXT,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(indicator_slug, region_code, period)
);

-- Indeks Performa
CREATE INDEX IF NOT EXISTS pub_status ON publications(status, published_at DESC);
CREATE INDEX IF NOT EXISTS pub_field ON publications(field, status);
CREATE INDEX IF NOT EXISTS pub_rev_slug ON publication_revisions(publication_slug, created_at DESC);
CREATE INDEX IF NOT EXISTS events_kind_time ON events(kind, created_at);
CREATE INDEX IF NOT EXISTS events_pub ON events(publication);
CREATE INDEX IF NOT EXISTS media_vis_cat ON media(visibility, category);
CREATE INDEX IF NOT EXISTS inquiries_kind_time ON inquiries(kind, created_at DESC);
CREATE INDEX IF NOT EXISTS audit_time ON audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS dp_ind_period ON data_points(indicator_slug, period DESC);
CREATE INDEX IF NOT EXISTS dp_region ON data_points(region_code);

-- Seed Enam Bidang Kajian Resmi Banua Research
INSERT OR IGNORE INTO fields (slug, name, description, tagline, overview, focus_areas, display_order) VALUES
('kebijakan-publik','Kebijakan Publik dan Pemerintahan','Tata kelola, kelembagaan, dan kualitas pelayanan publik daerah.','Memperkuat kapasitas institusi dan kualitas layanan publik daerah.','Bidang ini menelaah desain regulasi, efektivitas birokrasi, tata kelola pemerintahan daerah dan desa, reformasi layanan publik, serta transparansi dan akuntabilitas dalam perumusan kebijakan di Sulawesi Tengah.','Reformasi birokrasi daerah\nEvaluasi regulasi dan perda\nTata kelola pemerintahan desa\nDigitalisasi layanan publik\nPartisipasi publik dan akuntabilitas',1),
('ekonomi','Ekonomi dan Keuangan Daerah','Pertumbuhan inklusif, fiskal daerah, dan transformasi ekonomi.','Menganalisis dinamika fiskal, investasi, dan daya saing ekonomi regional.','Bidang ini mengkaji struktur ekonomi Sulawesi Tengah, pengelolaan APBD, transfer ke daerah, optimalisasi pendapatan asli daerah (PAD), perkembangan UMKM, ketenagakerjaan, serta transformasi ekonomi pascahilirisasi.','Analisis APBD dan kapasitas fiskal\nPertumbuhan ekonomi inklusif\nPengembangan UMKM dan ekonomi lokal\nPasar tenaga kerja dan produktivitas\nPerdagangan dan daya saing daerah',2),
('pangan','Pangan dan Pertanian','Ketahanan pangan, agrikultur, dan rantai pasok regional.','Menjaga ketersediaan pangan dan nilai tambah sektor pertanian daerah.','Bidang ini berfokus pada analisis produksi pangan strategis, komoditas unggulan Sulawesi Tengah (kakao, kelapa, cengkeh, padi, hortikultura), perikanan, kesejahteraan petani dan nelayan, serta ketahanan rantai pasok regional.','Ketahanan dan stabilitas harga pangan\nHilirisasi komoditas pertanian dan perkebunan\nPerikanan dan ekonomi pesisir\nAdaptasi iklim sektor agrikultur\nKelembagaan petani dan akses pasar',3),
('pertambangan','Pertambangan dan Lingkungan','Sumber daya alam, keberlanjutan, dan lingkungan hidup.','Menyeimbangkan nilai ekonomi sumber daya alam dengan kelestarian lingkungan.','Bidang ini mengkaji tata kelola sektor pertambangan dan hilirisasi mineral di Sulawesi Tengah, dampak ekonomi-ekologis, transisi energi, perlindungan keanekaragaman hayati, serta mitigasi risiko bencana dan perubahan iklim.','Tata kelola dan dampak hilirisasi mineral\nPengelolaan lingkungan dan kualitas air/udara\nTransisi energi dan dekarbonisasi\nDeforestasi dan konservasi wilayah\nMitigasi risiko bencana ekologis',4),
('sosial','Pembangunan Sosial','Pendidikan, kesehatan, kesejahteraan, dan kesetaraan.','Mendorong peningkatan kualitas hidup dan modal manusia Sulawesi Tengah.','Bidang ini meneliti determinan kemiskinan dan ketimpangan, mutu layanan pendidikan dan kesehatan, stunting, perlindungan sosial, kesetaraan gender, pemberdayaan masyarakat adat, dan resiliensi sosial masyarakat.','Penanggulangan kemiskinan dan ketimpangan\nAkses dan mutu pendidikan daerah\nKesehatan masyarakat dan penanganan stunting\nPerlindungan sosial dan kelompok rentan\nModal sosial dan dinamika demografi',5),
('infrastruktur','Infrastruktur dan Wilayah','Konektivitas, tata ruang, dan pembangunan wilayah.','Membangun konektivitas dan tata ruang wilayah yang tangguh dan merata.','Bidang ini menganalisis pemerataan infrastruktur dasar, konektivitas darat-laut-udara di Sulawesi Tengah, perencanaan tata ruang berbasis risiko bencana, infrastruktur air bersih dan sanitasi, serta pembangunan kawasan strategis.','Konektivitas transportasi antarwilayah\nTata ruang berbasis mitigasi bencana\nInfrastruktur dasar (air, energi, sanitasi)\nKesenjangan pembangunan desa-kota\nAkselerasi infrastruktur digital daerah',6);

-- Seed Wilayah Resmi Provinsi Sulawesi Tengah (Kode Kemendagri 72)
-- 1 Provinsi + 12 Kabupaten + 1 Kota (total 13 kab/kota)
INSERT OR IGNORE INTO regions (code, name, kind, capital, area_km2, svg_x, svg_y) VALUES
('7200','Provinsi Sulawesi Tengah','provinsi','Palu',61841.29,340,210),
('7201','Kabupaten Banggai Kepulauan','kabupaten','Salakan',2488.79,615,245),
('7202','Kabupaten Banggai','kabupaten','Luwuk',9672.70,565,165),
('7203','Kabupaten Morowali','kabupaten','Bungku',3037.04,465,315),
('7204','Kabupaten Poso','kabupaten','Poso',7112.25,355,225),
('7205','Kabupaten Donggala','kabupaten','Banawa',4275.08,165,160),
('7206','Kabupaten Tolitoli','kabupaten','Tolitoli',4079.77,210,70),
('7207','Kabupaten Buol','kabupaten','Buol',4043.57,330,62),
('7208','Kabupaten Parigi Moutong','kabupaten','Parigi',5089.91,275,140),
('7209','Kabupaten Tojo Una-Una','kabupaten','Ampana',5721.15,455,175),
('7210','Kabupaten Sigi','kabupaten','Sigi Biromaru',5196.02,195,248),
('7211','Kabupaten Banggai Laut','kabupaten','Banggai',725.67,650,295),
('7212','Kabupaten Morowali Utara','kabupaten','Kolonodale',10004.28,425,255),
('7271','Kota Palu','kota','Palu',395.06,198,195);

-- Migrasi admin tunggal legacy ke tabel users
INSERT OR IGNORE INTO users (id, username, email, name, role, salt, password_hash, active)
SELECT 'legacy-admin', 'admin', 'admin@banuaresearch.id', 'Super Admin', 'super_admin', salt, password_hash, 1
FROM admin WHERE id = 1;

-- Seed Pengaturan Default & Profil Kelembagaan Banua Research
INSERT OR IGNORE INTO site_settings (key, value) VALUES
('org_name','BANUA RESEARCH'),
('org_tagline','Evidence for Better Regional Policy'),
('org_description','Lembaga riset independen, analisis data, dan kebijakan publik yang berfokus pada pembangunan berbasis bukti di Sulawesi Tengah.'),
('about_profile','Banua Research adalah lembaga riset independen dan platform pengetahuan kebijakan publik yang berorientasi pada penyediaan bukti empiris, analisis objektif, serta rekomendasi strategis bagi pembangunan daerah, khususnya di Provinsi Sulawesi Tengah. Kami menjembatani dunia akademik, pembuat kebijakan, masyarakat sipil, dan pemangku kepentingan daerah melalui riset yang terukur, transparan, dan relevan dengan konteks lokal.'),
('about_history','Berawal dari kebutuhan akan ruang pengetahuan regional yang independen dan sistematis di Sulawesi Tengah, Banua Research dibentuk untuk menghimpun peneliti, analis kebijakan, dan praktisi data guna menjawab tantangan pembangunan daerah secara berbasis bukti. Melalui publikasi berkala, Policy Brief, dan kemitraan riset lintas sektor, lembaga ini terus memperkuat ekosistem pengambilan keputusan publik di tingkat provinsi maupun kabupaten/kota.'),
('about_vision','Menjadi lembaga riset dan pusat pengetahuan kebijakan publik terkemuka di Sulawesi Tengah yang kredibel, independen, dan berdampak nyata bagi pembangunan daerah yang inklusif dan berkelanjutan.'),
('about_mission','Menghasilkan kajian dan publikasi ilmiah berbasis bukti yang relevan dengan prioritas pembangunan daerah.\nMenyusun Policy Brief dan rekomendasi kebijakan yang aplikatif bagi pengambil keputusan.\nMengembangkan pusat data dan informasi regional Sulawesi Tengah yang terbuka, akurat, dan mudah diakses.\nMembangun kolaborasi riset yang produktif bersama pemerintah daerah, perguruan tinggi, komunitas, dan mitra pembangunan.\nMemperkuat literasi kebijakan publik dan partisipasi masyarakat berbasis pengetahuan.'),
('about_values','Independensi — Menjaga objektivitas analisis tanpa dipengaruhi kepentingan partisan.\nIntegritas Bukti — Mengutamakan validitas data, keterbukaan metodologi, dan verifikasi sumber resmi.\nRelevansi Kontekstual — Memahami dinamika sosial, ekonomi, ekologis, dan kelembagaan khas Sulawesi Tengah.\nTransparansi — Menyampaikan batasan data, asumsi, dan potensi perbedaan pandangan secara jujur.\nKolaborasi — Bekerja lintas disiplin untuk menghasilkan rekomendasi kebijakan yang dapat dijalankan.'),
('about_methodology','Setiap publikasi dan proyek riset Banua Research menerapkan standar ketelitian akademik dan relevansi praktis:\n1. Perumusan masalah kebijakan yang spesifik berdasarkan kondisi faktual Sulawesi Tengah.\n2. Pengumpulan dan triangulasi data primer maupun sekunder dari sumber resmi dan terverifikasi.\n3. Analisis kuantitatif, kualitatif, dan spasial yang terdokumentasi serta dapat diaudit.\n4. Penelaahan sejawat (peer review) internal melalui alur editorial berjenjang sebelum publikasi.\n5. Diseminasi ringkas, jelas, dan berorientasi solusi melalui Policy Brief, artikel, dan laporan riset.'),
('about_structure','Struktur organisasi Banua Research dirancang ramping, profesional, dan akuntabel:\nDewan Pengarah & Penasihat Ilmiah — Memberikan arahan strategis, etika riset, dan penjagaan independensi lembaga.\nDirektur Eksekutif — Memimpin operasional kelembagaan, kemitraan strategis, dan kualitas program riset.\nDivisi Riset & Analisis Kebijakan — Mengoordinasikan enam bidang kajian utama dan tim peneliti.\nDivisi Data & Informasi Regional — Mengelola pengembangan Pusat Data Sulawesi Tengah, metodologi statistik, dan visualisasi.\nDivisi Editorial & Publikasi — Mengelola alur review, penyuntingan, serta penerbitan artikel, opini, Policy Brief, dan laporan riset.\nDivisi Kemitraan & Operasional — Mengelola kerja sama lembaga, komunikasi publik, administrasi, dan tata kelola internal.'),
('about_goals','Memperluas basis bukti kebijakan pada enam bidang kajian prioritas Sulawesi Tengah.\nMenerbitkan Policy Brief secara berkala sebagai referensi pengambil keputusan daerah.\nMembangun repositori Pusat Data Sulawesi Tengah yang terstruktur dan terverifikasi lintas kabupaten/kota.\nMemperkuat kapasitas peneliti lokal dan jejaring kolaborasi riset regional maupun nasional.\nMenjadikan Banua Research mitra rujukan tepercaya dalam evaluasi program dan perencanaan pembangunan daerah.'),
('contact_email','kontak@banuaresearch.id'),
('contact_address','Kota Palu, Sulawesi Tengah, Indonesia'),
('contact_hours','Senin – Jumat, 08.30 – 16.30 WITA'),
('social_linkedin',''),
('social_instagram',''),
('social_x',''),
('seo_default_desc','Banua Research — Lembaga riset independen, analisis data, dan kebijakan publik Sulawesi Tengah. Evidence for Better Regional Policy.'),
('privacy_policy','Banua Research menghargai privasi setiap pengunjung dan mitra yang menghubungi kami melalui formulir kontak maupun pengajuan kerja sama riset. Data yang dikirimkan (nama, alamat email, institusi, nomor telepon, pesan, dan dokumen pendukung) hanya digunakan untuk keperluan verifikasi, komunikasi, dan tindak lanjut kolaborasi riset.\n\nDokumen pendukung yang diunggah melalui formulir kerja sama disimpan secara privat dan hanya dapat diakses oleh pengelola berwenang melalui sistem autentikasi berbasis peran (RBAC). Kami tidak menjual atau membagikan data pribadi kepada pihak ketiga tanpa persetujuan pemilik data, kecuali diwajibkan oleh peraturan perundang-undangan.\n\nUntuk permintaan pembaruan atau penghapusan data pribadi yang telah dikirimkan, silakan hubungi tim pengelola melalui halaman Kontak.');
