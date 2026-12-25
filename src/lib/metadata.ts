import type { Metadata } from "next";
import { personalInfo } from "@/data/resume";
import translations, { type Locale } from "@/i18n/translations";
import { gamePath, homePath } from "@/lib/site";

/** Titles are only set for shared links: each page renders its own <title>, which follows the language switch. */
function pageMetadata(
  locale: Locale,
  path: Record<Locale, string>,
  title: string,
  description: string,
): Metadata {
  return {
    description,
    alternates: {
      canonical: path[locale],
      languages: { ...path, "x-default": path.fr },
    },
    openGraph: {
      title,
      description,
      url: path[locale],
      siteName: personalInfo.name,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}

export function homeMetadata(locale: Locale) {
  const { pageTitle, pageDescription } = translations[locale];
  return pageMetadata(locale, homePath, pageTitle, pageDescription);
}

export function gameMetadata(locale: Locale) {
  const { pageTitle, pageDescription } = translations[locale].game;
  return pageMetadata(locale, gamePath, pageTitle, pageDescription);
}
