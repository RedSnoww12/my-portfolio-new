"use client";

import { experiences, projects, skills, type Engagement } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatPeriod, toDecimalYear, toSpan } from "@/lib/period";

const jobs = experiences.toReversed();

const uses = [
  ...jobs.map((engagement) => ({ engagement, bar: "h-2.5 -translate-y-2 bg-accent" })),
  ...projects.map((engagement) => ({ engagement, bar: "h-1 translate-y-1 bg-card-border" })),
];

const usesOf = (ids: string[]) => uses.filter(({ engagement }) => ids.includes(engagement.id));

interface SkillTimelineProps {
  today: string;
}

export default function SkillTimeline({ today }: SkillTimelineProps) {
  const { t, locale } = useLocale();
  const first = toDecimalYear(jobs[0].start);
  const last = toDecimalYear(today);
  const years = Array.from(
    { length: Math.floor(last) - Math.floor(first) },
    (_, index) => Math.floor(first) + index + 1,
  );

  const toPercent = (year: number) => ((year - first) / (last - first)) * 100;
  const place = (engagement: Engagement) => {
    const { from, to } = toSpan(engagement, today);
    return { left: `${toPercent(from)}%`, right: `${Math.max(0, 100 - toPercent(to))}%` };
  };
  const starts = jobs.map((job) => toPercent(toDecimalYear(job.start)));

  // The jobs and projects come first, on the same scale: they are the legend.
  const groups = [
    [
      { name: t.skills.onTheJob, used: usesOf(jobs.map(({ id }) => id)) },
      ...projects.map(({ id, name }) => ({ name: name[locale], used: usesOf([id]) })),
    ],
    skills.map(({ name, usedIn }) => ({ name, used: usesOf(usedIn) })),
  ];

  return (
    <div className="relative mt-10 [--labels:8.25rem] sm:[--labels:14rem] forced-colors:[--accent:CanvasText] forced-colors:[--card-border:CanvasText]">
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 left-(--labels) text-sm text-muted sm:text-base"
      >
        {/* A name starts with its column. When it needs more room, it pushes back the ones before. */}
        <div className="flex justify-end">
          {jobs.map((job, index) => (
            <span
              key={job.id}
              style={{
                flexBasis: `${(starts[index + 1] ?? 100) - starts[index]}%`,
                flexShrink: 1000 ** index,
              }}
              className="min-w-max pr-2 last:pr-0"
            >
              {(job.shortName ?? job.name)[locale]}
            </span>
          ))}
        </div>
        {jobs.map((job) => (
          <span
            key={job.id}
            style={place(job)}
            className="absolute top-9 bottom-0 border-l border-background last:border-r"
          />
        ))}
      </div>

      <table className="relative w-full table-fixed border-collapse">
        <caption className="sr-only">{t.skills.lead}</caption>
        <thead>
          <tr className="h-9">
            <th scope="col" className="w-(--labels)">
              <span className="sr-only">{t.skills.technology}</span>
            </th>
            <th scope="col">
              <span className="sr-only">{t.skills.used}</span>
            </th>
          </tr>
        </thead>
        {groups.map((rows) => (
          <tbody
            key={rows[0].name}
            className="border-background before:block before:h-3 after:block after:h-3 first-of-type:border-b"
          >
            {rows.map(({ name, used }) => (
              <tr key={name}>
                <th scope="row" className="h-8 py-1 pr-3 text-left leading-tight font-normal">
                  {name}
                </th>
                <td className="relative">
                  <span className="sr-only">
                    {used
                      .map(
                        ({ engagement }) =>
                          `${engagement.name[locale]}, ${formatPeriod(engagement, locale, t)}`,
                      )
                      .join(". ")}
                  </span>
                  {used.map(({ engagement, bar }) => (
                    <span
                      key={engagement.id}
                      aria-hidden="true"
                      style={place(engagement)}
                      className={`absolute top-1/2 mr-0.5 rounded-xs forced-color-adjust-none ${bar}`}
                    />
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      <div
        aria-hidden="true"
        className="relative ml-(--labels) h-8 text-sm text-muted tabular-nums sm:text-base"
      >
        {years.map((year) => (
          <span
            key={year}
            style={{ left: `${toPercent(year)}%` }}
            className="absolute bottom-0 -translate-x-1/2 max-sm:odd:hidden"
          >
            {year}
          </span>
        ))}
      </div>
    </div>
  );
}
