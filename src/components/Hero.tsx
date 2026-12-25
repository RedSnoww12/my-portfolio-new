"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { personalInfo } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";
import { usePrefersReducedMotion } from "@/lib/reducedMotion";
import { gamePath } from "@/lib/site";
import type { TrafficMode } from "@/lib/traffic";
import RingRoad from "@/components/RingRoad";
import TextLink from "@/components/TextLink";
import TrafficControls from "@/components/TrafficControls";

/** Once the ring is in sight, how long the jam lasts before the switch moves to "after" by itself. */
const OPENING_JAM_MS = 2500;

export default function Hero() {
  const { t, locale } = useLocale();
  const prefersReducedMotion = usePrefersReducedMotion();
  const [pausedByVisitor, setPausedByVisitor] = useState<boolean | null>(null);
  const [chosenMode, setChosenMode] = useState<TrafficMode | null>(null);
  const [opened, setOpened] = useState(false);
  const ringRef = useRef<HTMLDivElement>(null);
  const ringSeen = useInView(ringRef, { amount: 0.6, once: true });

  const paused = pausedByVisitor ?? prefersReducedMotion;
  const mode = chosenMode ?? (opened || prefersReducedMotion ? "after" : "before");

  useEffect(() => {
    if (!ringSeen || paused || opened) return;
    const timer = setTimeout(() => setOpened(true), OPENING_JAM_MS);
    return () => clearTimeout(timer);
  }, [ringSeen, paused, opened]);

  return (
    <section
      id="hero"
      className="px-4 pt-4 [--ring:100%] sm:px-6 lg:px-12 lg:pt-0 lg:[--ring:max(38rem,min(100vw-24rem,(100dvh-10.5rem)*1.223))]"
    >
      <div className="mx-auto grid max-w-[112rem] gap-y-6 [grid-template-areas:'intro'_'note'_'ring'] lg:grid-cols-[minmax(0,20rem)_var(--ring)] lg:grid-rows-[1fr_auto_auto] lg:justify-between lg:gap-x-8 lg:gap-y-6 lg:[grid-template-areas:'._ring'_'note_ring'_'controls_ring']">
        <div className="[grid-area:intro] lg:w-[calc(var(--ring)*0.7)] lg:translate-x-[calc(var(--ring)*0.049)] lg:translate-y-[calc(var(--ring)*0.02)] lg:place-self-center lg:text-center lg:[grid-area:ring]">
          <h1 className="text-[clamp(2.25rem,1.1rem+6vw,4rem)] leading-none font-extrabold tracking-[-0.03em] lg:text-[length:calc(var(--ring)*0.064)]">
            {personalInfo.name},{" "}
            <span className="block text-balance">
              {/* Keeps "full-stack" from breaking at its hyphen. */}
              {personalInfo.title[locale].split(" ").map((word) => (
                <Fragment key={word}>
                  <span className="whitespace-nowrap">{word}</span>{" "}
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-normal text-pretty lg:mx-auto lg:text-balance xl:text-xl">
            {personalInfo.intro[locale]}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-bold lg:justify-center">
            <a
              href="#contact"
              className="flex min-h-12 items-center rounded-full bg-accent px-6 text-accent-foreground outline-foreground hover:bg-foreground hover:text-background"
            >
              <span className="trim-label">{t.contactMe}</span>
            </a>
            <TextLink href={personalInfo.cv[locale]} download="CV-Sacha-Amara.pdf">
              {t.downloadCv}
            </TextLink>
          </div>
        </div>

        <div className="max-w-[34rem] space-y-3 text-pretty [grid-area:note]">
          <p className="font-bold">{t.traffic.subject}</p>
          <p className="text-muted">{t.traffic.change}</p>
        </div>

        <div ref={ringRef} className="relative self-center [grid-area:ring]">
          <RingRoad mode={mode} paused={paused} />
        </div>

        <div className="flex translate-x-[3%] translate-y-[5%] flex-col items-center gap-1 place-self-center font-bold [grid-area:ring] lg:translate-none lg:items-start lg:place-self-start lg:[grid-area:controls]">
          <TrafficControls
            mode={mode}
            onModeChange={setChosenMode}
            paused={paused}
            onPausedChange={setPausedByVisitor}
          />
          <TextLink href={gamePath[locale]}>{t.traffic.drive}</TextLink>
        </div>
      </div>
    </section>
  );
}
