import { PUB_KINDS, SERVICES, SERVICE_NAMES, DATA_CATEGORIES, NAV } from './config.mjs';
import { E, formatDate, formatShortDate, safeUrl, resolvePublicOrigin, csvCell, makeNonce, htmlRes, initials } from './utils.mjs';
import { rows, first, run, getSettings } from './db.mjs';
import { limited } from './security.mjs';
import { saveMedia, serveMedia } from './storage.mjs';
import { renderMarkdown, renderReferences, estimateReadingTime } from './markdown.mjs';
import { brandEmblem, sultengMapSvg, barChartSvg } from './svg.mjs';
import { CSS } from './styles.mjs';

export function publicLayout({ title, body, desc, path = '/', origin, settings, nonce, activeNav = '/', jsonLd = null, ogImage = '' }) {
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

export async function handlePublic(req, env, u, p) {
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
