"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { personalInfo } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { gamePath } from "@/lib/site";
import IconButton from "@/components/IconButton";
import LocaleButton from "@/components/LocaleButton";
import RingMark from "@/components/RingMark";
import ThemeButton from "@/components/ThemeButton";
import { useTheme } from "@/components/ThemeProvider";

const sections = ["experience", "projects", "skills", "education", "contact"] as const;

type SectionId = (typeof sections)[number];

export default function Header() {
  const { theme, toggle } = useTheme();
  const { locale, t } = useLocale();
  const [current, setCurrent] = useState<SectionId | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          const id = target.id as SectionId;
          if (isIntersecting) setCurrent(id);
          else setCurrent((previous) => (previous === id ? null : previous));
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    sections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => menuRef.current?.hidePopover();
  const themeLabel = theme === "dark" ? t.theme.light : t.theme.dark;
  const ThemeIcon = theme === "dark" ? Sun : Moon;
  const menuItem = "flex min-h-16 items-center text-headline";
  const tab =
    "flex min-h-11 items-center px-2 decoration-3 underline-offset-8 hover:underline aria-current:underline lg:px-4";

  return (
    <header className="sticky top-0 z-50 bg-background print:hidden">
      <title>{t.pageTitle}</title>
      <a
        href="#main"
        className="absolute top-3 left-4 z-10 -translate-y-20 rounded-full bg-foreground px-5 py-3 font-bold text-background outline-foreground focus:translate-y-0"
      >
        {t.skipToContent}
      </a>

      <div className="mx-auto flex h-18 max-w-[119rem] items-center px-4 sm:px-6 lg:px-12">
        <a
          href="#hero"
          className="mr-auto flex min-h-11 min-w-11 items-center gap-3 font-bold whitespace-nowrap"
        >
          <RingMark className="h-6 shrink-0 text-accent" />
          <span className="trim-label max-[23.4rem]:sr-only md:max-lg:sr-only">{personalInfo.name}</span>
        </a>

        <nav aria-label={t.nav.label}>
          <ul className="flex items-center">
            {sections.map((id) => {
              const isContact = id === "contact";
              return (
                <Fragment key={id}>
                  {isContact && (
                    <li className="hidden md:block">
                      <Link href={gamePath[locale]} prefetch={false} className={tab}>
                        <span className="trim-label">{t.nav.game}</span>
                      </Link>
                    </li>
                  )}
                  <li className={isContact ? "mx-2 lg:ml-3" : "hidden md:block"}>
                    <a
                      href={`#${id}`}
                      aria-current={current === id ? "true" : undefined}
                      className={
                        isContact
                          ? "flex min-h-11 items-center rounded-full bg-card px-4 font-bold hover:bg-accent hover:text-accent-foreground"
                          : tab
                      }
                    >
                      <span className="trim-label">{t.nav[id]}</span>
                    </a>
                  </li>
                </Fragment>
              );
            })}
          </ul>
        </nav>

        <LocaleButton />
        <ThemeButton className="hidden md:grid" />
        <IconButton
          popoverTarget="menu"
          label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          className="-mr-2.5 grid md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </IconButton>
      </div>

      {/* "hidden" keeps it closed in browsers that do not know popovers, such as Safari 16. */}
      <nav
        ref={menuRef}
        id="menu"
        popover="auto"
        onToggle={(event) => setMenuOpen(event.newState === "open")}
        aria-label={t.nav.label}
        className="top-18 m-0 hidden h-[calc(100dvh-4.5rem)] w-full bg-accent px-4 py-6 text-accent-foreground open:max-md:block sm:px-6"
      >
        <ul>
          {sections.map((id) => (
            <Fragment key={id}>
              {id === "contact" && (
                <li>
                  <Link href={gamePath[locale]} prefetch={false} className={menuItem}>
                    {t.nav.game}
                  </Link>
                </li>
              )}
              <li>
                <a href={`#${id}`} onClick={closeMenu} className={menuItem}>
                  {t.nav[id]}
                </a>
              </li>
            </Fragment>
          ))}
        </ul>
        <button
          type="button"
          onClick={toggle}
          className="mt-6 flex min-h-12 cursor-pointer items-center gap-3 font-bold"
        >
          <ThemeIcon size={20} />
          {themeLabel}
        </button>
      </nav>
    </header>
  );
}
