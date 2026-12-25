"use client";

import { personalInfo } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import CopyButton from "@/components/CopyButton";
import TextLink from "@/components/TextLink";

export default function Contact() {
  const { t, locale } = useLocale();

  return (
    <section
      id="contact"
      className="-scroll-mt-4 bg-accent px-4 pt-20 pb-8 text-accent-foreground [--muted:var(--accent-muted)] selection:bg-accent-foreground selection:text-accent sm:px-6 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="text-title">{t.contact.title}</h2>
        <p className="mt-4 text-lead text-pretty">{t.contact.text}</p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="mt-8 inline-block py-2 text-[clamp(1.375rem,7vw,4rem)] leading-tight font-extrabold tracking-[-0.03em] underline decoration-[0.055em] underline-offset-[0.14em] hover:decoration-[0.1em]"
        >
          {personalInfo.email}
        </a>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 font-bold">
          <div className="w-full sm:w-auto">
            <CopyButton
              text={personalInfo.email}
              labels={t.contact}
              className="bg-accent-foreground text-accent outline-accent-foreground hover:opacity-85"
            />
          </div>
          <TextLink href={personalInfo.linkedin} newTab>
            LinkedIn
          </TextLink>
          <TextLink href={personalInfo.github} newTab>
            GitHub
          </TextLink>
          <TextLink href={personalInfo.cv[locale]} download="CV-Sacha-Amara.pdf">
            {t.downloadCv}
          </TextLink>
        </div>

        <footer className="mt-20 flex items-center justify-between gap-4 text-muted">
          <p>
            {personalInfo.name}, {personalInfo.location}
          </p>
          <TextLink href="#hero">{t.backToTop}</TextLink>
        </footer>
      </div>
    </section>
  );
}
