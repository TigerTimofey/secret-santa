// A participant's own data, authorized by the device token that claimed the name.
import { getGame, getClaims, getHash, setField, READY } from '../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { name, token, gameId, action, value } = req.body || {};
    if (typeof name !== 'string' || typeof token !== 'string') {
      return res.status(400).json({ error: 'Invalid request', code: 'bad_request' });
    }
    const game = await getGame();
    if (!game) return res.status(409).json({ error: 'The draw has not started yet', code: 'not_started' });
    if (gameId && gameId !== game.id) {
      return res.status(409).json({ error: 'The draw was restarted — please reload the page', code: 'restarted' });
    }
    const claims = await getClaims();
    if (!claims[name] || claims[name] !== token) {
      return res.status(403).json({ error: 'No access to this name', code: 'not_yours' });
    }

    if (action === 'ready') {
      await setField(READY, name, value ? '1' : null);
    } else if (action !== 'get') {
      return res.status(400).json({ error: 'Unknown action', code: 'bad_request' });
    }

    const ready = await getHash(READY);
    res.status(200).json({ receiver: game.pairs[name], ready: Boolean(ready[name]) });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message, code: e.code });
  }
}
