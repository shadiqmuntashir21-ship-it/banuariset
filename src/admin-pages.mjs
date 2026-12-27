import { PUB_KINDS, WORKFLOW_STATUSES, STATUS_LABELS, INQUIRY_STATUSES, DATA_CATEGORIES, ROLES } from './config.mjs';
import { E, slug, get, formatDate, formatShortDate, formatBytes, makeNonce, htmlRes, redirect, safeUrl } from './utils.mjs';
import { rows, first, run, getSettings, setSetting, exportBackup } from './db.mjs';
import { passwordHash, safeEqual, can, limited, createSession, getAuthUser, verifyCsrf, sessionCookie, audit } from './security.mjs';
import { isR2Bound, saveMedia, serveMedia, deleteMedia, migrateD1ToR2 } from './storage.mjs';
import { estimateReadingTime } from './markdown.mjs';
import { brandEmblem, barChartSvg } from './svg.mjs';
import { CSS } from './styles.mjs';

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

export async function handleAdmin(req, env, u, p) {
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
