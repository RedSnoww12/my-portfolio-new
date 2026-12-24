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
import { homePath } from "@/lib/site";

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
  if (pathname === homePath.en) return "en";

  const requested = new URLSearchParams(search).get("lang");
  return requested === "fr" || requested === "en" ? requested : localePreference.get();
}

/** The current page in another language: its own path for the home page, "?lang" elsewhere. */
function addressIn(locale: Locale) {
  const { pathname, hash } = window.location;
  const isHome = Object.values(homePath).includes(pathname);
  return (isHome ? homePath[locale] : `${pathname}?lang=${locale}`) + hash;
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
      <div lang={locale} className="contents">
        {children}
      </div>
    </LocaleContext.Provider>
  );
}
