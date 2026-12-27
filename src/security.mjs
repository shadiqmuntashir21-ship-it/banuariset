import { ROLE_PERMS } from './config.mjs';
import { hash, hex, allowedHosts, get } from './utils.mjs';
import { first, run } from './db.mjs';

export async function passwordHash(pass, salt) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(pass)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(String(salt)), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return hex(bits);
}

export async function safeEqual(a, b) {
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

export function can(role, perm) {
  const perms = ROLE_PERMS[role];
  return !!(perms && (perms.has('*') || perms.has(perm)));
}

export function verifyOrigin(req, env) {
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

export async function limited(req, env, scope, max, windowSec = 600) {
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

export function parseSessionCookie(req) {
  const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)br_session=([a-f0-9]{32,128})/);
  return m ? m[1] : '';
}

export async function createSession(env, userId) {
  const rawToken = hex(crypto.getRandomValues(new Uint8Array(32)));
  const tokenHash = await hash(rawToken);
  const csrf = hex(crypto.getRandomValues(new Uint8Array(24)));
  const expires = Math.floor(Date.now() / 1000) + 28800;
  await run(env, "INSERT INTO sessions(token,expires,user_id,csrf_token,created_at) VALUES(?,?,?,?,datetime('now'))", tokenHash, expires, userId, csrf);
  return { rawToken, csrf, expires };
}

export async function getAuthUser(req, env) {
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

export async function verifyCsrf(form, auth) {
  if (!auth?.csrf) return false;
  return safeEqual(get(form, '_csrf', 128), auth.csrf);
}

export function sessionCookie(rawToken, maxAge = 28800) {
  return `br_session=${rawToken}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}

export async function audit(env, auth, action, target = '', detail = '') {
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
