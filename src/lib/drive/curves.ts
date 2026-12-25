/** Goes from one value to another as `share` goes from 0 to 1. */
export const lerp = (from: number, to: number, share: number) => from + (to - from) * share;

export const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Slow at both ends. */
export const ease = (share: number) => share * share * (3 - 2 * share);
