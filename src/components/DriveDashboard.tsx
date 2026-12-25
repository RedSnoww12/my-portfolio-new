"use client";

import { Pause } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Course } from "@/lib/drive/course";
import { FULL_CONDUCT, type Tally } from "@/lib/drive/drive";
import { startYear } from "@/lib/period";
import DriveSign from "@/components/DriveSign";
import IconButton from "@/components/IconButton";
import RingProgress from "@/components/RingProgress";

interface DriveDashboardProps {
  tally: Tally;
  course: Course;
  onPause: () => void;
}

/** Takes the place of the header while driving. */
export default function DriveDashboard({ tally, course, onPause }: DriveDashboardProps) {
  const { t, locale } = useLocale();
  const { engagement } = course.stages[tally.stage];
  const marks = [
    { name: t.game.code, value: `${tally.code}/${course.technologies}` },
    { name: t.game.conduct, value: `${tally.conduct}/${FULL_CONDUCT}` },
  ];

  return (
    <header className="relative z-10 flex h-18 items-center gap-4 bg-background px-4 sm:px-6 lg:px-12 md:landscape:grid md:landscape:grid-cols-[1fr_auto_1fr]">
      <div className="flex items-center gap-4 max-[22.5rem]:hidden">
        <RingProgress share={tally.progress} className="h-8 shrink-0" />
        <p className="leading-tight text-balance max-xl:hidden">
          <span className="font-bold">{engagement.name[locale]}</span> {startYear(engagement)}
        </p>
      </div>
      <DriveSign tally={tally} />
      <div className="flex grow items-center justify-end gap-2 sm:gap-4">
        <dl className="flex gap-x-4 whitespace-nowrap max-sm:mr-auto sm:gap-x-6">
          {marks.map(({ name, value }) => (
            <div key={name} className="flex gap-1.5">
              <dt className="font-bold">{name}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <IconButton label={t.game.pause} onClick={onPause} className="-mr-2.5 grid">
          <Pause size={20} strokeWidth={1.5} className="fill-current" />
        </IconButton>
      </div>
    </header>
  );
}
