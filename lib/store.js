// Storage: Redis on Vercel (Upstash or REDIS_URL), a local JSON file in development.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

// Upstash (REST) or any Redis via REDIS_URL — both expose the same small interface.
async function connect() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const { Redis } = await import('@upstash/redis');
    return new Redis({ url, token });
  }
  if (process.env.REDIS_URL) {
    const { createClient } = await import('redis');
    const c = createClient({ url: process.env.REDIS_URL });
    c.on('error', (e) => console.error('Redis error', e));
    await c.connect();
    return {
      get: async (k) => { const v = await c.get(k); return v ? JSON.parse(v) : null; },
      set: (k, v) => c.set(k, JSON.stringify(v)),
      del: (k) => c.del(k),
      hsetnx: (k, f, v) => c.hSetNX(k, f, v),
      hget: (k, f) => c.hGet(k, f),
      hgetall: (k) => c.hGetAll(k),
      hdel: (k, f) => c.hDel(k, f),
    };
  }
  return null;
}

const redis = await connect();

const GAME = 'santa:game';
const CLAIMS = 'santa:claims';

// ---- local file ----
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
    throw Object.assign(new Error('Database not connected: add Redis in Vercel → Storage and redeploy.'), { code: 'db_not_connected' });
  }
}

export async function getGame() {
  ensureDb();
  if (redis) return (await redis.get(GAME)) || null;
  return (await readLocal()).game;
}

/** Saves a new game and clears all claimed names. */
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

/** Atomically binds a name to a device token. Returns the owner token. */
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
