import { getGame, getClaims, getHash, getSettings, READY } from '../lib/store.js';
import { revealOrder } from '../lib/draw.js';

export default async function handler(req, res) {
  try {
    const [game, settings] = await Promise.all([getGame(), getSettings()]);
    if (!game) return res.status(200).json({ ready: false, settings });
    const [claims, ready] = await Promise.all([getClaims(), getHash(READY)]);
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({
      ready: true,
      id: game.id,
      labels: game.labels || {},
      settings: { budget: settings.budget || '', date: settings.date || '', place: settings.place || '', revealed: Boolean(settings.revealed) },
      names: game.names.map((name) => ({ name, drawn: Boolean(claims[name]), ready: Boolean(ready[name]) })),
      // pairs leave the server only after the organizer reveals them
      reveal: settings.revealed ? revealOrder(game) : undefined,
    });
  } catch (e) {
    res.status(500).json({ error: e.message, code: e.code });
  }
}
