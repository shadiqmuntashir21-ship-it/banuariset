// Banua Research — Generated single-file Cloudflare Worker bundle.
// Edit modules under src/ and rebuild with: node scripts/build.mjs

/* --- src/config.mjs --- */
const APP_VERSION = '2.0.0';
const PUB_KINDS = ['Artikel', 'Opini', 'Policy Brief', 'Laporan Riset'];
const WORKFLOW_STATUSES = ['draft', 'review', 'revision', 'approved', 'published', 'archived'];
const STATUS_LABELS = {
  draft: 'Draft',
  review: 'Review',
  revision: 'Revisi',
  approved: 'Persetujuan',
  published: 'Terbit',
  archived: 'Arsip'
};
const INQUIRY_STATUSES = ['Baru', 'Ditinjau', 'Ditindaklanjuti', 'Selesai', 'Ditutup'];
const SERVICES = [
  { name: 'Kajian Kebijakan Publik', desc: 'Analisis mendalam atas regulasi, perda, dan desain kebijakan daerah berbasis bukti empiris.' },
  { name: 'Evaluasi Program Pemerintah', desc: 'Penilaian dampak, efektivitas, dan akuntabilitas pelaksanaan program pembangunan daerah.' },
  { name: 'Survei Sosial Ekonomi', desc: 'Perancangan kuesioner, sampling, pengumpulan data lapangan, dan analisis temuan masyarakat.' },
  { name: 'Analisis Data Daerah', desc: 'Pengolahan data statistik sektoral, tren historis, dan pemodelan indikator lintas kabupaten/kota.' },
  { name: 'Penyusunan Policy Brief', desc: 'Ringkasan kebijakan tajam dan rekomendasi aplikatif bagi pengambil keputusan eksekutif maupun legislatif.' },
  { name: 'Kajian Kelayakan', desc: 'Studi kelayakan teknis, sosial, ekonomi, dan lingkungan bagi inisiatif pembangunan strategis.' },
  { name: 'Pendampingan Penelitian', desc: 'Supervisi metodologi, penulisan akademik, dan peningkatan kapasitas analisis bagi mitra daerah.' },
  { name: 'Penyusunan Laporan Strategis', desc: 'Penulisan dokumen perencanaan, kajian tematik, dan laporan tahunan kelembagaan.' }
];
const SERVICE_NAMES = [...SERVICES.map(s => s.name), 'Lainnya'];
const DATA_CATEGORIES = [
  'Kependudukan',
  'Kemiskinan & Kesejahteraan',
  'Ekonomi Daerah',
  'Pertanian & Ketahanan Pangan',
  'Pertambangan & Lingkungan',
  'Pendidikan & Kesehatan',
  'Infrastruktur',
  'APBD & Keuangan Daerah'
];
const ROLES = {
  super_admin: 'Super Admin',
  editor: 'Editor',
  researcher: 'Peneliti',
  reviewer: 'Reviewer'
};
const ROLE_PERMS = {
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
const DEFAULT_SETTINGS = {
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
const NAV = [
  ['/', 'Beranda'],
  ['/tentang', 'Tentang Kami'],
  ['/publikasi', 'Publikasi'],
  ['/bidang-kajian', 'Bidang Kajian'],
  ['/peneliti', 'Tim Peneliti'],
  ['/pusat-data', 'Pusat Data'],
  ['/kerja-sama', 'Kerja Sama'],
  ['/kontak', 'Kontak']
];

/* --- src/utils.mjs --- */
const E = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 110);
const get = (f, k, max = 250) => String(f.get(k) ?? '').trim().slice(0, max);
const hex = b => Array.from(new Uint8Array(b), v => v.toString(16).padStart(2, '0')).join('');
const hash = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s))));
const makeNonce = () => hex(crypto.getRandomValues(new Uint8Array(12)));
function formatDate(s) {
  if (!s) return '';
  const iso = String(s).includes('T') ? String(s) : String(s).replace(' ', 'T') + (String(s).endsWith('Z') ? '' : 'Z');
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(s);
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Makassar' }).format(d);
}
function formatShortDate(s) {
  if (!s) return '—';
  const iso = String(s).includes('T') ? String(s) : String(s).replace(' ', 'T') + (String(s).endsWith('Z') ? '' : 'Z');
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(s);
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' }).format(d);
}
function formatBytes(n) {
  const b = Number(n || 0);
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / (1024 * 1024)).toFixed(2) + ' MB';
}
function safeUrl(u, allowRelative = true) {
  const s = String(u || '').trim();
  if (!s) return '';
  if (allowRelative && /^\/(?!\/)/.test(s)) return s;
  try {
    const parsed = new URL(s);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
  } catch {}
  return '';
}
function allowedHosts(env) {
  return String(env.PUBLIC_HOST || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
}
function resolvePublicOrigin(req, env) {
  const u = new URL(req.url);
  const hosts = allowedHosts(env);
  const xfHost = (req.headers.get('x-forwarded-host') || '').split(',')[0].trim().toLowerCase();
  if (xfHost && (xfHost === u.host.toLowerCase() || hosts.includes(xfHost))) return 'https://' + xfHost;
  if (hosts.length && (u.hostname.endsWith('.workers.dev') || hosts.includes(u.host.toLowerCase()))) return 'https://' + hosts[0];
  return u.origin;
}
function csvCell(v) {
  const s = String(v ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
  return '"' + safe.replace(/"/g, '""') + '"';
}
function logEvent(level, event, data = {}) {
  console.log(JSON.stringify({ level, event, ts: new Date().toISOString(), ...data }));
}
const baseHeaders = (nonce = '') => ({
  'content-type': 'text/html; charset=utf-8',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'content-security-policy': `default-src 'self'; script-src 'self' 'nonce-${nonce}'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`
});
const htmlRes = (body, status = 200, nonce = '', extra = {}) =>
  new Response(body, { status, headers: { ...baseHeaders(nonce), 'cache-control': 'no-store', ...extra } });
const redirect = (to, extra = {}) => new Response(null, { status: 303, headers: { location: to, ...extra } });
const initials = name => String(name || 'BR').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');

/* --- src/db.mjs --- */
const sql = (env, q, ...p) => env.DB.prepare(q).bind(...p);
const rows = async (env, q, ...p) => (await sql(env, q, ...p).all()).results || [];
const first = (env, q, ...p) => sql(env, q, ...p).first();
const run = (env, q, ...p) => sql(env, q, ...p).run();

async function getSettings(env) {
  const out = { ...DEFAULT_SETTINGS };
  try {
    const list = await rows(env, 'SELECT key, value FROM site_settings');
    for (const r of list) out[r.key] = r.value;
  } catch {}
  return out;
}

async function setSetting(env, key, value, actorName = '') {
  await run(
    env,
    `INSERT INTO site_settings(key, value, updated_at, updated_by) VALUES(?,?,datetime('now'),?)
     ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=datetime('now'), updated_by=excluded.updated_by`,
    key,
    String(value ?? ''),
    actorName
  );
}

async function exportBackup(env) {
  const tables = ['fields', 'researchers', 'publications', 'publication_revisions', 'media', 'inquiries', 'events', 'site_settings', 'regions', 'data_indicators', 'data_points', 'audit_logs'];
  const dump = { exported_at: new Date().toISOString(), app: 'Banua Research', note: 'Backup mengecualikan password_hash, salt, dan session tokens.', tables: {} };
  for (const t of tables) {
    try { dump.tables[t] = await rows(env, `SELECT * FROM ${t}`); } catch { dump.tables[t] = []; }
  }
  try { dump.tables.users_meta = await rows(env, 'SELECT id, username, email, name, role, active, created_at, last_login_at FROM users'); } catch {}
  return dump;
}

/* --- src/security.mjs --- */
async function passwordHash(pass, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(pass)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(String(salt)), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}

async function safeEqual(a, b) {
  const enc = new TextEncoder();
  const [da, db] = await Promise.all([
    crypto.subtle.digest('SHA-256', enc.encode(String(a ?? ''))),
    crypto.subtle.digest('SHA-256', enc.encode(String(b ?? '')))
  ]);
  const x = new Uint8Array(da);
  const y = new Uint8Array(db);
  if (typeof crypto.subtle.timingSafeEqual === 'function') return crypto.subtle.timingSafeEqual(x, y);
  let diff = x.length ^ y.length;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
}

function can(role, perm) {
  const perms = ROLE_PERMS[role];
  return !!(perms && (perms.has('*') || perms.has(perm)));
}

function verifyOrigin(req, env) {
  const origin = req.headers.get('origin');
  if (!origin) return true;
  let oh;
  try { oh = new URL(origin).host.toLowerCase(); } catch { return false; }
  const u = new URL(req.url);
  if (oh === u.host.toLowerCase()) return true;
  const xfHost = (req.headers.get('x-forwarded-host') || '').split(',')[0].trim().toLowerCase();
  const allowed = allowedHosts(env);
  if (xfHost && oh === xfHost && allowed.includes(xfHost)) return true;
  return allowed.includes(oh);
}

async function limited(req, env, scope, max, windowSec = 600) {
  const ip = req.headers.get('CF-Connecting-IP') || req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const now = Math.floor(Date.now() / 1000);
  const key = await hash(scope + ':' + ip + ':' + String(env.RATE_SECRET || ''));
  await run(
    env,
    'INSERT INTO rate_limits(key,hits,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET hits=CASE WHEN expires<? THEN 1 ELSE hits+1 END, expires=CASE WHEN expires<? THEN excluded.expires ELSE expires END',
    key, now + windowSec, now, now
  );
  const row = await first(env, 'SELECT hits FROM rate_limits WHERE key=?', key);
  return (row?.hits || 0) > max;
}

function parseSessionCookie(req) {
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)br_session=([a-f0-9]{32,128})/);
  return m ? m[1] : '';
}

async function createSession(env, userId) {
  const rawToken = hex(crypto.getRandomValues(new Uint8Array(32)));
  const tokenHash = await hash(rawToken);
  const csrf = hex(crypto.getRandomValues(new Uint8Array(24)));
  const expires = Math.floor(Date.now() / 1000) + 28800;
  await run(env, "INSERT INTO sessions(token,expires,user_id,csrf_token,created_at) VALUES(?,?,?,?,datetime('now'))", tokenHash, expires, userId, csrf);
  return { rawToken, csrf, expires };
}

async function getAuthUser(req, env) {
  const raw = parseSessionCookie(req);
  if (!raw) return null;
  const tokenHash = await hash(raw);
  const now = Math.floor(Date.now() / 1000);
  const sess = await first(env, 'SELECT token, expires, user_id, csrf_token FROM sessions WHERE token=? AND expires>?', tokenHash, now);
  if (!sess) return null;
  let user = sess.user_id ? await first(env, 'SELECT id, username, email, name, role, active FROM users WHERE id=?', sess.user_id) : null;
  if (!user && !sess.user_id) {
    user = await first(env, "SELECT id, username, email, name, role, active FROM users WHERE id='legacy-admin'");
  }
  if (!user || !user.active) return null;
  let csrf = sess.csrf_token;
  if (!csrf) {
    csrf = hex(crypto.getRandomValues(new Uint8Array(24)));
    await run(env, 'UPDATE sessions SET csrf_token=?, user_id=? WHERE token=?', csrf, user.id, sess.token);
  }
  return { ...user, tokenHash: sess.token, csrf };
}

async function verifyCsrf(form, auth) {
  if (!auth?.csrf) return false;
  return safeEqual(get(form, '_csrf', 128), auth.csrf);
}

function sessionCookie(rawToken, maxAge = 28800) {
  return `br_session=${rawToken}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

async function audit(env, auth, action, target = '', detail = '') {
  try {
    await run(
      env,
      'INSERT INTO audit_logs(actor_id, actor_name, action, target, detail) VALUES(?,?,?,?,?)',
      auth?.id || 'system',
      auth?.name || 'System',
      String(action).slice(0, 120),
      String(target).slice(0, 200),
      String(detail).slice(0, 1000)
    );
  } catch {}
}

/* --- src/storage.mjs --- */
const DOC_MAX = 10 * 1024 * 1024;
const IMG_MAX = 5 * 1024 * 1024;
const CHUNK = 256 * 1024;

const isR2Bound = env => !!(env && env.ATTACHMENTS && typeof env.ATTACHMENTS.put === 'function');

function toBase64(b) {
  let out = '';
  for (let i = 0; i < b.length; i += 8192) out += String.fromCharCode(...b.subarray(i, i + 8192));
  return btoa(out);
}

function fromBase64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function detectFile(name, b, allowImages = true) {
  const ext = String(name || '').toLowerCase().split('.').pop();
  const ascii = (s, e) => new TextDecoder().decode(b.slice(s, e));
  if (ext === 'pdf' && ascii(0, 5) === '%PDF-') return { ext: 'pdf', mime: 'application/pdf', kind: 'doc' };
  if (ext === 'docx' && b[0] === 80 && b[1] === 75 && new TextDecoder().decode(b.slice(Math.max(0, b.length - 65536))).includes('word/document.xml')) {
    return { ext: 'docx', mime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', kind: 'doc' };
  }
  if (allowImages) {
    if (ext === 'png' && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { ext: 'png', mime: 'image/png', kind: 'img' };
    if ((ext === 'jpg' || ext === 'jpeg') && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg', kind: 'img' };
    if (ext === 'webp' && ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return { ext: 'webp', mime: 'image/webp', kind: 'img' };
  }
  return null;
}

async function saveMedia(env, { file, visibility = 'private', category = 'documents', altText = '', uploadedBy = '', legacyId = null, allowImages = true, docsOnly = false }) {
  const b = new Uint8Array(await file.arrayBuffer());
  const meta = detectFile(file.name, b, allowImages && !docsOnly);
  if (!meta) throw new Error(docsOnly ? 'Berkas harus PDF atau DOCX yang valid.' : 'Tipe berkas tidak didukung. Gunakan PDF, DOCX, PNG, JPG, atau WebP yang valid.');
  const limit = meta.kind === 'img' ? IMG_MAX : DOC_MAX;
  if (b.length === 0) throw new Error('Berkas kosong.');
  if (b.length > limit) throw new Error(meta.kind === 'img' ? 'Ukuran gambar melebihi 5 MB.' : 'Ukuran dokumen melebihi 10 MB.');

  const id = legacyId || crypto.randomUUID();
  const safeVis = visibility === 'public' ? 'public' : 'private';
  const safeCat = String(category || 'documents').replace(/[^a-z0-9_-]/gi, '').toLowerCase() || 'documents';
  const storageKey = `${safeVis}/${safeCat}/${id}.${meta.ext}`;
  const cleanName = String(file.name || `${id}.${meta.ext}`).replace(/[^a-zA-Z0-9_.\- ]/g, '_').slice(0, 180);

  let backend = 'd1';
  if (isR2Bound(env)) {
    await env.ATTACHMENTS.put(storageKey, b, {
      httpMetadata: { contentType: meta.mime, cacheControl: safeVis === 'public' ? 'public, max-age=86400' : 'private, no-store' },
      customMetadata: { originalName: cleanName, visibility: safeVis, category: safeCat }
    });
    backend = 'r2';
  } else {
    const batch = [sql(env, 'DELETE FROM attachments WHERE id=?', id)];
    for (let i = 0; i < b.length; i += CHUNK) {
      batch.push(sql(env, 'INSERT INTO attachments(id,chunk,data) VALUES(?,?,?)', id, Math.floor(i / CHUNK), toBase64(b.subarray(i, i + CHUNK))));
    }
    await env.DB.batch(batch);
  }

  await run(
    env,
    `INSERT INTO media(id, storage_key, filename, mime_type, size_bytes, visibility, category, storage_backend, alt_text, uploaded_by, created_at)
     VALUES(?,?,?,?,?,?,?,?,?,?,datetime('now'))
     ON CONFLICT(id) DO UPDATE SET storage_key=excluded.storage_key, filename=excluded.filename, mime_type=excluded.mime_type, size_bytes=excluded.size_bytes, visibility=excluded.visibility, category=excluded.category, storage_backend=excluded.storage_backend, alt_text=excluded.alt_text, uploaded_by=excluded.uploaded_by`,
    id, storageKey, cleanName, meta.mime, b.length, safeVis, safeCat, backend, String(altText || '').slice(0, 250), String(uploadedBy || '').slice(0, 120)
  );
  return { id, storageKey, filename: cleanName, mimeType: meta.mime, sizeBytes: b.length, visibility: safeVis, backend };
}

async function serveMedia(env, id, { fallbackName = '', inline = false, requirePublic = false, forceDownload = false } = {}) {
  const m = await first(env, 'SELECT * FROM media WHERE id=?', id);
  if (requirePublic && (!m || m.visibility !== 'public')) {
    return new Response('Berkas tidak ditemukan atau bersifat privat.', { status: 404 });
  }
  const filename = (m?.filename || fallbackName || id).replace(/[^a-zA-Z0-9_.-]/g, '_');
  const isImage = m?.mime_type?.startsWith('image/');
  const useInline = !forceDownload && (inline || (requirePublic && isImage));
  const contentType = useInline && m?.mime_type ? m.mime_type : 'application/octet-stream';
  const headers = {
    'content-type': contentType,
    'content-disposition': `${useInline ? 'inline' : 'attachment'}; filename="${filename}"`,
    'cache-control': m?.visibility === 'public' ? 'public, max-age=86400' : 'private, no-store',
    'x-content-type-options': 'nosniff'
  };

  if (isR2Bound(env)) {
    const keys = [];
    if (m?.storage_key) keys.push(m.storage_key);
    keys.push('documents/' + id);
    for (const k of keys) {
      const obj = await env.ATTACHMENTS.get(k);
      if (obj) return new Response(obj.body, { headers });
    }
  }

  const parts = await rows(env, 'SELECT data FROM attachments WHERE id=? ORDER BY chunk', id);
  if (!parts.length) return new Response('Berkas tidak ditemukan.', { status: 404 });
  const chunks = parts.map(x => fromBase64(x.data));
  return new Response(new Blob(chunks, { type: contentType }), { headers });
}

async function deleteMedia(env, id) {
  const m = await first(env, 'SELECT * FROM media WHERE id=?', id);
  if (isR2Bound(env)) {
    if (m?.storage_key) await env.ATTACHMENTS.delete(m.storage_key);
    await env.ATTACHMENTS.delete('documents/' + id);
  }
  await env.DB.batch([
    sql(env, 'DELETE FROM attachments WHERE id=?', id),
    sql(env, 'DELETE FROM media WHERE id=?', id)
  ]);
}

async function migrateD1ToR2(env) {
  if (!isR2Bound(env)) return { ok: false, migrated: 0, errors: ['Binding R2 (ATTACHMENTS) belum aktif pada Cloudflare Workers.'] };
  const items = await rows(env, "SELECT DISTINCT id FROM attachments");
  let migrated = 0;
  const errors = [];
  for (const row of items) {
    try {
      const parts = await rows(env, 'SELECT data FROM attachments WHERE id=? ORDER BY chunk', row.id);
      if (!parts.length) continue;
      const chunks = parts.map(x => fromBase64(x.data));
      const total = chunks.reduce((a, c) => a + c.length, 0);
      const merged = new Uint8Array(total);
      let off = 0;
      for (const c of chunks) { merged.set(c, off); off += c.length; }
      const m = await first(env, 'SELECT * FROM media WHERE id=?', row.id);
      const key = m?.storage_key || ('documents/' + row.id);
      await env.ATTACHMENTS.put(key, merged, {
        httpMetadata: { contentType: m?.mime_type || 'application/octet-stream' },
        customMetadata: { originalName: m?.filename || row.id, migratedFrom: 'd1' }
      });
      const check = await env.ATTACHMENTS.head(key);
      if (!check || check.size !== total) throw new Error('Verifikasi ukuran objek R2 tidak sesuai.');
      if (m) await run(env, "UPDATE media SET storage_backend='r2' WHERE id=?", row.id);
      migrated++;
    } catch (e) {
      errors.push(`${row.id}: ${e.message}`);
    }
  }
  return { ok: errors.length === 0, migrated, total: items.length, errors };
}

/* --- src/markdown.mjs --- */
function inlineMd(escaped) {
  let s = escaped;
  s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, rawUrl) => {
    const u = safeUrl(rawUrl.replace(/&amp;/g, '&'));
    return u ? `<figure class="md-fig"><img src="${E(u)}" alt="${alt}" loading="lazy">${alt ? `<figcaption>${alt}</figcaption>` : ''}</figure>` : '';
  });
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, rawUrl) => {
    const u = safeUrl(rawUrl.replace(/&amp;/g, '&'));
    if (!u) return txt;
    const ext = /^https?:\/\//.test(u) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${E(u)}"${ext}>${txt}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^\*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^_])_([^_\n]+)_/g, '$1<em>$2</em>');
  return s;
}

function renderMarkdown(md) {
  const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    if (/^---+$/.test(line.trim())) { out.push('<hr>'); i++; continue; }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = Math.min(4, Math.max(2, h[1].length));
      out.push(`<h${lvl}>${inlineMd(E(h[2].trim()))}</h${lvl}>`);
      i++; continue;
    }
    if (/^>\s?/.test(line)) {
      const q = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(inlineMd(E(lines[i].replace(/^>\s?/, '')))); i++; }
      out.push(`<blockquote>${q.join('<br>')}</blockquote>`);
      continue;
    }
    if (/^\|.+\|\s*$/.test(line) && i + 1 < lines.length && /^\|[\s:|\-]+\|\s*$/.test(lines[i + 1])) {
      const parseRow = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => inlineMd(E(c.trim())));
      const head = parseRow(line);
      i += 2;
      const bodyRows = [];
      while (i < lines.length && /^\|.+\|\s*$/.test(lines[i])) { bodyRows.push(parseRow(lines[i])); i++; }
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map(c => `<th>${c}</th>`).join('') + '</tr></thead><tbody>' + bodyRows.map(r => '<tr>' + r.map(c => `<td>${c}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) { items.push(`<li>${inlineMd(E(lines[i].replace(/^[-*]\s+/, '')))}</li>`); i++; }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) { items.push(`<li>${inlineMd(E(lines[i].replace(/^\d+\.\s+/, '')))}</li>`); i++; }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|>\s?|[-*]\s|\d+\.\s|\|.+\|\s*$|---+$)/.test(lines[i])) {
      para.push(inlineMd(E(lines[i])));
      i++;
    }
    out.push(`<p>${para.join('<br>')}</p>`);
  }
  return out.join('\n');
}

function renderReferences(text) {
  const items = String(text || '').split('\n').map(s => s.trim()).filter(Boolean);
  if (!items.length) return '';
  return '<ol class="ref-list">' + items.map(x => `<li>${inlineMd(E(x))}</li>`).join('') + '</ol>';
}

function estimateReadingTime(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

/* --- src/svg.mjs --- */
function brandEmblem(size = 44) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <rect x="2" y="2" width="44" height="44" rx="2" stroke="#C9A654" stroke-width="1.5"/>
    <rect x="6" y="6" width="36" height="36" rx="1" stroke="#C9A654" stroke-opacity="0.4" stroke-width="1"/>
    <text x="24" y="30.5" text-anchor="middle" fill="#E6C97D" font-family="Newsreader,Georgia,serif" font-weight="700" font-size="19" letter-spacing="1.2">BR</text>
  </svg>`;
}

function sultengMapSvg(regions = [], activeCode = '', valuesByCode = null, { interactive = false } = {}) {
  const pts = regions.filter(r => r.code !== '7200' && r.svg_x != null && r.svg_y != null);
  const labelAnchor = r => {
    if (['7202', '7201', '7211'].includes(r.code)) return { dx: -12, dy: 4, anchor: 'end' };
    if (r.code === '7209') return { dx: 0, dy: -13, anchor: 'middle' };
    if (r.code === '7206') return { dx: -12, dy: 4, anchor: 'end' };
    if (r.code === '7207') return { dx: 12, dy: 4, anchor: 'start' };
    if (r.code === '7205') return { dx: -12, dy: 4, anchor: 'end' };
    if (r.code === '7210') return { dx: -12, dy: 6, anchor: 'end' };
    return { dx: 12, dy: 4, anchor: 'start' };
  };
  const nodes = pts.map(r => {
    const val = valuesByCode && valuesByCode.has(r.code) ? valuesByCode.get(r.code) : null;
    const isAct = activeCode === r.code;
    const isCity = r.kind === 'kota';
    const fill = isAct ? '#E6C97D' : (val !== null ? '#2E7D6A' : (isCity ? '#C9A654' : '#3C6A7B'));
    const short = r.name.replace(/^Kabupaten\s+|^Kota\s+/, '');
    const rad = isAct ? 9.5 : (isCity ? 7.5 : 6.2);
    const yPos = Number(r.svg_y) + 28;
    const xPos = Number(r.svg_x);
    const pos = labelAnchor(r);
    const attrs = interactive ? ` tabindex="0" role="button" aria-label="${E(r.name)}"` : '';
    return `<g class="map-node${isAct ? ' selected' : ''}" data-code="${E(r.code)}" data-name="${E(r.name)}" data-capital="${E(r.capital || '')}" data-area="${E(r.area_km2 || '')}" data-val="${val !== null ? E(val) : ''}" data-kind="${E(r.kind)}" transform="translate(${xPos},${yPos})"${attrs}>
      <circle r="16" fill="transparent"/>
      <circle class="node-halo" r="${rad + 4.5}" fill="${fill}" opacity="0.22"/>
      <circle class="node-dot" r="${rad}" fill="${fill}" stroke="#FFFFFF" stroke-width="1.5"/>
      <text x="${pos.dx}" y="${pos.dy}" text-anchor="${pos.anchor}" class="map-label${isAct ? ' active' : ''}">${E(short)}</text>
    </g>`;
  }).join('');

  return `<svg viewBox="0 0 760 400" class="sulteng-map" role="img" aria-label="Peta Skematik 13 Kabupaten dan Kota di Provinsi Sulawesi Tengah">
    <defs>
      <linearGradient id="seaGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0B1F33"/>
        <stop offset="100%" stop-color="#13334E"/>
      </linearGradient>
    </defs>
    <rect width="760" height="400" rx="4" fill="url(#seaGrad)"/>
    <g transform="translate(0,28)">
      <path d="M120 140 L185 65 L235 48 L315 38 L375 56 L360 95 L295 100 L252 135 L315 152 L390 155 L465 142 L545 112 L615 130 L645 162 L585 202 L505 208 L455 215 L505 268 L525 322 L460 340 L415 300 L355 292 L295 270 L215 290 L165 260 L155 205 Z" fill="#17453B" fill-opacity="0.72" stroke="#C9A654" stroke-opacity="0.55" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M585 225 L645 222 L662 252 L610 272 Z" fill="#17453B" fill-opacity="0.72" stroke="#C9A654" stroke-opacity="0.55" stroke-width="1.2"/>
      <path d="M625 282 L675 280 L682 308 L636 314 Z" fill="#17453B" fill-opacity="0.72" stroke="#C9A654" stroke-opacity="0.55" stroke-width="1.2"/>
      <path d="M210 175 L270 152 L355 208 L440 185 M355 208 L415 245 L465 295 M270 152 L215 88 L320 68" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1" stroke-dasharray="3 4" fill="none"/>
    </g>
    <text x="24" y="28" fill="#C9A654" font-size="11" font-weight="700" letter-spacing="1.6">SULAWESI TENGAH · 13 KABUPATEN / KOTA</text>
    <text x="24" y="45" fill="#9BB3C4" font-size="10.5">${interactive ? 'Skema wilayah Kemendagri (Kode 72) — klik titik wilayah untuk rincian metadata' : 'Skema wilayah administratif Provinsi Sulawesi Tengah (Kode Kemendagri 72)'}</text>
    <text x="368" y="152" fill="#7FA1B5" font-size="9.5" letter-spacing="2" opacity="0.55">TELUK TOMINI</text>
    <text x="530" y="372" fill="#7FA1B5" font-size="9.5" letter-spacing="2" opacity="0.55">TELUK TOLO</text>
    <text x="54" y="236" fill="#7FA1B5" font-size="9.5" letter-spacing="2" opacity="0.55" transform="rotate(-65 54 236)">SELAT MAKASSAR</text>
    ${nodes}
  </svg>`;
}

function barChartSvg(items = [], { unit = '', color = '#17453B', height = 220 } = {}) {
  if (!items.length) return '';
  const max = Math.max(...items.map(x => Number(x.value) || 0), 1);
  const w = 680;
  const padL = 175;
  const padR = 72;
  const barH = 22;
  const gap = 10;
  const totalH = Math.max(height, items.length * (barH + gap) + 24);
  const chartW = w - padL - padR;
  const bars = items.map((x, idx) => {
    const y = 12 + idx * (barH + gap);
    const val = Number(x.value) || 0;
    const bw = Math.max(3, Math.round((val / max) * chartW));
    const label = String(x.label || '').length > 26 ? String(x.label).slice(0, 25) + '…' : String(x.label || '');
    return `<g>
      <text x="${padL - 10}" y="${y + 15}" text-anchor="end" fill="#2A3F4D" font-size="12">${E(label)}</text>
      <rect x="${padL}" y="${y}" width="${chartW}" height="${barH}" rx="2" fill="#ECEEEB"/>
      <rect x="${padL}" y="${y}" width="${bw}" height="${barH}" rx="2" fill="${color}"/>
      <text x="${padL + bw + 8}" y="${y + 15}" fill="#0B1F33" font-size="12" font-weight="600">${E(val)}${unit ? ' ' + E(unit) : ''}</text>
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${totalH}" class="bar-chart" role="img" aria-label="Grafik batang data">${bars}</svg>`;
}

/* --- src/styles.mjs --- */
const CSS = `:root{--navy:#0B1F33;--navy-2:#122D48;--navy-3:#1A3D5F;--gold:#B89242;--gold-l:#D2B165;--gold-bg:#F8F2E4;--forest:#17453B;--forest-2:#225E50;--forest-bg:#EBF2EF;--bg:#F7F6F2;--surface:#FFFFFF;--line:#DCE1DD;--line-strong:#C2CCC6;--ink:#162531;--muted:#526470;--subtle:#748591;--danger:#A63A2B;--danger-bg:#FCECE9;--warn:#9A6B16;--warn-bg:#FCF4E3;--serif:'Newsreader',Georgia,'Times New Roman',serif;--sans:'Plus Jakarta Sans',system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;--mono:'JetBrains Mono',ui-monospace,SFMono-Regular,Menlo,monospace;--radius:4px;--shadow:0 1px 2px rgba(11,31,51,.04),0 6px 20px rgba(11,31,51,.05)}*{box-sizing:border-box}html{scroll-behavior:smooth;overflow-x:hidden}body{margin:0;background:var(--bg);color:var(--ink);font:15.5px/1.68 var(--sans);-webkit-font-smoothing:antialiased;overflow-x:hidden}a{color:inherit;text-decoration:none}a:hover{color:var(--forest)}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--gold);outline-offset:2px}img{max-width:100%;display:block}.wrap{max-width:1280px;margin:0 auto;padding:0 28px}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}.site-utility{background:#071523;color:#B8C9D6;font-size:12px;border-bottom:1px solid rgba(255,255,255,.08)}.site-utility .wrap{display:flex;justify-content:space-between;align-items:center;padding-top:7px;padding-bottom:7px;gap:16px}.site-utility a{color:#D4DFEA;margin-left:16px;white-space:nowrap}.site-utility a:hover{color:var(--gold-l)}.site-header{background:var(--navy);color:#fff;position:sticky;top:0;z-index:40;border-bottom:2px solid var(--gold)}.nav-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:74px}.brand{display:flex;align-items:center;gap:12px;flex-shrink:0;min-width:0}.brand svg{flex-shrink:0}.brand-text{min-width:0}.brand-text b{display:block;font:700 19px/1.1 var(--serif);letter-spacing:.06em;color:#fff;white-space:nowrap}.brand-text small{display:block;font-size:10.5px;letter-spacing:.07em;color:var(--gold-l);text-transform:uppercase;margin-top:2px;white-space:nowrap}.nav-links{display:flex;align-items:center;gap:15px;font-size:13px;font-weight:500;flex-wrap:nowrap}.nav-links a{color:#E4ECF2;padding:6px 0;border-bottom:2px solid transparent;transition:color .15s,border-color .15s;white-space:nowrap}.nav-links a:hover,.nav-links a.active{color:#fff;border-bottom-color:var(--gold)}.nav-search{display:flex;align-items:center;gap:6px;flex-shrink:0}.nav-search input{width:136px;padding:7px 10px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.22);color:#fff;font-size:12.5px;border-radius:var(--radius)}.nav-search input::placeholder{color:#B3C5D4}.mobile-search{display:none;padding:12px 0 4px}.nav-toggle{display:none;background:none;border:1px solid rgba(255,255,255,.35);color:#fff;padding:7px 12px;border-radius:var(--radius);font-size:13px;cursor:pointer;flex-shrink:0}.btn,button{display:inline-flex;align-items:center;justify-content:center;gap:7px;font:600 13.5px/1 var(--sans);padding:11px 18px;border-radius:var(--radius);border:1px solid transparent;cursor:pointer;background:var(--gold);color:var(--navy);transition:background .15s,border-color .15s,transform .12s;text-decoration:none}.btn:hover,button:hover{background:var(--gold-l);color:var(--navy)}.btn.primary{background:var(--navy);color:#fff}.btn.primary:hover{background:var(--navy-3);color:#fff}.btn.forest{background:var(--forest);color:#fff}.btn.forest:hover{background:var(--forest-2);color:#fff}.btn.outline{background:transparent;border-color:rgba(255,255,255,.45);color:#fff}.btn.outline:hover{background:rgba(255,255,255,.1);color:#fff}.btn.ghost{background:#fff;border-color:var(--line-strong);color:var(--ink)}.btn.ghost:hover{border-color:var(--navy);color:var(--navy);background:#F2F4F3}.btn.danger{background:var(--danger-bg);border-color:#E2BDB6;color:var(--danger)}.btn.danger:hover{background:#F6DBD5}.btn.sm{padding:7px 12px;font-size:12.5px}.actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.hero{background:linear-gradient(125deg,#081827 0%,#0E2841 55%,#143C37 100%);color:#fff;position:relative;overflow:hidden;border-bottom:1px solid #0B1F33}.hero::after{content:"";position:absolute;right:-90px;top:-90px;width:460px;height:460px;border:1px solid rgba(201,166,84,.16);border-radius:50%;pointer-events:none}.hero::before{content:"";position:absolute;right:-20px;top:-20px;width:320px;height:320px;border:1px solid rgba(201,166,84,.1);border-radius:50%;pointer-events:none}.hero-inner{display:grid;grid-template-columns:1.35fr .65fr;gap:48px;align-items:end;padding:74px 0 68px;position:relative;z-index:1}.eyebrow{display:inline-block;font:700 11.5px/1.2 var(--sans);letter-spacing:.14em;text-transform:uppercase;color:var(--gold)}.hero .eyebrow{color:var(--gold-l)}.hero h1{font:600 clamp(38px,5.2vw,62px)/1.08 var(--serif);margin:14px 0 12px;letter-spacing:-.02em;color:#fff}.hero .tagline{font:italic 400 clamp(20px,2.4vw,26px)/1.3 var(--serif);color:#E8CD84;margin-bottom:16px}.hero .lead{max-width:640px;font-size:16.5px;color:#D8E4ED;margin:0 0 28px}.hero-panel{background:rgba(255,255,255,.06);border:1px solid rgba(201,166,84,.28);padding:24px;border-radius:var(--radius)}.hero-panel h3{font:600 16px/1.3 var(--serif);margin:0 0 14px;color:#E8CD84}.hero-stat{display:grid;grid-template-columns:1fr 1fr;gap:14px;border-top:1px solid rgba(255,255,255,.12);padding-top:14px}.hero-stat div b{display:block;font:600 26px/1.1 var(--serif);color:#fff}.hero-stat div span{font-size:12px;color:#B8CBD8}.section{padding:64px 0}.section.alt{background:#FFFFFF;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.section.dark-band{background:var(--navy);color:#E7EEF3}.section.dark-band h2,.section.dark-band h3{color:#fff}.section.dark-band p{color:#C8D6E1}.section-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:28px;padding-bottom:14px;border-bottom:1px solid var(--line)}.section-head h2{font:600 clamp(26px,3.2vw,36px)/1.18 var(--serif);margin:6px 0 0;letter-spacing:-.015em;color:var(--navy)}.section-link{font-size:13.5px;font-weight:600;color:var(--forest);white-space:nowrap}.section-link:hover{text-decoration:underline}.page-head{background:#fff;border-bottom:1px solid var(--line);padding:44px 0 34px}.page-head h1{font:600 clamp(30px,4vw,46px)/1.15 var(--serif);margin:8px 0 10px;color:var(--navy);letter-spacing:-.018em;max-width:900px}.page-head .lead{max-width:740px;font-size:17px;color:var(--muted);margin:0}.breadcrumb{font-size:12.5px;color:var(--subtle);margin-bottom:12px}.breadcrumb a{color:var(--forest)}.page-body{padding:44px 0 72px;min-height:48vh}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}.grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px}.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:24px;display:flex;flex-direction:column;gap:10px;transition:border-color .16s,box-shadow .16s;min-width:0}.card:hover{border-color:var(--gold);box-shadow:var(--shadow)}.card h3{font:600 20px/1.28 var(--serif);margin:0;color:var(--navy)}.card h3 a:hover{color:var(--forest)}.card p{margin:0;color:var(--muted);font-size:14.5px;flex:1}.card .cover{width:100%;height:175px;object-fit:cover;border-radius:2px;margin-bottom:4px;background:#E8ECE9}.card-foot{display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid #EEF1EE;font-size:13px;color:var(--subtle)}.card-link{font-weight:600;color:var(--forest);font-size:13.5px}.card-field{border-top:3px solid var(--navy)}.card-field .field-num{font:600 12px/1 var(--mono);color:var(--gold);letter-spacing:.08em}.split{display:grid;grid-template-columns:1.35fr 1fr;gap:40px;align-items:start}.callout{background:linear-gradient(140deg,var(--forest) 0%,#0E312C 100%);color:#fff;padding:34px;border-radius:var(--radius);border-left:4px solid var(--gold)}.callout h2,.callout h3{font:600 26px/1.22 var(--serif);margin:6px 0 12px;color:#fff}.callout p{color:#DCEBE6;margin:0 0 22px}.empty{background:#fff;border:1px dashed var(--line-strong);border-radius:var(--radius);padding:28px;color:var(--muted);font-size:14.5px}.empty strong{display:block;color:var(--navy);margin-bottom:4px;font-family:var(--serif);font-size:18px}.pill{display:inline-flex;align-items:center;padding:3px 9px;border-radius:2px;font:700 11px/1.2 var(--sans);letter-spacing:.05em;text-transform:uppercase;background:var(--forest-bg);color:var(--forest)}.pill.gold{background:var(--gold-bg);color:#7E601D}.pill.navy{background:#E8EEF3;color:var(--navy)}.pill.warn{background:var(--warn-bg);color:var(--warn)}.pill.danger{background:var(--danger-bg);color:var(--danger)}.meta{font-size:13px;color:var(--subtle)}.mono{font-family:var(--mono);font-size:12.5px}.article-layout{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:44px;align-items:start}.article-sheet{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:40px 44px}.article-cover{width:100%;max-height:420px;object-fit:cover;border-radius:2px;margin:20px 0 26px}.article-lead{font:400 19px/1.55 var(--serif);color:#263946;padding:18px 22px;background:#F4F6F5;border-left:3px solid var(--gold);margin:18px 0 28px}.prose{font-size:16.5px;line-height:1.8;color:#1F313D;overflow-wrap:anywhere}.prose h2{font:600 26px/1.26 var(--serif);margin:34px 0 12px;color:var(--navy);border-bottom:1px solid #ECEFEB;padding-bottom:6px}.prose h3{font:600 21px/1.3 var(--serif);margin:26px 0 10px;color:var(--navy)}.prose h4{font:600 17px/1.35 var(--sans);margin:20px 0 8px;color:var(--forest)}.prose p{margin:0 0 16px}.prose blockquote{margin:22px 0;padding:16px 22px;background:var(--gold-bg);border-left:3px solid var(--gold);font:italic 17px/1.6 var(--serif);color:#2B3842}.prose ul,.prose ol{margin:0 0 18px;padding-left:24px}.prose li{margin-bottom:6px}.prose code{font-family:var(--mono);font-size:13.5px;background:#EEF1EE;padding:2px 5px;border-radius:2px}.prose a{color:var(--forest);text-decoration:underline;text-underline-offset:2px}.md-fig{margin:22px 0}.md-fig figcaption{font-size:12.5px;color:var(--subtle);margin-top:6px;text-align:center}.ref-box{margin-top:34px;padding-top:22px;border-top:2px solid var(--navy)}.ref-list{padding-left:22px;font-size:14px;color:var(--muted)}.ref-list li{margin-bottom:8px}.aside-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:22px;margin-bottom:18px}.aside-card h3{font:600 16px/1.25 var(--serif);margin:0 0 12px;color:var(--navy);padding-bottom:8px;border-bottom:1px solid var(--line)}.cite-text{font-size:13px;background:#F7F6F2;border:1px solid var(--line);padding:12px;border-radius:2px;color:#273B47;margin:0 0 10px;line-height:1.5}.disclaimer{background:var(--warn-bg);border-left:3px solid var(--gold);padding:13px 16px;font-size:13.5px;color:#5D4715;margin-top:24px}.avatar{width:68px;height:68px;border-radius:50%;object-fit:cover;background:var(--navy);color:var(--gold-l);display:grid;place-items:center;font:600 22px var(--serif);flex-shrink:0;border:2px solid var(--gold)}.avatar.lg{width:112px;height:112px;font-size:34px}.researcher-top{display:flex;gap:14px;align-items:center}.filters{display:flex;flex-wrap:wrap;gap:12px;align-items:end;background:#fff;border:1px solid var(--line);padding:18px;border-radius:var(--radius);margin-bottom:26px}.filters>div{flex:1;min-width:170px}.form-card{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:28px;box-shadow:var(--shadow)}.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}label{display:block;font-size:13px;font-weight:600;color:var(--navy);margin:14px 0 5px}.filters label{margin-top:0}input,select,textarea{width:100%;font:inherit;font-size:14.5px;padding:10px 12px;border:1px solid var(--line-strong);border-radius:var(--radius);background:#fff;color:var(--ink);min-width:0}textarea{min-height:120px;resize:vertical}input[type=checkbox],input[type=radio]{width:auto;margin:0}.check-row{display:flex;align-items:start;gap:10px;margin:16px 0;font-size:13.5px;color:var(--muted)}.check-row input{margin-top:4px}.notice{padding:13px 16px;border-radius:var(--radius);background:var(--forest-bg);border-left:4px solid var(--forest);color:#143B32;margin:0 0 18px;font-size:14px}.notice.error{background:var(--danger-bg);border-left-color:var(--danger);color:#6B1F15}.notice.warn{background:var(--warn-bg);border-left-color:var(--gold);color:#61440E}.help{font-size:12.5px;color:var(--subtle);margin-top:4px}.table-wrap{overflow-x:auto;background:#fff;border:1px solid var(--line);border-radius:var(--radius);margin:14px 0}table{width:100%;border-collapse:collapse;font-size:14px}th{background:#F1F3F1;color:var(--navy);font-weight:600;font-size:12.5px;text-transform:uppercase;letter-spacing:.04em;text-align:left;padding:11px 14px;border-bottom:1px solid var(--line)}td{padding:12px 14px;border-bottom:1px solid #ECEFED;vertical-align:top}tr:last-child td{border-bottom:0}.pagination{display:flex;gap:10px;align-items:center;margin:28px 0 0;flex-wrap:wrap}.sulteng-map{width:100%;height:auto;display:block;border-radius:var(--radius);border:1px solid var(--line)}.map-node{cursor:pointer}.map-node:focus{outline:none}.map-label{fill:#E8EEF3;font-size:10.5px;font-family:var(--sans);font-weight:500;pointer-events:none;paint-order:stroke;stroke:#0B1F33;stroke-width:3px}.map-label.active{fill:#E6C97D;font-weight:700}.bar-chart{width:100%;height:auto;display:block}.region-panel{background:#fff;border:1px solid var(--line);border-radius:var(--radius);padding:20px}.site-footer{background:var(--navy);color:#C4D2DD;padding:52px 0 28px;border-top:3px solid var(--gold)}.foot-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1.2fr;gap:34px;padding-bottom:34px;border-bottom:1px solid rgba(255,255,255,.1)}.site-footer h4{font:600 13px/1.2 var(--sans);text-transform:uppercase;letter-spacing:.1em;color:var(--gold-l);margin:0 0 14px}.site-footer ul{list-style:none;margin:0;padding:0}.site-footer li{margin-bottom:8px;font-size:13.5px}.site-footer a:hover{color:#fff;text-decoration:underline}.foot-bottom{display:flex;justify-content:space-between;align-items:center;padding-top:20px;font-size:12.5px;color:#93A8B8;gap:14px;flex-wrap:wrap}.cms-shell{display:grid;grid-template-columns:258px minmax(0,1fr);min-height:100vh;background:#F3F4F2}.cms-side{background:var(--navy);color:#DCE5EC;display:flex;flex-direction:column;position:sticky;top:0;height:100vh;overflow-y:auto;border-right:1px solid #091726}.cms-brand{padding:20px 18px;border-bottom:1px solid rgba(255,255,255,.09);display:flex;align-items:center;gap:11px}.cms-brand b{display:block;font:700 15px/1.1 var(--serif);letter-spacing:.06em;color:#fff}.cms-brand small{font-size:10.5px;color:var(--gold-l);text-transform:uppercase;letter-spacing:.08em}.cms-nav{padding:14px 10px;flex:1}.cms-group{font:700 10px/1 var(--sans);letter-spacing:.12em;text-transform:uppercase;color:#7D96AB;padding:12px 10px 6px}.cms-nav a{display:flex;align-items:center;justify-content:space-between;padding:9px 12px;border-radius:var(--radius);font-size:13.5px;color:#D4E0E9;margin-bottom:2px}.cms-nav a:hover{background:rgba(255,255,255,.08);color:#fff}.cms-nav a.active{background:var(--forest);color:#fff;border-left:3px solid var(--gold)}.cms-user{padding:14px 16px;border-top:1px solid rgba(255,255,255,.1);background:#081827}.cms-user b{display:block;font-size:13.5px;color:#fff}.cms-user small{display:block;font-size:11.5px;color:var(--gold-l);margin-bottom:10px}.cms-main{min-width:0;display:flex;flex-direction:column}.cms-top{background:#fff;border-bottom:1px solid var(--line);padding:14px 28px;display:flex;align-items:center;justify-content:space-between;gap:16px}.cms-top h1{font:600 22px/1.2 var(--serif);margin:0;color:var(--navy)}.cms-body{padding:26px 28px 56px;max-width:1280px;width:100%}.kpi{background:#fff;border:1px solid var(--line);border-top:3px solid var(--forest);border-radius:var(--radius);padding:18px 20px}.kpi.gold{border-top-color:var(--gold)}.kpi.navy{border-top-color:var(--navy)}.kpi span{display:block;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--subtle)}.kpi b{display:block;font:600 30px/1.15 var(--serif);color:var(--navy);margin-top:6px}.cms-toggle{display:none;background:var(--navy);color:#fff;border:0;padding:8px 12px;border-radius:var(--radius)}.editor-bar{display:flex;flex-wrap:wrap;gap:5px;padding:8px;background:#F1F3F1;border:1px solid var(--line-strong);border-bottom:0;border-radius:var(--radius) var(--radius) 0 0}.editor-bar button{background:#fff;border:1px solid var(--line-strong);color:var(--navy);padding:5px 9px;font-size:12px;font-weight:600}.editor-bar button:hover{background:var(--gold-bg);border-color:var(--gold)}.editor-area{border-radius:0 0 var(--radius) var(--radius);font-family:var(--mono);font-size:13.5px;min-height:290px}.editor-preview{background:#fff;border:1px solid var(--line-strong);border-radius:var(--radius);padding:18px 22px;min-height:290px;max-height:500px;overflow-y:auto}.timeline{border-left:2px solid var(--line-strong);padding-left:16px;margin:14px 0}.timeline-item{position:relative;margin-bottom:14px;font-size:13.5px}.timeline-item::before{content:"";position:absolute;left:-22px;top:6px;width:10px;height:10px;border-radius:50%;background:var(--gold);border:2px solid #fff}.auth-wrap{min-height:76vh;display:grid;place-items:center;padding:40px 20px}.auth-card{width:100%;max-width:430px;background:#fff;border:1px solid var(--line);border-top:4px solid var(--navy);border-radius:var(--radius);padding:34px;box-shadow:var(--shadow)}.auth-card h1{font:600 28px/1.2 var(--serif);margin:12px 0 6px;color:var(--navy)}.map-node.selected .node-dot{fill:#E6C97D!important}.map-node.selected .node-halo{fill:#E6C97D!important;opacity:.34}.map-node.selected .map-label{fill:#E6C97D!important;font-weight:700}@media(max-width:1180px){.nav-search{display:none}}@media(max-width:1024px){.hero-inner,.split,.article-layout{grid-template-columns:1fr}.grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}.foot-grid{grid-template-columns:1fr 1fr}.nav-links{gap:12px;font-size:12.5px}.cms-shell{grid-template-columns:1fr}.cms-side{display:none;position:fixed;left:0;top:0;width:258px;z-index:80}.cms-side.open{display:flex}.cms-toggle{display:inline-flex}}@media(max-width:900px){.nav-toggle{display:inline-flex}.nav-links{display:none;position:absolute;top:74px;left:0;right:0;background:var(--navy-2);flex-direction:column;align-items:stretch;padding:12px 18px 18px;border-bottom:2px solid var(--gold);gap:0}.nav-links.open{display:flex}.nav-links a{padding:11px 0;border-bottom:1px solid rgba(255,255,255,.1)}.mobile-search{display:flex;gap:8px;margin-top:10px}.mobile-search input{flex:1;padding:9px 11px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.24);color:#fff;font-size:13.5px}.mobile-search input::placeholder{color:#C3D2DE}}@media(max-width:760px){.wrap{padding:0 16px}.site-utility .wrap{flex-direction:column;align-items:start;gap:4px}.site-utility a{margin:0 12px 0 0}.nav-row{gap:10px;min-height:66px}.nav-links{top:66px}.brand{flex:1;flex-shrink:1;gap:9px}.brand svg{width:34px;height:34px}.brand-text b{font-size:15.5px;letter-spacing:.04em}.brand-text small{font-size:9px;letter-spacing:.04em;white-space:normal;line-height:1.2}.grid,.grid-2,.grid-4,.form-row,.foot-grid{grid-template-columns:1fr}.hero-inner{padding:44px 0 40px;gap:26px}.section{padding:42px 0}.section-head{flex-direction:column;align-items:start}.article-sheet,.form-card,.cms-body{padding:20px 16px}.cms-top{padding:14px 16px}}@media print{.site-utility,.site-header,.site-footer,.aside-card,.actions,.filters{display:none!important}.article-layout{grid-template-columns:1fr}.article-sheet{border:0;padding:0}}`;

/* --- src/public-pages.mjs --- */
function publicLayout({ title, body, desc, path = '/', origin, settings, nonce, activeNav = '/', jsonLd = null, ogImage = '' }) {
  const orgName = settings.org_name || 'BANUA RESEARCH';
  const tagline = settings.org_tagline || 'Evidence for Better Regional Policy';
  const metaDesc = desc || settings.seo_default_desc || tagline;
  const canonical = origin + (path === '/' ? '/' : path);
  const fullTitle = path === '/' ? `${orgName} — ${tagline}` : `${title} | ${orgName}`;
  const ld = jsonLd || {
    '@context': 'https://schema.org',
    '@type': 'ResearchOrganization',
    name: orgName,
    description: metaDesc,
    url: origin,
    areaServed: 'Sulawesi Tengah, Indonesia'
  };
  const socialLinks = [
    settings.social_linkedin && `<a href="${E(safeUrl(settings.social_linkedin, false))}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`,
    settings.social_instagram && `<a href="${E(safeUrl(settings.social_instagram, false))}" target="_blank" rel="noopener noreferrer">Instagram</a>`,
    settings.social_x && `<a href="${E(safeUrl(settings.social_x, false))}" target="_blank" rel="noopener noreferrer">X / Twitter</a>`
  ].filter(Boolean).join('');

  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${E(fullTitle)}</title>
<meta name="description" content="${E(metaDesc)}">
<link rel="canonical" href="${E(canonical)}">
<meta property="og:type" content="${path.startsWith('/publikasi/') ? 'article' : 'website'}">
<meta property="og:title" content="${E(fullTitle)}">
<meta property="og:description" content="${E(metaDesc)}">
<meta property="og:url" content="${E(canonical)}">
<meta property="og:site_name" content="${E(orgName)}">
${ogImage ? `<meta property="og:image" content="${E(ogImage)}">` : ''}
<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}">
<meta name="twitter:title" content="${E(fullTitle)}">
<meta name="twitter:description" content="${E(metaDesc)}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;0,6..72,700;1,6..72,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<script type="application/ld+json" nonce="${nonce}">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<style>${CSS}</style>
</head>
<body>
<div class="site-utility"><div class="wrap"><span>Lembaga Riset Independen &amp; Pusat Pengetahuan Kebijakan Publik · Sulawesi Tengah</span><div><a href="/pusat-data">Pusat Data Regional</a><a href="/kerja-sama">Ajukan Riset</a><a href="/admin">Portal Admin</a></div></div></div>
<header class="site-header"><div class="wrap"><div class="nav-row">
  <a href="/" class="brand">${brandEmblem(40)}<span class="brand-text"><b>${E(orgName)}</b><small>${E(tagline)}</small></span></a>
  <button type="button" class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mainNav">Menu</button>
  <nav class="nav-links" id="mainNav" aria-label="Navigasi utama">${NAV.map(([u, n]) => `<a href="${u}" class="${activeNav === u ? 'active' : ''}">${n}</a>`).join('')}<form action="/publikasi" class="mobile-search" role="search"><input name="q" aria-label="Cari publikasi" placeholder="Cari publikasi…"><button class="btn sm" type="submit">Cari</button></form></nav>
  <form action="/publikasi" class="nav-search" role="search"><input name="q" aria-label="Cari publikasi" placeholder="Cari publikasi…"><button class="btn sm" type="submit">Cari</button></form>
</div></div></header>
<main>${body}</main>
<footer class="site-footer"><div class="wrap">
  <div class="foot-grid">
    <div><div class="brand">${brandEmblem(40)}<span class="brand-text"><b>${E(orgName)}</b><small>${E(tagline)}</small></span></div><p style="font-size:13.5px;margin:14px 0 0;max-width:340px;color:#B9C9D5">${E(settings.org_description)}</p>${socialLinks ? `<p style="margin-top:12px;font-size:13px">${socialLinks}</p>` : ''}</div>
    <div><h4>Institusi</h4><ul><li><a href="/tentang">Tentang Kami</a></li><li><a href="/bidang-kajian">Bidang Kajian</a></li><li><a href="/peneliti">Tim Peneliti</a></li><li><a href="/pusat-data">Pusat Data Sulteng</a></li></ul></div>
    <div><h4>Publikasi</h4><ul>${PUB_KINDS.map(k => `<li><a href="/publikasi?jenis=${encodeURIComponent(k)}">${E(k)}</a></li>`).join('')}<li><a href="/kerja-sama">Kerja Sama Riset</a></li></ul></div>
    <div><h4>Kontak &amp; Akses</h4><ul><li>${E(settings.contact_address)}</li><li><a href="mailto:${E(settings.contact_email)}">${E(settings.contact_email)}</a></li><li>${E(settings.contact_hours)}</li><li><a href="/kontak">Formulir Kontak</a> · <a href="/privasi">Privasi</a></li></ul></div>
  </div>
  <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${E(orgName)}. Seluruh hak dilindungi.</span><span><a href="/sitemap.xml">Sitemap</a> · <a href="/admin">Dashboard Admin</a></span></div>
</div></footer>
<script nonce="${nonce}">
const nt=document.getElementById('navToggle'),mn=document.getElementById('mainNav');
if(nt&&mn)nt.addEventListener('click',()=>{const o=mn.classList.toggle('open');nt.setAttribute('aria-expanded',String(o))});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>{navigator.clipboard?.writeText(b.dataset.copy).then(()=>{const t=b.textContent;b.textContent='Tersalin';setTimeout(()=>b.textContent=t,1600)})}));
document.querySelectorAll('.map-node[role="button"]').forEach(n=>{
  const show=()=>{document.querySelectorAll('.map-node').forEach(x=>x.classList.remove('selected'));n.classList.add('selected');const p=document.getElementById('regionDetail');if(!p)return;const v=n.dataset.val;p.innerHTML='<span class="eyebrow">Wilayah Terpilih</span><h3 style="margin:6px 0 8px;font-family:var(--serif);color:var(--navy)">'+n.dataset.name+'</h3><p class="meta">Kode Kemendagri: '+n.dataset.code+(n.dataset.capital?' · Ibu Kota: '+n.dataset.capital:'')+(n.dataset.area?' · Luas: '+Number(n.dataset.area).toLocaleString('id-ID')+' km²':'')+'</p>'+(v?'<div style="margin-top:12px;padding:12px;background:var(--forest-bg);border-left:3px solid var(--forest)"><b>Nilai indikator: '+v+'</b></div>':'<p class="help" style="margin-top:10px">Belum ada titik data resmi yang dipublikasikan untuk wilayah ini.</p>')};
  n.addEventListener('click',show);n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}});
});
</script>
</body></html>`;
}

function pageHeader(title, subtitle = '', crumbs = [], eyebrow = 'Banua Research') {
  const bc = crumbs.length ? `<div class="breadcrumb"><a href="/">Beranda</a>${crumbs.map(([u, l]) => u ? ` / <a href="${E(u)}">${E(l)}</a>` : ` / <span>${E(l)}</span>`).join('')}</div>` : '';
  return `<section class="page-head"><div class="wrap">${bc}<div class="eyebrow">${E(eyebrow)}</div><h1>${E(title)}</h1>${subtitle ? `<p class="lead">${E(subtitle)}</p>` : ''}</div></section>`;
}

const pubCover = p => {
  if (p.cover_media_id) return `/media/${encodeURIComponent(p.cover_media_id)}`;
  const u = safeUrl(p.cover, true);
  return u;
};

function pubCard(p) {
  const img = pubCover(p);
  const pillCls = p.kind === 'Policy Brief' ? 'pill gold' : p.kind === 'Laporan Riset' ? 'pill navy' : 'pill';
  return `<article class="card">
    ${img ? `<img class="cover" src="${E(img)}" alt="${E(p.title)}" loading="lazy">` : ''}
    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center"><span class="${pillCls}">${E(p.kind)}</span>${p.number ? `<span class="meta mono">${E(p.number)}</span>` : ''}</div>
    <h3><a href="/publikasi/${E(p.slug)}">${E(p.title)}</a></h3>
    <p>${E(p.summary)}</p>
    <div class="card-foot"><span>${E(p.author)}${p.published_at ? ' · ' + E(formatShortDate(p.published_at)) : ''}</span><a class="card-link" href="/publikasi/${E(p.slug)}">Baca →</a></div>
  </article>`;
}

const pubGrid = (list, emptyTitle, emptyDesc) => list.length
  ? `<div class="grid">${list.map(pubCard).join('')}</div>`
  : `<div class="empty"><strong>${E(emptyTitle)}</strong>${E(emptyDesc)}</div>`;

function fieldGrid(fields) {
  return `<div class="grid">${fields.map((x, i) => `<article class="card card-field">
    <div class="field-num">0${i + 1} · BIDANG KAJIAN</div>
    <h3><a href="/bidang-kajian/${E(x.slug)}">${E(x.name)}</a></h3>
    <p>${E(x.description)}</p>
    <div class="card-foot"><span>Fokus Sulawesi Tengah</span><a class="card-link" href="/bidang-kajian/${E(x.slug)}">Jelajahi →</a></div>
  </article>`).join('')}</div>`;
}

function researcherCard(r) {
  const img = safeUrl(r.photo, true);
  const av = img ? `<img class="avatar" src="${E(img)}" alt="${E(r.name)}" loading="lazy">` : `<div class="avatar">${E(initials(r.name))}</div>`;
  return `<article class="card">
    <div class="researcher-top">${av}<div><h3><a href="/peneliti/${E(r.slug)}">${E(r.name)}</a></h3><div class="meta">${E(r.title || 'Peneliti')}</div></div></div>
    <p>${E(r.expertise)}</p>
    <div class="card-foot"><span>${E(r.education ? r.education.split('\n')[0].slice(0, 42) : 'Tim Peneliti')}</span><a class="card-link" href="/peneliti/${E(r.slug)}">Profil →</a></div>
  </article>`;
}

function noticeBox(msg, type = 'ok') {
  return `<div class="notice ${type === 'error' ? 'error' : type === 'warn' ? 'warn' : ''}">${E(msg)}</div>`;
}

function inquiryForm(coop, f = new Map(), err = '') {
  const val = k => String(f.get(k) || '');
  return (err ? noticeBox(err, 'error') : '') + `<form class="form-card" method="post" enctype="multipart/form-data">
    <div class="form-row">
      <div><label for="name">Nama lengkap *</label><input id="name" name="name" value="${E(val('name'))}" required maxlength="180"></div>
      <div><label for="email">Email resmi *</label><input id="email" name="email" type="email" value="${E(val('email'))}" required maxlength="180"></div>
    </div>
    <div class="form-row">
      <div><label for="phone">Nomor telepon / WhatsApp</label><input id="phone" name="phone" value="${E(val('phone'))}" maxlength="40" placeholder="08xx…"></div>
      <div><label for="institution">${coop ? 'Institusi / Lembaga *' : 'Institusi / Afiliasi'}</label><input id="institution" name="institution" value="${E(val('institution'))}" ${coop ? 'required' : ''} maxlength="200"></div>
    </div>
    ${coop ? `<label for="service">Jenis layanan riset *</label><select id="service" name="service" required>${SERVICE_NAMES.map(s => `<option${s === val('service') ? ' selected' : ''}>${E(s)}</option>`).join('')}</select>` : ''}
    <label for="topic">${coop ? 'Topik atau judul rencana riset *' : 'Subjek pesan *'}</label><input id="topic" name="topic" value="${E(val('topic'))}" required maxlength="220">
    <label for="message">${coop ? 'Deskripsi kebutuhan, ruang lingkup, dan lini masa *' : 'Isi pesan *'}</label><textarea id="message" name="message" required maxlength="6000">${E(val('message'))}</textarea>
    ${coop ? '<label for="document">Dokumen pendukung / KAK (PDF atau DOCX, maks. 10 MB)</label><input type="file" id="document" name="document" accept=".pdf,.docx"><div class="help">Dokumen disimpan secara privat dan hanya dapat diakses oleh pengelola berwenang.</div>' : ''}
    <label class="check-row"><input type="checkbox" name="consent" required><span>Saya menyetujui penggunaan data yang dikirimkan untuk keperluan tindak lanjut sesuai <a href="/privasi" style="text-decoration:underline;color:var(--forest)">Kebijakan Privasi</a> Banua Research.</span></label>
    <button type="submit" class="btn primary">${coop ? 'Kirim Pengajuan Kerja Sama' : 'Kirim Pesan'}</button>
  </form>`;
}

async function handlePublic(req, env, u, p) {
  const origin = resolvePublicOrigin(req, env);
  const nonce = makeNonce();
  const post = req.method === 'POST';

  if (p === '/favicon.svg' || p === '/favicon.ico') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="6" fill="#0B1F33"/><rect x="3" y="3" width="42" height="42" rx="4" fill="none" stroke="#C9A654" stroke-width="2"/><text x="24" y="31" text-anchor="middle" fill="#E6C97D" font-family="Georgia,serif" font-weight="700" font-size="20">BR</text></svg>`;
    return new Response(svg, { headers: { 'content-type': 'image/svg+xml', 'cache-control': 'public, max-age=604800' } });
  }
  if (p === '/robots.txt') {
    return new Response(`User-agent: *\nDisallow: /admin\nDisallow: /api/\nSitemap: ${origin}/sitemap.xml\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  if (p === '/sitemap.xml') {
    const [pubs, flds, res] = await Promise.all([
      rows(env, "SELECT slug, updated_at, published_at FROM publications WHERE status='published'"),
      rows(env, 'SELECT slug FROM fields'),
      rows(env, 'SELECT slug FROM researchers WHERE active=1')
    ]);
    const urls = [
      ...NAV.map(([x]) => ({ loc: origin + x })),
      { loc: origin + '/privasi' },
      ...flds.map(x => ({ loc: origin + '/bidang-kajian/' + x.slug })),
      ...res.map(x => ({ loc: origin + '/peneliti/' + x.slug })),
      ...pubs.map(x => ({ loc: origin + '/publikasi/' + x.slug, lastmod: (x.updated_at || x.published_at || '').slice(0, 10) }))
    ];
    const xml = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map(x => `<url><loc>${E(x.loc)}</loc>${x.lastmod ? `<lastmod>${E(x.lastmod)}</lastmod>` : ''}</url>`).join('') +
      '</urlset>';
    return new Response(xml, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
  }

  // Public media route (strictly rejects private files!)
  if (p.startsWith('/media/')) {
    const id = decodeURIComponent(p.slice(7)).split('/')[0];
    return serveMedia(env, id, { requirePublic: true });
  }

  // Public verified data API (JSON / CSV)
  if (p.startsWith('/api/data/')) {
    const raw = p.slice(10);
    const isCsv = raw.endsWith('.csv');
    const isJson = raw.endsWith('.json');
    if (!isCsv && !isJson) return Response.json({ error: 'Format harus .json atau .csv' }, { status: 400 });
    const indSlug = raw.replace(/\.(csv|json)$/, '');
    const ind = await first(env, 'SELECT * FROM data_indicators WHERE slug=?', indSlug);
    if (!ind) return Response.json({ error: 'Indikator tidak ditemukan' }, { status: 404 });
    const pts = await rows(env, 'SELECT dp.region_code, r.name AS region_name, dp.period, dp.value, dp.notes, dp.source_note, dp.updated_at FROM data_points dp JOIN regions r ON r.code=dp.region_code WHERE dp.indicator_slug=? ORDER BY dp.period DESC, dp.region_code', indSlug);
    if (isJson) return Response.json({ indicator: ind, count: pts.length, data: pts });
    const header = ['kode_wilayah', 'wilayah', 'periode', 'nilai', 'satuan', 'sumber', 'catatan', 'diperbarui'];
    const lines = [header.map(csvCell).join(','), ...pts.map(x => [x.region_code, x.region_name, x.period, x.value, ind.unit, x.source_note || ind.source_agency, x.notes || '', x.updated_at].map(csvCell).join(','))];
    return new Response(lines.join('\n'), { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="${ind.slug}.csv"`, 'x-content-type-options': 'nosniff' } });
  }

  const settings = await getSettings(env);
  const render = (opts, status = 200) => htmlRes(publicLayout({ ...opts, origin, settings, nonce }), status, nonce);

  // Beranda
  if (p === '/') {
    const [flds, featured, latest, briefs, team, pubCnt, indCnt, regs] = await Promise.all([
      rows(env, 'SELECT * FROM fields ORDER BY display_order, name'),
      rows(env, "SELECT * FROM publications WHERE status='published' AND featured=1 ORDER BY published_at DESC LIMIT 3"),
      rows(env, "SELECT * FROM publications WHERE status='published' ORDER BY published_at DESC LIMIT 6"),
      rows(env, "SELECT * FROM publications WHERE status='published' AND kind='Policy Brief' ORDER BY published_at DESC LIMIT 3"),
      rows(env, 'SELECT * FROM researchers WHERE active=1 ORDER BY display_order, name LIMIT 4'),
      first(env, "SELECT COUNT(*) AS n FROM publications WHERE status='published'"),
      first(env, 'SELECT COUNT(*) AS n FROM data_indicators'),
      rows(env, 'SELECT * FROM regions ORDER BY code')
    ]);
    const body = `
    <section class="hero"><div class="wrap"><div class="hero-inner">
      <div>
        <div class="eyebrow">Riset · Pengetahuan · Kebijakan Publik</div>
        <h1>${E(settings.org_name)}</h1>
        <div class="tagline">${E(settings.org_tagline)}.</div>
        <p class="lead">${E(settings.org_description)} Menghubungkan bukti empiris, analisis objektif, dan gagasan strategis untuk pembangunan daerah yang inklusif dan berkelanjutan.</p>
        <div class="actions"><a class="btn" href="/publikasi">Jelajahi Publikasi →</a><a class="btn outline" href="/pusat-data">Pusat Data Sulteng</a><a class="btn outline" href="/kerja-sama">Ajukan Kerja Sama</a></div>
      </div>
      <div class="hero-panel">
        <h3>Cakupan Kelembagaan</h3>
        <p style="font-size:13.5px;color:#CBD8E2;margin:0 0 14px">Lembaga riset independen berorientasi pada kualitas metodologi, transparansi sumber data resmi, dan relevansi kebijakan Sulawesi Tengah.</p>
        <div class="hero-stat">
          <div><b>${flds.length}</b><span>Bidang kajian utama</span></div>
          <div><b>${regs.filter(r => r.code !== '7200').length}</b><span>Kabupaten / kota</span></div>
          <div><b>${pubCnt?.n || 0}</b><span>Publikasi terbit</span></div>
          <div><b>${indCnt?.n || 0}</b><span>Indikator data resmi</span></div>
        </div>
      </div>
    </div></div></section>
    ${featured.length ? `<section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Pilihan Editorial</div><h2>Publikasi Unggulan</h2></div><a class="section-link" href="/publikasi">Lihat semua publikasi →</a></div>${pubGrid(featured, '', '')}</div></section>` : ''}
    <section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Wawasan Terkini</div><h2>Publikasi Terbaru</h2></div><a class="section-link" href="/publikasi">Arsip publikasi lengkap →</a></div>${pubGrid(latest, 'Naskah riset sedang melalui proses editorial.', 'Banua Research hanya menerbitkan publikasi yang telah lolos verifikasi data dan penelaahan editorial resmi. Tidak ada konten rekaan yang dipublikasikan.')}</div></section>
    <section class="section alt"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Bukti untuk Pengambilan Keputusan</div><h2>Policy Brief Terbaru</h2></div><a class="section-link" href="/publikasi?jenis=Policy+Brief">Semua Policy Brief →</a></div>${pubGrid(briefs, 'Policy Brief akan terbit setelah penelaahan selesai.', 'Setiap Policy Brief dilengkapi nomor seri resmi, tinjauan kebijakan, rekomendasi aplikatif, dan dokumen PDF lengkap.')}</div></section>
    <section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Fokus Penelitian Regional</div><h2>Enam Bidang Kajian Utama</h2></div><a class="section-link" href="/bidang-kajian">Selengkapnya →</a></div>${fieldGrid(flds)}</div></section>
    <section class="section dark-band"><div class="wrap split">
      <div><div class="eyebrow">Pengembangan Jangka Panjang</div><h2 style="font:600 clamp(26px,3vw,36px)/1.18 var(--serif);margin:8px 0 14px">Pusat Data Sulawesi Tengah</h2><p>Arsitektur data regional untuk memetakan indikator kependudukan, kemiskinan, ekonomi, pangan, pertambangan, pendidikan, kesehatan, infrastruktur, dan APBD di seluruh 13 kabupaten/kota. Setiap indikator wajib mencantumkan sumber resmi, periode, satuan, dan tanggal pembaruan.</p><div class="actions" style="margin-top:20px"><a class="btn" href="/pusat-data">Buka Pusat Data →</a></div></div>
      <div>${sultengMapSvg(regs)}</div>
    </div></section>
    <section class="section alt"><div class="wrap split">
      <div><div class="eyebrow">Profil Singkat Lembaga</div><h2 style="font:600 clamp(26px,3vw,36px)/1.18 var(--serif);margin:8px 0 14px">Riset independen untuk kebijakan daerah yang lebih baik.</h2><p style="color:var(--muted)">${E(settings.about_profile)}</p><div class="actions" style="margin-top:18px"><a class="btn primary" href="/tentang">Kenali Banua Research →</a></div></div>
      <div class="callout"><div class="eyebrow" style="color:#E8CD84">Kolaborasi Riset</div><h2>Bermitra dalam riset &amp; evaluasi kebijakan.</h2><p>Kami melayani kajian kebijakan publik, evaluasi program pemerintah, survei sosial ekonomi, analisis data daerah, penyusunan Policy Brief, hingga studi kelayakan.</p><a class="btn" href="/kerja-sama">Ajukan Kerja Sama →</a></div>
    </div></section>
    <section class="section"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Peneliti &amp; Analis</div><h2>Tim Peneliti</h2></div><a class="section-link" href="/peneliti">Direktori peneliti →</a></div>${team.length ? `<div class="grid-4">${team.map(researcherCard).join('')}</div>` : '<div class="empty"><strong>Direktori peneliti dalam tahap verifikasi.</strong>Profil lengkap tim peneliti akan ditampilkan setelah biodata, riwayat pendidikan, dan bidang kepakaran disetujui secara resmi.</div>'}</div></section>`;
    return render({ title: 'Beranda', body, path: '/', activeNav: '/' });
  }

  // Tentang Kami
  if (p === '/tentang') {
    const bullets = txt => {
      const lines = String(txt || '').split('\n').map(s => s.trim()).filter(Boolean);
      let intro = '';
      if (lines.length > 1 && lines[0].endsWith(':')) intro = `<p>${E(lines.shift())}</p>`;
      const isOrdered = lines.length > 0 && lines.every(s => /^\d+\.\s+/.test(s));
      const tag = isOrdered ? 'ol' : 'ul';
      const items = lines.map(s => `<li style="margin-bottom:8px">${E(isOrdered ? s.replace(/^\d+\.\s+/, '') : s)}</li>`).join('');
      return `${intro}<${tag} style="padding-left:22px;color:var(--ink)">${items}</${tag}>`;
    };
    const body = pageHeader('Tentang Banua Research', settings.org_description, [['', 'Tentang Kami']], 'Profil Kelembagaan') +
      `<div class="wrap page-body"><div class="article-layout"><div>
        <div class="article-sheet">
          <div class="prose">
            <h2>Profil Lembaga</h2><p>${E(settings.about_profile)}</p>
            <h2>Sejarah Pembentukan</h2><p>${E(settings.about_history)}</p>
            <h2>Visi</h2><blockquote>${E(settings.about_vision)}</blockquote>
            <h2>Misi</h2>${bullets(settings.about_mission)}
            <h2>Nilai dan Prinsip</h2>${bullets(settings.about_values)}
            <h2>Pendekatan Penelitian</h2>${bullets(settings.about_methodology)}
            <h2>Struktur Organisasi</h2>${bullets(settings.about_structure)}
            <h2>Tujuan Strategis Lembaga</h2>${bullets(settings.about_goals)}
          </div>
        </div>
      </div><aside>
        <div class="aside-card"><h3>Ringkasan Institusi</h3><p class="meta"><strong>Nama:</strong> ${E(settings.org_name)}</p><p class="meta"><strong>Tagline:</strong> ${E(settings.org_tagline)}</p><p class="meta"><strong>Basis:</strong> ${E(settings.contact_address)}</p><p class="meta"><strong>Email:</strong> ${E(settings.contact_email)}</p><a class="btn primary sm" href="/kerja-sama" style="width:100%;margin-top:8px">Ajukan Kolaborasi</a></div>
        <div class="aside-card"><h3>Navigasi Cepat</h3><p style="font-size:13.5px;margin:0;line-height:2"><a href="/bidang-kajian">→ Enam Bidang Kajian</a><br><a href="/publikasi">→ Katalog Publikasi</a><br><a href="/peneliti">→ Tim Peneliti</a><br><a href="/pusat-data">→ Pusat Data Sulteng</a></p></div>
      </aside></div></div>`;
    return render({ title: 'Tentang Kami', body, path: '/tentang', activeNav: '/tentang', desc: settings.about_profile.slice(0, 160) });
  }

  // Publikasi Index
  if (p === '/publikasi') {
    const q = (u.searchParams.get('q') || '').trim().slice(0, 120);
    const kind = u.searchParams.get('jenis') || '';
    const field = u.searchParams.get('bidang') || '';
    const pg = Math.min(10000, Math.max(1, Number(u.searchParams.get('halaman')) || 1));
    let w = "status='published'";
    const a = [];
    if (q) { w += ' AND (title LIKE ? OR summary LIKE ? OR author LIKE ? OR tags LIKE ?)'; a.push(...Array(4).fill('%' + q + '%')); }
    if (PUB_KINDS.includes(kind)) { w += ' AND kind=?'; a.push(kind); }
    if (field) { w += ' AND field=?'; a.push(field); }
    const [flds, totalRow, ps] = await Promise.all([
      rows(env, 'SELECT slug, name FROM fields ORDER BY display_order, name'),
      first(env, `SELECT COUNT(*) AS n FROM publications WHERE ${w}`, ...a),
      rows(env, `SELECT * FROM publications WHERE ${w} ORDER BY published_at DESC LIMIT 12 OFFSET ?`, ...a, (pg - 1) * 12)
    ]);
    const total = totalRow?.n || 0;
    const totalPg = Math.max(1, Math.ceil(total / 12));
    const link = n => '/publikasi?' + new URLSearchParams({ ...(q ? { q } : {}), ...(kind ? { jenis: kind } : {}), ...(field ? { bidang: field } : {}), halaman: String(n) });
    const body = pageHeader('Publikasi & Analisis', 'Kumpulan Artikel, Opini, Policy Brief, dan Laporan Riset terverifikasi dari Banua Research.', [['', 'Publikasi']], 'Katalog Pengetahuan') +
      `<div class="wrap page-body">
        <div class="actions" style="margin-bottom:18px">
          <a class="btn sm ${!kind ? 'primary' : 'ghost'}" href="/publikasi">Semua Kategori</a>
          ${PUB_KINDS.map(k => `<a class="btn sm ${kind === k ? 'primary' : 'ghost'}" href="/publikasi?jenis=${encodeURIComponent(k)}">${E(k)}</a>`).join('')}
        </div>
        <form class="filters" method="get">
          <div><label for="fq">Pencarian</label><input id="fq" name="q" value="${E(q)}" placeholder="Judul, penulis, kata kunci…"></div>
          <div><label for="fjenis">Kategori</label><select id="fjenis" name="jenis"><option value="">Semua kategori</option>${PUB_KINDS.map(k => `<option${k === kind ? ' selected' : ''}>${E(k)}</option>`).join('')}</select></div>
          <div><label for="fbidang">Bidang Kajian</label><select id="fbidang" name="bidang"><option value="">Semua bidang</option>${flds.map(x => `<option value="${E(x.slug)}"${x.slug === field ? ' selected' : ''}>${E(x.name)}</option>`).join('')}</select></div>
          <button type="submit" class="btn primary">Terapkan</button>
          <a class="btn ghost" href="/publikasi">Reset</a>
        </form>
        <p class="meta" style="margin-bottom:16px">Menampilkan <strong>${ps.length}</strong> dari <strong>${total}</strong> publikasi${q ? ` untuk "${E(q)}"` : ''}.</p>
        ${pubGrid(ps, 'Belum ada publikasi yang cocok.', 'Coba ubah kata kunci pencarian atau hapus filter kategori/bidang kajian. Publikasi baru akan tampil setelah disetujui dewan editorial.')}
        ${totalPg > 1 ? `<div class="pagination">${pg > 1 ? `<a class="btn ghost sm" href="${E(link(pg - 1))}">← Sebelumnya</a>` : ''}<span class="meta">Halaman ${pg} dari ${totalPg}</span>${pg < totalPg ? `<a class="btn ghost sm" href="${E(link(pg + 1))}">Berikutnya →</a>` : ''}</div>` : ''}
      </div>`;
    return render({ title: 'Publikasi', body, path: '/publikasi', activeNav: '/publikasi' });
  }

  // Detail Publikasi & Unduh PDF
  if (p.startsWith('/publikasi/')) {
    const parts = p.split('/');
    const pubSlug = parts[2];
    const isPdf = parts.length === 4 && parts[3] === 'pdf';
    if (parts.length > 4 || (parts.length === 4 && !isPdf)) return render({ title: 'Tidak Ditemukan', body: pageHeader('Halaman tidak ditemukan', '', [['/publikasi', 'Publikasi']]) + '<div class="wrap page-body"><a class="btn primary" href="/publikasi">Kembali ke Publikasi</a></div>' }, 404);
    const pub = await first(env, "SELECT p.*, f.name AS field_name FROM publications p LEFT JOIN fields f ON f.slug=p.field WHERE p.slug=? AND p.status='published'", pubSlug);
    if (!pub) return render({ title: 'Publikasi Tidak Ditemukan', body: pageHeader('Publikasi tidak ditemukan', '', [['/publikasi', 'Publikasi']]) + '<div class="wrap page-body"><a class="btn primary" href="/publikasi">Kembali ke Publikasi</a></div>' }, 404);
    if (isPdf) {
      if (!pub.pdf && !pub.pdf_media_id) return new Response('PDF tidak tersedia.', { status: 404 });
      await run(env, "INSERT INTO events(kind,publication) VALUES('download',?)", pubSlug);
      return serveMedia(env, pub.pdf_media_id || ('pub-' + pubSlug), { fallbackName: pub.pdf || (pubSlug + '.pdf'), forceDownload: true });
    }
    await run(env, "INSERT INTO events(kind,publication) VALUES('view',?)", pubSlug);
    const [related, stats] = await Promise.all([
      rows(env, "SELECT * FROM publications WHERE status='published' AND field=? AND slug!=? ORDER BY published_at DESC LIMIT 3", pub.field, pubSlug),
      first(env, "SELECT SUM(CASE WHEN kind='view' THEN 1 ELSE 0 END) AS views, SUM(CASE WHEN kind='download' THEN 1 ELSE 0 END) AS downloads FROM events WHERE publication=?", pubSlug)
    ]);
    const coverUrl = pubCover(pub);
    const rt = pub.reading_time || estimateReadingTime(pub.body);
    const yr = pub.published_at ? pub.published_at.slice(0, 4) : new Date().getFullYear();
    const cite = `${pub.author}${pub.co_authors ? ', ' + pub.co_authors : ''}. (${yr}). ${pub.title}. ${settings.org_name}. ${origin}/publikasi/${pub.slug}`;
    const tags = String(pub.tags || '').split(',').map(s => s.trim()).filter(Boolean);
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: pub.title,
      author: [{ '@type': 'Person', name: pub.author }],
      datePublished: pub.published_at,
      description: pub.seo_description || pub.summary,
      publisher: { '@type': 'Organization', name: settings.org_name }
    };
    const body = pageHeader(pub.title, pub.subtitle || '', [['/publikasi', 'Publikasi'], ['', pub.kind]], pub.kind + (pub.number ? ' · ' + pub.number : '')) +
      `<div class="wrap page-body"><div class="article-layout">
        <article class="article-sheet">
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:14px">
            <span class="pill ${pub.kind === 'Policy Brief' ? 'gold' : 'navy'}">${E(pub.kind)}</span>
            <a class="pill" href="/bidang-kajian/${E(pub.field)}">${E(pub.field_name || pub.field)}</a>
            <span class="meta">${E(formatDate(pub.published_at))} · ${rt} menit baca</span>
          </div>
          <p class="meta" style="margin:0 0 8px">Penulis: <strong>${pub.author_slug ? `<a href="/peneliti/${E(pub.author_slug)}" style="color:var(--forest);text-decoration:underline">${E(pub.author)}</a>` : E(pub.author)}</strong>${pub.co_authors ? `, ${E(pub.co_authors)}` : ''}</p>
          <div class="article-lead">${E(pub.summary)}</div>
          ${coverUrl ? `<img class="article-cover" src="${E(coverUrl)}" alt="${E(pub.title)}">` : ''}
          <div class="prose">${renderMarkdown(pub.body)}</div>
          ${pub.references_text ? `<div class="ref-box"><h3 style="font-family:var(--serif);margin:0 0 10px;color:var(--navy)">Referensi</h3>${renderReferences(pub.references_text)}</div>` : ''}
          ${pub.kind === 'Opini' ? '<div class="disclaimer">Pandangan dalam artikel opini ini merupakan pemikiran penulis dan tidak selalu mencerminkan posisi resmi Banua Research.</div>' : ''}
          ${tags.length ? `<div class="actions" style="margin-top:22px">${tags.map(t => `<a class="pill navy" href="/publikasi?q=${encodeURIComponent(t)}">#${E(t)}</a>`).join('')}</div>` : ''}
        </article>
        <aside>
          <div class="aside-card"><h3>Dokumen &amp; Aksi</h3>
            ${(pub.pdf || pub.pdf_media_id) ? `<a class="btn forest" href="/publikasi/${E(pub.slug)}/pdf" style="width:100%;margin-bottom:8px">Unduh PDF Lengkap</a>` : '<p class="meta">Versi PDF belum dilampirkan.</p>'}
            <button type="button" class="btn ghost sm" data-copy="${E(origin + '/publikasi/' + pub.slug)}" style="width:100%;margin-top:4px">Salin Tautan Publikasi</button>
            <p class="meta" style="margin:12px 0 0">Dilihat: ${stats?.views || 0} · Unduhan PDF: ${stats?.downloads || 0}</p>
          </div>
          <div class="aside-card"><h3>Kutipan (APA)</h3><p class="cite-text">${E(cite)}</p><button type="button" class="btn primary sm" data-copy="${E(cite)}" style="width:100%">Salin Kutipan</button></div>
          <div class="aside-card"><h3>Bidang Kajian Terkait</h3><p style="font-size:14px;margin:0 0 10px">${E(pub.field_name || pub.field)}</p><a class="card-link" href="/bidang-kajian/${E(pub.field)}">Lihat kajian lain di bidang ini →</a></div>
        </aside>
      </div>
      <section style="margin-top:52px"><div class="section-head"><div><div class="eyebrow">Bacaan Lanjutan</div><h2>Publikasi Terkait</h2></div></div>${pubGrid(related, 'Belum ada publikasi terkait lainnya.', 'Publikasi lain dalam bidang kajian ini akan tampil setelah diterbitkan.')}</section></div>`;
    return render({ title: pub.seo_title || pub.title, desc: pub.seo_description || pub.summary, body, path: '/publikasi/' + pub.slug, activeNav: '/publikasi', jsonLd, ogImage: coverUrl && /^https?:/.test(coverUrl) ? coverUrl : (coverUrl ? origin + coverUrl : '') });
  }

  // Bidang Kajian
  if (p === '/bidang-kajian') {
    const flds = await rows(env, 'SELECT * FROM fields ORDER BY display_order, name');
    const body = pageHeader('Bidang Kajian Utama', 'Enam pilar riset strategis Banua Research untuk mendorong pembangunan daerah berbasis bukti di Sulawesi Tengah.', [['', 'Bidang Kajian']], 'Fokus Penelitian') +
      `<div class="wrap page-body">${fieldGrid(flds)}</div>`;
    return render({ title: 'Bidang Kajian', body, path: '/bidang-kajian', activeNav: '/bidang-kajian' });
  }
  if (p.startsWith('/bidang-kajian/')) {
    const fSlug = p.split('/')[2];
    const fld = await first(env, 'SELECT * FROM fields WHERE slug=?', fSlug);
    if (!fld) return render({ title: 'Bidang Tidak Ditemukan', body: pageHeader('Bidang kajian tidak ditemukan') + '<div class="wrap page-body"><a class="btn primary" href="/bidang-kajian">Semua Bidang Kajian</a></div>' }, 404);
    const [pubs, team] = await Promise.all([
      rows(env, "SELECT * FROM publications WHERE field=? AND status='published' ORDER BY published_at DESC", fld.slug),
      rows(env, 'SELECT * FROM researchers WHERE active=1 AND (field_slug=? OR expertise LIKE ?) ORDER BY display_order, name', fld.slug, '%' + fld.name.split(' ')[0] + '%')
    ]);
    const focuses = String(fld.focus_areas || '').split('\n').map(s => s.trim()).filter(Boolean);
    const body = pageHeader(fld.name, fld.tagline || fld.description, [['/bidang-kajian', 'Bidang Kajian'], ['', fld.name]], 'Bidang Kajian') +
      `<div class="wrap page-body">
        <div class="split" style="margin-bottom:44px">
          <div class="article-sheet"><h2 style="font-family:var(--serif);margin:0 0 12px;color:var(--navy)">Gambaran Bidang</h2><p style="font-size:16px">${E(fld.overview || fld.description)}</p></div>
          <div class="aside-card"><h3>Sub-Topik Prioritas</h3>${focuses.length ? `<ul style="padding-left:18px;margin:0;font-size:14px">${focuses.map(x => `<li style="margin-bottom:6px">${E(x)}</li>`).join('')}</ul>` : `<p class="meta">${E(fld.description)}</p>`}<a class="btn forest sm" href="/kerja-sama" style="margin-top:16px;width:100%">Ajukan Kajian Bidang Ini</a></div>
        </div>
        <div class="section-head"><div><div class="eyebrow">Publikasi Bidang Ini</div><h2>Kajian Terkait</h2></div></div>
        ${pubGrid(pubs, 'Belum ada publikasi pada bidang ini.', 'Publikasi penelitian akan tampil setelah selesai melalui alur review editorial.')}
        <div class="section-head" style="margin-top:48px"><div><div class="eyebrow">Kepakaran Terkait</div><h2>Peneliti Relevan</h2></div></div>
        ${team.length ? `<div class="grid-4">${team.map(researcherCard).join('')}</div>` : '<div class="empty"><strong>Daftar peneliti bidang ini belum dipublikasikan.</strong>Profil peneliti akan tampil setelah disetujui pengelola.</div>'}
      </div>`;
    return render({ title: fld.name, desc: fld.description, body, path: '/bidang-kajian/' + fld.slug, activeNav: '/bidang-kajian' });
  }

  // Tim Peneliti
  if (p === '/peneliti') {
    const team = await rows(env, 'SELECT * FROM researchers WHERE active=1 ORDER BY display_order, name');
    const body = pageHeader('Tim Peneliti', 'Direktori peneliti, analis kebijakan, dan kolaborator akademik Banua Research.', [['', 'Tim Peneliti']], 'Sumber Daya Riset') +
      `<div class="wrap page-body">${team.length ? `<div class="grid">${team.map(researcherCard).join('')}</div>` : '<div class="empty"><strong>Direktori tim peneliti sedang disiapkan.</strong>Profil peneliti hanya akan ditampilkan setelah informasi biodata, riwayat pendidikan, dan foto resmi disetujui oleh yang bersangkutan.</div>'}</div>`;
    return render({ title: 'Tim Peneliti', body, path: '/peneliti', activeNav: '/peneliti' });
  }
  if (p.startsWith('/peneliti/')) {
    const rSlug = p.split('/')[2];
    const r = await first(env, 'SELECT r.*, f.name AS field_name FROM researchers r LEFT JOIN fields f ON f.slug=r.field_slug WHERE r.slug=? AND r.active=1', rSlug);
    if (!r) return render({ title: 'Peneliti Tidak Ditemukan', body: pageHeader('Profil peneliti tidak ditemukan') + '<div class="wrap page-body"><a class="btn primary" href="/peneliti">Kembali ke Tim Peneliti</a></div>' }, 404);
    const pubs = await rows(env, "SELECT * FROM publications WHERE status='published' AND (author_slug=? OR author=?) ORDER BY published_at DESC", r.slug, r.name);
    const img = safeUrl(r.photo, true);
    const links = [
      r.email && `<a class="btn ghost sm" href="mailto:${E(r.email)}">Email</a>`,
      r.orcid && `<a class="btn ghost sm" href="${E(safeUrl(r.orcid.startsWith('http') ? r.orcid : 'https://orcid.org/' + r.orcid, false))}" target="_blank" rel="noopener noreferrer">ORCID</a>`,
      r.scholar_url && `<a class="btn ghost sm" href="${E(safeUrl(r.scholar_url, false))}" target="_blank" rel="noopener noreferrer">Google Scholar</a>`,
      r.linkedin_url && `<a class="btn ghost sm" href="${E(safeUrl(r.linkedin_url, false))}" target="_blank" rel="noopener noreferrer">LinkedIn</a>`
    ].filter(Boolean).join('');
    const body = pageHeader(r.name, r.title || 'Peneliti Banua Research', [['/peneliti', 'Tim Peneliti'], ['', r.name]], 'Profil Peneliti') +
      `<div class="wrap page-body"><div class="article-layout">
        <div class="article-sheet">
          <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap;margin-bottom:24px">
            ${img ? `<img class="avatar lg" src="${E(img)}" alt="${E(r.name)}">` : `<div class="avatar lg">${E(initials(r.name))}</div>`}
            <div><h2 style="font-family:var(--serif);margin:0 0 4px;color:var(--navy)">${E(r.name)}</h2><div class="meta">${E(r.title || 'Peneliti')}</div><div style="margin-top:8px"><span class="pill">${E(r.expertise)}</span>${r.field_name ? ` <a class="pill navy" href="/bidang-kajian/${E(r.field_slug)}">${E(r.field_name)}</a>` : ''}</div></div>
          </div>
          <div class="prose"><h2>Biografi</h2><p>${E(r.bio)}</p>${r.education ? `<h2>Riwayat Pendidikan</h2><ul>${r.education.split('\n').map(x => x.trim()).filter(Boolean).map(x => `<li>${E(x)}</li>`).join('')}</ul>` : ''}</div>
          ${links ? `<div class="actions" style="margin-top:22px">${links}</div>` : ''}
        </div>
        <aside><div class="aside-card"><h3>Ringkasan Publikasi</h3><p class="meta">Jumlah publikasi terbit: <strong>${pubs.length}</strong></p><a class="btn primary sm" href="/kerja-sama" style="width:100%">Hubungi untuk Kolaborasi</a></div></aside>
      </div><section style="margin-top:46px"><div class="section-head"><div><div class="eyebrow">Karya Ilmiah</div><h2>Publikasi oleh ${E(r.name)}</h2></div></div>${pubGrid(pubs, 'Belum ada publikasi terbit.', 'Publikasi peneliti akan ditampilkan setelah terbit melalui proses editorial.')}</section></div>`;
    return render({ title: r.name, desc: r.expertise, body, path: '/peneliti/' + r.slug, activeNav: '/peneliti' });
  }

  // Pusat Data Sulawesi Tengah
  if (p === '/pusat-data') {
    const cat = u.searchParams.get('kategori') || '';
    const indParam = u.searchParams.get('indikator') || '';
    const [regs, inds] = await Promise.all([
      rows(env, 'SELECT * FROM regions ORDER BY code'),
      cat && DATA_CATEGORIES.includes(cat)
        ? rows(env, 'SELECT * FROM data_indicators WHERE category=? ORDER BY updated_at DESC, title', cat)
        : rows(env, 'SELECT * FROM data_indicators ORDER BY category, title')
    ]);
    const activeInd = inds.find(x => x.slug === indParam) || inds[0] || null;
    let pts = [];
    let valuesMap = null;
    if (activeInd) {
      pts = await rows(env, 'SELECT dp.*, r.name AS region_name FROM data_points dp JOIN regions r ON r.code=dp.region_code WHERE dp.indicator_slug=? ORDER BY dp.period DESC, dp.region_code', activeInd.slug);
      const latestPeriod = pts[0]?.period;
      valuesMap = new Map();
      for (const x of pts) { if (x.period === latestPeriod) valuesMap.set(x.region_code, x.value); }
    }
    const latestPeriod = pts[0]?.period || '';
    const chartItems = pts.filter(x => x.period === latestPeriod && x.region_code !== '7200').map(x => ({ label: x.region_name.replace(/^Kabupaten\s+|^Kota\s+/, ''), value: x.value }));
    const body = pageHeader('Pusat Data Sulawesi Tengah', 'Repositori indikator pembangunan regional terverifikasi dengan metadata sumber resmi, satuan, periode, dan pemetaan lintas 13 kabupaten/kota.', [['', 'Pusat Data']], 'Regional Data Hub') +
      `<div class="wrap page-body">
        <div class="notice warn"><strong>Komitmen Integritas Data:</strong> Banua Research tidak mempublikasikan data fiktif atau estimasi tanpa sumber sebagai data resmi. Setiap indikator di halaman ini wajib mencantumkan instansi sumber resmi (seperti BPS, Kemenkeu, Bappeda, atau kementerian teknis), periode pengukuran, satuan, dan tanggal pembaruan.</div>
        <div class="split" style="margin-bottom:32px;align-items:stretch">
          <div>${sultengMapSvg(regs, '', valuesMap, { interactive: true })}</div>
          <div class="region-panel" id="regionDetail"><span class="eyebrow">Eksplorasi Wilayah</span><h3 style="margin:6px 0 8px;font-family:var(--serif);color:var(--navy)">Provinsi Sulawesi Tengah</h3><p class="meta">Kode Kemendagri: 7200 · Ibu Kota: Palu · 12 Kabupaten &amp; 1 Kota</p><p style="font-size:14px;color:var(--muted)">Klik salah satu titik kabupaten/kota pada peta skematik di samping untuk melihat rincian kode wilayah, ibu kota, luas wilayah, dan ketersediaan data resmi.</p></div>
        </div>
        <div class="actions" style="margin-bottom:22px">
          <a class="btn sm ${!cat ? 'primary' : 'ghost'}" href="/pusat-data">Semua Kategori</a>
          ${DATA_CATEGORIES.map(c => `<a class="btn sm ${cat === c ? 'primary' : 'ghost'}" href="/pusat-data?kategori=${encodeURIComponent(c)}">${E(c)}</a>`).join('')}
        </div>
        ${activeInd ? `<div class="article-sheet" style="margin-bottom:28px">
          <div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:start;margin-bottom:16px">
            <div><span class="pill gold">${E(activeInd.category)}</span><h2 style="font-family:var(--serif);margin:8px 0 4px;color:var(--navy)">${E(activeInd.title)}</h2><p class="meta">Sumber resmi: <strong>${E(activeInd.source_agency)}</strong>${activeInd.source_url ? ` · <a href="${E(safeUrl(activeInd.source_url, false))}" target="_blank" rel="noopener noreferrer" style="color:var(--forest);text-decoration:underline">Tautan Sumber</a>` : ''} · Satuan: ${E(activeInd.unit)} · Diperbarui: ${E(formatShortDate(activeInd.updated_at))}</p></div>
            <div class="actions"><a class="btn ghost sm" href="/api/data/${E(activeInd.slug)}.csv">Unduh CSV</a><a class="btn ghost sm" href="/api/data/${E(activeInd.slug)}.json">Unduh JSON</a></div>
          </div>
          ${activeInd.methodology ? `<p style="font-size:14px;color:var(--muted)"><strong>Metodologi:</strong> ${E(activeInd.methodology)}</p>` : ''}
          ${chartItems.length ? `<h3 style="font-family:var(--serif);margin:18px 0 10px">Perbandingan Wilayah (Periode ${E(latestPeriod)})</h3>${barChartSvg(chartItems, { unit: activeInd.unit })}` : ''}
          ${pts.length ? `<div class="table-wrap"><table><thead><tr><th>Kode</th><th>Wilayah</th><th>Periode</th><th>Nilai (${E(activeInd.unit)})</th><th>Catatan</th></tr></thead><tbody>${pts.map(x => `<tr><td class="mono">${E(x.region_code)}</td><td>${E(x.region_name)}</td><td>${E(x.period)}</td><td><strong>${E(x.value)}</strong></td><td class="meta">${E(x.source_note || x.notes || '—')}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">Belum ada titik data yang diinput untuk indikator ini.</div>'}
        </div>` : `<div class="empty" style="margin-bottom:28px"><strong>Basis data indikator siap digunakan.</strong>Struktur tabel wilayah resmi (13 kabupaten/kota Sulawesi Tengah), API ekspor CSV/JSON, dan panel manajemen Pusat Data sudah aktif. Indikator resmi akan ditampilkan di sini segera setelah diunggah oleh tim riset melalui Dashboard Admin dengan mencantumkan sumber resmi.</div>`}
        ${inds.length > 1 ? `<h3 style="font-family:var(--serif);color:var(--navy)">Daftar Indikator Tersedia</h3><div class="grid">${inds.map(x => `<div class="card"><span class="pill navy">${E(x.category)}</span><h3><a href="/pusat-data?indikator=${E(x.slug)}">${E(x.title)}</a></h3><p class="meta">Sumber: ${E(x.source_agency)} · Satuan: ${E(x.unit)}</p></div>`).join('')}</div>` : ''}
        <h3 style="font-family:var(--serif);color:var(--navy);margin-top:40px">Cakupan Wilayah Administratif (Kode 72)</h3>
        <div class="table-wrap"><table><thead><tr><th>Kode</th><th>Nama Wilayah</th><th>Jenis</th><th>Ibu Kota</th><th>Luas (km²)</th></tr></thead><tbody>${regs.map(r => `<tr><td class="mono">${E(r.code)}</td><td><strong>${E(r.name)}</strong></td><td style="text-transform:capitalize">${E(r.kind)}</td><td>${E(r.capital || '—')}</td><td>${r.area_km2 ? Number(r.area_km2).toLocaleString('id-ID') : '—'}</td></tr>`).join('')}</tbody></table></div>
      </div>`;
    return render({ title: 'Pusat Data Sulawesi Tengah', body, path: '/pusat-data', activeNav: '/pusat-data' });
  }

  // Kerja Sama & Kontak
  if (p === '/kerja-sama' || p === '/kontak') {
    const isCoop = p === '/kerja-sama';
    const title = isCoop ? 'Kerja Sama Riset' : 'Kontak';
    if (post) {
      if (await limited(req, env, isCoop ? 'coop' : 'contact', 6, 600)) {
        return render({ title, path: p, activeNav: p, body: pageHeader(title) + `<div class="wrap page-body">${noticeBox('Terlalu banyak pengiriman dalam waktu singkat. Mohon coba kembali beberapa saat lagi.', 'error')}</div>` }, 429);
      }
      const f = await req.formData();
      const name = String(f.get('name') || '').trim().slice(0, 180);
      const email = String(f.get('email') || '').trim().slice(0, 180);
      const phone = String(f.get('phone') || '').trim().slice(0, 40);
      const institution = String(f.get('institution') || '').trim().slice(0, 200);
      const service = String(f.get('service') || '').trim().slice(0, 120);
      const topic = String(f.get('topic') || '').trim().slice(0, 220);
      const message = String(f.get('message') || '').trim().slice(0, 6000);
      const file = f.get('document');
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !topic || !message || !f.get('consent') || (isCoop && (!institution || !SERVICE_NAMES.includes(service)))) {
        return render({ title, path: p, activeNav: p, body: pageHeader(title) + `<div class="wrap page-body">${inquiryForm(isCoop, f, 'Mohon lengkapi seluruh kolom wajib dengan format yang benar.')}</div>` }, 400);
      }
      const id = crypto.randomUUID();
      let filename = null;
      if (isCoop && file && typeof file === 'object' && file.size > 0) {
        try {
          const saved = await saveMedia(env, { file, visibility: 'private', category: 'inquiries', uploadedBy: email, legacyId: id, allowImages: false, docsOnly: true });
          filename = saved.filename;
        } catch (e) {
          return render({ title, path: p, activeNav: p, body: pageHeader(title) + `<div class="wrap page-body">${inquiryForm(isCoop, f, e.message)}</div>` }, 400);
        }
      }
      await run(
        env,
        'INSERT INTO inquiries(id,kind,name,email,phone,institution,service,topic,message,file_name,status) VALUES(?,?,?,?,?,?,?,?,?,?,?)',
        id, isCoop ? 'cooperation' : 'contact', name, email, phone, institution, isCoop ? service : 'Pesan umum', topic, message, filename, 'Baru'
      );
      return render({
        title, path: p, activeNav: p,
        body: pageHeader(title, '', [['', title]]) + `<div class="wrap page-body">${noticeBox(isCoop ? 'Terima kasih. Pengajuan kerja sama riset Anda telah diterima dan tercatat dengan nomor referensi ' + id.slice(0, 8).toUpperCase() + '. Tim kami akan meninjau dan menghubungi Anda.' : 'Terima kasih. Pesan Anda telah diterima dan akan ditindaklanjuti oleh tim pengelola Banua Research.')}<a class="btn primary" href="/">Kembali ke Beranda</a></div>`
      });
    }
    const servicesGrid = isCoop ? `<div style="margin-bottom:38px"><div class="section-head"><div><div class="eyebrow">Layanan Kelembagaan</div><h2>Layanan Riset &amp; Konsultasi</h2></div></div><div class="grid-4">${SERVICES.map(s => `<div class="card"><h3 style="font-size:17px">${E(s.name)}</h3><p style="font-size:13.5px">${E(s.desc)}</p></div>`).join('')}</div></div>` : '';
    const body = pageHeader(title, isCoop ? 'Bermitra dengan Banua Research untuk kajian kebijakan, evaluasi program, survei sosial ekonomi, dan analisis data daerah di Sulawesi Tengah.' : 'Hubungi tim pengelola Banua Research untuk informasi publikasi, media, atau komunikasi kelembagaan.', [['', title]], isCoop ? 'Kemitraan Riset' : 'Hubungi Kami') +
      `<div class="wrap page-body">${servicesGrid}<div class="article-layout"><div><h2 style="font-family:var(--serif);color:var(--navy);margin:0 0 16px">${isCoop ? 'Formulir Pengajuan Kerja Sama' : 'Formulir Pesan Masuk'}</h2>${inquiryForm(isCoop)}</div>
      <aside><div class="aside-card"><h3>Informasi Kontak</h3><p class="meta"><strong>Alamat:</strong><br>${E(settings.contact_address)}</p><p class="meta"><strong>Email:</strong><br><a href="mailto:${E(settings.contact_email)}" style="color:var(--forest)">${E(settings.contact_email)}</a></p><p class="meta"><strong>Jam Operasional:</strong><br>${E(settings.contact_hours)}</p></div>
      <div class="aside-card"><h3>Kerahasiaan Dokumen</h3><p style="font-size:13.5px;color:var(--muted);margin:0">Seluruh dokumen KAK/proposal yang diunggah disimpan pada penyimpanan privat terenkripsi dan hanya dapat diakses oleh pengelola berwenang.</p></div></aside></div></div>`;
    return render({ title, body, path: p, activeNav: p });
  }

  // Privasi
  if (p === '/privasi') {
    const body = pageHeader('Kebijakan Privasi', 'Komitmen perlindungan data pribadi pengunjung, narasumber, dan mitra kerja sama Banua Research.', [['', 'Privasi']], 'Tata Kelola Data') +
      `<div class="wrap page-body"><div class="article-sheet prose">${String(settings.privacy_policy || '').split(/\n{2,}/).map(para => `<p>${E(para)}</p>`).join('')}</div></div>`;
    return render({ title: 'Kebijakan Privasi', body, path: '/privasi' });
  }

  return null;
}

/* --- src/admin-pages.mjs --- */
const csrfField = auth => `<input type="hidden" name="_csrf" value="${E(auth.csrf)}">`;
const statusPill = s => {
  const cls = s === 'published' ? 'pill' : s === 'approved' ? 'pill navy' : s === 'review' ? 'pill gold' : s === 'revision' ? 'pill warn' : s === 'archived' ? 'pill danger' : 'pill navy';
  return `<span class="${cls}">${E(STATUS_LABELS[s] || s)}</span>`;
};
const notice = (msg, type = 'ok') => `<div class="notice ${type === 'error' ? 'error' : type === 'warn' ? 'warn' : ''}">${E(msg)}</div>`;

function cmsShell({ title, body, auth, active = '/admin', nonce, r2Active = false }) {
  const link = (href, label, perm = 'view_admin', badge = '') => {
    if (perm && !can(auth.role, perm)) return '';
    return `<a href="${href}" class="${active === href ? 'active' : ''}"><span>${E(label)}</span>${badge ? `<span class="pill gold" style="font-size:10px">${E(badge)}</span>` : ''}</a>`;
  };
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${E(title)} — Admin Banua Research</title><meta name="robots" content="noindex,nofollow">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Newsreader:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>${CSS}</style></head><body>
<div class="cms-shell">
  <aside class="cms-side" id="cmsSide">
    <div class="cms-brand">${brandEmblem(34)}<div><b>BANUA CMS</b><small>Panel Redaksi</small></div></div>
    <nav class="cms-nav" aria-label="Menu Admin">
      <div class="cms-group">Utama</div>
      ${link('/admin', 'Overview')}
      ${link('/admin/analitik', 'Analitik Website', 'view_analytics')}
      <div class="cms-group">Editorial</div>
      ${link('/admin/publikasi', 'Publikasi', 'view_publications')}
      ${link('/admin/policy-brief', 'Policy Brief', 'view_publications')}
      ${link('/admin/bidang', 'Bidang Kajian', 'manage_fields')}
      ${link('/admin/peneliti', 'Tim Peneliti', 'manage_researchers')}
      <div class="cms-group">Data &amp; Media</div>
      ${link('/admin/pusat-data', 'Pusat Data Sulteng', 'manage_data')}
      ${link('/admin/media', 'Media & Dokumen', 'view_media', r2Active ? 'R2' : 'D1')}
      <div class="cms-group">Komunikasi</div>
      ${link('/admin/pengajuan', 'Pengajuan Kerja Sama', 'manage_inquiries')}
      ${link('/admin/pesan', 'Pesan Masuk', 'manage_inquiries')}
      <div class="cms-group">Kelembagaan</div>
      ${link('/admin/profil', 'Profil Lembaga', 'manage_profile')}
      ${link('/admin/pengaturan', 'Pengaturan Website', 'manage_settings')}
      ${link('/admin/pengguna', 'Pengguna & Hak Akses', 'manage_users')}
    </nav>
    <div class="cms-user">
      <b>${E(auth.name)}</b><small>${E(ROLES[auth.role] || auth.role)} · ${E(auth.username)}</small>
      <div class="actions"><a class="btn outline sm" href="/" target="_blank">Lihat Situs</a>
      <form method="post" action="/admin/logout">${csrfField(auth)}<button type="submit" class="btn sm">Keluar</button></form></div>
    </div>
  </aside>
  <div class="cms-main">
    <header class="cms-top"><div style="display:flex;align-items:center;gap:12px"><button type="button" class="cms-toggle" id="cmsToggle">Menu</button><h1>${E(title)}</h1></div><span class="pill ${r2Active ? '' : 'warn'}">Storage: ${r2Active ? 'Cloudflare R2' : 'D1 Fallback'}</span></header>
    <main class="cms-body">${body}</main>
  </div>
</div>
<script nonce="${nonce}">
const ct=document.getElementById('cmsToggle'),cs=document.getElementById('cmsSide');
if(ct&&cs)ct.addEventListener('click',()=>cs.classList.toggle('open'));
const ed=document.getElementById('bodyEditor'),pv=document.getElementById('bodyPreview');
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function miniMd(t){
  return esc(t).split(/\\n\\n+/).map(b=>{
    b=b.trim();if(!b)return'';
    if(b.startsWith('### '))return'<h3>'+b.slice(4)+'</h3>';
    if(b.startsWith('## '))return'<h2>'+b.slice(3)+'</h2>';
    if(b.startsWith('> '))return'<blockquote>'+b.slice(2)+'</blockquote>';
    return'<p>'+b.replace(/\\*\\*(.+?)\\*\\*/g,'<strong>$1</strong>').replace(/\\*(.+?)\\*/g,'<em>$1</em>').replace(/\\n/g,'<br>')+'</p>';
  }).join('');
}
if(ed&&pv){const upd=()=>{pv.innerHTML=miniMd(ed.value)||'<p class="meta">Pratinjau akan muncul saat Anda mengetik.</p>'};ed.addEventListener('input',upd);upd();}
document.querySelectorAll('[data-insert]').forEach(btn=>btn.addEventListener('click',()=>{
  if(!ed)return;const s=ed.selectionStart,e=ed.selectionEnd,sel=ed.value.slice(s,e),tpl=btn.dataset.insert;
  const rep=tpl.includes('{t}')?tpl.replace('{t}',sel||'teks'):tpl;
  ed.setRangeText(rep,s,e,'end');ed.focus();ed.dispatchEvent(new Event('input'));
}));
const tog=document.getElementById('togglePreview');
if(tog&&pv&&ed)tog.addEventListener('click',()=>{const show=pv.style.display==='none';pv.style.display=show?'block':'none';tog.textContent=show?'Sembunyikan Pratinjau':'Tampilkan Pratinjau'});
</script>
</body></html>`;
}

function authLayout(title, body, nonce) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${E(title)} — Banua Research</title><meta name="robots" content="noindex,nofollow"><link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link href="https://fonts.googleapis.com/css2?family=Newsreader:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet"><style>${CSS}</style></head>
<body><main class="auth-wrap"><div class="auth-card"><div style="display:flex;align-items:center;gap:12px">${brandEmblem(42)}<div><b style="font:700 18px var(--serif);color:var(--navy);letter-spacing:.05em">BANUA RESEARCH</b><div class="meta">Portal Redaksi &amp; Administrasi</div></div></div><h1>${E(title)}</h1>${body}<p style="margin:18px 0 0;font-size:13px"><a href="/" style="color:var(--forest)">← Kembali ke Website Publik</a></p></div></main></body></html>`;
}

async function handleAdmin(req, env, u, p) {
  const nonce = makeNonce();
  const post = req.method === 'POST';
  const r2Active = isR2Bound(env);
  const render = (opts, status = 200) => htmlRes(cmsShell({ ...opts, nonce, r2Active }), status, nonce);
  const deny = (auth, msg = 'Anda tidak memiliki hak akses untuk fitur ini.') =>
    render({ title: 'Akses Ditolak', auth, body: notice(msg, 'error') + '<a class="btn primary" href="/admin">Kembali ke Overview</a>' }, 403);

  const auth = await getAuthUser(req, env);
  const userCountRow = await first(env, 'SELECT COUNT(*) AS n FROM users');
  const legacyAdmin = await first(env, 'SELECT id FROM admin WHERE id=1');
  const hasAnyAdmin = (userCountRow?.n || 0) > 0 || !!legacyAdmin;

  // Login & First-Time Setup
  if (!auth) {
    if (post && p === '/admin/login') {
      if (await limited(req, env, 'login', 8, 600)) {
        return htmlRes(authLayout('Masuk Admin', notice('Terlalu banyak percobaan masuk. Coba kembali dalam 10 menit.', 'error'), nonce), 429, nonce);
      }
      const f = await req.formData();
      const ident = get(f, 'username', 120) || 'admin';
      const pass = String(f.get('password') || '').slice(0, 200);
      let user = null;

      if (!hasAnyAdmin) {
        const setupKey = get(f, 'setup', 200);
        if (!env.SETUP_KEY || !(await safeEqual(setupKey, env.SETUP_KEY)) || pass.length < 12) {
          return htmlRes(authLayout('Setup Super Admin', notice('Kode setup tidak valid atau kata sandi kurang dari 12 karakter.', 'error') + '<a class="btn primary" href="/admin">Kembali</a>', nonce), 403, nonce);
        }
        const salt = crypto.randomUUID();
        const ph = await passwordHash(pass, salt);
        const uid = crypto.randomUUID();
        await run(env, 'INSERT INTO users(id,username,email,name,role,salt,password_hash,active) VALUES(?,?,?,?,?,?,?,1)', uid, slug(ident) || 'admin', 'admin@banuaresearch.id', 'Super Admin', 'super_admin', salt, ph);
        user = { id: uid, name: 'Super Admin', role: 'super_admin' };
        await audit(env, user, 'setup_admin', user.id, 'Setup Super Admin pertama');
      } else {
        user = await first(env, 'SELECT * FROM users WHERE (lower(username)=lower(?) OR lower(email)=lower(?)) AND active=1', ident, ident);
        if (user) {
          const check = await passwordHash(pass, user.salt);
          if (!(await safeEqual(check, user.password_hash))) user = null;
        } else if (ident.toLowerCase() === 'admin' && legacyAdmin) {
          const la = await first(env, 'SELECT * FROM admin WHERE id=1');
          const check = await passwordHash(pass, la.salt);
          if (await safeEqual(check, la.password_hash)) {
            await run(env, "INSERT OR IGNORE INTO users(id,username,email,name,role,salt,password_hash,active) VALUES('legacy-admin','admin','admin@banuaresearch.id','Super Admin','super_admin',?,?,1)", la.salt, la.password_hash);
            user = await first(env, "SELECT * FROM users WHERE id='legacy-admin'");
          }
        }
        if (!user) {
          return htmlRes(authLayout('Masuk Admin', notice('Username atau kata sandi tidak benar.', 'error') + '<a class="btn primary" href="/admin">Coba Lagi</a>', nonce), 403, nonce);
        }
      }
      await run(env, "UPDATE users SET last_login_at=datetime('now') WHERE id=?", user.id);
      const sess = await createSession(env, user.id);
      await audit(env, user, 'login', user.id, 'Berhasil masuk dashboard');
      return redirect('/admin', { 'set-cookie': sessionCookie(sess.rawToken) });
    }
    if (p !== '/admin' && p !== '/admin/login') return redirect('/admin');
    const form = `<form method="post" action="/admin/login">
      ${!hasAnyAdmin ? '<label for="setup">Kode setup sekali pakai</label><input id="setup" name="setup" required autocomplete="off">' : ''}
      <label for="username">${hasAnyAdmin ? 'Username atau Email' : 'Username Super Admin'}</label>
      <input id="username" name="username" value="${hasAnyAdmin ? '' : 'admin'}" placeholder="admin" required autocomplete="username">
      <label for="password">${hasAnyAdmin ? 'Kata Sandi' : 'Buat Kata Sandi (min. 12 karakter)'}</label>
      <input id="password" name="password" type="password" required autocomplete="${hasAnyAdmin ? 'current-password' : 'new-password'}">
      <button type="submit" class="btn primary" style="width:100%;margin-top:18px">${hasAnyAdmin ? 'Masuk ke Dashboard' : 'Aktifkan Super Admin'}</button>
    </form>`;
    return htmlRes(authLayout(hasAnyAdmin ? 'Masuk Admin' : 'Setup Super Admin', form, nonce), 200, nonce);
  }

  // Logout
  if (p === '/admin/logout' && post) {
    const f = await req.formData();
    if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token keamanan (CSRF) tidak valid.');
    await run(env, 'DELETE FROM sessions WHERE token=?', auth.tokenHash);
    return redirect('/admin', { 'set-cookie': sessionCookie('', 0) });
  }

  // Private Document Download (authenticated)
  if (p.startsWith('/admin/dokumen/')) {
    if (!can(auth.role, 'manage_inquiries') && !can(auth.role, 'view_media')) return deny(auth);
    const id = decodeURIComponent(p.split('/')[3] || '');
    const inq = await first(env, 'SELECT file_name FROM inquiries WHERE id=?', id);
    return serveMedia(env, id, { fallbackName: inq?.file_name || id, forceDownload: true });
  }

  // Safe JSON Backup Download (Super Admin only)
  if (p === '/admin/backup.json') {
    if (!can(auth.role, 'backup')) return deny(auth);
    const dump = await exportBackup(env);
    await audit(env, auth, 'export_backup', 'database', 'Unduh snapshot JSON');
    return new Response(JSON.stringify(dump, null, 2), {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'content-disposition': `attachment; filename="banua-research-backup-${new Date().toISOString().slice(0, 10)}.json"`,
        'cache-control': 'private, no-store'
      }
    });
  }

  // 1. Overview
  if (p === '/admin') {
    const [totPub, pubd, revQ, inqNew, msgNew, resCnt, mediaCnt, indCnt, recentPubs, recentInq] = await Promise.all([
      first(env, 'SELECT COUNT(*) AS n FROM publications'),
      first(env, "SELECT COUNT(*) AS n FROM publications WHERE status='published'"),
      first(env, "SELECT COUNT(*) AS n FROM publications WHERE status IN ('review','revision','approved')"),
      first(env, "SELECT COUNT(*) AS n FROM inquiries WHERE kind='cooperation' AND status='Baru'"),
      first(env, "SELECT COUNT(*) AS n FROM inquiries WHERE kind='contact' AND status='Baru'"),
      first(env, 'SELECT COUNT(*) AS n FROM researchers'),
      first(env, 'SELECT COUNT(*) AS n FROM media'),
      first(env, 'SELECT COUNT(*) AS n FROM data_indicators'),
      rows(env, 'SELECT slug, title, kind, status, author, updated_at, created_at FROM publications ORDER BY COALESCE(updated_at,created_at) DESC LIMIT 6'),
      rows(env, "SELECT id, kind, name, institution, topic, status, created_at FROM inquiries ORDER BY created_at DESC LIMIT 5")
    ]);
    const body = `
      ${!r2Active ? notice('Penyimpanan Cloudflare R2 belum diaktifkan pada akun Cloudflare. Sistem saat ini memakai fallback privat D1 dengan aman. Lihat modul Media & Dokumen untuk panduan aktivasi dan migrasi R2.', 'warn') : ''}
      <div class="grid-4" style="margin-bottom:24px">
        <div class="kpi navy"><span>Total Publikasi</span><b>${totPub?.n || 0}</b></div>
        <div class="kpi"><span>Publikasi Terbit</span><b>${pubd?.n || 0}</b></div>
        <div class="kpi gold"><span>Antrean Editorial</span><b>${revQ?.n || 0}</b></div>
        <div class="kpi"><span>Pengajuan / Pesan Baru</span><b>${(inqNew?.n || 0) + (msgNew?.n || 0)}</b></div>
      </div>
      <div class="grid-4" style="margin-bottom:24px">
        <div class="kpi"><span>Peneliti Terdaftar</span><b>${resCnt?.n || 0}</b></div>
        <div class="kpi navy"><span>Berkas Media</span><b>${mediaCnt?.n || 0}</b></div>
        <div class="kpi gold"><span>Indikator Pusat Data</span><b>${indCnt?.n || 0}</b></div>
        <div class="kpi"><span>Backend Storage</span><b style="font-size:22px">${r2Active ? 'R2 Aktif' : 'D1 Fallback'}</b></div>
      </div>
      <div class="grid-2">
        <div class="form-card"><div class="section-head" style="margin-bottom:12px"><h2 style="font-size:20px;margin:0">Publikasi Terakhir</h2>${can(auth.role, 'view_publications') ? '<a class="btn sm forest" href="/admin/publikasi/baru">+ Baru</a>' : ''}</div>
          ${recentPubs.length ? `<div class="table-wrap"><table><thead><tr><th>Judul</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${recentPubs.map(x => `<tr><td><strong>${E(x.title)}</strong><div class="meta">${E(x.kind)} · ${E(x.author)}</div></td><td>${statusPill(x.status)}</td><td><a class="card-link" href="/admin/publikasi/${E(x.slug)}">Buka</a></td></tr>`).join('')}</tbody></table></div>` : '<p class="meta">Belum ada publikasi. Mulai dengan membuat draft baru.</p>'}
        </div>
        <div class="form-card"><div class="section-head" style="margin-bottom:12px"><h2 style="font-size:20px;margin:0">Komunikasi Terbaru</h2><a class="card-link" href="/admin/pengajuan">Lihat semua →</a></div>
          ${recentInq.length ? `<div class="table-wrap"><table><thead><tr><th>Pengirim</th><th>Topik</th><th>Status</th></tr></thead><tbody>${recentInq.map(x => `<tr><td><strong>${E(x.name)}</strong><div class="meta">${E(x.kind === 'contact' ? 'Pesan' : 'Kerja Sama')}</div></td><td>${E(x.topic)}</td><td><span class="pill navy">${E(x.status)}</span></td></tr>`).join('')}</tbody></table></div>` : '<p class="meta">Belum ada pengajuan atau pesan masuk.</p>'}
        </div>
      </div>`;
    return render({ title: 'Overview Dashboard', auth, active: '/admin', body });
  }

  // 2. Publikasi & 3. Policy Brief List
  if (p === '/admin/publikasi' || p === '/admin/policy-brief') {
    if (!can(auth.role, 'view_publications')) return deny(auth);
    const isPb = p === '/admin/policy-brief';
    const st = u.searchParams.get('status') || '';
    const q = (u.searchParams.get('q') || '').trim().slice(0, 100);
    let w = '1=1';
    const a = [];
    if (isPb) w += " AND kind='Policy Brief'";
    if (WORKFLOW_STATUSES.includes(st)) { w += ' AND status=?'; a.push(st); }
    if (q) { w += ' AND (title LIKE ? OR author LIKE ?)'; a.push('%' + q + '%', '%' + q + '%'); }
    if (auth.role === 'researcher') { w += ' AND (created_by=? OR author=?)'; a.push(auth.id, auth.name); }
    const list = await rows(env, `SELECT p.*, f.name AS field_name FROM publications p LEFT JOIN fields f ON f.slug=p.field WHERE ${w} ORDER BY COALESCE(p.updated_at,p.created_at) DESC`, ...a);
    const canCreate = can(auth.role, 'edit_any_publication') || can(auth.role, 'edit_own_drafts');
    const body = `<div class="actions" style="justify-content:space-between;margin-bottom:18px">
      <div class="actions">
        <a class="btn sm ${!st ? 'primary' : 'ghost'}" href="${p}">Semua</a>
        ${WORKFLOW_STATUSES.map(s => `<a class="btn sm ${st === s ? 'primary' : 'ghost'}" href="${p}?status=${s}">${STATUS_LABELS[s]}</a>`).join('')}
      </div>
      ${canCreate ? `<a class="btn forest" href="/admin/publikasi/baru${isPb ? '?jenis=Policy+Brief' : ''}">+ ${isPb ? 'Policy Brief Baru' : 'Publikasi Baru'}</a>` : ''}
    </div>
    <form class="filters" method="get">${st ? `<input type="hidden" name="status" value="${E(st)}">` : ''}<div><label for="pq">Cari judul atau penulis</label><input id="pq" name="q" value="${E(q)}"></div><button type="submit" class="btn primary">Cari</button></form>
    ${list.length ? `<div class="table-wrap"><table><thead><tr><th>Judul</th><th>Kategori</th><th>Bidang</th><th>Status</th><th>Diperbarui</th><th>Aksi</th></tr></thead><tbody>${list.map(x => `<tr><td><strong>${E(x.title)}</strong>${x.featured ? ' <span class="pill gold">Unggulan</span>' : ''}<div class="meta">${E(x.author)}${x.number ? ' · ' + E(x.number) : ''}</div></td><td>${E(x.kind)}</td><td>${E(x.field_name || x.field)}</td><td>${statusPill(x.status)}</td><td class="meta">${E(formatShortDate(x.updated_at || x.created_at))}</td><td><a class="btn sm ghost" href="/admin/publikasi/${E(x.slug)}">Kelola</a></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty"><strong>Belum ada ${isPb ? 'Policy Brief' : 'publikasi'}.</strong>Klik tombol "+ ${isPb ? 'Policy Brief' : 'Publikasi'} Baru" untuk mulai menyusun naskah.</div>`}`;
    return render({ title: isPb ? 'Manajemen Policy Brief' : 'Manajemen Publikasi', auth, active: p, body });
  }

  // Editor Publikasi + Alur Editorial (Draft -> Review -> Revisi -> Persetujuan -> Terbit -> Arsip)
  if (p.startsWith('/admin/publikasi/')) {
    if (!can(auth.role, 'view_publications')) return deny(auth);
    const seg = p.split('/')[3];
    const isNew = seg === 'baru';
    const existing = isNew ? null : await first(env, 'SELECT * FROM publications WHERE slug=?', seg);
    if (!isNew && !existing) return render({ title: 'Tidak Ditemukan', auth, body: notice('Publikasi tidak ditemukan.', 'error') }, 404);

    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token keamanan (CSRF) tidak valid.');
      const action = get(f, 'action', 40) || 'save';

      // Delete action (Editor / Super Admin only)
      if (action === 'delete' && !isNew) {
        if (!can(auth.role, 'delete_publications')) return deny(auth);
        await run(env, 'DELETE FROM publications WHERE slug=?', existing.slug);
        await audit(env, auth, 'delete_publication', existing.slug, existing.title);
        return redirect('/admin/publikasi');
      }

      // Check role permissions
      const isEditAny = can(auth.role, 'edit_any_publication');
      const isEditOwn = can(auth.role, 'edit_own_drafts') && (isNew || (existing.created_by === auth.id && ['draft', 'revision'].includes(existing.status)));
      const isReviewer = can(auth.role, 'review_publications');
      if (!isEditAny && !isEditOwn && !isReviewer) return deny(auth);

      // Compute target status with strict backend workflow rules
      let nextStatus = existing?.status || 'draft';
      const note = get(f, 'review_note', 2000);
      if (action === 'submit_review') {
        if (!isEditAny && !isEditOwn) return deny(auth);
        nextStatus = 'review';
      } else if (action === 'request_revision') {
        if (!isReviewer) return deny(auth, 'Hanya Reviewer, Editor, atau Super Admin yang dapat meminta revisi.');
        nextStatus = 'revision';
      } else if (action === 'approve') {
        if (!can(auth.role, 'approve_publications')) return deny(auth, 'Hanya Editor atau Super Admin yang dapat menyetujui naskah.');
        nextStatus = 'approved';
      } else if (action === 'publish') {
        if (!can(auth.role, 'publish_publications')) return deny(auth, 'Hanya Editor atau Super Admin yang dapat menerbitkan publikasi.');
        nextStatus = 'published';
      } else if (action === 'archive') {
        if (!can(auth.role, 'publish_publications')) return deny(auth);
        nextStatus = 'archived';
      } else if (action === 'draft') {
        if (!isEditAny && !isEditOwn) return deny(auth);
        nextStatus = 'draft';
      }

      // Reviewer-only status/note update
      if (auth.role === 'reviewer' && action !== 'request_revision' && action !== 'save') return deny(auth);
      if (auth.role === 'reviewer' && existing) {
        await run(env, "UPDATE publications SET status=?, review_notes=?, reviewed_by=?, updated_at=datetime('now') WHERE slug=?", nextStatus, note || existing.review_notes, auth.name, existing.slug);
        await run(env, 'INSERT INTO publication_revisions(publication_slug,action,from_status,to_status,note,actor_id,actor_name) VALUES(?,?,?,?,?,?,?)', existing.slug, action, existing.status, nextStatus, note, auth.id, auth.name);
        await audit(env, auth, 'review_publication', existing.slug, `${existing.status} -> ${nextStatus}`);
        return redirect('/admin/publikasi/' + existing.slug + '?saved=1');
      }

      const title = get(f, 'title', 220);
      const subtitle = get(f, 'subtitle', 300);
      const pubSlug = isNew ? slug(get(f, 'slug', 120) || title) : existing.slug;
      const kind = get(f, 'kind', 40);
      const author = get(f, 'author', 180);
      const authorSlug = get(f, 'author_slug', 120) || null;
      const coAuthors = get(f, 'co_authors', 300) || null;
      const field = get(f, 'field', 80);
      const summary = get(f, 'summary', 2000);
      const bodyTxt = String(f.get('body') || '').trim().slice(0, 80000);
      const refsTxt = String(f.get('references_text') || '').trim().slice(0, 15000);
      const number = get(f, 'number', 80) || null;
      const tags = get(f, 'tags', 300) || null;
      const featured = isEditAny && f.get('featured') ? 1 : (existing?.featured || 0);
      const seoTitle = get(f, 'seo_title', 180) || null;
      const seoDesc = get(f, 'seo_description', 300) || null;
      let cover = get(f, 'cover', 500) || null;
      let coverMediaId = existing?.cover_media_id || null;
      let pdf = existing?.pdf || null;
      let pdfMediaId = existing?.pdf_media_id || null;

      if (!pubSlug || !title || !summary || !bodyTxt || !author || !PUB_KINDS.includes(kind) || !(await first(env, 'SELECT slug FROM fields WHERE slug=?', field))) {
        return render({ title: 'Data Belum Lengkap', auth, body: notice('Lengkapi judul, kategori, penulis, bidang kajian, ringkasan, dan isi publikasi.', 'error') + `<a class="btn primary" href="${E(p)}">Kembali</a>` }, 400);
      }
      if (isNew && (await first(env, 'SELECT slug FROM publications WHERE slug=?', pubSlug))) {
        return render({ title: 'Slug Sudah Digunakan', auth, body: notice('Judul/slug sudah ada. Gunakan judul atau slug lain.', 'error') + `<a class="btn primary" href="${E(p)}">Kembali</a>` }, 409);
      }

      const coverFile = f.get('cover_file');
      if (coverFile && typeof coverFile === 'object' && coverFile.size > 0) {
        try {
          const saved = await saveMedia(env, { file: coverFile, visibility: 'public', category: 'covers', altText: title, uploadedBy: auth.name });
          coverMediaId = saved.id;
          cover = '/media/' + saved.id;
        } catch (e) {
          return render({ title: 'Gambar Sampul Tidak Valid', auth, body: notice(e.message, 'error') + `<a class="btn primary" href="${E(p)}">Kembali</a>` }, 400);
        }
      }
      const pdfFile = f.get('pdf');
      if (pdfFile && typeof pdfFile === 'object' && pdfFile.size > 0) {
        try {
          const saved = await saveMedia(env, { file: pdfFile, visibility: 'public', category: 'pdfs', altText: title, uploadedBy: auth.name, docsOnly: true });
          pdf = saved.filename;
          pdfMediaId = saved.id;
        } catch (e) {
          return render({ title: 'Dokumen PDF Tidak Valid', auth, body: notice(e.message, 'error') + `<a class="btn primary" href="${E(p)}">Kembali</a>` }, 400);
        }
      }

      if (kind === 'Policy Brief' && nextStatus === 'published' && (!number || (!pdf && !pdfMediaId))) {
        return render({ title: 'Persyaratan Policy Brief Belum Lengkap', auth, body: notice('Policy Brief wajib memiliki Nomor Seri dan dokumen PDF sebelum diterbitkan.', 'error') + `<a class="btn primary" href="${E(p)}">Kembali</a>` }, 400);
      }

      const publishedAt = nextStatus === 'published' ? (existing?.published_at || new Date().toISOString()) : (existing?.published_at || null);
      const rt = estimateReadingTime(bodyTxt);
      await run(
        env,
        `INSERT INTO publications(slug,title,subtitle,kind,summary,body,references_text,author,author_slug,co_authors,field,number,cover,cover_media_id,pdf,pdf_media_id,tags,featured,reading_time,seo_title,seo_description,status,review_notes,reviewed_by,created_by,updated_by,published_at,updated_at)
         VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))
         ON CONFLICT(slug) DO UPDATE SET title=excluded.title,subtitle=excluded.subtitle,kind=excluded.kind,summary=excluded.summary,body=excluded.body,references_text=excluded.references_text,author=excluded.author,author_slug=excluded.author_slug,co_authors=excluded.co_authors,field=excluded.field,number=excluded.number,cover=excluded.cover,cover_media_id=excluded.cover_media_id,pdf=excluded.pdf,pdf_media_id=excluded.pdf_media_id,tags=excluded.tags,featured=excluded.featured,reading_time=excluded.reading_time,seo_title=excluded.seo_title,seo_description=excluded.seo_description,status=excluded.status,review_notes=excluded.review_notes,reviewed_by=excluded.reviewed_by,updated_by=excluded.updated_by,published_at=excluded.published_at,updated_at=datetime('now')`,
        pubSlug, title, subtitle || null, kind, summary, bodyTxt, refsTxt || null, author, authorSlug, coAuthors, field, number, cover, coverMediaId, pdf, pdfMediaId, tags, featured, rt, seoTitle, seoDesc, nextStatus, note || existing?.review_notes || null, action === 'request_revision' || action === 'approve' ? auth.name : (existing?.reviewed_by || null), existing?.created_by || auth.id, auth.name, publishedAt
      );
      await run(env, 'INSERT INTO publication_revisions(publication_slug,action,from_status,to_status,note,actor_id,actor_name) VALUES(?,?,?,?,?,?,?)', pubSlug, action, existing?.status || null, nextStatus, note || (isNew ? 'Membuat draft publikasi' : 'Memperbarui konten'), auth.id, auth.name);
      await audit(env, auth, `pub_${action}`, pubSlug, `${existing?.status || 'new'} -> ${nextStatus}`);
      return redirect('/admin/publikasi/' + pubSlug + '?saved=1');
    }

    const [flds, team, revs] = await Promise.all([
      rows(env, 'SELECT slug, name FROM fields ORDER BY display_order, name'),
      rows(env, 'SELECT slug, name FROM researchers ORDER BY name'),
      existing ? rows(env, 'SELECT * FROM publication_revisions WHERE publication_slug=? ORDER BY created_at DESC LIMIT 12', existing.slug) : []
    ]);
    const x = existing || { kind: u.searchParams.get('jenis') || 'Artikel', status: 'draft', author: auth.name };
    const savedMsg = u.searchParams.get('saved') ? notice('Perubahan publikasi berhasil disimpan.') : '';
    const canPub = can(auth.role, 'publish_publications');
    const canApp = can(auth.role, 'approve_publications');
    const canRev = can(auth.role, 'review_publications');
    const canEdit = can(auth.role, 'edit_any_publication') || (can(auth.role, 'edit_own_drafts') && (isNew || (x.created_by === auth.id && ['draft', 'revision'].includes(x.status))));

    const toolbar = `<div class="editor-bar">
      <button type="button" data-insert="## {t}\n">H2</button>
      <button type="button" data-insert="### {t}\n">H3</button>
      <button type="button" data-insert="**{t}**">Bold</button>
      <button type="button" data-insert="*{t}*">Italic</button>
      <button type="button" data-insert="> {t}\n">Kutipan</button>
      <button type="button" data-insert="- {t}\n">List</button>
      <button type="button" data-insert="\n| Kolom 1 | Kolom 2 |\n| --- | --- |\n| Data A | Data B |\n">Tabel</button>
      <button type="button" data-insert="[teks tautan](https://)">Tautan</button>
      <button type="button" data-insert="![Keterangan gambar](/media/ID)">Gambar</button>
      <button type="button" id="togglePreview">Sembunyikan Pratinjau</button>
    </div>`;

    const body = `${savedMsg}
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:18px">
      <div class="actions"><a class="btn ghost sm" href="/admin/publikasi">← Kembali</a>${statusPill(x.status)}${existing?.status === 'published' ? `<a class="btn ghost sm" href="/publikasi/${E(existing.slug)}" target="_blank">Lihat di Website ↗</a>` : ''}</div>
      <span class="meta">Alur Editorial: Draft → Review → Revisi → Persetujuan → Terbit</span>
    </div>
    ${x.review_notes ? notice('Catatan review terakhir: ' + x.review_notes, 'warn') : ''}
    <form class="form-card" method="post" enctype="multipart/form-data">${csrfField(auth)}
      <div class="form-row">
        <div><label for="title">Judul publikasi *</label><input id="title" name="title" value="${E(x.title)}" required maxlength="220" ${!canEdit ? 'readonly' : ''}></div>
        <div><label for="slug">Slug URL (otomatis jika kosong)</label><input id="slug" name="slug" value="${E(x.slug)}" ${!isNew ? 'readonly' : ''} maxlength="120"></div>
      </div>
      <label for="subtitle">Subjudul</label><input id="subtitle" name="subtitle" value="${E(x.subtitle)}" maxlength="300" ${!canEdit ? 'readonly' : ''}>
      <div class="form-row">
        <div><label for="kind">Kategori *</label><select id="kind" name="kind">${PUB_KINDS.map(k => `<option${k === x.kind ? ' selected' : ''}>${E(k)}</option>`).join('')}</select></div>
        <div><label for="field">Bidang Kajian *</label><select id="field" name="field">${flds.map(fl => `<option value="${E(fl.slug)}"${fl.slug === x.field ? ' selected' : ''}>${E(fl.name)}</option>`).join('')}</select></div>
      </div>
      <div class="form-row">
        <div><label for="author">Nama penulis utama *</label><input id="author" name="author" value="${E(x.author)}" required maxlength="180"></div>
        <div><label for="author_slug">Tautkan profil peneliti</label><select id="author_slug" name="author_slug"><option value="">— Opsional —</option>${team.map(t => `<option value="${E(t.slug)}"${t.slug === x.author_slug ? ' selected' : ''}>${E(t.name)}</option>`).join('')}</select></div>
      </div>
      <div class="form-row">
        <div><label for="co_authors">Rekan penulis (opsional)</label><input id="co_authors" name="co_authors" value="${E(x.co_authors)}" maxlength="300"></div>
        <div><label for="number">Nomor seri (wajib untuk Policy Brief terbit)</label><input id="number" name="number" value="${E(x.number)}" maxlength="80" placeholder="PB-01/2026"></div>
      </div>
      <label for="summary">Ringkasan eksekutif / abstrak *</label><textarea id="summary" name="summary" required maxlength="2000" style="min-height:90px">${E(x.summary)}</textarea>
      <label for="bodyEditor">Isi publikasi (Markdown aman: heading, tabel, kutipan, gambar, daftar) *</label>
      <div class="grid-2" style="gap:14px">
        <div>${toolbar}<textarea id="bodyEditor" class="editor-area" name="body" required maxlength="80000">${E(x.body)}</textarea></div>
        <div><div class="meta" style="margin-bottom:6px;font-weight:600">Pratinjau Langsung</div><div id="bodyPreview" class="editor-preview prose"></div></div>
      </div>
      <label for="references_text">Daftar referensi (satu referensi per baris)</label><textarea id="references_text" name="references_text" maxlength="15000" style="min-height:90px">${E(x.references_text)}</textarea>
      <div class="form-row">
        <div><label for="cover_file">Unggah gambar sampul (PNG/JPG/WebP, maks. 5 MB)</label><input id="cover_file" type="file" name="cover_file" accept=".png,.jpg,.jpeg,.webp">${x.cover ? `<div class="help">Saat ini: ${E(x.cover)}</div>` : ''}</div>
        <div><label for="cover">Atau URL gambar sampul berizin</label><input id="cover" name="cover" type="url" value="${E(x.cover && /^https?:/.test(x.cover) ? x.cover : '')}" placeholder="https://…"></div>
      </div>
      <div class="form-row">
        <div><label for="pdf">Lampiran PDF (maks. 10 MB)</label><input id="pdf" type="file" name="pdf" accept=".pdf">${x.pdf ? `<div class="help">PDF tersimpan: ${E(x.pdf)}</div>` : ''}</div>
        <div><label for="tags">Tag kata kunci (pisahkan koma)</label><input id="tags" name="tags" value="${E(x.tags)}" maxlength="300" placeholder="fiskal, apbd, sulteng"></div>
      </div>
      <div class="form-row">
        <div><label for="seo_title">Judul SEO (opsional)</label><input id="seo_title" name="seo_title" value="${E(x.seo_title)}" maxlength="180"></div>
        <div><label for="seo_description">Deskripsi SEO (opsional)</label><input id="seo_description" name="seo_description" value="${E(x.seo_description)}" maxlength="300"></div>
      </div>
      ${can(auth.role, 'edit_any_publication') ? `<label class="check-row"><input type="checkbox" name="featured" value="1"${x.featured ? ' checked' : ''}><span>Tampilkan sebagai <strong>Publikasi Unggulan</strong> di beranda</span></label>` : ''}
      <label for="review_note">Catatan editorial / alasan revisi (opsional)</label><textarea id="review_note" name="review_note" maxlength="2000" style="min-height:70px" placeholder="Tulis catatan untuk penulis, editor, atau reviewer…"></textarea>
      <div class="actions" style="margin-top:20px;padding-top:16px;border-top:1px solid var(--line)">
        ${canEdit ? `<button type="submit" name="action" value="save" class="btn primary">Simpan Draft</button><button type="submit" name="action" value="submit_review" class="btn ghost">Ajukan ke Review</button>` : ''}
        ${canRev && !isNew ? `<button type="submit" name="action" value="request_revision" class="btn ghost">Minta Revisi</button>` : ''}
        ${canApp ? `<button type="submit" name="action" value="approve" class="btn ghost">Setujui</button>` : ''}
        ${canPub ? `<button type="submit" name="action" value="publish" class="btn forest">Terbitkan Publikasi</button>` : ''}
        ${canPub && existing?.status === 'published' ? `<button type="submit" name="action" value="archive" class="btn ghost">Arsipkan</button>` : ''}
        ${can(auth.role, 'delete_publications') && !isNew ? `<button type="submit" name="action" value="delete" class="btn danger" style="margin-left:auto">Hapus</button>` : ''}
      </div>
    </form>
    ${revs.length ? `<div class="form-card" style="margin-top:22px"><h2 style="font:600 18px var(--serif);margin:0 0 12px;color:var(--navy)">Riwayat Alur Editorial</h2><div class="timeline">${revs.map(r => `<div class="timeline-item"><strong>${E(r.actor_name || 'Sistem')}</strong> — ${E(r.action)} ${r.to_status ? `(${E(STATUS_LABELS[r.from_status] || r.from_status || 'baru')} → ${E(STATUS_LABELS[r.to_status] || r.to_status)})` : ''}<div class="meta">${E(formatDate(r.created_at))}${r.note ? ' · ' + E(r.note) : ''}</div></div>`).join('')}</div></div>` : ''}`;
    return render({ title: isNew ? 'Publikasi Baru' : 'Editor Publikasi', auth, active: '/admin/publikasi', body });
  }

  // 4. Bidang Kajian
  if (p === '/admin/bidang') {
    if (!can(auth.role, 'manage_fields')) return deny(auth);
    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      const s = slug(get(f, 'slug', 80) || get(f, 'name', 120));
      const name = get(f, 'name', 160);
      const desc = get(f, 'description', 600);
      const tagline = get(f, 'tagline', 300);
      const overview = String(f.get('overview') || '').trim().slice(0, 4000);
      const focusAreas = String(f.get('focus_areas') || '').trim().slice(0, 2000);
      const order = Number(f.get('display_order') || 0);
      if (s && name && desc) {
        await run(env, "INSERT INTO fields(slug,name,description,tagline,overview,focus_areas,display_order,updated_at) VALUES(?,?,?,?,?,?,?,datetime('now')) ON CONFLICT(slug) DO UPDATE SET name=excluded.name,description=excluded.description,tagline=excluded.tagline,overview=excluded.overview,focus_areas=excluded.focus_areas,display_order=excluded.display_order,updated_at=datetime('now')", s, name, desc, tagline, overview, focusAreas, order);
        await audit(env, auth, 'save_field', s, name);
      }
      return redirect('/admin/bidang?saved=1');
    }
    const list = await rows(env, 'SELECT * FROM fields ORDER BY display_order, name');
    const edit = list.find(x => x.slug === u.searchParams.get('edit')) || {};
    const body = `${u.searchParams.get('saved') ? notice('Bidang kajian berhasil disimpan.') : ''}
    <div class="grid" style="margin-bottom:26px">${list.map(x => `<div class="card card-field"><div class="meta">Urutan ${x.display_order || 0} · ${E(x.slug)}</div><h3>${E(x.name)}</h3><p>${E(x.description)}</p><div class="actions"><a class="btn ghost sm" href="/admin/bidang?edit=${E(x.slug)}">Edit</a><a class="card-link" href="/bidang-kajian/${E(x.slug)}" target="_blank">Lihat ↗</a></div></div>`).join('')}</div>
    <form class="form-card" method="post">${csrfField(auth)}<h2 style="font:600 20px var(--serif);margin:0 0 8px;color:var(--navy)">${edit.slug ? 'Ubah Bidang: ' + E(edit.name) : 'Tambah / Perbarui Bidang Kajian'}</h2>
      <div class="form-row"><div><label for="slug">Slug</label><input id="slug" name="slug" value="${E(edit.slug)}" required maxlength="80"></div><div><label for="display_order">Urutan tampil</label><input id="display_order" name="display_order" type="number" value="${E(edit.display_order || 0)}"></div></div>
      <label for="name">Nama bidang *</label><input id="name" name="name" value="${E(edit.name)}" required maxlength="160">
      <label for="tagline">Tagline singkat</label><input id="tagline" name="tagline" value="${E(edit.tagline)}" maxlength="300">
      <label for="description">Deskripsi ringkas *</label><textarea id="description" name="description" required maxlength="600" style="min-height:80px">${E(edit.description)}</textarea>
      <label for="overview">Gambaran lengkap</label><textarea id="overview" name="overview" maxlength="4000">${E(edit.overview)}</textarea>
      <label for="focus_areas">Sub-topik prioritas (satu per baris)</label><textarea id="focus_areas" name="focus_areas" maxlength="2000">${E(edit.focus_areas)}</textarea>
      <button type="submit" class="btn primary" style="margin-top:16px">Simpan Bidang Kajian</button>
    </form>`;
    return render({ title: 'Manajemen Bidang Kajian', auth, active: '/admin/bidang', body });
  }

  // 5. Tim Peneliti
  if (p === '/admin/peneliti') {
    if (!can(auth.role, 'manage_researchers')) return deny(auth);
    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      const act = get(f, 'action', 20);
      if (act === 'delete') {
        await run(env, 'DELETE FROM researchers WHERE slug=?', get(f, 'slug', 110));
        await audit(env, auth, 'delete_researcher', get(f, 'slug', 110), '');
        return redirect('/admin/peneliti');
      }
      const name = get(f, 'name', 160);
      const s = slug(get(f, 'slug', 110) || name);
      const title = get(f, 'title', 160);
      const expertise = get(f, 'expertise', 300);
      const fieldSlug = get(f, 'field_slug', 80) || null;
      const bio = String(f.get('bio') || '').trim().slice(0, 6000);
      const education = String(f.get('education') || '').trim().slice(0, 2000);
      const email = get(f, 'email', 160) || null;
      const orcid = get(f, 'orcid', 120) || null;
      const scholar = get(f, 'scholar_url', 250) || null;
      const linkedin = get(f, 'linkedin_url', 250) || null;
      const order = Number(f.get('display_order') || 0);
      const active = f.get('active') ? 1 : 0;
      let photo = get(f, 'photo', 400) || null;
      const pf = f.get('photo_file');
      if (pf && typeof pf === 'object' && pf.size > 0) {
        try {
          const saved = await saveMedia(env, { file: pf, visibility: 'public', category: 'researchers', altText: name, uploadedBy: auth.name });
          photo = '/media/' + saved.id;
        } catch (e) {
          return render({ title: 'Foto Tidak Valid', auth, body: notice(e.message, 'error') + '<a class="btn primary" href="/admin/peneliti">Kembali</a>' }, 400);
        }
      }
      if (s && name && expertise && bio) {
        await run(env, `INSERT INTO researchers(slug,name,title,bio,expertise,education,field_slug,photo,email,orcid,scholar_url,linkedin_url,display_order,active,updated_at)
          VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,datetime('now'))
          ON CONFLICT(slug) DO UPDATE SET name=excluded.name,title=excluded.title,bio=excluded.bio,expertise=excluded.expertise,education=excluded.education,field_slug=excluded.field_slug,photo=COALESCE(excluded.photo,researchers.photo),email=excluded.email,orcid=excluded.orcid,scholar_url=excluded.scholar_url,linkedin_url=excluded.linkedin_url,display_order=excluded.display_order,active=excluded.active,updated_at=datetime('now')`,
          s, name, title, bio, expertise, education, fieldSlug, photo, email, orcid, scholar, linkedin, order, active);
        await audit(env, auth, 'save_researcher', s, name);
      }
      return redirect('/admin/peneliti?saved=1');
    }
    const [list, flds] = await Promise.all([rows(env, 'SELECT * FROM researchers ORDER BY display_order, name'), rows(env, 'SELECT slug, name FROM fields ORDER BY display_order')]);
    const edit = list.find(x => x.slug === u.searchParams.get('edit')) || { active: 1 };
    const body = `${u.searchParams.get('saved') ? notice('Profil peneliti berhasil disimpan.') : ''}
    ${list.length ? `<div class="table-wrap" style="margin-bottom:26px"><table><thead><tr><th>Nama</th><th>Jabatan &amp; Kepakaran</th><th>Status</th><th>Aksi</th></tr></thead><tbody>${list.map(r => `<tr><td><strong>${E(r.name)}</strong><div class="meta">${E(r.slug)}</div></td><td>${E(r.title || 'Peneliti')}<div class="meta">${E(r.expertise)}</div></td><td><span class="pill ${r.active ? '' : 'warn'}">${r.active ? 'Aktif' : 'Nonaktif'}</span></td><td class="actions"><a class="btn sm ghost" href="/admin/peneliti?edit=${E(r.slug)}">Edit</a><form method="post">${csrfField(auth)}<input type="hidden" name="slug" value="${E(r.slug)}"><button name="action" value="delete" class="btn sm danger">Hapus</button></form></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty" style="margin-bottom:24px">Belum ada profil peneliti terdaftar.</div>'}
    <form class="form-card" method="post" enctype="multipart/form-data">${csrfField(auth)}<h2 style="font:600 20px var(--serif);margin:0 0 8px;color:var(--navy)">${edit.slug ? 'Edit Peneliti: ' + E(edit.name) : 'Tambah Profil Peneliti'}</h2>
      <div class="form-row"><div><label for="name">Nama lengkap &amp; gelar *</label><input id="name" name="name" value="${E(edit.name)}" required></div><div><label for="slug">Slug URL (otomatis jika kosong)</label><input id="slug" name="slug" value="${E(edit.slug)}"></div></div>
      <div class="form-row"><div><label for="title">Jabatan</label><input id="title" name="title" value="${E(edit.title)}" placeholder="Peneliti Senior / Direktur Eksekutif"></div><div><label for="field_slug">Bidang Kajian Utama</label><select id="field_slug" name="field_slug"><option value="">— Pilih bidang —</option>${flds.map(fl => `<option value="${E(fl.slug)}"${fl.slug === edit.field_slug ? ' selected' : ''}>${E(fl.name)}</option>`).join('')}</select></div></div>
      <label for="expertise">Bidang kepakaran *</label><input id="expertise" name="expertise" value="${E(edit.expertise)}" required>
      <label for="education">Riwayat pendidikan (satu jenjang per baris)</label><textarea id="education" name="education" style="min-height:80px">${E(edit.education)}</textarea>
      <label for="bio">Biografi *</label><textarea id="bio" name="bio" required>${E(edit.bio)}</textarea>
      <div class="form-row"><div><label for="photo_file">Unggah foto peneliti (PNG/JPG/WebP, maks. 5 MB)</label><input id="photo_file" type="file" name="photo_file" accept=".png,.jpg,.jpeg,.webp"></div><div><label for="email">Email akademik</label><input id="email" name="email" type="email" value="${E(edit.email)}"></div></div>
      <div class="form-row"><div><label for="orcid">ORCID</label><input id="orcid" name="orcid" value="${E(edit.orcid)}"></div><div><label for="scholar_url">URL Google Scholar</label><input id="scholar_url" name="scholar_url" type="url" value="${E(edit.scholar_url)}"></div></div>
      <div class="form-row"><div><label for="linkedin_url">URL LinkedIn</label><input id="linkedin_url" name="linkedin_url" type="url" value="${E(edit.linkedin_url)}"></div><div><label for="display_order">Urutan tampil</label><input id="display_order" name="display_order" type="number" value="${E(edit.display_order || 0)}"></div></div>
      <label class="check-row"><input type="checkbox" name="active" value="1"${edit.active ? ' checked' : ''}><span>Tampilkan di direktori publik</span></label>
      <button type="submit" class="btn primary">Simpan Profil Peneliti</button>
    </form>`;
    return render({ title: 'Manajemen Tim Peneliti', auth, active: '/admin/peneliti', body });
  }

  // 6. Media & Dokumen + Cloudflare R2 Status & Migration
  if (p === '/admin/media') {
    if (!can(auth.role, 'view_media')) return deny(auth);
    let msg = '';
    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      const act = get(f, 'action', 30);
      if (act === 'migrate_r2') {
        if (!can(auth.role, 'migrate_r2')) return deny(auth);
        const res = await migrateD1ToR2(env);
        await audit(env, auth, 'migrate_r2', 'storage', JSON.stringify(res));
        msg = res.ok ? notice(`Migrasi selesai: ${res.migrated}/${res.total} berkas dipindahkan ke R2.`) : notice(`Migrasi belum dapat dijalankan: ${res.errors.join('; ')}`, 'error');
      } else if (act === 'delete') {
        if (!can(auth.role, 'edit_any_publication')) return deny(auth);
        await deleteMedia(env, get(f, 'id', 100));
        await audit(env, auth, 'delete_media', get(f, 'id', 100), '');
        msg = notice('Berkas media telah dihapus.');
      } else if (act === 'upload') {
        if (!can(auth.role, 'upload_media')) return deny(auth);
        const file = f.get('file');
        if (!file || typeof file !== 'object' || !file.size) msg = notice('Pilih berkas untuk diunggah.', 'error');
        else {
          try {
            const saved = await saveMedia(env, { file, visibility: get(f, 'visibility', 20), category: get(f, 'category', 40), altText: get(f, 'alt_text', 200), uploadedBy: auth.name });
            await audit(env, auth, 'upload_media', saved.id, saved.filename);
            msg = notice(`Berhasil diunggah ke ${saved.backend.toUpperCase()}: ${saved.filename}`);
          } catch (e) { msg = notice(e.message, 'error'); }
        }
      }
    }
    const items = await rows(env, 'SELECT * FROM media ORDER BY created_at DESC LIMIT 100');
    const d1Count = await first(env, 'SELECT COUNT(DISTINCT id) AS n FROM attachments');
    const body = `${msg}
    <div class="form-card" style="margin-bottom:22px">
      <h2 style="font:600 19px var(--serif);margin:0 0 8px;color:var(--navy)">Status Penyimpanan Cloudflare R2</h2>
      ${r2Active ? notice('Binding R2 (ATTACHMENTS) aktif. Seluruh unggahan baru langsung disimpan ke Cloudflare R2 dengan pemisahan prefix public/ dan private/.') : notice('Cloudflare R2 belum aktif pada akun Cloudflare (Error 10042: memerlukan aktivasi R2 melalui Cloudflare Dashboard Billing oleh pemilik akun). Kode integrasi R2 sudah siap penuh; selama menunggu aktivasi, berkas disimpan aman sebagai chunk tervalidasi di D1.', 'warn')}
      <p class="meta">Berkas pada tabel fallback D1 (<code>attachments</code>): <strong>${d1Count?.n || 0}</strong> berkas.</p>
      ${can(auth.role, 'migrate_r2') ? `<form method="post">${csrfField(auth)}<button type="submit" name="action" value="migrate_r2" class="btn ${r2Active ? 'forest' : 'ghost'}" ${!r2Active ? 'disabled' : ''}>Migrasikan Berkas D1 → R2</button></form>` : ''}
    </div>
    ${can(auth.role, 'upload_media') ? `<form class="form-card" method="post" enctype="multipart/form-data" style="margin-bottom:22px">${csrfField(auth)}<h2 style="font:600 19px var(--serif);margin:0 0 8px;color:var(--navy)">Unggah Media atau Dokumen</h2>
      <div class="form-row"><div><label for="file">Pilih berkas (PDF, DOCX, PNG, JPG, WebP)</label><input id="file" type="file" name="file" required accept=".pdf,.docx,.png,.jpg,.jpeg,.webp"></div><div><label for="visibility">Akses visibilitas</label><select id="visibility" name="visibility"><option value="public">Publik (sampul, foto, aset website, PDF terbit)</option><option value="private">Privat (dokumen internal &amp; lampiran)</option></select></div></div>
      <div class="form-row"><div><label for="category">Kategori</label><select id="category" name="category"><option value="assets">Aset Website</option><option value="covers">Sampul Publikasi</option><option value="pdfs">PDF Publikasi</option><option value="researchers">Foto Peneliti</option><option value="documents">Dokumen Internal</option></select></div><div><label for="alt_text">Keterangan / Alt Text</label><input id="alt_text" name="alt_text" maxlength="200"></div></div>
      <button type="submit" name="action" value="upload" class="btn primary" style="margin-top:14px">Unggah Berkas</button>
    </form>` : ''}
    ${items.length ? `<div class="table-wrap"><table><thead><tr><th>Nama Berkas</th><th>Akses</th><th>Backend</th><th>Ukuran</th><th>Tautan</th><th>Aksi</th></tr></thead><tbody>${items.map(m => `<tr><td><strong>${E(m.filename)}</strong><div class="meta mono">${E(m.storage_key)}</div></td><td><span class="pill ${m.visibility === 'public' ? '' : 'warn'}">${E(m.visibility)}</span></td><td>${E(m.storage_backend.toUpperCase())}</td><td>${formatBytes(m.size_bytes)}</td><td>${m.visibility === 'public' ? `<a href="/media/${E(m.id)}" target="_blank" class="card-link">/media/${E(m.id.slice(0, 8))}…</a>` : `<a href="/admin/dokumen/${E(m.id)}" class="card-link">Unduh Privat</a>`}</td><td>${can(auth.role, 'edit_any_publication') ? `<form method="post">${csrfField(auth)}<input type="hidden" name="id" value="${E(m.id)}"><button name="action" value="delete" class="btn sm danger">Hapus</button></form>` : '—'}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">Belum ada media atau dokumen yang diunggah.</div>'}`;
    return render({ title: 'Media & Dokumen', auth, active: '/admin/media', body });
  }

  // 7. Pengajuan Kerja Sama & 8. Pesan Masuk
  if (p === '/admin/pengajuan' || p === '/admin/pesan' || p.startsWith('/admin/pengajuan/')) {
    if (!can(auth.role, 'manage_inquiries')) return deny(auth);
    if (post && p.startsWith('/admin/pengajuan/')) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      const id = p.split('/')[3];
      const st = get(f, 'status', 30);
      const notes = String(f.get('admin_notes') || '').trim().slice(0, 3000);
      if (INQUIRY_STATUSES.includes(st)) {
        await run(env, "UPDATE inquiries SET status=?, admin_notes=?, handled_by=?, updated_at=datetime('now') WHERE id=?", st, notes, auth.name, id);
        await audit(env, auth, 'update_inquiry', id, st);
      }
      return redirect(get(f, 'back', 40) === 'pesan' ? '/admin/pesan?saved=1' : '/admin/pengajuan?saved=1');
    }
    const isMsg = p === '/admin/pesan';
    const list = await rows(env, 'SELECT * FROM inquiries WHERE kind=? ORDER BY created_at DESC', isMsg ? 'contact' : 'cooperation');
    const body = `${u.searchParams.get('saved') ? notice('Status berhasil diperbarui.') : ''}
    ${list.length ? `<div class="table-wrap"><table><thead><tr><th>Pengirim</th><th>Topik &amp; Isi</th><th>Status &amp; Tindak Lanjut</th></tr></thead><tbody>${list.map(x => `<tr><td><strong>${E(x.name)}</strong><div class="meta">${E(x.email)}${x.phone ? '<br>' + E(x.phone) : ''}${x.institution ? '<br>' + E(x.institution) : ''}</div><div class="meta" style="margin-top:6px">${E(formatShortDate(x.created_at))}</div></td><td><span class="pill navy">${E(x.service || (isMsg ? 'Pesan' : 'Kerja Sama'))}</span><div style="font-weight:600;margin:6px 0">${E(x.topic)}</div><p style="font-size:13.5px;margin:0;color:var(--muted)">${E(x.message)}</p>${x.file_name ? `<div style="margin-top:8px"><a class="btn ghost sm" href="/admin/dokumen/${E(x.id)}">Unduh: ${E(x.file_name)}</a></div>` : ''}</td><td style="min-width:220px"><form method="post" action="/admin/pengajuan/${E(x.id)}">${csrfField(auth)}<input type="hidden" name="back" value="${isMsg ? 'pesan' : 'pengajuan'}"><select name="status">${INQUIRY_STATUSES.map(s => `<option${s === x.status ? ' selected' : ''}>${E(s)}</option>`).join('')}</select><textarea name="admin_notes" placeholder="Catatan internal…" style="min-height:60px;margin-top:8px;font-size:13px">${E(x.admin_notes)}</textarea><button type="submit" class="btn primary sm" style="margin-top:8px">Simpan</button></form></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty">Belum ada ${isMsg ? 'pesan masuk' : 'pengajuan kerja sama riset'}.</div>`}`;
    return render({ title: isMsg ? 'Pesan Masuk' : 'Pengajuan Kerja Sama Riset', auth, active: p, body });
  }

  // 9. Profil Lembaga & 10. Pengaturan Website
  if (p === '/admin/profil' || p === '/admin/pengaturan') {
    const isProf = p === '/admin/profil';
    if (!can(auth.role, isProf ? 'manage_profile' : 'manage_settings')) return deny(auth);
    const keys = isProf
      ? ['org_name', 'org_tagline', 'org_description', 'about_profile', 'about_history', 'about_vision', 'about_mission', 'about_values', 'about_methodology', 'about_structure', 'about_goals']
      : ['contact_email', 'contact_address', 'contact_hours', 'social_linkedin', 'social_instagram', 'social_x', 'seo_default_desc', 'privacy_policy'];
    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      for (const k of keys) await setSetting(env, k, String(f.get(k) || '').trim().slice(0, 8000), auth.name);
      await audit(env, auth, isProf ? 'update_profile' : 'update_settings', p, '');
      return redirect(p + '?saved=1');
    }
    const st = await getSettings(env);
    const labels = {
      org_name: 'Nama lembaga', org_tagline: 'Tagline resmi', org_description: 'Deskripsi singkat (beranda & footer)',
      about_profile: 'Profil lembaga', about_history: 'Sejarah', about_vision: 'Visi', about_mission: 'Misi (satu poin per baris)',
      about_values: 'Nilai & prinsip (satu poin per baris)', about_methodology: 'Pendekatan penelitian (satu poin per baris)',
      about_structure: 'Struktur organisasi (satu poin per baris)', about_goals: 'Tujuan strategis (satu poin per baris)',
      contact_email: 'Email resmi', contact_address: 'Alamat kantor', contact_hours: 'Jam layanan',
      social_linkedin: 'URL LinkedIn', social_instagram: 'URL Instagram', social_x: 'URL X / Twitter',
      seo_default_desc: 'Meta deskripsi SEO default', privacy_policy: 'Kebijakan privasi'
    };
    const isArea = k => ['org_description', 'about_profile', 'about_history', 'about_vision', 'about_mission', 'about_values', 'about_methodology', 'about_structure', 'about_goals', 'seo_default_desc', 'privacy_policy'].includes(k);
    const body = `${u.searchParams.get('saved') ? notice('Pengaturan berhasil disimpan dan langsung aktif di website.') : ''}
    <form class="form-card" method="post">${csrfField(auth)}
      ${keys.map(k => `<label for="${k}">${E(labels[k] || k)}</label>${isArea(k) ? `<textarea id="${k}" name="${k}" style="min-height:${k === 'privacy_policy' ? '180' : '100'}px">${E(st[k])}</textarea>` : `<input id="${k}" name="${k}" value="${E(st[k])}">`}`).join('')}
      <button type="submit" class="btn primary" style="margin-top:18px">Simpan Perubahan</button>
    </form>
    ${!isProf && can(auth.role, 'backup') ? `<div class="form-card" style="margin-top:22px"><h2 style="font:600 19px var(--serif);margin:0 0 8px;color:var(--navy)">Backup Database D1</h2><p class="meta">Unduh snapshot JSON seluruh tabel konten, metadata media, pengajuan, pengaturan, dan indikator Pusat Data (tanpa hash kata sandi atau token sesi).</p><a class="btn forest" href="/admin/backup.json">Unduh Backup JSON</a></div>` : ''}`;
    return render({ title: isProf ? 'Manajemen Profil Lembaga' : 'Pengaturan Website', auth, active: p, body });
  }

  // 11. Pengguna & RBAC + Audit Log (Super Admin only)
  if (p === '/admin/pengguna') {
    if (!can(auth.role, 'manage_users')) return deny(auth);
    let msg = '';
    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      const act = get(f, 'action', 30);
      if (act === 'create') {
        const username = slug(get(f, 'username', 60)).replace(/-/g, '_');
        const email = get(f, 'email', 160);
        const name = get(f, 'name', 140);
        const role = get(f, 'role', 30);
        const pass = String(f.get('password') || '');
        if (!username || !name || !ROLES[role] || pass.length < 10) msg = notice('Lengkapi nama, username, peran, dan kata sandi min. 10 karakter.', 'error');
        else if (await first(env, 'SELECT id FROM users WHERE lower(username)=lower(?)', username)) msg = notice('Username sudah digunakan.', 'error');
        else {
          const salt = crypto.randomUUID();
          await run(env, 'INSERT INTO users(id,username,email,name,role,salt,password_hash,active) VALUES(?,?,?,?,?,?,?,1)', crypto.randomUUID(), username, email || null, name, role, salt, await passwordHash(pass, salt));
          await audit(env, auth, 'create_user', username, role);
          msg = notice(`Pengguna ${name} (${ROLES[role]}) berhasil ditambahkan.`);
        }
      } else if (act === 'update') {
        const uid = get(f, 'id', 80);
        const role = get(f, 'role', 30);
        const active = f.get('active') ? 1 : 0;
        const newPass = String(f.get('new_password') || '');
        if (uid === auth.id && !active) msg = notice('Anda tidak dapat menonaktifkan akun sendiri.', 'error');
        else if (ROLES[role]) {
          if (newPass && newPass.length >= 10) {
            const salt = crypto.randomUUID();
            await run(env, 'UPDATE users SET role=?, active=?, salt=?, password_hash=? WHERE id=?', role, active, salt, await passwordHash(newPass, salt), uid);
          } else {
            await run(env, 'UPDATE users SET role=?, active=? WHERE id=?', role, active, uid);
          }
          await audit(env, auth, 'update_user', uid, `${role} active=${active}`);
          msg = notice('Akun pengguna diperbarui.');
        }
      }
    }
    const [users, logs] = await Promise.all([
      rows(env, 'SELECT id, username, email, name, role, active, last_login_at FROM users ORDER BY created_at'),
      rows(env, 'SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 30')
    ]);
    const body = `${msg}
    <div class="table-wrap" style="margin-bottom:24px"><table><thead><tr><th>Nama &amp; Username</th><th>Login Terakhir</th><th>Peran &amp; Status</th></tr></thead><tbody>${users.map(us => `<tr><td><strong>${E(us.name)}</strong><div class="meta">${E(us.username)}${us.email ? ' · ' + E(us.email) : ''}</div></td><td class="meta">${E(formatShortDate(us.last_login_at))}</td><td><form method="post" class="actions">${csrfField(auth)}<input type="hidden" name="id" value="${E(us.id)}"><select name="role" style="width:auto">${Object.entries(ROLES).map(([k, v]) => `<option value="${k}"${k === us.role ? ' selected' : ''}>${v}</option>`).join('')}</select><input type="password" name="new_password" placeholder="Password baru (opsional)" style="width:170px"><label style="margin:0;display:flex;align-items:center;gap:5px"><input type="checkbox" name="active" value="1"${us.active ? ' checked' : ''}>Aktif</label><button name="action" value="update" class="btn primary sm">Simpan</button></form></td></tr>`).join('')}</tbody></table></div>
    <form class="form-card" method="post" style="margin-bottom:24px">${csrfField(auth)}<h2 style="font:600 19px var(--serif);margin:0 0 8px;color:var(--navy)">Tambah Pengguna Baru</h2>
      <div class="form-row"><div><label for="u_name">Nama lengkap *</label><input id="u_name" name="name" required></div><div><label for="u_user">Username *</label><input id="u_user" name="username" required></div></div>
      <div class="form-row"><div><label for="u_email">Email</label><input id="u_email" name="email" type="email"></div><div><label for="u_role">Peran RBAC *</label><select id="u_role" name="role">${Object.entries(ROLES).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div></div>
      <label for="u_pass">Kata sandi awal (min. 10 karakter) *</label><input id="u_pass" name="password" type="password" required minlength="10">
      <button type="submit" name="action" value="create" class="btn primary" style="margin-top:14px">Buat Akun</button>
    </form>
    <div class="form-card"><h2 style="font:600 19px var(--serif);margin:0 0 10px;color:var(--navy)">Log Audit Keamanan Terbaru</h2>${logs.length ? `<div class="table-wrap"><table><thead><tr><th>Waktu</th><th>Aktor</th><th>Aksi</th><th>Target</th><th>Detail</th></tr></thead><tbody>${logs.map(l => `<tr><td class="meta">${E(formatShortDate(l.created_at))}</td><td>${E(l.actor_name)}</td><td class="mono">${E(l.action)}</td><td class="mono">${E(l.target)}</td><td class="meta">${E(l.detail)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="meta">Belum ada log audit.</p>'}</div>`;
    return render({ title: 'Pengguna & Hak Akses (RBAC)', auth, active: '/admin/pengguna', body });
  }

  // 12. Analitik Website
  if (p === '/admin/analitik') {
    if (!can(auth.role, 'view_analytics')) return deny(auth);
    const [totals, topPubs, byKind, byField] = await Promise.all([
      first(env, "SELECT SUM(CASE WHEN kind='view' THEN 1 ELSE 0 END) AS views, SUM(CASE WHEN kind='download' THEN 1 ELSE 0 END) AS downloads FROM events"),
      rows(env, "SELECT p.slug, p.title, p.kind, SUM(CASE WHEN e.kind='view' THEN 1 ELSE 0 END) AS views, SUM(CASE WHEN e.kind='download' THEN 1 ELSE 0 END) AS downloads FROM publications p LEFT JOIN events e ON e.publication=p.slug GROUP BY p.slug ORDER BY views DESC, downloads DESC LIMIT 10"),
      rows(env, 'SELECT kind AS label, COUNT(*) AS value FROM publications GROUP BY kind ORDER BY value DESC'),
      rows(env, 'SELECT f.name AS label, COUNT(p.slug) AS value FROM fields f LEFT JOIN publications p ON p.field=f.slug GROUP BY f.slug ORDER BY value DESC')
    ]);
    const body = `<div class="grid-4" style="margin-bottom:24px">
      <div class="kpi"><span>Total Pembacaan Artikel</span><b>${totals?.views || 0}</b></div>
      <div class="kpi gold"><span>Total Unduhan PDF</span><b>${totals?.downloads || 0}</b></div>
      <div class="kpi navy"><span>Jenis Publikasi Aktif</span><b>${byKind.length}</b></div>
      <div class="kpi"><span>Cakupan Bidang Kajian</span><b>${byField.length}</b></div>
    </div>
    <div class="grid-2" style="margin-bottom:24px">
      <div class="form-card"><h2 style="font:600 18px var(--serif);margin:0 0 12px;color:var(--navy)">Distribusi Publikasi per Kategori</h2>${byKind.length ? barChartSvg(byKind) : '<p class="meta">Belum ada publikasi tercatat.</p>'}</div>
      <div class="form-card"><h2 style="font:600 18px var(--serif);margin:0 0 12px;color:var(--navy)">Distribusi per Bidang Kajian</h2>${byField.length ? barChartSvg(byField, { color: '#0B1F33' }) : '<p class="meta">Belum ada data.</p>'}</div>
    </div>
    <div class="form-card"><h2 style="font:600 18px var(--serif);margin:0 0 12px;color:var(--navy)">Publikasi Terpopuler</h2>${topPubs.length ? `<div class="table-wrap"><table><thead><tr><th>Judul</th><th>Kategori</th><th>Dibaca</th><th>Unduhan PDF</th></tr></thead><tbody>${topPubs.map(x => `<tr><td><a href="/admin/publikasi/${E(x.slug)}" class="card-link">${E(x.title)}</a></td><td>${E(x.kind)}</td><td>${x.views || 0}</td><td>${x.downloads || 0}</td></tr>`).join('')}</tbody></table></div>` : '<p class="meta">Belum ada statistik pembacaan publikasi.</p>'}</div>`;
    return render({ title: 'Analitik Website', auth, active: '/admin/analitik', body });
  }

  // 13. Pusat Data Sulawesi Tengah Admin
  if (p === '/admin/pusat-data') {
    if (!can(auth.role, 'manage_data')) return deny(auth);
    let msg = '';
    if (post) {
      const f = await req.formData();
      if (!(await verifyCsrf(f, auth))) return deny(auth, 'Token CSRF tidak valid.');
      const act = get(f, 'action', 30);
      if (act === 'save_indicator') {
        const indSlug = slug(get(f, 'slug', 100) || get(f, 'title', 140));
        const category = get(f, 'category', 80);
        const title = get(f, 'title', 180);
        const unit = get(f, 'unit', 60);
        const sourceAgency = get(f, 'source_agency', 180);
        const sourceUrl = get(f, 'source_url', 300) || null;
        const methodology = String(f.get('methodology') || '').trim().slice(0, 2000) || null;
        if (!indSlug || !title || !unit || !sourceAgency || !DATA_CATEGORIES.includes(category)) msg = notice('Isi kategori, judul, satuan, dan sumber resmi indikator.', 'error');
        else {
          await run(env, "INSERT INTO data_indicators(slug,category,title,unit,source_agency,source_url,methodology,updated_at) VALUES(?,?,?,?,?,?,?,datetime('now')) ON CONFLICT(slug) DO UPDATE SET category=excluded.category,title=excluded.title,unit=excluded.unit,source_agency=excluded.source_agency,source_url=excluded.source_url,methodology=excluded.methodology,updated_at=datetime('now')", indSlug, category, title, unit, sourceAgency, sourceUrl, methodology);
          await audit(env, auth, 'save_indicator', indSlug, sourceAgency);
          msg = notice('Indikator resmi berhasil disimpan.');
        }
      } else if (act === 'save_point') {
        const indSlug = get(f, 'indicator_slug', 100);
        const regCode = get(f, 'region_code', 10);
        const period = get(f, 'period', 30);
        const valNum = Number(f.get('value'));
        const sourceNote = get(f, 'source_note', 250) || null;
        const notes = get(f, 'notes', 300) || null;
        if (!indSlug || !regCode || !period || Number.isNaN(valNum)) msg = notice('Lengkapi indikator, wilayah, periode, dan nilai numerik valid.', 'error');
        else {
          await run(env, "INSERT INTO data_points(indicator_slug,region_code,period,value,source_note,notes,updated_at) VALUES(?,?,?,?,?,?,datetime('now')) ON CONFLICT(indicator_slug,region_code,period) DO UPDATE SET value=excluded.value,source_note=excluded.source_note,notes=excluded.notes,updated_at=datetime('now')", indSlug, regCode, period, valNum, sourceNote, notes);
          await run(env, "UPDATE data_indicators SET updated_at=datetime('now') WHERE slug=?", indSlug);
          await audit(env, auth, 'save_data_point', indSlug, `${regCode}/${period}=${valNum}`);
          msg = notice('Titik data resmi berhasil disimpan.');
        }
      }
    }
    const [inds, regs] = await Promise.all([
      rows(env, 'SELECT i.*, (SELECT COUNT(*) FROM data_points dp WHERE dp.indicator_slug=i.slug) AS pts FROM data_indicators i ORDER BY i.category, i.title'),
      rows(env, 'SELECT code, name FROM regions ORDER BY code')
    ]);
    const body = `${msg}
    ${notice('Jangan memasukkan data fiktif atau estimasi tanpa rujukan. Setiap indikator wajib mencantumkan instansi sumber resmi.', 'warn')}
    <div class="grid-2" style="margin-bottom:24px">
      <form class="form-card" method="post">${csrfField(auth)}<h2 style="font:600 18px var(--serif);margin:0 0 8px;color:var(--navy)">Tambah / Perbarui Indikator Resmi</h2>
        <label for="d_cat">Kategori *</label><select id="d_cat" name="category">${DATA_CATEGORIES.map(c => `<option>${E(c)}</option>`).join('')}</select>
        <label for="d_title">Judul indikator *</label><input id="d_title" name="title" required placeholder="Contoh: Tingkat Kemiskinan (%)">
        <label for="d_slug">Slug (otomatis jika kosong)</label><input id="d_slug" name="slug">
        <div class="form-row"><div><label for="d_unit">Satuan *</label><input id="d_unit" name="unit" required placeholder="%, Jiwa, Rp Miliar"></div><div><label for="d_src">Instansi sumber resmi *</label><input id="d_src" name="source_agency" required placeholder="BPS Sulawesi Tengah"></div></div>
        <label for="d_url">Tautan sumber resmi</label><input id="d_url" name="source_url" type="url" placeholder="https://sulteng.bps.go.id/…">
        <label for="d_meth">Metodologi / catatan definisi</label><textarea id="d_meth" name="methodology" style="min-height:70px"></textarea>
        <button type="submit" name="action" value="save_indicator" class="btn primary" style="margin-top:14px">Simpan Indikator</button>
      </form>
      <form class="form-card" method="post">${csrfField(auth)}<h2 style="font:600 18px var(--serif);margin:0 0 8px;color:var(--navy)">Input Titik Data Wilayah</h2>
        <label for="p_ind">Indikator *</label><select id="p_ind" name="indicator_slug" required>${inds.map(i => `<option value="${E(i.slug)}">${E(i.title)} (${E(i.unit)})</option>`).join('')}</select>
        <label for="p_reg">Kabupaten / Kota *</label><select id="p_reg" name="region_code" required>${regs.map(r => `<option value="${E(r.code)}">${E(r.code)} — ${E(r.name)}</option>`).join('')}</select>
        <div class="form-row"><div><label for="p_per">Periode *</label><input id="p_per" name="period" required placeholder="2025"></div><div><label for="p_val">Nilai numerik *</label><input id="p_val" name="value" type="number" step="any" required></div></div>
        <label for="p_src">Catatan sumber spesifik</label><input id="p_src" name="source_note" placeholder="Rilis BRS No. xx / tahun">
        <label for="p_note">Catatan tambahan</label><input id="p_note" name="notes">
        <button type="submit" name="action" value="save_point" class="btn forest" style="margin-top:14px" ${!inds.length ? 'disabled' : ''}>Simpan Titik Data</button>
      </form>
    </div>
    <div class="form-card"><h2 style="font:600 18px var(--serif);margin:0 0 12px;color:var(--navy)">Daftar Indikator</h2>${inds.length ? `<div class="table-wrap"><table><thead><tr><th>Indikator</th><th>Kategori</th><th>Sumber Resmi</th><th>Titik Data</th><th>Ekspor</th></tr></thead><tbody>${inds.map(i => `<tr><td><strong>${E(i.title)}</strong><div class="meta">Satuan: ${E(i.unit)}</div></td><td>${E(i.category)}</td><td>${E(i.source_agency)}</td><td>${i.pts || 0}</td><td><a class="card-link" href="/api/data/${E(i.slug)}.csv">CSV</a> · <a class="card-link" href="/api/data/${E(i.slug)}.json">JSON</a></td></tr>`).join('')}</tbody></table></div>` : '<p class="meta">Belum ada indikator resmi yang ditambahkan.</p>'}</div>`;
    return render({ title: 'Manajemen Pusat Data Sulawesi Tengah', auth, active: '/admin/pusat-data', body });
  }

  return render({ title: 'Halaman Tidak Ditemukan', auth, body: notice('Modul admin tidak ditemukan.', 'error') + '<a class="btn primary" href="/admin">Kembali</a>' }, 404);
}

/* --- src/index.mjs --- */
async function route(req, env) {
  const u = new URL(req.url);
  const p = u.pathname.replace(/\/+$/, '') || '/';
  const post = req.method === 'POST';

  if (post) {
    if (!verifyOrigin(req, env)) {
      logEvent('warn', 'origin_rejected', { path: p, origin: req.headers.get('origin') || '' });
      const nonce = makeNonce();
      const settings = await getSettings(env);
      return htmlRes(publicLayout({ title: 'Permintaan Ditolak', desc: '', path: p, origin: resolvePublicOrigin(req, env), settings, nonce, body: '<section class="page-head"><div class="wrap"><h1>Permintaan Ditolak</h1></div></section><div class="wrap page-body"><div class="notice error">Asal permintaan (Origin) tidak diizinkan.</div><a class="btn primary" href="/">Kembali ke Beranda</a></div>' }), 403, nonce);
    }
    if (Number(req.headers.get('content-length') || 0) > 12 * 1024 * 1024) {
      const nonce = makeNonce();
      const settings = await getSettings(env);
      return htmlRes(publicLayout({ title: 'Berkas Terlalu Besar', desc: '', path: p, origin: resolvePublicOrigin(req, env), settings, nonce, body: '<section class="page-head"><div class="wrap"><h1>Ukuran Berkas Terlalu Besar</h1></div></section><div class="wrap page-body"><div class="notice error">Batas unggahan adalah 10 MB untuk dokumen dan 5 MB untuk gambar.</div></div>' }), 413, nonce);
    }
  }

  if (p === '/health') {
    const dbOk = !!(await first(env, 'SELECT 1 AS ok'));
    const r2Ok = isR2Bound(env);
    return Response.json({ ok: dbOk, version: APP_VERSION, database: dbOk, storage: r2Ok ? 'r2' : 'd1', r2_bound: r2Ok, rbac: true });
  }

  if (p.startsWith('/admin')) {
    return handleAdmin(req, env, u, p);
  }

  const pubRes = await handlePublic(req, env, u, p);
  if (pubRes) return pubRes;

  const nonce = makeNonce();
  const settings = await getSettings(env);
  return htmlRes(publicLayout({
    title: 'Halaman Tidak Ditemukan',
    path: p,
    origin: resolvePublicOrigin(req, env),
    settings,
    nonce,
    body: '<section class="page-head"><div class="wrap"><div class="eyebrow">404</div><h1>Halaman tidak ditemukan</h1><p class="lead">Tautan yang Anda tuju tidak tersedia atau telah dipindahkan.</p></div></section><div class="wrap page-body"><div class="actions"><a class="btn primary" href="/">Kembali ke Beranda</a><a class="btn ghost" href="/publikasi">Telusuri Publikasi</a></div></div>'
  }), 404, nonce);
}

export default {
  async fetch(req, env) {
    try {
      return await route(req, env);
    } catch (e) {
      logEvent('error', 'unhandled_error', { message: String(e?.message || e), url: req.url });
      const nonce = makeNonce();
      return htmlRes(`<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kendala Teknis | Banua Research</title></head><body style="font-family:system-ui,sans-serif;max-width:600px;margin:80px auto;padding:0 24px;color:#0B1F33"><h1>Terjadi kendala sementara</h1><p>Permintaan belum dapat diproses. Silakan coba beberapa saat lagi atau hubungi pengelola Banua Research.</p><a href="/">Kembali ke Beranda</a></body></html>`, 500, nonce);
    }
  }
};
