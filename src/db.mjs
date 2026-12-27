import { DEFAULT_SETTINGS } from './config.mjs';

export const sql = (env, q, ...p) => env.DB.prepare(q).bind(...p);
export const rows = async (env, q, ...p) => (await sql(env, q, ...p).all()).results || [];
export const first = (env, q, ...p) => sql(env, q, ...p).first();
export const run = (env, q, ...p) => sql(env, q, ...p).run();

export async function getSettings(env) {
  const out = { ...DEFAULT_SETTINGS };
  try {
    const list = await rows(env, 'SELECT key, value FROM site_settings');
    for (const r of list) out[r.key] = r.value;
  } catch {}
  return out;
}

export async function setSetting(env, key, value, actorName = '') {
  await run(
    env,
    `INSERT INTO site_settings(key, value, updated_at, updated_by) VALUES(?,?,datetime('now'),?)
     ON CONFLICT(key) DO UPDATE SET value=excluded.value, updated_at=datetime('now'), updated_by=excluded.updated_by`,
    key,
    String(value ?? ''),
    actorName
  );
}

export async function exportBackup(env) {
  const tables = ['fields', 'researchers', 'publications', 'publication_revisions', 'media', 'inquiries', 'events', 'site_settings', 'regions', 'data_indicators', 'data_points', 'audit_logs'];
  const dump = { exported_at: new Date().toISOString(), app: 'Banua Research', note: 'Backup mengecualikan password_hash, salt, dan session tokens.', tables: {} };
  for (const t of tables) {
    try { dump.tables[t] = await rows(env, `SELECT * FROM ${t}`); } catch { dump.tables[t] = []; }
  }
  try { dump.tables.users_meta = await rows(env, 'SELECT id, username, email, name, role, active, created_at, last_login_at FROM users'); } catch {}
  return dump;
}
