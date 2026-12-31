/** Repeatable randomness: the same inputs always give the same number, so every render tab agrees. */
export const hash = (text: string) => {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

export const rand = (seed: number, index = 0) => {
  let h =
    (Math.imul(seed | 0, 374761393) + Math.imul(index | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = Math.imul(h ^ (h >>> 16), 2246822519);
  return ((h ^ (h >>> 15)) >>> 0) / 4294967296;
};

export const between = (seed: number, index: number, lo: number, hi: number) =>
  lo + (hi - lo) * rand(seed, index);

/** Smooth wandering between -1 and 1. */
export const wander = (seed: number, at: number) => {
  const i = Math.floor(at);
  const t = at - i;
  const s = t * t * (3 - 2 * t);
  return (rand(seed, i) * (1 - s) + rand(seed, i + 1) * s) * 2 - 1;
};
