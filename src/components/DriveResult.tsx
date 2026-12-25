"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { Translations } from "@/i18n/translations";
import { FULL_CONDUCT } from "@/lib/drive/drive";
import { hasPassed, isBetter, isPerfect, type Result } from "@/lib/drive/result";
import { gamePath, siteUrl } from "@/lib/site";
import CopyButton from "@/components/CopyButton";
import PaceButtons from "@/components/PaceButtons";
import RingPanel from "@/components/RingPanel";
import TextLink from "@/components/TextLink";

interface DriveResultProps {
  result: Result;
  /** The best result before this one. */
  previous: Result | null;
  /** The pace of the drive that just ended. */
  gentle: boolean;
  onReplay: (gentle: boolean) => void;
}

const readMarks = ({ code, signs, conduct }: Result): [code: string, conduct: string] => [
  `${code}/${signs}`,
  `${conduct}/${FULL_CONDUCT}`,
];

function comment(result: Result, t: Translations["game"]) {
  if (isPerfect(result)) return t.perfect;
  if (hasPassed(result)) return t.bothPassed;
  return t.missing(result.missingCode, result.missingConduct);
}

export default function DriveResult({ result, previous, gentle, onReplay }: DriveResultProps) {
  const { t, locale } = useLocale();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const passed = hasPassed(result);
  const marks = readMarks(result);
  const names = [t.game.code, t.game.conduct];

  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  return (
    <RingPanel
      title={passed ? t.game.passed : t.game.failed}
      titleRef={titleRef}
      intro={
        <>
          <p className="mt-3 text-lead text-pretty lg:text-balance">{comment(result, t.game)}</p>
          {previous && (
            <p className="mt-1 text-pretty text-muted">
              {isBetter(result, previous) ? t.game.newBest : t.game.best(...readMarks(previous))}
            </p>
          )}
        </>
      }
      actions={
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 lg:max-w-[calc(var(--ring)*0.56)] lg:justify-center">
          <PaceButtons labels={t.game.replay} gentle={gentle} onGo={onReplay} />
          {passed && (
            <CopyButton
              text={`${t.game.share(...marks)} ${siteUrl}${gamePath[locale]}`}
              labels={t.game}
              className="bg-card font-bold outline-foreground hover:bg-foreground hover:text-background"
            />
          )}
          <TextLink href="#truth">{t.game.truthLink}</TextLink>
        </div>
      }
    >
      <div className="rounded-[1.25rem] bg-accent p-1 text-accent-foreground lg:p-1.5">
        <dl className="grid grid-cols-[auto_auto] gap-x-6 rounded-[0.95rem] border-2 px-4 py-2 text-left text-lead lg:gap-x-10 lg:px-5 lg:py-2.5">
          {names.map((name, index) => (
            <div key={name} className="contents">
              <dt className="font-bold">{name}</dt>
              <dd className="text-right whitespace-nowrap tabular-nums">{marks[index]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </RingPanel>
  );
}
