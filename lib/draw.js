import { randomInt, randomUUID } from 'node:crypto';

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Random pairs: everyone gives to exactly one person, nobody to themselves. */
export function makeGame(names, labels = {}) {
  let perm;
  do perm = shuffle([...names]);
  while (perm.some((n, i) => n === names[i]));
  return {
    id: randomUUID(),
    names,
    labels,
    pairs: Object.fromEntries(names.map((n, i) => [n, perm[i]])),
    createdAt: new Date().toISOString(),
  };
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
