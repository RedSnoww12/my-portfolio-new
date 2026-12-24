import type { Locale } from "@/i18n/translations";
import LocaleProvider from "@/i18n/LocaleProvider";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

interface HomeProps {
  locale: Locale;
}

export default function Home({ locale }: HomeProps) {
  // Resolved once at build time, so the server and the browser agree on "today".
  const today = new Date().toISOString().slice(0, 7);

  return (
    <LocaleProvider initialLocale={locale}>
      <Header />
      <main id="main">
        <Hero />
        <Experience />
        <Projects />
        <Skills today={today} />
        <Education />
        <Contact />
      </main>
    </LocaleProvider>
  );
}
