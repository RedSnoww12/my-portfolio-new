import type { Metadata } from "next";
import { personalInfo } from "@/data/resume";
import translations, { type Locale } from "@/i18n/translations";
import { homePath } from "@/lib/site";

/** Titles are not set here: each page renders its own <title>, which follows the language switch. */
export function homeMetadata(locale: Locale): Metadata {
  const { pageTitle, pageDescription } = translations[locale];

  return {
    description: pageDescription,
    alternates: {
      canonical: homePath[locale],
      languages: { ...homePath, "x-default": homePath.fr },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: homePath[locale],
      siteName: personalInfo.name,
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
    },
    twitter: { card: "summary_large_image" },
  };
}
