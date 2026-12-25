"use client";

import type { Engagement } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatPeriod } from "@/lib/period";
import EngagementFigure from "@/components/EngagementFigure";
import EngagementHeader from "@/components/EngagementHeader";
import StackLine from "@/components/StackLine";
import TextLink from "@/components/TextLink";

interface CurrentJobProps {
  job: Engagement;
}

export default function CurrentJob({ job }: CurrentJobProps) {
  const { t, locale } = useLocale();
  const [story, ...details] = job.paragraphs[locale];

  return (
    <article
      id={job.id}
      className="-mx-4 bg-accent px-4 py-12 text-accent-foreground [--background:var(--accent)] [--muted:var(--accent-muted)] selection:bg-accent-foreground selection:text-accent sm:-mx-6 sm:px-6 lg:-mx-12 lg:px-12 lg:py-14 xl:rounded-[1.75rem]"
    >
      <EngagementHeader
        engagement={job}
        aside={t.period.now}
        dates={formatPeriod(job, locale, t)}
      />
      <div className="mt-10 grid gap-x-16 gap-y-10 lg:mt-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <div>
          <p className="text-headline text-balance">{job.headline[locale]}</p>
          <p className="mt-6 text-lead text-pretty">{story}</p>
          {job.link && (
            <TextLink href={job.link.href} newTab>
              {job.link.label[locale]}
            </TextLink>
          )}
        </div>
        {job.figure && (
          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <EngagementFigure name={job.figure} />
          </div>
        )}
        <div className="space-y-6">
          {details.map((detail) => (
            <p key={detail} className="text-pretty">
              {detail}
            </p>
          ))}
          <StackLine items={job.stack} />
        </div>
      </div>
    </article>
  );
}
