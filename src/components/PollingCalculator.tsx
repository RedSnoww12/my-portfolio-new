"use client";

import { useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import RangeField from "@/components/RangeField";

const SECONDS_PER_HOUR = 3600;
/** Below this, rounding would announce "1 time less". */
const SMALLEST_SAVING = 1.05;

/** Lets visitors check the case for events with their own numbers. */
export default function PollingCalculator() {
  const { t, locale } = useLocale();
  const [partners, setPartners] = useState(40);
  const [seconds, setSeconds] = useState(10);
  const [changes, setChanges] = useState(90);

  const requests = (partners * SECONDS_PER_HOUR) / seconds;
  const ratio = requests / changes;

  // Browsers disagree on which narrow space separates thousands, so it is set here.
  const format = (value: number, digits = 0) =>
    value.toLocaleString(locale, { maximumFractionDigits: digits }).replace(/\s/g, "\u00a0");

  const results = [
    { label: t.before, value: requests, text: t.calculator.requests(format(requests)) },
    { label: t.after, value: changes, text: t.calculator.messages(format(changes)) },
  ];

  return (
    <section aria-label={t.calculator.title}>
      <h4 className="text-lead font-bold">{t.calculator.title}</h4>
      <p className="text-muted">{t.calculator.example}</p>

      <div className="mt-4 space-y-2">
        <RangeField
          label={t.calculator.partners}
          value={partners}
          display={format(partners)}
          min={5}
          max={200}
          step={5}
          onChange={setPartners}
        />
        <RangeField
          label={t.calculator.interval}
          value={seconds}
          display={t.calculator.seconds(format(seconds))}
          min={5}
          max={60}
          step={5}
          onChange={setSeconds}
        />
        <RangeField
          label={t.calculator.changes}
          value={changes}
          display={format(changes)}
          min={10}
          max={500}
          step={10}
          onChange={setChanges}
        />
      </div>

      <dl className="mt-4 space-y-4">
        {results.map(({ label, value, text }) => (
          <div key={label}>
            <div className="flex items-baseline justify-between gap-4">
              <dt>{label}</dt>
              <dd className="font-bold tabular-nums">{text}</dd>
            </div>
            <div
              aria-hidden="true"
              style={{ width: `${(value / Math.max(requests, changes)) * 100}%` }}
              className="mt-1 h-3 min-w-1 rounded-xs bg-current forced-color-adjust-none"
            />
          </div>
        ))}
      </dl>

      <output className="mt-6 block text-title text-balance">
        {ratio >= SMALLEST_SAVING
          ? t.calculator.saving(format(ratio, ratio < 10 ? 1 : 0))
          : t.calculator.noSaving}
      </output>
      <p className="mt-3 text-pretty text-muted">{t.calculator.method}</p>
    </section>
  );
}
