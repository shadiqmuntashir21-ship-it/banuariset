import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import worker from '../worker.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const schemaSql = readFileSync(resolve(root, 'schema.sql'), 'utf8');

const ORIGIN = 'https://banuariset-gamma.vercel.app';
const WORKER_HOST = 'https://banuariset.banua-research.workers.dev';
const VALID_PDF = new TextEncoder().encode('%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF\n');
const VALID_PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x0d, 0x49, 0x48, 0x44, 0x52, 0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01, 0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xde]);

function createD1Adapter(sqlInit) {
  const db = new DatabaseSync(':memory:');
  db.exec(sqlInit);
  const makeStmt = (query, params = []) => ({
    bind(...p) { return makeStmt(query, p); },
    async all() {
      const stmt = db.prepare(query);
      const results = stmt.all(...params);
      return { results, success: true };
    },
    async first() {
      const stmt = db.prepare(query);
      return stmt.get(...params) ?? null;
    },
    async run() {
      const stmt = db.prepare(query);
      const info = stmt.run(...params);
      return { success: true, meta: { changes: info.changes, last_row_id: Number(info.lastInsertRowid || 0) } };
    },
    _exec() {
      const stmt = db.prepare(query);
      return stmt.run(...params);
    }
  });
  return {
    raw: db,
    prepare(q) { return makeStmt(q); },
    async batch(stmts) {
      db.exec('BEGIN');
      try {
        const out = stmts.map(s => {
          const info = s._exec();
          return { success: true, meta: { changes: info.changes } };
        });
        db.exec('COMMIT');
        return out;
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      }
    }
  };
}

function createMockR2() {
  const store = new Map();
  return {
    store,
    async put(key, data, opts = {}) {
      const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
      store.set(key, { bytes: new Uint8Array(bytes), opts });
    },
    async get(key) {
      const item = store.get(key);
      if (!item) return null;
      return {
        body: item.bytes,
        size: item.bytes.byteLength,
        httpMetadata: item.opts.httpMetadata || {},
        customMetadata: item.opts.customMetadata || {}
      };
    },
    async head(key) {
      const item = store.get(key);
      return item ? { size: item.bytes.byteLength } : null;
    },
    async delete(key) {
      store.delete(key);
    }
  };
}

async function pbkdf2(pass, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return Array.from(new Uint8Array(bits), v => v.toString(16).padStart(2, '0')).join('');
}

async function makeEnv({ withR2 = false, seedLegacyAdminPass = 'LegacySuperPass!2026' } = {}) {
  const DB = createD1Adapter(schemaSql);
  if (seedLegacyAdminPass) {
    const salt = 'legacy-salt-test';
    const hash = await pbkdf2(seedLegacyAdminPass, salt);
    DB.raw.prepare('INSERT INTO admin(id, salt, password_hash) VALUES(1, ?, ?)').run(salt, hash);
  }
  const env = {
    DB,
    PUBLIC_HOST: 'banuariset-gamma.vercel.app,banuariset-shadiq.vercel.app',
    RATE_SECRET: 'test-rate-secret',
    SETUP_KEY: 'test-setup-key-12345'
  };
  if (withR2) env.ATTACHMENTS = createMockR2();
  return env;
}

function reqGet(path, { cookie = '', host = WORKER_HOST, xfHost = 'banuariset-gamma.vercel.app' } = {}) {
  const headers = new Headers();
  if (cookie) headers.set('cookie', cookie);
  if (xfHost) headers.set('x-forwarded-host', xfHost);
  return new Request(host + path, { method: 'GET', headers });
}

function reqPost(path, formData, { cookie = '', origin = ORIGIN, host = WORKER_HOST, xfHost = 'banuariset-gamma.vercel.app', ip = '203.0.113.10' } = {}) {
  const headers = new Headers({ 'CF-Connecting-IP': ip });
  if (cookie) headers.set('cookie', cookie);
  if (origin) headers.set('origin', origin);
  if (xfHost) headers.set('x-forwarded-host', xfHost);
  return new Request(host + path, { method: 'POST', headers, body: formData });
}

function extractCookie(res) {
  const sc = res.headers.get('set-cookie') || '';
  const m = sc.match(/br_session=([a-f0-9]+)/);
  return m ? `br_session=${m[1]}` : '';
}

function extractCsrf(html) {
  const m = html.match(/name="_csrf"\s+value="([a-f0-9]+)"/);
  return m ? m[1] : '';
}

async function login(env, username, password, ip = '203.0.113.20') {
  const fd = new FormData();
  fd.set('username', username);
  fd.set('password', password);
  const res = await worker.fetch(reqPost('/admin/login', fd, { ip }), env);
  assert.equal(res.status, 303, `Login failed for ${username}`);
  const cookie = extractCookie(res);
  assert.ok(cookie, 'Session cookie missing');
  const dash = await worker.fetch(reqGet('/admin', { cookie }), env);
  const dashHtml = await dash.text();
  const csrf = extractCsrf(dashHtml);
  assert.ok(csrf, 'CSRF token missing');
  return { cookie, csrf };
}

test('1. Public routes return 200 with canonical URLs and security headers', async () => {
  const env = await makeEnv();
  const healthRes = await worker.fetch(reqGet('/health'), env);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.ok, true);
  assert.equal(health.database, true);
  assert.equal(health.storage, 'd1');
  assert.equal(health.r2_bound, false);
  assert.equal(health.rbac, true);

  const routes = ['/', '/tentang', '/publikasi', '/bidang-kajian', '/bidang-kajian/kebijakan-publik', '/peneliti', '/pusat-data', '/kerja-sama', '/kontak', '/privasi'];
  for (const r of routes) {
    const res = await worker.fetch(reqGet(r), env);
    assert.equal(res.status, 200, `Expected 200 on ${r}`);
    const body = await res.text();
    assert.ok(body.includes(`<link rel="canonical" href="${ORIGIN}${r}">`), `Canonical missing on ${r}`);
    assert.ok(res.headers.get('content-security-policy')?.includes("default-src 'self'"), `CSP missing on ${r}`);
    assert.equal(res.headers.get('x-frame-options'), 'DENY');
    assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
    assert.ok(res.headers.get('strict-transport-security')?.includes('max-age=31536000'));
  }

  const robots = await (await worker.fetch(reqGet('/robots.txt'), env)).text();
  assert.ok(robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`));
  const sitemap = await (await worker.fetch(reqGet('/sitemap.xml'), env)).text();
  assert.ok(sitemap.includes(`<loc>${ORIGIN}/bidang-kajian/kebijakan-publik</loc>`));
});

test('2. Legacy admin login migrates to users, unauth redirects, Origin & CSRF enforced', async () => {
  const env = await makeEnv();

  // Unauthenticated redirects
  for (const p of ['/admin/publikasi', '/admin/pengguna', '/admin/backup.json']) {
    const res = await worker.fetch(reqGet(p), env);
    assert.equal(res.status, 303, `Expected 303 redirect on ${p}`);
    assert.equal(res.headers.get('location'), '/admin');
  }

  // Bad Origin rejected
  const badFd = new FormData();
  badFd.set('username', 'admin');
  badFd.set('password', 'wrong');
  const badOrigin = await worker.fetch(reqPost('/admin/login', badFd, { origin: 'https://evil.example' }), env);
  assert.equal(badOrigin.status, 403);

  // Legacy admin logs in and auto-migrates
  const admin = await login(env, 'admin', 'LegacySuperPass!2026');
  const uRow = await env.DB.prepare("SELECT id, username, role FROM users WHERE id='legacy-admin'").first();
  assert.equal(uRow.role, 'super_admin');

  // Missing/invalid CSRF rejected on POST
  const noCsrfFd = new FormData();
  noCsrfFd.set('_csrf', 'invalid-csrf-token');
  noCsrfFd.set('action', 'create');
  noCsrfFd.set('name', 'Hacker');
  noCsrfFd.set('username', 'hacker');
  noCsrfFd.set('role', 'super_admin');
  noCsrfFd.set('password', 'StrongPass123!');
  const csrfRes = await worker.fetch(reqPost('/admin/pengguna', noCsrfFd, { cookie: admin.cookie }), env);
  assert.equal(csrfRes.status, 403);
});

test('3. Backend-enforced RBAC across super_admin, editor, researcher, reviewer', async () => {
  const env = await makeEnv();
  const admin = await login(env, 'admin', 'LegacySuperPass!2026');

  const createUser = async (name, username, role, password) => {
    const fd = new FormData();
    fd.set('_csrf', admin.csrf);
    fd.set('action', 'create');
    fd.set('name', name);
    fd.set('username', username);
    fd.set('email', `${username}@banuaresearch.id`);
    fd.set('role', role);
    fd.set('password', password);
    const res = await worker.fetch(reqPost('/admin/pengguna', fd, { cookie: admin.cookie }), env);
    assert.equal(res.status, 200);
    const txt = await res.text();
    assert.ok(txt.includes('berhasil ditambahkan'), `User ${username} creation failed`);
  };

  await createUser('Dr. Peneliti', 'peneliti1', 'researcher', 'ResearcherPass!2026');
  await createUser('Reviewer Satu', 'reviewer1', 'reviewer', 'ReviewerPass!2026');
  await createUser('Editor Utama', 'editor1', 'editor', 'EditorPass!2026');

  const researcher = await login(env, 'peneliti1', 'ResearcherPass!2026', '203.0.113.21');
  const reviewer = await login(env, 'reviewer1', 'ReviewerPass!2026', '203.0.113.22');
  const editor = await login(env, 'editor1', 'EditorPass!2026', '203.0.113.23');

  // Researcher blocked from users & settings
  assert.equal((await worker.fetch(reqGet('/admin/pengguna', { cookie: researcher.cookie }), env)).status, 403);
  assert.equal((await worker.fetch(reqGet('/admin/pengaturan', { cookie: researcher.cookie }), env)).status, 403);

  // Researcher cannot publish directly
  const pubFd = new FormData();
  pubFd.set('_csrf', researcher.csrf);
  pubFd.set('action', 'publish');
  pubFd.set('title', 'Uji Fiskal Daerah');
  pubFd.set('kind', 'Artikel');
  pubFd.set('field', 'ekonomi');
  pubFd.set('author', 'Dr. Peneliti');
  pubFd.set('summary', 'Ringkasan analisis.');
  pubFd.set('body', '## Analisis\nIsi riset.');
  assert.equal((await worker.fetch(reqPost('/admin/publikasi/baru', pubFd, { cookie: researcher.cookie }), env)).status, 403);

  // Researcher can create draft & submit to review
  pubFd.set('action', 'submit_review');
  const subRes = await worker.fetch(reqPost('/admin/publikasi/baru', pubFd, { cookie: researcher.cookie }), env);
  assert.equal(subRes.status, 303);
  assert.equal(subRes.headers.get('location'), '/admin/publikasi/uji-fiskal-daerah?saved=1');

  // Reviewer blocked from users, approve, and publish
  assert.equal((await worker.fetch(reqGet('/admin/pengguna', { cookie: reviewer.cookie }), env)).status, 403);
  const revAppFd = new FormData();
  revAppFd.set('_csrf', reviewer.csrf);
  revAppFd.set('action', 'approve');
  assert.equal((await worker.fetch(reqPost('/admin/publikasi/uji-fiskal-daerah', revAppFd, { cookie: reviewer.cookie }), env)).status, 403);

  // Reviewer can request revision
  revAppFd.set('action', 'request_revision');
  revAppFd.set('review_note', 'Perkuat sitasi BPS.');
  const revRes = await worker.fetch(reqPost('/admin/publikasi/uji-fiskal-daerah', revAppFd, { cookie: reviewer.cookie }), env);
  assert.equal(revRes.status, 303);

  // Editor blocked from users & backup
  assert.equal((await worker.fetch(reqGet('/admin/pengguna', { cookie: editor.cookie }), env)).status, 403);
  assert.equal((await worker.fetch(reqGet('/admin/backup.json', { cookie: editor.cookie }), env)).status, 403);

  // Editor approves & publishes
  const edFd = new FormData();
  edFd.set('_csrf', editor.csrf);
  edFd.set('action', 'publish');
  edFd.set('title', 'Uji Fiskal Daerah');
  edFd.set('kind', 'Artikel');
  edFd.set('field', 'ekonomi');
  edFd.set('author', 'Dr. Peneliti');
  edFd.set('summary', 'Ringkasan analisis.');
  edFd.set('body', '## Analisis\n\n<script>alert(1)</script>\n\n[xss](javascript:alert(1))\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n> Kutipan penting');
  edFd.set('references_text', 'BPS Sulawesi Tengah (2025).');
  const edPub = await worker.fetch(reqPost('/admin/publikasi/uji-fiskal-daerah', edFd, { cookie: editor.cookie }), env);
  assert.equal(edPub.status, 303);

  // Verify revision history recorded
  const revs = (await env.DB.prepare("SELECT action, to_status FROM publication_revisions WHERE publication_slug='uji-fiskal-daerah' ORDER BY id").all()).results;
  assert.deepEqual(revs.map(r => r.to_status), ['review', 'revision', 'published']);

  // Verify XSS neutralized and valid Markdown rendered on public page
  const pubPage = await worker.fetch(reqGet('/publikasi/uji-fiskal-daerah'), env);
  assert.equal(pubPage.status, 200);
  const pubHtml = await pubPage.text();
  assert.ok(!pubHtml.includes('<script>alert(1)</script>'), 'Script tag was not escaped!');
  assert.ok(pubHtml.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
  assert.ok(!pubHtml.includes('href="javascript:'), 'javascript: URL was not blocked!');
  assert.ok(pubHtml.includes('<h2>Analisis</h2>'));
  assert.ok(pubHtml.includes('<table>'));
  assert.ok(pubHtml.includes('<blockquote>Kutipan penting</blockquote>'));
});

test('4. Policy Brief requires serial number and valid PDF before publishing', async () => {
  const env = await makeEnv();
  const admin = await login(env, 'admin', 'LegacySuperPass!2026');

  // Missing number & PDF -> 400
  const fd1 = new FormData();
  fd1.set('_csrf', admin.csrf);
  fd1.set('action', 'publish');
  fd1.set('title', 'Policy Brief Tata Kelola');
  fd1.set('kind', 'Policy Brief');
  fd1.set('field', 'kebijakan-publik');
  fd1.set('author', 'Tim Riset');
  fd1.set('summary', 'Ringkasan kebijakan.');
  fd1.set('body', 'Rekomendasi.');
  assert.equal((await worker.fetch(reqPost('/admin/publikasi/baru', fd1, { cookie: admin.cookie }), env)).status, 400);

  // Valid number + PDF -> 303 & PDF downloadable
  fd1.set('number', 'PB-01/2026');
  fd1.set('pdf', new File([VALID_PDF], 'pb-01.pdf', { type: 'application/pdf' }));
  const res = await worker.fetch(reqPost('/admin/publikasi/baru', fd1, { cookie: admin.cookie }), env);
  assert.equal(res.status, 303);

  const dl = await worker.fetch(reqGet('/publikasi/policy-brief-tata-kelola/pdf'), env);
  assert.equal(dl.status, 200);
  const bytes = new Uint8Array(await dl.arrayBuffer());
  assert.deepEqual(bytes, VALID_PDF);

  const ev = await env.DB.prepare("SELECT COUNT(*) AS n FROM events WHERE kind='download' AND publication='policy-brief-tata-kelola'").first();
  assert.equal(ev.n, 1);
});

test('5. Storage validation, private access control, public PNG, and D1->R2 migration', async () => {
  const env = await makeEnv({ withR2: false });
  const admin = await login(env, 'admin', 'LegacySuperPass!2026');

  // Invalid magic bytes rejected on /kerja-sama
  const badFd = new FormData();
  badFd.set('name', 'Budi');
  badFd.set('email', 'budi@inst.id');
  badFd.set('institution', 'Pemda');
  badFd.set('service', 'Kajian Kebijakan Publik');
  badFd.set('topic', 'Uji');
  badFd.set('message', 'Pesan pengujian.');
  badFd.set('consent', 'on');
  badFd.set('document', new File([new TextEncoder().encode('NOT A PDF')], 'fake.pdf', { type: 'application/pdf' }));
  assert.equal((await worker.fetch(reqPost('/kerja-sama', badFd, { ip: '203.0.113.50' }), env)).status, 400);

  // Valid private PDF upload on /kerja-sama (stored in D1 fallback)
  const goodFd = new FormData();
  goodFd.set('name', 'Siti');
  goodFd.set('email', 'siti@inst.id');
  goodFd.set('institution', 'Bappeda');
  goodFd.set('service', 'Kajian Kebijakan Publik');
  goodFd.set('topic', 'Evaluasi Rpjmd');
  goodFd.set('message', 'Mohon diskusi proposal.');
  goodFd.set('consent', 'on');
  goodFd.set('document', new File([VALID_PDF], 'kak.pdf', { type: 'application/pdf' }));
  const coopRes = await worker.fetch(reqPost('/kerja-sama', goodFd, { ip: '203.0.113.51' }), env);
  assert.equal(coopRes.status, 200);

  const inq = await env.DB.prepare("SELECT id, kind, file_name FROM inquiries WHERE email='siti@inst.id'").first();
  assert.equal(inq.kind, 'cooperation');
  assert.equal(inq.file_name, 'kak.pdf');

  // Private file BLOCKED on public /media/:id
  assert.equal((await worker.fetch(reqGet('/media/' + inq.id), env)).status, 404);
  // Private file ALLOWED for authenticated admin on /admin/dokumen/:id
  const privDl = await worker.fetch(reqGet('/admin/dokumen/' + inq.id, { cookie: admin.cookie }), env);
  assert.equal(privDl.status, 200);
  assert.deepEqual(new Uint8Array(await privDl.arrayBuffer()), VALID_PDF);

  // Public PNG upload via /admin/media
  const imgFd = new FormData();
  imgFd.set('_csrf', admin.csrf);
  imgFd.set('action', 'upload');
  imgFd.set('visibility', 'public');
  imgFd.set('category', 'assets');
  imgFd.set('alt_text', 'Logo Uji');
  imgFd.set('file', new File([VALID_PNG], 'logo.png', { type: 'image/png' }));
  assert.equal((await worker.fetch(reqPost('/admin/media', imgFd, { cookie: admin.cookie }), env)).status, 200);
  const pubMedia = await env.DB.prepare("SELECT id, storage_backend FROM media WHERE filename='logo.png'").first();
  assert.equal(pubMedia.storage_backend, 'd1');
  const pubGet = await worker.fetch(reqGet('/media/' + pubMedia.id), env);
  assert.equal(pubGet.status, 200);
  assert.equal(pubGet.headers.get('content-type'), 'image/png');

  // Attach mock R2 and run migration
  env.ATTACHMENTS = createMockR2();
  const migFd = new FormData();
  migFd.set('_csrf', admin.csrf);
  migFd.set('action', 'migrate_r2');
  const migRes = await worker.fetch(reqPost('/admin/media', migFd, { cookie: admin.cookie }), env);
  assert.equal(migRes.status, 200);
  const migHtml = await migRes.text();
  assert.ok(migHtml.includes('Migrasi selesai: 2/2'), migHtml);
  const after = await env.DB.prepare('SELECT id, storage_backend, storage_key FROM media').all();
  for (const r of after.results) {
    assert.equal(r.storage_backend, 'r2');
    assert.ok(env.ATTACHMENTS.store.has(r.storage_key), `Missing in R2: ${r.storage_key}`);
  }
  const r2Dl = await worker.fetch(reqGet('/admin/dokumen/' + inq.id, { cookie: admin.cookie }), env);
  assert.equal(r2Dl.status, 200);
  assert.deepEqual(new Uint8Array(await r2Dl.arrayBuffer()), VALID_PDF);
});

test('6. Contact messages separated from cooperation & Pusat Data API exports CSV/JSON', async () => {
  const env = await makeEnv();
  const admin = await login(env, 'admin', 'LegacySuperPass!2026');

  // Contact form saves kind='contact'
  const cFd = new FormData();
  cFd.set('name', 'Andi');
  cFd.set('email', 'andi@mail.id');
  cFd.set('topic', 'Pertanyaan Media');
  cFd.set('message', 'Halo redaksi.');
  cFd.set('consent', 'on');
  assert.equal((await worker.fetch(reqPost('/kontak', cFd, { ip: '203.0.113.60' }), env)).status, 200);
  const msg = await env.DB.prepare("SELECT kind FROM inquiries WHERE email='andi@mail.id'").first();
  assert.equal(msg.kind, 'contact');

  // Add official indicator + data point
  const indFd = new FormData();
  indFd.set('_csrf', admin.csrf);
  indFd.set('action', 'save_indicator');
  indFd.set('category', 'Kemiskinan & Kesejahteraan');
  indFd.set('title', 'Indikator Uji Resmi');
  indFd.set('slug', 'indikator-uji');
  indFd.set('unit', '%');
  indFd.set('source_agency', 'BPS Sulawesi Tengah');
  indFd.set('source_url', 'https://sulteng.bps.go.id');
  assert.equal((await worker.fetch(reqPost('/admin/pusat-data', indFd, { cookie: admin.cookie }), env)).status, 200);

  const dpFd = new FormData();
  dpFd.set('_csrf', admin.csrf);
  dpFd.set('action', 'save_point');
  dpFd.set('indicator_slug', 'indikator-uji');
  dpFd.set('region_code', '7271');
  dpFd.set('period', '2025');
  dpFd.set('value', '6.12');
  assert.equal((await worker.fetch(reqPost('/admin/pusat-data', dpFd, { cookie: admin.cookie }), env)).status, 200);

  // Public Pusat Data page renders it
  const hubHtml = await (await worker.fetch(reqGet('/pusat-data'), env)).text();
  assert.ok(hubHtml.includes('Indikator Uji Resmi'));
  assert.ok(hubHtml.includes('BPS Sulawesi Tengah'));

  // JSON & CSV export
  const jsonRes = await worker.fetch(reqGet('/api/data/indikator-uji.json'), env);
  assert.equal(jsonRes.status, 200);
  const json = await jsonRes.json();
  assert.equal(json.count, 1);
  assert.equal(json.data[0].value, 6.12);

  const csvRes = await worker.fetch(reqGet('/api/data/indikator-uji.csv'), env);
  assert.equal(csvRes.status, 200);
  const csv = await csvRes.text();
  assert.ok(csv.includes('"7271","Kota Palu","2025","6.12"'));

  // Super Admin backup excludes secrets
  const backupRes = await worker.fetch(reqGet('/admin/backup.json', { cookie: admin.cookie }), env);
  assert.equal(backupRes.status, 200);
  const backupText = await backupRes.text();
  assert.ok(!backupText.includes('legacy-salt-test'));
  const backupJson = JSON.parse(backupText);
  assert.equal(backupJson.tables.admin, undefined);
  assert.equal(backupJson.tables.sessions, undefined);
  for (const u of (backupJson.tables.users_meta || [])) {
    assert.equal('password_hash' in u, false);
    assert.equal('salt' in u, false);
  }
});
