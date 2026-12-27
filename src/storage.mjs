import { rows, first, run, sql } from './db.mjs';

const DOC_MAX = 10 * 1024 * 1024;
const IMG_MAX = 5 * 1024 * 1024;
const CHUNK = 256 * 1024;

export const isR2Bound = env => !!(env && env.ATTACHMENTS && typeof env.ATTACHMENTS.put === 'function');

export function toBase64(b) {
  let out = '';
  for (let i = 0; i < b.length; i += 8192) out += String.fromCharCode(...b.subarray(i, i + 8192));
  return btoa(out);
}

export function fromBase64(s) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function detectFile(name, b, allowImages = true) {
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

export async function saveMedia(env, { file, visibility = 'private', category = 'documents', altText = '', uploadedBy = '', legacyId = null, allowImages = true, docsOnly = false }) {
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

export async function serveMedia(env, id, { fallbackName = '', inline = false, requirePublic = false, forceDownload = false } = {}) {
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

export async function deleteMedia(env, id) {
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

export async function migrateD1ToR2(env) {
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
