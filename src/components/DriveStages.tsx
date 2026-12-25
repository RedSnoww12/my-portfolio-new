"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import type { Course } from "@/lib/drive/course";
import type { Drive } from "@/lib/drive/drive";
import { formatPeriod } from "@/lib/period";
import { homePath } from "@/lib/site";
import EngagementHeader from "@/components/EngagementHeader";
import StackLine from "@/components/StackLine";
import TextLink from "@/components/TextLink";

interface DriveStagesProps {
  course: Course;
  /** The drive just finished, if there is one. */
  drive: Drive | null;
}

/** The part of the CV behind each stage: readable before the game, and without playing it. */
export default function DriveStages({ course, drive }: DriveStagesProps) {
  const { t, locale } = useLocale();

  const pickedUp = [...(drive?.collected.keys() ?? [])];

  return (
    <section id="truth" className="-scroll-mt-2 px-4 pt-6 pb-20 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-title">{t.game.truth}</h2>
        <p className="mt-6 max-w-[75ch] text-lead text-pretty">{t.game.truthLead}</p>

        <ol className="mt-12 space-y-16">
          {course.stages.map(({ stage, engagement, isProject }, index) => {
            const period = formatPeriod(engagement, locale, t);
            const isPickedUp = (name: string) =>
              pickedUp.some((thing) => thing.stage === index && thing.name === name);
            const taken = engagement.stack.filter(isPickedUp);
            const missed = engagement.stack.filter((name) => !isPickedUp(name));
            return (
              <li key={stage.id} className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
                <EngagementHeader
                  engagement={engagement}
                  aside={isProject ? `${t.game.project}, ${period}` : period}
                />
                <div className="space-y-4">
                  <p className="max-w-[60ch] text-lead text-pretty">{stage.fact[locale]}</p>
                  {drive ? (
                    <div>
                      {taken.length > 0 && <StackLine label={t.game.collected} items={taken} />}
                      {missed.length > 0 && <StackLine label={t.game.missed} items={missed} />}
                    </div>
                  ) : (
                    <StackLine items={engagement.stack} />
                  )}
                  <TextLink href={`${homePath[locale]}#${stage.id}`}>
                    {t.game.readMore}
                    <span className="sr-only">, {engagement.name[locale]}</span>
                  </TextLink>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
