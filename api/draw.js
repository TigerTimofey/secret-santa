import { getGame, claim } from '../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { name, token, gameId } = req.body || {};
    if (typeof name !== 'string' || typeof token !== 'string' || token.length < 16) {
      return res.status(400).json({ error: 'Invalid request', code: 'bad_request' });
    }
    const game = await getGame();
    if (!game) return res.status(409).json({ error: 'The draw has not started yet', code: 'not_started' });
    if (gameId && gameId !== game.id) {
      return res.status(409).json({ error: 'The draw was restarted — please reload the page', code: 'restarted' });
    }
    if (!game.names.includes(name)) return res.status(404).json({ error: 'This name is not on the list', code: 'unknown_name' });

    const owner = await claim(name, token);
    if (owner !== token) {
      return res.status(403).json({ error: 'This name has already drawn on another device', code: 'taken' });
    }
    res.status(200).json({ receiver: game.pairs[name], gameId: game.id });
  } catch (e) {
    res.status(500).json({ error: e.message, code: e.code });
  }
}
