// Хранилище: Upstash Redis на Vercel, локальный JSON-файл при разработке.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

let redis = null;
if (url && token) {
  const { Redis } = await import('@upstash/redis');
  redis = new Redis({ url, token });
}

const GAME = 'santa:game';
const CLAIMS = 'santa:claims';

// ---- локальный файл ----
const FILE = path.join(process.cwd(), '.data', 'santa.json');
async function readLocal() {
  try { return JSON.parse(await readFile(FILE, 'utf8')); }
  catch { return { game: null, claims: {} }; }
}
async function writeLocal(data) {
  await mkdir(path.dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(data, null, 2));
}

function ensureDb() {
  if (!redis && process.env.VERCEL) {
    throw new Error('База не подключена: добавьте Upstash Redis в Vercel → Storage и сделайте Redeploy.');
  }
}

export async function getGame() {
  ensureDb();
  if (redis) return (await redis.get(GAME)) || null;
  return (await readLocal()).game;
}

/** Сохраняет новую игру и сбрасывает все вытянутые имена. */
export async function saveGame(game) {
  ensureDb();
  if (redis) {
    await redis.set(GAME, game);
    await redis.del(CLAIMS);
    return;
  }
  await writeLocal({ game, claims: {} });
}

export async function getClaims() {
  ensureDb();
  if (redis) return (await redis.hgetall(CLAIMS)) || {};
  return (await readLocal()).claims || {};
}

/** Атомарно закрепляет имя за токеном устройства. Возвращает токен владельца. */
export async function claim(name, deviceToken) {
  ensureDb();
  if (redis) {
    const ok = await redis.hsetnx(CLAIMS, name, deviceToken);
    return ok ? deviceToken : await redis.hget(CLAIMS, name);
  }
  const data = await readLocal();
  data.claims ||= {};
  if (!data.claims[name]) {
    data.claims[name] = deviceToken;
    await writeLocal(data);
  }
  return data.claims[name];
}

export async function release(name) {
  ensureDb();
  if (redis) return void (await redis.hdel(CLAIMS, name));
  const data = await readLocal();
  delete data.claims?.[name];
  await writeLocal(data);
}
