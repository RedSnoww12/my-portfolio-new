"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import type { Translations } from "@/i18n/translations";
import { CRASH_COST, FLASH_COST, type Happening, type Tally } from "@/lib/drive/drive";
import DriveControls from "@/components/DriveControls";

interface DriveSignProps {
  tally: Tally;
}

/** What to say about an event, or null to leave the current line on show. */
function describe(happening: Happening, t: Translations["game"]) {
  switch (happening.kind) {
    case "gate":
      if (!happening.passed) return t.missedGate;
      return happening.insured ? t.insured : null;
    case "release":
      return t.released;
    case "flash":
      return t.flashed(FLASH_COST);
    case "crash":
      return happening.covered ? t.covered : t.crashed(CRASH_COST);
    default:
      return null;
  }
}

/**
 * Like the signs over the ring road: what to do now, or what the stage has to do with the CV.
 * It hangs under the bar where there is no room in it, and stays in it otherwise, clear of the signs of the road.
 */
export default function DriveSign({ tally: { notice, line } }: DriveSignProps) {
  const { t, locale } = useLocale();

  return (
    <p
      role="status"
      className="pointer-events-none absolute top-full left-1/2 mt-1 flex min-h-12 w-max max-w-[calc(100%-2rem)] -translate-x-1/2 items-center rounded-3xl bg-accent px-5 py-1 text-center leading-tight font-bold text-balance text-accent-foreground md:landscape:static md:landscape:mt-0 md:landscape:w-auto md:landscape:max-w-none md:landscape:translate-x-0"
    >
      {(notice && describe(notice, t.game)) ?? (line ? line[locale] : <DriveControls />)}
    </p>
  );
}
