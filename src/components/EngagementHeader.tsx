"use client";

import type { Engagement } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";

interface EngagementHeaderProps {
  engagement: Engagement;
  /** Set against the name, like the distance on a road sign. */
  aside: string;
  dates?: string;
}

export default function EngagementHeader({ engagement, aside, dates }: EngagementHeaderProps) {
  const { locale } = useLocale();

  return (
    <header>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 text-lead">
        <h3 className="font-bold">{engagement.name[locale]}</h3>
        <p className="first-letter:uppercase">{aside}</p>
      </div>
      <p>{engagement.role[locale]}</p>
      {dates && <p className="text-muted first-letter:uppercase">{dates}</p>}
    </header>
  );
}
