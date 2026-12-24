"use client";

import { education, spokenLanguages } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatPeriod } from "@/lib/period";

export default function Education() {
  const { t, locale } = useLocale();

  return (
    <section id="education" className="-scroll-mt-4 px-4 py-20 sm:px-6 lg:px-12">
      <div className="mx-auto grid max-w-6xl gap-x-16 gap-y-8 lg:grid-cols-2">
        <h2 className="text-title">{t.education.title}</h2>
        <div>
          <h3 className="text-lead font-bold text-balance">{education.degree[locale]}</h3>
          <p>{education.school}</p>
          <p className="text-muted first-letter:uppercase">{formatPeriod(education, locale, t)}</p>
          <p className="mt-4">{education.description[locale]}</p>
          <p className="mt-8 text-lead">{spokenLanguages[locale]}</p>
        </div>
      </div>
    </section>
  );
}
