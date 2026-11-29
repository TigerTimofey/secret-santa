// A participant's own data, authorized by the device token that claimed the name.
import { getGame, getClaims, getHash, setField, WISHES, READY } from '../lib/store.js';

const WISH_MAX = 300;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { name, token, gameId, action, text, value } = req.body || {};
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

    if (action === 'wish') {
      const wish = String(text || '').trim().replace(/\s+\n/g, '\n').slice(0, WISH_MAX);
      await setField(WISHES, name, wish || null);
    } else if (action === 'ready') {
      await setField(READY, name, value ? '1' : null);
    } else if (action !== 'get') {
      return res.status(400).json({ error: 'Unknown action', code: 'bad_request' });
    }

    const [wishes, ready] = await Promise.all([getHash(WISHES), getHash(READY)]);
    const receiver = game.pairs[name];
    res.status(200).json({
      receiver,
      receiverWish: wishes[receiver] || '',
      myWish: wishes[name] || '',
      ready: Boolean(ready[name]),
    });
  } catch (e) {
    res.status(e.status || 500).json({ error: e.message, code: e.code });
  }
}
