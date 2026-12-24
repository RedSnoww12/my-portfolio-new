"use client";

import { useLocale } from "@/i18n/LocaleProvider";

const exit = "M-20 101H120C210 101 200 192 290 192H500";

/** Bookings stay on the main road while e-mails take the exit. */
export default function AsyncEmailDiagram() {
  const { t } = useLocale();

  return (
    <svg viewBox="0 0 480 260" aria-hidden="true" className="w-full rounded-[1.75rem] bg-card fill-none">
      <path d={exit} className="stroke-accent" strokeWidth="26" />
      <path d="M-20 88H500" className="stroke-accent" strokeWidth="52" />
      <path d="M-20 88H500" className="stroke-card" strokeWidth="2.5" strokeDasharray="14 22" />
      <path d="M-20 75H500" className="stroke-background" strokeWidth="10" strokeDasharray="20 44" />
      <path
        d={exit}
        className="stroke-background"
        strokeWidth="10"
        strokeDasharray="20 78"
        strokeDashoffset="-30"
      />
      <g className="fill-foreground text-[24px] font-bold sm:text-[18px]" textAnchor="end">
        <text x="452" y="44">
          {t.diagrams.booking}
        </text>
        <text x="452" y="232">
          {t.diagrams.emails}
        </text>
      </g>
    </svg>
  );
}
