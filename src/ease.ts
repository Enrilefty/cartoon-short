export const clamp = (v: number, lo = 0, hi = 1) =>
  Math.min(hi, Math.max(lo, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const bounce = (t: number): number => {
  const n = 7.5625;
  const d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t - 1.5 / d) ** 2 + 0.75;
  if (t < 2.5 / d) return n * (t - 2.25 / d) ** 2 + 0.9375;
  return n * (t - 2.625 / d) ** 2 + 0.984375;
};

/** Every easing a writer can name. Each maps 0..1 to 0..1 (back and elastic overshoot on the way). */
export const EASES = {
  linear: (t: number) => t,
  soft: (t: number) => t * t * (3 - 2 * t),
  in: (t: number) => t ** 2.6,
  out: (t: number) => 1 - (1 - t) ** 2.6,
  inOut: (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2),
  back: (t: number) => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2,
  bounce,
  elastic: (t: number) =>
    t <= 0
      ? 0
      : t >= 1
        ? 1
        : 2 ** (-9 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1,
  snap: (t: number) => (t < 1 ? 0 : 1),
};

export type EaseName = keyof typeof EASES;
export const EASE_NAMES = Object.keys(EASES) as [EaseName, ...EaseName[]];

export const ease = (name: EaseName, t: number) => EASES[name](clamp(t));

/** A damped wobble that starts at 1 and dies out: the settle after every hit. */
export const ring = (t: number, cycles: number, decay: number) =>
  t < 0 ? 0 : Math.exp(-decay * t) * Math.cos(2 * Math.PI * cycles * t);
