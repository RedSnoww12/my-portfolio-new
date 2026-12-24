"use client";

import Link from "next/link";
import { ringRoad } from "@/data/ringRoad";
import { useLocale } from "@/i18n/LocaleProvider";
import { homePath } from "@/lib/site";

export default function BrokenRing() {
  const { t, locale } = useLocale();

  return (
    <main className="grid min-h-dvh place-items-center px-4 py-8">
      <title>{t.notFound.title}</title>
      <svg
        viewBox={ringRoad.viewBox}
        aria-hidden="true"
        className="w-full max-w-[52rem] fill-none [grid-area:1/1]"
      >
        <path
          d={ringRoad.path}
          pathLength={100}
          strokeDasharray="84 16"
          className="stroke-accent [stroke-width:56]"
        />
      </svg>
      <div className="flex max-w-[14rem] flex-col items-center gap-6 text-center [grid-area:1/1] sm:max-w-[32rem]">
        <h1 className="text-title text-balance sm:text-headline">{t.notFound.title}</h1>
        <Link
          href={homePath[locale]}
          className="flex min-h-12 items-center rounded-full bg-accent px-6 font-bold text-accent-foreground outline-foreground hover:bg-foreground hover:text-background"
        >
          <span className="trim-label">{t.notFound.back}</span>
        </Link>
      </div>
    </main>
  );
}
