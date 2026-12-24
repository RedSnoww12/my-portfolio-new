"use client";

import { useLocale } from "@/i18n/LocaleProvider";

const crossing = "M-20 82H130C230 82 210 188 310 188H500";

/** Traffic leaves the blue road for the green one without stopping. */
export default function BlueGreenDiagram() {
  const { t } = useLocale();

  return (
    <svg viewBox="0 0 480 260" aria-hidden="true" className="w-full rounded-[1.75rem] bg-card fill-none">
      <path d="M-20 188H500" className="stroke-lane-green" strokeWidth="34" />
      <path d="M110 82H130C230 82 210 188 310 188H330" className="stroke-lane-green" strokeWidth="34" />
      <path d="M-20 82H500" className="stroke-lane-blue" strokeWidth="34" />
      <path d={crossing} className="stroke-background" strokeWidth="10" strokeDasharray="20 40" />
      <g className="fill-foreground text-[24px] font-bold sm:text-[18px]" textAnchor="end">
        <text x="452" y="48">
          {t.diagrams.blue}
        </text>
        <text x="452" y="234">
          {t.diagrams.green}
        </text>
      </g>
    </svg>
  );
}
