// Storage: Redis on Vercel (Upstash or REDIS_URL), a local JSON file in development.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

// Upstash (REST) or any Redis via REDIS_URL — both wrapped into the same small interface.
// Values are plain strings; JSON is handled here, not by the client libraries.
async function connect() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const { Redis } = await import('@upstash/redis');
    const r = new Redis({ url, token, automaticDeserialization: false });
    return {
      get: (k) => r.get(k),
      set: (k, v) => r.set(k, v),
      del: (...k) => r.del(...k),
      hsetnx: (k, f, v) => r.hsetnx(k, f, v),
      hset: (k, f, v) => r.hset(k, { [f]: v }),
      hget: (k, f) => r.hget(k, f),
      hgetall: async (k) => (await r.hgetall(k)) || {},
      hdel: (k, f) => r.hdel(k, f),
    };
  }
  if (process.env.REDIS_URL) {
    const { createClient } = await import('redis');
    const c = createClient({ url: process.env.REDIS_URL });
    c.on('error', (e) => console.error('Redis error', e));
    await c.connect();
    return {
      get: (k) => c.get(k),
      set: (k, v) => c.set(k, v),
      del: (...k) => c.del(k),
      hsetnx: (k, f, v) => c.hSetNX(k, f, v),
      hset: (k, f, v) => c.hSet(k, f, v),
      hget: (k, f) => c.hGet(k, f),
      hgetall: async (k) => (await c.hGetAll(k)) || {},
      hdel: (k, f) => c.hDel(k, f),
    };
  }
  return null;
}

const redis = await connect();

const GAME = 'santa:game';
const SETTINGS = 'santa:settings';
/** Per-participant hashes: name → value. Cleared when a new game is saved. */
export const CLAIMS = 'santa:claims'; // name → device token
export const WISHES = 'santa:wishes'; // name → wish text for their Santa
export const READY = 'santa:ready'; // name → '1' when their gift is bought
const PER_GAME = [CLAIMS, WISHES, READY];

// ---- local file ----
const FILE = path.join(process.cwd(), '.data', 'santa.json');
async function readLocal() {
  try { return JSON.parse(await readFile(FILE, 'utf8')); }
  catch { return {}; }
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

const parse = (v) => (v ? JSON.parse(v) : null);

async function getJson(key, localField) {
  ensureDb();
  if (redis) return parse(await redis.get(key));
  return (await readLocal())[localField] || null;
}

export const getGame = () => getJson(GAME, 'game');

/** Saves a new game: clears claims, wishes and ready marks, and hides the reveal. */
export async function saveGame(game) {
  ensureDb();
  const settings = { ...((await getSettings()) || {}), revealed: false };
  if (redis) {
    await redis.set(GAME, JSON.stringify(game));
    await redis.set(SETTINGS, JSON.stringify(settings));
    await redis.del(...PER_GAME);
    return;
  }
  const data = await readLocal();
  await writeLocal({ ...data, game, settings, [CLAIMS]: {}, [WISHES]: {}, [READY]: {} });
}

export const getSettings = async () => (await getJson(SETTINGS, 'settings')) || {};

export async function saveSettings(patch) {
  const settings = { ...(await getSettings()), ...patch };
  if (redis) await redis.set(SETTINGS, JSON.stringify(settings));
  else {
    const data = await readLocal();
    await writeLocal({ ...data, settings });
  }
  return settings;
}

export async function getHash(key) {
  ensureDb();
  if (redis) return redis.hgetall(key);
  return (await readLocal())[key] || {};
}

/** Sets one field of a hash; null/empty value deletes it. */
export async function setField(key, field, value) {
  ensureDb();
  if (redis) {
    if (value === null || value === '') await redis.hdel(key, field);
    else await redis.hset(key, field, value);
    return;
  }
  const data = await readLocal();
  data[key] ||= {};
  if (value === null || value === '') delete data[key][field];
  else data[key][field] = value;
  await writeLocal(data);
}

export const getClaims = () => getHash(CLAIMS);

/** Atomically binds a name to a device token. Returns the owner token. */
export async function claim(name, deviceToken) {
  ensureDb();
  if (redis) {
    const ok = await redis.hsetnx(CLAIMS, name, deviceToken);
    return ok ? deviceToken : await redis.hget(CLAIMS, name);
  }
  const data = await readLocal();
  data[CLAIMS] ||= {};
  if (!data[CLAIMS][name]) {
    data[CLAIMS][name] = deviceToken;
    await writeLocal(data);
  }
  return data[CLAIMS][name];
}

export const release = (name) => setField(CLAIMS, name, null);
