"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import translations, { type Locale, type Translations } from "@/i18n/translations";
import { createPreference } from "@/lib/preference";
import { gamePath, homePath } from "@/lib/site";

const translatedPaths: Record<Locale, string>[] = [homePath, gamePath];

const localePreference = createPreference<Locale>("locale", ["fr", "en"]);

const LocaleContext = createContext<{
  locale: Locale;
  t: Translations;
  toggleLocale: () => void;
}>({
  locale: "fr",
  t: translations.fr,
  toggleLocale: () => {},
});

export const useLocale = () => useContext(LocaleContext);

/** The address wins over the stored preference, so that a link opens in the language it was sent in. */
function readLocale(): Locale {
  const { pathname, search } = window.location;
  if (translatedPaths.some(({ en }) => en === pathname)) return "en";

  const requested = new URLSearchParams(search).get("lang");
  return requested === "fr" || requested === "en" ? requested : localePreference.get();
}

/** The current page in another language: its other path if it has one, "?lang" elsewhere. */
function addressIn(locale: Locale) {
  const { pathname, hash } = window.location;
  const paths = translatedPaths.find((path) => Object.values(path).includes(pathname));
  return (paths ? paths[locale] : `${pathname}?lang=${locale}`) + hash;
}

interface LocaleProviderProps {
  /** The language the server renders. */
  initialLocale: Locale;
  children: ReactNode;
}

export default function LocaleProvider({ initialLocale, children }: LocaleProviderProps) {
  const locale = useSyncExternalStore(
    localePreference.subscribe,
    readLocale,
    () => initialLocale,
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    if (locale !== initialLocale) window.history.replaceState(null, "", addressIn(locale));
  }, [locale, initialLocale]);

  function toggleLocale() {
    const next = locale === "fr" ? "en" : "fr";
    window.history.replaceState(null, "", addressIn(next));
    localePreference.set(next);
  }

  return (
    <LocaleContext.Provider value={{ locale, t: translations[locale], toggleLocale }}>
      {/* Needs a box of its own: when the page changes, the router scrolls to it. */}
      <div lang={locale}>{children}</div>
    </LocaleContext.Provider>
  );
}
