import { getGame, claim } from '../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { name, token, gameId } = req.body || {};
    if (typeof name !== 'string' || typeof token !== 'string' || token.length < 16) {
      return res.status(400).json({ error: 'Некорректный запрос' });
    }
    const game = await getGame();
    if (!game) return res.status(409).json({ error: 'Жеребьёвка ещё не началась' });
    if (gameId && gameId !== game.id) {
      return res.status(409).json({ error: 'Жеребьёвку перезапустили — обновите страницу', reset: true });
    }
    if (!game.names.includes(name)) return res.status(404).json({ error: 'Такого имени нет в списке' });

    const owner = await claim(name, token);
    if (owner !== token) {
      return res.status(403).json({ error: 'Это имя уже участвовало в жеребьёвке на другом устройстве' });
    }
    res.status(200).json({ receiver: game.pairs[name], gameId: game.id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
