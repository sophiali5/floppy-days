/**
 * Returns a function like Math.random(), but the same seed always gives the
 * same sequence of numbers. Not for anything that needs to be secret.
 */
export function createRandom(seed: string): () => number {
  // Turn the text into a 32-bit starting number (FNV-1a hash).
  let state = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    state = Math.imul(state ^ seed.charCodeAt(i), 0x01000193);
  }

  // Scramble it a little further on every call (mulberry32 algorithm).
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
}
