"use client";

import { experiences } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import CurrentJob from "@/components/CurrentJob";
import PastJob from "@/components/PastJob";

export default function Experience() {
  const { t } = useLocale();

  return (
    <section id="experience" className="-scroll-mt-4 px-4 pt-14 pb-24 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-title">{t.experience.title}</h2>
        <div className="mt-8 space-y-24 lg:space-y-32">
          {experiences.map((job) =>
            job.end ? <PastJob key={job.id} job={job} /> : <CurrentJob key={job.id} job={job} />,
          )}
        </div>
      </div>
    </section>
  );
}
