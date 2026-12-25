"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import type { Localized } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { homePath } from "@/lib/site";
import DriveControls from "@/components/DriveControls";
import PaceButtons from "@/components/PaceButtons";

interface DrivePauseProps {
  /** What the sign said when the game was paused, if anything yet. */
  line: Localized | null;
  gentle: boolean;
  onResume: (gentle: boolean) => void;
  onRestart: () => void;
  /** Settings that can be changed on the way. */
  children: ReactNode;
}

export default function DrivePause({
  line,
  gentle,
  onResume,
  onRestart,
  children,
}: DrivePauseProps) {
  const { t, locale } = useLocale();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const resumeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
    resumeRef.current?.focus();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      // Escape closes the dialog.
      onClose={() => onResume(gentle)}
      aria-labelledby="pause"
      className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-[1.75rem] bg-card p-6 text-foreground backdrop:bg-background/70 sm:p-8"
    >
      <div className="flex items-center justify-between">
        <h2 id="pause" className="text-title">
          {t.game.pause}
        </h2>
        <div className="-mr-3 flex [--card:var(--background)]">{children}</div>
      </div>
      {line && <p className="mt-3 text-lead text-pretty">{line[locale]}.</p>}
      <p className="mt-3 text-pretty text-muted">
        <DriveControls />
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-bold">
        <PaceButtons labels={t.game.resume} gentle={gentle} onGo={onResume} goRef={resumeRef} />
        <button
          type="button"
          onClick={onRestart}
          className="min-h-12 cursor-pointer underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          {t.game.restart}
        </button>
        <Link
          href={homePath[locale]}
          className="flex min-h-12 items-center underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          {t.game.quit}
        </Link>
      </div>
    </dialog>
  );
}
