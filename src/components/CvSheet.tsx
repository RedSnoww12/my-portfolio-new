"use client";

import Link from "next/link";
import {
  cvEntries,
  cvProfile,
  cvSkills,
  education,
  experiences,
  personalInfo,
  projects,
  spokenLanguages,
  type Engagement,
} from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { homePath, siteUrl } from "@/lib/site";
import CvEntry from "@/components/CvEntry";
import RingMark from "@/components/RingMark";
import TextLink from "@/components/TextLink";

const contacts = [
  `mailto:${personalInfo.email}`,
  siteUrl,
  personalInfo.linkedin,
  personalInfo.github,
].map((href) => ({ href, label: href.replace(/^(mailto:|https?:\/\/(www\.)?)|\/$/g, "") }));

const isOnCv = ({ id }: Engagement) => id in cvEntries;

const sectionTitle = "mb-[0.5em] break-after-avoid text-[1.4em] leading-tight font-extrabold tracking-[-0.02em]";

/** Printed to PDF, this page gives the files in public/cv-sacha-amara-*.pdf. */
export default function CvSheet() {
  const { t, locale, toggleLocale } = useLocale();
  const work = [
    { title: t.experience.title, entries: experiences.filter(isOnCv) },
    { title: t.projects.title, entries: projects.filter(isOnCv) },
  ];

  return (
    <main className="mx-auto max-w-[54rem] px-4 py-6 print:max-w-none print:p-0">
      <title>{t.cv.pageTitle}</title>

      <nav className="mb-4 flex flex-wrap items-center gap-x-6 font-bold print:hidden">
        <Link
          href={homePath[locale]}
          className="mr-auto flex min-h-12 items-center underline underline-offset-4"
        >
          {t.cv.back}
        </Link>
        <button
          type="button"
          onClick={toggleLocale}
          className="flex min-h-12 cursor-pointer items-center underline underline-offset-4"
        >
          {t.switchLocale}
        </button>
        <TextLink href={personalInfo.cv[locale]} download="CV-Sacha-Amara.pdf">
          {t.downloadCv}
        </TextLink>
      </nav>

      <div className="paper space-y-[1.6em] rounded-[1.75rem] p-4 sm:p-10 print:rounded-none print:p-0 print:text-[9.8pt] print:leading-[1.45]">
        <header className="flex items-center justify-between gap-[2em] rounded-[1.25rem] bg-accent p-[1.6em] text-accent-foreground [print-color-adjust:exact]">
          <div>
            <h1 className="text-[2.5em] leading-none font-extrabold tracking-[-0.03em]">
              {personalInfo.name}
            </h1>
            <p className="mt-[0.3em] text-[1.3em] leading-snug font-bold first-letter:uppercase">
              {personalInfo.title[locale]}
            </p>
            <ul className="mt-[0.9em] flex flex-wrap gap-x-[1.6em] gap-y-[0.2em]">
              <li>{personalInfo.location}</li>
              {contacts.map(({ href, label }) => (
                <li key={href}>
                  <a href={href} className="underline underline-offset-2">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <RingMark className="w-[7em] shrink-0 max-sm:hidden print:block" />
        </header>

        <p className="text-[1.08em] text-pretty">{cvProfile[locale]}</p>

        <section>
          <h2 className={sectionTitle}>{t.skills.title}</h2>
          <dl className="grid gap-x-[1.5em] gap-y-[0.2em] sm:grid-cols-[max-content_1fr] print:grid-cols-[max-content_1fr]">
            {cvSkills.map(({ label, items }) => (
              <div key={label.en} className="contents">
                <dt className="font-bold">{label[locale]}</dt>
                <dd className="max-sm:mb-2 print:mb-0">{items[locale]}</dd>
              </div>
            ))}
          </dl>
        </section>

        {work.map(({ title, entries }) => (
          <section key={title}>
            <h2 className={sectionTitle}>{title}</h2>
            <div className="space-y-[1.3em]">
              {entries.map((entry) => (
                <CvEntry key={entry.id} engagement={entry} />
              ))}
            </div>
          </section>
        ))}

        <section className="break-inside-avoid">
          <h2 className={sectionTitle}>{t.education.title}</h2>
          <p>
            <span className="font-bold">{education.degree[locale]}</span>, {education.school},{" "}
            {education.end}
          </p>
          <p>{education.description[locale]}</p>
          <p>{spokenLanguages[locale]}</p>
        </section>
      </div>
    </main>
  );
}
