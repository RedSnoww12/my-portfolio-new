"use client";

import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

/** One every 15 seconds. */
const QUESTIONS_PER_MINUTE = 4;
const MOST_PARTNERS = 35;

/** The same minute on two roads of the same size, so that the empty one shows what was saved. */
export default function PollingComparison() {
  const { t } = useLocale();
  const [partners, setPartners] = useState(25);
  const questions = partners * QUESTIONS_PER_MINUTE;

  const roads = [
    {
      label: t.before,
      total: t.comparison.questions(questions),
      traffic: "?".repeat(questions),
      text: t.comparison.polling(partners),
    },
    {
      label: t.after,
      total: t.comparison.message,
      traffic: "!",
      text: t.comparison.event(partners),
    },
  ];

  return (
    <section aria-label={t.comparison.title}>
      <h4 className="text-lead font-bold">{t.comparison.title}</h4>
      <p className="text-muted">{t.comparison.example}</p>

      <dl className="mt-6 space-y-8">
        {roads.map(({ label, total, traffic, text }) => (
          <div key={label} className="grid grid-cols-[1fr_auto] items-baseline gap-y-3">
            <dt className="text-title">{label}</dt>
            <dd className="text-title font-normal tabular-nums">
              <output>{total}</output>
            </dd>
            <dd
              aria-hidden="true"
              className="col-span-2 grid rounded-xl bg-current px-4 py-3 text-lead leading-[1.15] font-bold tracking-[0.1em] wrap-anywhere forced-color-adjust-none *:[grid-area:1/1]"
            >
              <span className="text-background">{traffic}</span>
              {/* Makes room for the longest jam, so that nothing moves with the slider. */}
              <span className="invisible">{"?".repeat(MOST_PARTNERS * QUESTIONS_PER_MINUTE)}</span>
            </dd>
            <dd className="col-span-2 text-pretty">{text}</dd>
          </div>
        ))}
      </dl>

      <label className="mt-8 block">
        <span className="flex items-baseline justify-between gap-4">
          {t.comparison.partners}
          <span aria-hidden="true" className="font-bold tabular-nums">
            {partners}
          </span>
        </span>
        <input
          type="range"
          min={5}
          max={MOST_PARTNERS}
          value={partners}
          onChange={(event) => setPartners(event.target.valueAsNumber)}
          className="range-line mt-1 rounded-lg outline-offset-0"
        />
      </label>
    </section>
  );
}
