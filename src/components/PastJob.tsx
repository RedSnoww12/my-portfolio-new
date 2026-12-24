"use client";

import type { Engagement } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatPeriod, formatTenure } from "@/lib/period";
import EngagementFigure from "@/components/EngagementFigure";
import EngagementHeader from "@/components/EngagementHeader";
import StackLine from "@/components/StackLine";
import TextLink from "@/components/TextLink";

interface PastJobProps {
  job: Engagement;
}

export default function PastJob({ job }: PastJobProps) {
  const { t, locale } = useLocale();

  return (
    <article id={job.id} className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
      <div>
        <EngagementHeader
          engagement={job}
          aside={formatTenure(job, t)}
          dates={formatPeriod(job, locale, t)}
        />
        <p className="mt-8 text-headline text-balance">{job.headline[locale]}</p>
        {job.link && (
          <TextLink href={job.link.href} newTab>
            {job.link.label[locale]}
          </TextLink>
        )}
      </div>

      <div className="space-y-4">
        {job.figure && (
          <div className="mb-8">
            <EngagementFigure name={job.figure} />
          </div>
        )}
        {job.paragraphs[locale].map((paragraph) => (
          <p key={paragraph} className="text-lead text-pretty">
            {paragraph}
          </p>
        ))}
        <StackLine items={job.stack} />
      </div>
    </article>
  );
}
