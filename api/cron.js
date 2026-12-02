// GET /api/cron — run by Vercel Cron once a day (see vercel.json: 00:00 UTC = 7 p.m. Bogotá).
// Sends a reminder to every device that hasn't reached the daily goal today.
import webpush from 'web-push';
import { db } from './_db.js';

const TZ = 'America/Bogota';
const dayIn = (offset = 0) => {
  const d = new Date(Date.now() + offset * 864e5);
  return d.toLocaleDateString('en-CA', { timeZone: TZ });
};

function message(row, yesterday) {
  const alive = row.goal_day === yesterday && row.streak > 0;
  if (alive) {
    const n = row.streak;
    return {
      title: `🔥 Your ${n}-day streak is in danger!`,
      body: n >= 7 ? `Don't throw away ${n} days. 5 minutes of reels and it's safe.` : 'Your wolf is worried. A few reels and your streak is safe.',
    };
  }
  return { title: '🐺 Your wolf misses you', body: "Let's start a new streak today. Just 60 XP!" };
}

export default async function handler(req, res) {
  if (!process.env.CRON_SECRET || req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`)
    return res.status(401).json({ error: 'unauthorized' });
  webpush.setVapidDetails(process.env.VAPID_SUBJECT, process.env.VAPID_PUBLIC_KEY, process.env.VAPID_PRIVATE_KEY);
  const today = dayIn(0), yesterday = dayIn(-1);
  try {
    const rows = await db(`b2_push?select=id,subscription,goal_day,streak&or=(goal_day.is.null,goal_day.lt.${today})`);
    let sent = 0, gone = 0, failed = 0;
    await Promise.all(rows.map(async (row) => {
      try {
        await webpush.sendNotification(row.subscription, JSON.stringify({ ...message(row, yesterday), url: '/' }), { TTL: 4 * 3600, urgency: 'high' });
        sent++;
      } catch (e) {
        if (e.statusCode === 404 || e.statusCode === 410) { gone++; await db(`b2_push?id=eq.${row.id}`, { method: 'DELETE' }); }
        else { failed++; console.error('push failed', e.statusCode, e.body); }
      }
    }));
    return res.status(200).json({ today, checked: rows.length, sent, gone, failed });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'server error' });
  }
}
