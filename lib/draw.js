import { randomInt, randomUUID } from 'node:crypto';

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Random pairs: everyone gives to exactly one person, nobody to themselves. */
export function makeGame(names) {
  let perm;
  do perm = shuffle([...names]);
  while (perm.some((n, i) => n === names[i]));
  return {
    id: randomUUID(),
    names,
    pairs: Object.fromEntries(names.map((n, i) => [n, perm[i]])),
    createdAt: new Date().toISOString(),
  };
}

export function cleanNames(input) {
  const list = (Array.isArray(input) ? input : String(input || '').split('\n'))
    .map((s) => String(s).trim().replace(/\s+/g, ' ').slice(0, 40))
    .filter(Boolean);
  return [...new Set(list)];
}
