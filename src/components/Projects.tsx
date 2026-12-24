"use client";

import { projects } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { formatPeriod } from "@/lib/period";
import AsyncEmailDiagram from "@/components/AsyncEmailDiagram";
import BlueGreenDiagram from "@/components/BlueGreenDiagram";
import EngagementHeader from "@/components/EngagementHeader";
import StackLine from "@/components/StackLine";
import TextLink from "@/components/TextLink";

const diagrams = { emails: AsyncEmailDiagram, blueGreen: BlueGreenDiagram };

export default function Projects() {
  const { t, locale } = useLocale();

  return (
    <section id="projects" className="-scroll-mt-14 px-4 py-24 sm:px-6 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-title">{t.projects.title}</h2>

        <div className="mt-8 grid gap-x-16 gap-y-20 lg:grid-cols-2">
          {projects.map((project) => {
            const Diagram = diagrams[project.diagram];
            return (
              <article key={project.id} id={project.id}>
                <EngagementHeader
                  engagement={project}
                  aside={formatPeriod(project, locale, t)}
                />
                <p className="mt-6 text-title text-balance">{project.headline[locale]}</p>
                <figure className="mt-8">
                  <Diagram />
                  <figcaption className="mt-4 max-w-[60ch] text-pretty text-muted">
                    {project.caption[locale]}
                  </figcaption>
                </figure>
                <div className="mt-6 space-y-4">
                  {project.paragraphs[locale].map((paragraph) => (
                    <p key={paragraph} className="max-w-[60ch] text-pretty">
                      {paragraph}
                    </p>
                  ))}
                  {project.link && (
                    <TextLink href={project.link.href} newTab>
                      {project.link.label[locale]}
                    </TextLink>
                  )}
                  <StackLine items={project.stack} />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
