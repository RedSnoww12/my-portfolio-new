"use client";

import { cvEntries, type Engagement } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatPeriod } from "@/lib/period";

interface CvEntryProps {
  engagement: Engagement;
}

export default function CvEntry({ engagement }: CvEntryProps) {
  const { t, locale } = useLocale();
  const { points, stack } = cvEntries[engagement.id];

  return (
    <article className="break-inside-avoid">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h3 className="flex flex-wrap gap-x-[0.8em]">
          <span className="font-bold">{engagement.name[locale]}</span>{" "}
          <span>{engagement.role[locale]}</span>
        </h3>
        <p className="text-muted first-letter:uppercase">{formatPeriod(engagement, locale, t)}</p>
      </header>
      <ul className="mt-[0.4em] list-disc space-y-[0.2em] pl-[1.2em] marker:text-muted">
        {points[locale].map((point) => (
          <li key={point} className="text-pretty">
            {point}
          </li>
        ))}
      </ul>
      <p className="mt-[0.4em] text-pretty text-muted">
        <span className="font-bold">{t.stack}</span> {stack}
      </p>
    </article>
  );
}
