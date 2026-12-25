"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/i18n/LocaleProvider";
import { buildCourse } from "@/lib/drive/course";
import {
  createDrive,
  isGentle,
  readTally,
  resume,
  setPace,
  steer,
  type Tally,
} from "@/lib/drive/drive";
import { readResult, recordResult, type Result } from "@/lib/drive/result";
import { createDriveSound, type DriveSound } from "@/lib/drive/sound";
import { usePrefersReducedMotion } from "@/lib/reducedMotion";
import DriveDashboard from "@/components/DriveDashboard";
import DriveIntro from "@/components/DriveIntro";
import DrivePause from "@/components/DrivePause";
import DriveResult from "@/components/DriveResult";
import DriveStages from "@/components/DriveStages";
import DriveSteering from "@/components/DriveSteering";
import DriveView from "@/components/DriveView";
import GameHeader from "@/components/GameHeader";
import RingOutline from "@/components/RingOutline";
import SoundButton from "@/components/SoundButton";

type Phase = "ready" | "driving" | "paused" | "arrived";

const course = buildCourse();

/** Where things go: over the road while driving, around or inside the ring before and after. */
const layouts = {
  atWheel: "h-[calc(100dvh-4.5rem)] touch-none select-none",
  onFoot: [
    "min-h-(--stage) gap-y-6 pb-8",
    // Phones: the ring between the text and the buttons.
    "grid-rows-[auto_1fr_auto] [grid-template-areas:'intro'_'ring'_'actions']",
    // Phones on their side: the ring next to the text.
    "landscape:max-lg:grid-cols-2 landscape:max-lg:grid-rows-[auto_1fr] landscape:max-lg:gap-x-8 landscape:max-lg:[grid-template-areas:'intro_ring'_'actions_ring']",
    // Wide screens: everything inside the ring.
    "lg:grid-rows-[1fr_auto_auto_auto_1fr] lg:gap-y-5 lg:pb-0 lg:[grid-template-areas:'.'_'intro'_'ring'_'actions'_'.']",
  ].join(" "),
};

/** By position rather than by letter, so that they are the same keys on every keyboard. */
const keys: Record<string, -1 | 1 | "pause"> = {
  ArrowLeft: -1,
  KeyA: -1,
  ArrowRight: 1,
  KeyD: 1,
  Space: "pause",
  Escape: "pause",
};

const isSame = (tally: Tally, other: Tally) =>
  (Object.keys(tally) as (keyof Tally)[]).every((key) => tally[key] === other[key]);

export default function DriveGame() {
  const { t } = useLocale();
  const calm = usePrefersReducedMotion();
  const [phase, setPhase] = useState<Phase>("ready");
  const [drive, setDrive] = useState(() => createDrive(course));
  const [tally, setTally] = useState(() => readTally(drive));
  const [outcome, setOutcome] = useState<{ result: Result; previous: Result | null } | null>(null);
  const [sound, setSound] = useState<DriveSound | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const atWheel = phase === "driving" || phase === "paused";

  useEffect(() => () => void sound?.close(), [sound]);

  useEffect(() => {
    if (phase !== "driving") return;
    const pause = () => setPhase("paused");

    function onKeyDown(event: KeyboardEvent) {
      const action = keys[event.code];
      if (!action || event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      if (event.repeat) return;
      if (action === "pause") pause();
      else steer(drive, action);
    }

    function onVisibilityChange() {
      if (document.hidden) pause();
    }

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("blur", pause);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("blur", pause);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [phase, drive]);

  function start(gentle: boolean) {
    const next = createDrive(course, { gentle });
    setDrive(next);
    setTally(readTally(next));
    setPhase("driving");
  }

  function goOn(gentle: boolean) {
    setPace(drive, gentle);
    resume(drive);
    setPhase("driving");
  }

  function arrive() {
    const result = readResult(drive);
    setOutcome({ result, previous: recordResult(result) });
    setPhase("arrived");
  }

  const soundButton = (
    <SoundButton on={sound !== null} onToggle={() => setSound(sound ? null : createDriveSound())} />
  );

  return (
    <>
      <title>{t.game.pageTitle}</title>
      {atWheel ? (
        <DriveDashboard tally={tally} course={course} onPause={() => setPhase("paused")} />
      ) : (
        <GameHeader>{soundButton}</GameHeader>
      )}

      <main>
        <section
          aria-label={t.game.area}
          className={`relative grid overflow-hidden px-4 [--ring:34rem] [--stage:calc(100dvh-8.5rem)] sm:px-6 lg:px-12 lg:[--ring:max(48rem,min(100vw-6rem,(100dvh-14.5rem)*1.223))] lg:[--stage:max(100dvh-8.5rem,var(--ring)*0.818+6rem)] landscape:max-lg:[--ring:min(46vw,(100dvh-7rem)*1.223)] ${atWheel ? layouts.atWheel : layouts.onFoot}`}
        >
          <div
            ref={ringRef}
            className={`aspect-[1080/883] w-full max-w-(--ring) place-self-center lg:mt-[calc((var(--stage)-var(--ring)*0.818)/2)] lg:self-start lg:[grid-area:1/1/-1/-1] landscape:max-lg:self-start ${atWheel ? "[grid-area:1/1]" : "[grid-area:ring]"}`}
          >
            {/* What shows until the canvas covers it with the same drawing. */}
            <RingOutline roadClassName="[stroke-width:56]" />
          </div>
          <DriveView
            drive={drive}
            running={phase === "driving"}
            layout={phase}
            ringRef={ringRef}
            sound={sound}
            onTally={(next) => setTally((shown) => (isSame(shown, next) ? shown : next))}
            onArrival={arrive}
          />

          {phase === "ready" && <DriveIntro course={course} gentle={calm} onStart={start} />}
          {phase === "arrived" && outcome && (
            <DriveResult {...outcome} gentle={isGentle(drive)} onReplay={start} />
          )}
          {atWheel && <DriveSteering onSteer={(side) => steer(drive, side)} />}
          {phase === "paused" && (
            <DrivePause
              line={tally.line}
              gentle={isGentle(drive)}
              onResume={goOn}
              onRestart={() => start(isGentle(drive))}
            >
              {soundButton}
            </DrivePause>
          )}
        </section>

        {!atWheel && <DriveStages course={course} drive={phase === "arrived" ? drive : null} />}
      </main>
    </>
  );
}
