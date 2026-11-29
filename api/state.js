import { getGame, getClaims } from '../lib/store.js';

export default async function handler(req, res) {
  try {
    const game = await getGame();
    if (!game) return res.status(200).json({ ready: false });
    const claims = await getClaims();
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      ready: true,
      id: game.id,
      labels: game.labels || {},
      names: game.names.map((name) => ({ name, drawn: Boolean(claims[name]) })),
    });
  } catch (e) {
    res.status(500).json({ error: e.message, code: e.code });
  }
}
