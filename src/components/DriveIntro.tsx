"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import type { Course } from "@/lib/drive/course";
import { CONDUCT_TO_PASS, FULL_CONDUCT, codeToPass } from "@/lib/drive/drive";
import DriveControls from "@/components/DriveControls";
import PaceButtons from "@/components/PaceButtons";
import RingPanel from "@/components/RingPanel";

interface DriveIntroProps {
  course: Course;
  /** Whether to suggest the slower pace first. */
  gentle: boolean;
  onStart: (gentle: boolean) => void;
}

export default function DriveIntro({ course, gentle, onStart }: DriveIntroProps) {
  const { t } = useLocale();
  const goals = [
    { name: t.game.code, text: t.game.codeGoal(codeToPass(course), course.technologies) },
    { name: t.game.conduct, text: t.game.conductGoal(CONDUCT_TO_PASS, FULL_CONDUCT) },
  ];

  return (
    <RingPanel
      title={t.game.title}
      intro={
        <>
          <p className="mt-4 text-[1.06em] text-pretty lg:text-balance">{t.game.lead}</p>
          <dl className="mt-3">
            {goals.map(({ name, text }) => (
              <div key={name}>
                <dt className="inline font-bold">{name}</dt> <dd className="inline">{text}</dd>
              </div>
            ))}
          </dl>
        </>
      }
      actions={
        <p className="text-pretty text-muted lg:max-w-[calc(var(--ring)*0.45)] lg:text-balance">
          <DriveControls />
        </p>
      }
    >
      <PaceButtons labels={t.game.start} gentle={gentle} onGo={onStart} />
    </RingPanel>
  );
}
