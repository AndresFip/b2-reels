// POST /api/push — called by the app.
// { id, subscription, goalDay, streak } → save/refresh the push subscription
// { id, goalDay, streak }               → update progress only
// { id, off: true }                     → turn reminders off (delete row)
import { db } from './_db.js';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
  if (!UUID.test(b.id || '')) return res.status(400).json({ error: 'bad id' });
  const id = b.id.toLowerCase();
  try {
    if (b.off) {
      await db(`b2_push?id=eq.${id}`, { method: 'DELETE' });
      return res.status(200).json({ ok: true });
    }
    const row = {
      goal_day: DAY.test(b.goalDay || '') ? b.goalDay : null,
      streak: Math.max(0, Math.min(100000, parseInt(b.streak, 10) || 0)),
      updated_at: new Date().toISOString(),
    };
    const s = b.subscription;
    if (s) {
      if (typeof s.endpoint !== 'string' || !s.endpoint.startsWith('https://') || !s.keys?.p256dh || !s.keys?.auth || JSON.stringify(s).length > 2000)
        return res.status(400).json({ error: 'bad subscription' });
      await db('b2_push?on_conflict=id', {
        method: 'POST',
        body: { id, subscription: { endpoint: s.endpoint, keys: { p256dh: s.keys.p256dh, auth: s.keys.auth } }, ...row },
        prefer: 'resolution=merge-duplicates,return=minimal',
      });
    } else {
      await db(`b2_push?id=eq.${id}`, { method: 'PATCH', body: row, prefer: 'return=minimal' });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server error' });
  }
}
