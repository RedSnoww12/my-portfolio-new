"use client";

import { experiences, projects, skillFields, type Skill } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { countYears } from "@/lib/period";

interface SkillSignProps {
  today: string;
}

/** Laid out like a road sign: names on the left, distances travelled on the right. */
export default function SkillSign({ today }: SkillSignProps) {
  const { t, locale } = useLocale();

  const withYears = ({ name, usedIn }: Skill) => {
    const periods = [...experiences, ...projects].filter(({ id }) => usedIn.includes(id));
    return { name, years: countYears(periods, today) };
  };

  return (
    <div className="mt-10 rounded-[1.75rem] bg-accent p-2 text-accent-foreground">
      <div className="gap-x-16 rounded-[1.25rem] border-3 px-6 pt-6 sm:columns-2 sm:px-10 sm:pt-10 lg:columns-3">
        {skillFields.map(({ name, skills }) => (
          <section key={name.en} className="break-inside-avoid pb-8 sm:pb-10">
            <h3 className="border-b-2 pb-1">{name[locale]}</h3>
            <dl className="mt-3 grid grid-cols-[1fr_auto] items-baseline gap-x-4 text-lead">
              {skills
                .map(withYears)
                .toSorted((a, b) => b.years - a.years)
                .map((skill) => (
                  <div key={skill.name} className="contents">
                    <dt className="font-bold">{skill.name}</dt>
                    <dd className="tabular-nums">{t.period.years(skill.years)}</dd>
                  </div>
                ))}
            </dl>
          </section>
        ))}
      </div>
    </div>
  );
}
