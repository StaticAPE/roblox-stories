import { useCurrentFrame, useVideoConfig } from "remotion";

export type Word = { t: string; s: number; e: number };
export type Line = {
  id: string;
  start: number;
  end: number;
  quote: boolean;
  words: Word[];
};
export type Timing = { duration: number; lines: Line[] };

export const useSeconds = () => {
  const { fps } = useVideoConfig();
  return useCurrentFrame() / fps;
};

/** Helpers that look up when a line (or a word inside it) is spoken, in seconds. */
export const cues = (timing: Timing) => {
  const line = (id: string) => {
    const l = timing.lines.find((x) => x.id === id);
    if (!l) throw new Error(`No line "${id}"`);
    return l;
  };
  return {
    at: (id: string) => line(id).start,
    word: (id: string, starts: string, nth = 0) => {
      const hits = line(id).words.filter((w) =>
        w.t.toLowerCase().startsWith(starts.toLowerCase()),
      );
      if (!hits[nth]) throw new Error(`No word "${starts}" in "${id}"`);
      return hits[nth].s;
    },
  };
};

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = (x: number) => {
  const c = clamp01(x);
  return c * c * (3 - 2 * c);
};
export const mix = (a: number, b: number, p: number) => a + (b - a) * p;
/** Height of a hop that starts at t0 and lasts d seconds. */
export const hop = (t: number, t0: number, h = 2.4, d = 0.65) => {
  const p = (t - t0) / d;
  return p <= 0 || p >= 1 ? 0 : 4 * h * p * (1 - p);
};
/** Falls in from above and lands at t0 + d. */
export const dropIn = (t: number, t0: number, h = 14, d = 0.45) => {
  const p = clamp01((t - t0) / d);
  return h * (1 - p * p) + hop(t, t0 + d, 0.5, 0.25);
};
