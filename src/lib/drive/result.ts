import { CONDUCT_TO_PASS, FULL_CONDUCT, codeToPass, type Drive } from "@/lib/drive/drive";

const STORAGE_KEY = "best-drive";

export interface Result {
  code: number;
  signs: number;
  conduct: number;
  /** What was short of the pass marks. */
  missingCode: number;
  missingConduct: number;
}

export function readResult({ course, collected, conduct }: Drive): Result {
  return {
    code: collected.size,
    signs: course.technologies,
    conduct,
    missingCode: Math.max(0, codeToPass(course) - collected.size),
    missingConduct: Math.max(0, CONDUCT_TO_PASS - conduct),
  };
}

export const hasPassed = ({ missingCode, missingConduct }: Result) =>
  missingCode + missingConduct === 0;

export const isPerfect = ({ code, signs, conduct }: Result) =>
  code === signs && conduct === FULL_CONDUCT;

/** Passing comes first, then the marks. */
export function isBetter(result: Result, other: Result) {
  const rank = (it: Result) => Number(hasPassed(it)) * 100 + it.code + it.conduct;
  return rank(result) > rank(other);
}

/** Keeps the best result in this browser, and returns the one to beat until now. */
export function recordResult(result: Result): Result | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    const previous = stored ? (JSON.parse(stored) as Result) : null;
    if (!previous || isBetter(result, previous)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
    }
    return previous;
  } catch {
    // Storage is blocked: the result only lasts as long as the page.
    return null;
  }
}
