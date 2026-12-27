export const E = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const slug = s => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 110);
export const get = (f, k, max = 250) => String(f.get(k) ?? '').trim().slice(0, max);
export const hex = b => Array.from(new Uint8Array(b), v => v.toString(16).padStart(2, '0')).join('');
export const hash = async s => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s))));
export const makeNonce = () => hex(crypto.getRandomValues(new Uint8Array(12)));
export function formatDate(s) {
  if (!s) return '';
  const iso = String(s).includes('T') ? String(s) : String(s).replace(' ', 'T') + (String(s).endsWith('Z') ? '' : 'Z');
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(s);
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'long', timeZone: 'Asia/Makassar' }).format(d);
}
export function formatShortDate(s) {
  if (!s) return '—';
  const iso = String(s).includes('T') ? String(s) : String(s).replace(' ', 'T') + (String(s).endsWith('Z') ? '' : 'Z');
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(s);
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Makassar' }).format(d);
}
export function formatBytes(n) {
  const b = Number(n || 0);
  if (b < 1024) return b + ' B';
  if (b < 1024 * 1024) return (b / 1024).toFixed(1) + ' KB';
  return (b / (1024 * 1024)).toFixed(2) + ' MB';
}
export function safeUrl(u, allowRelative = true) {
  const s = String(u || '').trim();
  if (!s) return '';
  if (allowRelative && /^\/(?!\/)/.test(s)) return s;
  try {
    const parsed = new URL(s);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.toString();
  } catch {}
  return '';
}
export function allowedHosts(env) {
  return String(env.PUBLIC_HOST || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
}
export function resolvePublicOrigin(req, env) {
  const u = new URL(req.url);
  const hosts = allowedHosts(env);
  const xfHost = (req.headers.get('x-forwarded-host') || '').split(',')[0].trim().toLowerCase();
  if (xfHost && (xfHost === u.host.toLowerCase() || hosts.includes(xfHost))) return 'https://' + xfHost;
  if (hosts.length && (u.hostname.endsWith('.workers.dev') || hosts.includes(u.host.toLowerCase()))) return 'https://' + hosts[0];
  return u.origin;
}
export function csvCell(v) {
  const s = String(v ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
  return '"' + safe.replace(/"/g, '""') + '"';
}
export function logEvent(level, event, data = {}) {
  console.log(JSON.stringify({ level, event, ts: new Date().toISOString(), ...data }));
}
export const baseHeaders = (nonce = '') => ({
  'content-type': 'text/html; charset=utf-8',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'content-security-policy': `default-src 'self'; script-src 'self' 'nonce-${nonce}'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' https: data:; connect-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`
});
export const htmlRes = (body, status = 200, nonce = '', extra = {}) =>
  new Response(body, { status, headers: { ...baseHeaders(nonce), 'cache-control': 'no-store', ...extra } });
export const redirect = (to, extra = {}) => new Response(null, { status: 303, headers: { location: to, ...extra } });
export const initials = name => String(name || 'BR').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
