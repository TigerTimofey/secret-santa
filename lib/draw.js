import { randomInt, randomUUID } from 'node:crypto';

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Random pairs: everyone gives to exactly one person, nobody to themselves,
 * and excluded pairs (e.g. couples) never draw each other. Returns null if impossible.
 */
export function makeGame(names, labels = {}, exclusions = []) {
  const banned = new Set();
  for (const [a, b] of exclusions) { banned.add(a + '\u0000' + b); banned.add(b + '\u0000' + a); }
  const ok = (perm) => perm.every((r, i) => r !== names[i] && !banned.has(names[i] + '\u0000' + r));
  let perm = null;
  for (let tries = 0; tries < 200000; tries++) {
    const p = shuffle([...names]);
    if (ok(p)) { perm = p; break; }
  }
  if (!perm) return null;
  return {
    id: randomUUID(),
    names,
    labels,
    exclusions,
    pairs: Object.fromEntries(names.map((n, i) => [n, perm[i]])),
    createdAt: new Date().toISOString(),
  };
}

/** Reveal order that follows the chain: A → B, then B → C, … (each cycle in turn). */
export function revealOrder(game) {
  const seen = new Set();
  const out = [];
  for (const start of game.names) {
    let giver = start;
    while (!seen.has(giver)) {
      seen.add(giver);
      out.push({ giver, receiver: game.pairs[giver] });
      giver = game.pairs[giver];
    }
  }
  return out;
}

const clean = (x) => String(x || '').trim().replace(/\s+/g, ' ').slice(0, 40);

/**
 * One participant per line. Optional manual spellings: "Женя | Ženja | Zhenya" (ru | et | en).
 * The first part is the participant's id; without extra parts names are transliterated on the page.
 */
export function parseNames(input) {
  const names = [];
  const labels = {};
  for (const line of String(input || '').split('\n')) {
    const parts = line.split('|').map(clean);
    const name = parts[0];
    if (!name || names.includes(name)) continue;
    names.push(name);
    const et = parts[1];
    const en = parts[2] || parts[1];
    if (et || en) labels[name] = { ru: name, et: et || en, en: en || et };
  }
  return { names, labels };
}

/** "Мама + Папа" per line → [["Мама","Папа"]]. Throws code bad_exclusion for unknown names. */
export function parseExclusions(input, names) {
  const out = [];
  for (const line of String(input || '').split('\n')) {
    if (!line.trim()) continue;
    const parts = line.split('+').map(clean).filter(Boolean);
    if (parts.length !== 2 || parts[0] === parts[1] || !parts.every((p) => names.includes(p))) {
      throw Object.assign(new Error('Unknown name in exclusions: ' + line.trim()), { status: 400, code: 'bad_exclusion' });
    }
    out.push(parts);
  }
  return out;
}
