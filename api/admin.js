import { timingSafeEqual } from 'node:crypto';
import { getGame, saveGame, getClaims, release } from '../lib/store.js';
import { makeGame, parseNames } from '../lib/draw.js';

function checkPassword(given) {
  const expected = process.env.ADMIN_PASSWORD || (process.env.VERCEL ? '' : 'santa');
  if (!expected) throw Object.assign(new Error('Set ADMIN_PASSWORD in Vercel settings'), { status: 500, code: 'no_admin_password' });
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
    labels: game.labels || {},
    names: game.names.map((name) => ({ name, drawn: Boolean(claims[name]) })),
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { password, action, names, name } = req.body || {};
    if (!checkPassword(password)) return res.status(401).json({ error: 'Wrong password', code: 'wrong_password' });

    if (action === 'save') {
      const { names: list, labels } = parseNames(names);
      if (list.length < 3) return res.status(400).json({ error: 'At least 3 participants needed', code: 'min_participants' });
      await saveGame(makeGame(list, labels));
    } else if (action === 'reshuffle') {
      const game = await getGame();
      if (!game) return res.status(400).json({ error: 'Add names first', code: 'add_names_first' });
      await saveGame(makeGame(game.names, game.labels || {}));
    } else if (action === 'release') {
      await release(String(name || ''));
    } else if (action !== 'status') {
      return res.status(400).json({ error: 'Unknown action', code: 'bad_request' });
    }
    res.status(200).json(await status());
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message, code: e.code });
  }
}
