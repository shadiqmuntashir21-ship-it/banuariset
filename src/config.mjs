export const APP_VERSION = '2.0.0';
export const PUB_KINDS = ['Artikel', 'Opini', 'Policy Brief', 'Laporan Riset'];
export const WORKFLOW_STATUSES = ['draft', 'review', 'revision', 'approved', 'published', 'archived'];
export const STATUS_LABELS = {
  draft: 'Draft',
  review: 'Review',
  revision: 'Revisi',
  approved: 'Persetujuan',
  published: 'Terbit',
  archived: 'Arsip'
};
export const INQUIRY_STATUSES = ['Baru', 'Ditinjau', 'Ditindaklanjuti', 'Selesai', 'Ditutup'];
export const SERVICES = [
  { name: 'Kajian Kebijakan Publik', desc: 'Analisis mendalam atas regulasi, perda, dan desain kebijakan daerah berbasis bukti empiris.' },
  { name: 'Evaluasi Program Pemerintah', desc: 'Penilaian dampak, efektivitas, dan akuntabilitas pelaksanaan program pembangunan daerah.' },
  { name: 'Survei Sosial Ekonomi', desc: 'Perancangan kuesioner, sampling, pengumpulan data lapangan, dan analisis temuan masyarakat.' },
  { name: 'Analisis Data Daerah', desc: 'Pengolahan data statistik sektoral, tren historis, dan pemodelan indikator lintas kabupaten/kota.' },
  { name: 'Penyusunan Policy Brief', desc: 'Ringkasan kebijakan tajam dan rekomendasi aplikatif bagi pengambil keputusan eksekutif maupun legislatif.' },
  { name: 'Kajian Kelayakan', desc: 'Studi kelayakan teknis, sosial, ekonomi, dan lingkungan bagi inisiatif pembangunan strategis.' },
  { name: 'Pendampingan Penelitian', desc: 'Supervisi metodologi, penulisan akademik, dan peningkatan kapasitas analisis bagi mitra daerah.' },
  { name: 'Penyusunan Laporan Strategis', desc: 'Penulisan dokumen perencanaan, kajian tematik, dan laporan tahunan kelembagaan.' }
];
export const SERVICE_NAMES = [...SERVICES.map(s => s.name), 'Lainnya'];
export const DATA_CATEGORIES = [
  'Kependudukan',
  'Kemiskinan & Kesejahteraan',
  'Ekonomi Daerah',
  'Pertanian & Ketahanan Pangan',
  'Pertambangan & Lingkungan',
  'Pendidikan & Kesehatan',
  'Infrastruktur',
  'APBD & Keuangan Daerah'
];
export const ROLES = {
  super_admin: 'Super Admin',
  editor: 'Editor',
  researcher: 'Peneliti',
  reviewer: 'Reviewer'
};
export const ROLE_PERMS = {
  super_admin: new Set(['*']),
  editor: new Set([
    'view_admin', 'view_publications', 'edit_any_publication', 'review_publications',
    'approve_publications', 'publish_publications', 'delete_publications',
    'manage_fields', 'manage_researchers', 'upload_media', 'view_media',
    'manage_inquiries', 'manage_profile', 'view_analytics', 'manage_data'
  ]),
  researcher: new Set([
    'view_admin', 'view_publications', 'edit_own_drafts',
    'upload_media', 'view_media', 'manage_data'
  ]),
  reviewer: new Set([
    'view_admin', 'view_publications', 'review_publications',
    'view_media', 'view_analytics'
  ])
};
export const DEFAULT_SETTINGS = {
  org_name: 'BANUA RESEARCH',
  org_tagline: 'Evidence for Better Regional Policy',
  org_description: 'Lembaga riset independen, analisis data, dan kebijakan publik yang berfokus pada pembangunan berbasis bukti di Sulawesi Tengah.',
  about_profile: 'Banua Research adalah lembaga riset independen dan platform pengetahuan kebijakan publik yang berorientasi pada penyediaan bukti empiris, analisis objektif, serta rekomendasi strategis bagi pembangunan daerah, khususnya di Provinsi Sulawesi Tengah.',
  about_history: 'Banua Research dibentuk untuk menjawab kebutuhan akan ruang pengetahuan regional yang independen dan sistematis di Sulawesi Tengah.',
  about_vision: 'Menjadi lembaga riset dan pusat pengetahuan kebijakan publik terkemuka di Sulawesi Tengah yang kredibel, independen, dan berdampak nyata.',
  about_mission: 'Menghasilkan kajian dan publikasi ilmiah berbasis bukti.\nMenyusun Policy Brief yang aplikatif bagi pengambil keputusan.\nMengembangkan Pusat Data Sulawesi Tengah yang terbuka dan akurat.',
  about_values: 'Independensi — Menjaga objektivitas analisis.\nIntegritas Bukti — Mengutamakan validitas data dan verifikasi sumber.\nRelevansi Kontekstual — Memahami dinamika Sulawesi Tengah.',
  about_methodology: '1. Perumusan masalah kebijakan.\n2. Triangulasi data resmi dan lapangan.\n3. Analisis kuantitatif, kualitatif, dan spasial.\n4. Penelaahan editorial berjenjang.\n5. Diseminasi solusi kebijakan.',
  about_structure: 'Dewan Pengarah & Penasihat Ilmiah\nDirektur Eksekutif\nDivisi Riset & Analisis Kebijakan\nDivisi Data & Informasi Regional\nDivisi Editorial & Publikasi\nDivisi Kemitraan & Operasional',
  about_goals: 'Memperluas basis bukti pada enam bidang kajian prioritas Sulawesi Tengah.\nMenerbitkan Policy Brief berkala.\nMembangun Pusat Data Sulawesi Tengah.',
  contact_email: 'kontak@banuaresearch.id',
  contact_address: 'Kota Palu, Sulawesi Tengah, Indonesia',
  contact_hours: 'Senin – Jumat, 08.30 – 16.30 WITA',
  social_linkedin: '',
  social_instagram: '',
  social_x: '',
  seo_default_desc: 'Banua Research — Lembaga riset independen, analisis data, dan kebijakan publik Sulawesi Tengah. Evidence for Better Regional Policy.',
  privacy_policy: 'Data kontak dan pengajuan digunakan untuk menanggapi komunikasi dan kebutuhan riset. Dokumen pendukung disimpan privat dan hanya diakses oleh pengelola berwenang.'
};
export const NAV = [
  ['/', 'Beranda'],
  ['/tentang', 'Tentang Kami'],
  ['/publikasi', 'Publikasi'],
  ['/bidang-kajian', 'Bidang Kajian'],
  ['/peneliti', 'Tim Peneliti'],
  ['/pusat-data', 'Pusat Data'],
  ['/kerja-sama', 'Kerja Sama'],
  ['/kontak', 'Kontak']
];
