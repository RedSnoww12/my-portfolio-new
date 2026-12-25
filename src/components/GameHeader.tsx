"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { personalInfo } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { homePath } from "@/lib/site";
import LocaleButton from "@/components/LocaleButton";
import RingMark from "@/components/RingMark";
import ThemeButton from "@/components/ThemeButton";

interface GameHeaderProps {
  /** Controls that belong to the game. */
  children: ReactNode;
}

export default function GameHeader({ children }: GameHeaderProps) {
  const { t, locale } = useLocale();

  return (
    <header className="relative z-10 flex h-18 items-center bg-background px-4 sm:px-6 lg:px-12">
      <Link
        href={homePath[locale]}
        className="mr-auto flex min-h-11 items-center gap-3 font-bold whitespace-nowrap"
      >
        <RingMark className="h-6 shrink-0 text-accent" />
        <span className="trim-label">{personalInfo.name}</span>
        <span className="sr-only">, {t.cv.back}</span>
      </Link>
      <div className="-mr-2.5 flex items-center">
        {children}
        <LocaleButton />
        <ThemeButton />
      </div>
    </header>
  );
}
