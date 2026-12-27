import { APP_VERSION } from './config.mjs';
import { makeNonce, htmlRes, logEvent, resolvePublicOrigin } from './utils.mjs';
import { first } from './db.mjs';
import { verifyOrigin } from './security.mjs';
import { isR2Bound } from './storage.mjs';
import { getSettings } from './db.mjs';
import { publicLayout, handlePublic } from './public-pages.mjs';
import { handleAdmin } from './admin-pages.mjs';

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
