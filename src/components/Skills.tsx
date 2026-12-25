"use client";

import { otherSkills, programmingLanguages } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import SkillSign from "@/components/SkillSign";

interface SkillsProps {
  today: string;
}

export default function Skills({ today }: SkillsProps) {
  const { t, locale } = useLocale();

  return (
    <section id="skills" className="-scroll-mt-4 bg-card px-4 py-20 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-title">{t.skills.title}</h2>
        <p className="mt-6 text-headline text-balance">{programmingLanguages[locale]}</p>
        <p className="mt-4 text-lead text-balance">{t.skills.lead}</p>
        <SkillSign today={today} />
        <p className="mt-10 max-w-[70ch] text-pretty">
          <span className="font-bold">{t.skills.others}</span> {otherSkills[locale]}.
        </p>
      </div>
    </section>
  );
}
