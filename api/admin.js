import { timingSafeEqual } from 'node:crypto';
import { getGame, saveGame, getClaims, getHash, getSettings, saveSettings, release, READY } from '../lib/store.js';
import { makeGame, parseNames, parseExclusions } from '../lib/draw.js';

function checkPassword(given) {
  const expected = process.env.ADMIN_PASSWORD || (process.env.VERCEL ? '' : 'santa');
  if (!expected) throw Object.assign(new Error('Set ADMIN_PASSWORD in Vercel settings'), { status: 500, code: 'no_admin_password' });
  const a = Buffer.from(String(given || ''));
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

const fail = (status, code, error) => Object.assign(new Error(error), { status, code });

async function status() {
  const [game, settings] = await Promise.all([getGame(), getSettings()]);
  if (!game) return { ready: false, names: [], settings };
  const [claims, ready] = await Promise.all([getClaims(), getHash(READY)]);
  return {
    ready: true,
    createdAt: game.createdAt,
    labels: game.labels || {},
    exclusions: game.exclusions || [],
    settings,
    names: game.names.map((name) => ({ name, drawn: Boolean(claims[name]), ready: Boolean(ready[name]) })),
  };
}

function newGame(names, labels, exclusions) {
  const game = makeGame(names, labels, exclusions);
  if (!game) throw fail(400, 'impossible', 'Pairs cannot be made with these exclusions');
  return game;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { password, action, names, exclusions, name, settings, value } = req.body || {};
    if (!checkPassword(password)) return res.status(401).json({ error: 'Wrong password', code: 'wrong_password' });

    if (action === 'save') {
      const { names: list, labels } = parseNames(names);
      if (list.length < 3) throw fail(400, 'min_participants', 'At least 3 participants needed');
      await saveGame(newGame(list, labels, parseExclusions(exclusions, list)));
    } else if (action === 'reshuffle') {
      const game = await getGame();
      if (!game) throw fail(400, 'add_names_first', 'Add names first');
      await saveGame(newGame(game.names, game.labels || {}, game.exclusions || []));
    } else if (action === 'release') {
      await release(String(name || ''));
    } else if (action === 'settings') {
      const s = settings || {};
      const str = (x, max) => String(x || '').trim().slice(0, max);
      await saveSettings({ budget: str(s.budget, 40), date: str(s.date, 20), place: str(s.place, 80) });
    } else if (action === 'reveal') {
      if (!(await getGame())) throw fail(400, 'add_names_first', 'Add names first');
      await saveSettings({ revealed: Boolean(value) });
    } else if (action !== 'status') {
      throw fail(400, 'bad_request', 'Unknown action');
    }
    res.status(200).json(await status());
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message, code: e.code });
  }
}
