// POST /api/sync — creates a sync code (no email needed).
// The code is the password of a Supabase Auth user whose email is derived from it
// (syncEmail below, same as in index.html). The user is created already confirmed,
// so Supabase sends no email. Any device that types the code signs in with
// grant_type=password and uses the progress table (RLS: one row per user).
import { createHash, randomInt } from 'node:crypto';

const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // 32 symbols, no I/O/0/1
export const syncEmail = code => 'sync-' + createHash('sha256').update(code).digest('hex').slice(0, 32) + '@b2-reels.vercel.app';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const URL = (process.env.SUPABASE_URL || '').replace(/\/$/, ''), KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!URL || !KEY) return res.status(500).json({ error: 'not configured' });
  const headers = { apikey: KEY, 'Content-Type': 'application/json' };
  if (KEY.startsWith('eyJ')) headers.Authorization = 'Bearer ' + KEY;
  for (let tries = 0; tries < 3; tries++) {
    const code = Array.from({ length: 12 }, () => ABC[randomInt(32)]).join(''); // 60 bits
    const r = await fetch(URL + '/auth/v1/admin/users', {
      method: 'POST', headers,
      body: JSON.stringify({ email: syncEmail(code), password: code, email_confirm: true, user_metadata: { kind: 'sync-code' } }),
    });
    if (r.ok) return res.status(200).json({ code });
    if (r.status !== 422) return res.status(502).json({ error: 'auth ' + r.status, detail: (await r.text()).slice(0, 200) });
  }
  return res.status(502).json({ error: 'could not create a code' });
}
