// rng.js — one tiny seeded random source for the whole game.
// Every number the renderer rolls (stars, rain, wood grain, the
// sea's glitter) comes from here, so a scene is identical every
// time the same seed is used. No Math.random anywhere in the game.
export function makeRng(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Roll a value in [min, max) from a rng function.
export function range(rng, min, max) {
  return min + rng() * (max - min);
}

// Roll an integer in [min, max] from a rng function.
export function int(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

// Pick one element of an array from a rng function.
export function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

// Roll n values in [min, max) at once, for rain and star fields.
export function sequence(rng, n, min, max) {
  const out = [];
  for (let i = 0; i < n; i += 1) out.push(range(rng, min, max));
  return out;
}
