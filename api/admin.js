import { timingSafeEqual } from 'node:crypto';
import { getGame, saveGame, getClaims, release } from '../lib/store.js';
import { makeGame, cleanNames } from '../lib/draw.js';

function checkPassword(given) {
  const expected = process.env.ADMIN_PASSWORD || (process.env.VERCEL ? '' : 'santa');
  if (!expected) throw Object.assign(new Error('Задайте ADMIN_PASSWORD в настройках Vercel'), { status: 500 });
  const a = Buffer.from(String(given || ''));
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

async function status() {
  const game = await getGame();
  if (!game) return { ready: false, names: [] };
  const claims = await getClaims();
  return {
    ready: true,
    createdAt: game.createdAt,
    names: game.names.map((name) => ({ name, drawn: Boolean(claims[name]) })),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { password, action, names, name } = req.body || {};
    if (!checkPassword(password)) return res.status(401).json({ error: 'Неверный пароль' });

    if (action === 'save') {
      const list = cleanNames(names);
      if (list.length < 3) return res.status(400).json({ error: 'Нужно минимум 3 участника' });
      await saveGame(makeGame(list));
    } else if (action === 'reshuffle') {
      const game = await getGame();
      if (!game) return res.status(400).json({ error: 'Сначала добавьте имена' });
      await saveGame(makeGame(game.names));
    } else if (action === 'release') {
      await release(String(name || ''));
    } else if (action !== 'status') {
      return res.status(400).json({ error: 'Неизвестное действие' });
    }
    res.status(200).json(await status());
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message });
  }
}
