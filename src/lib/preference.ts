import { useSyncExternalStore } from "react";

interface Preference<T extends string> {
  get: () => T;
  set: (value: T) => void;
  subscribe: (notify: () => void) => () => void;
  fallback: T;
}

/**
 * A visitor preference kept in localStorage and shared between tabs. The first option is the default.
 * Browsers that block storage throw on access: the choice then lasts until the page is closed.
 */
export function createPreference<T extends string>(
  key: string,
  options: readonly [T, ...T[]],
): Preference<T> {
  const [fallback] = options;
  const listeners = new Set<() => void>();
  let unsaved: T | null = null;

  return {
    fallback,

    get() {
      if (unsaved) return unsaved;
      try {
        const stored = localStorage.getItem(key);
        return options.find((option) => option === stored) ?? fallback;
      } catch {
        return fallback;
      }
    },

    set(value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        unsaved = value;
      }
      listeners.forEach((notify) => notify());
    },

    subscribe(notify) {
      listeners.add(notify);
      window.addEventListener("storage", notify);
      return () => {
        listeners.delete(notify);
        window.removeEventListener("storage", notify);
      };
    },
  };
}

export function usePreference<T extends string>({ subscribe, get, fallback }: Preference<T>) {
  return useSyncExternalStore(subscribe, get, () => fallback);
}
