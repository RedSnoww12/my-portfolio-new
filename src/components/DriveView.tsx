"use client";

import { useEffect, useEffectEvent, useRef, type RefObject } from "react";
import { cancelFrame, frame, type FrameData } from "framer-motion";
import { useLocale } from "@/i18n/LocaleProvider";
import { advance, readTally, type Drive, type Tally } from "@/lib/drive/drive";
import { createDriveScene, type DriveScene } from "@/lib/drive/scene";
import type { DriveSound } from "@/lib/drive/sound";
import { usePrefersReducedMotion } from "@/lib/reducedMotion";
import { useTheme } from "@/components/ThemeProvider";

/** From the sky to the wheel, and back. */
const FLIGHT_SECONDS = 2.8;
/** The car sets off just before the camera is in place. */
const SETS_OFF_AT = 0.82;
/** Starting again from the wheel does not go back up to the sky. */
const SHORT_FLIGHT = 0.6;
/** Lets the car cross the finish line before the camera rises. */
const LEAVES_WHEEL_AFTER = 0.7;

interface DriveViewProps {
  drive: Drive;
  running: boolean;
  /** Changes when the page is laid out anew, which may move the ring. */
  layout: string;
  /** Where the ring goes when it is seen from the sky. */
  ringRef: RefObject<HTMLDivElement | null>;
  sound: DriveSound | null;
  onTally: (tally: Tally) => void;
  onArrival: () => void;
}

export default function DriveView({
  drive,
  running,
  layout,
  ringRef,
  sound,
  onTally,
  onArrival,
}: DriveViewProps) {
  const { t, locale } = useLocale();
  const { theme } = useTheme();
  const calm = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<DriveScene>(null);
  const flightRef = useRef(0);
  const ringBoxRef = useRef<DOMRect>(null);

  const draw = useEffectEvent(() => {
    sceneRef.current?.draw(drive, { flight: flightRef.current, calm, locale, words: t.game });
  });

  const fit = useEffectEvent(() => {
    // The camera leaves the ring from where it was, although the page has just changed around it.
    const isTakingOff = running && flightRef.current === 0 && ringBoxRef.current;
    if (!isTakingOff) ringBoxRef.current = ringRef.current?.getBoundingClientRect() ?? null;
    if (ringBoxRef.current) sceneRef.current?.resize(ringBoxRef.current);
    draw();
  });

  const play = useEffectEvent((seconds: number) => {
    const { finishedAt } = drive;
    // Frames can still come in before the page has replaced the road with the result.
    if (finishedAt !== null && flightRef.current === 0) return;
    const goingUp = finishedAt !== null && drive.time - finishedAt > LEAVES_WHEEL_AFTER;
    const flight = flightRef.current + ((goingUp ? -1 : 1) * seconds) / FLIGHT_SECONDS;
    flightRef.current = Math.min(1, Math.max(0, flight));
    if (calm) flightRef.current = goingUp ? 0 : 1;

    if (finishedAt !== null || flightRef.current >= SETS_OFF_AT) {
      for (const happening of advance(drive, seconds)) sound?.play(happening);
      sound?.drive(drive.speed);
    }
    draw();
    onTally(readTally(drive));
    if (goingUp && flightRef.current === 0) onArrival();
  });

  useEffect(() => {
    if (!canvasRef.current) return;
    sceneRef.current = createDriveScene(canvasRef.current, drive.course);
    const observer = new ResizeObserver(() => fit());
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, [drive.course]);

  useEffect(() => {
    const restyle = () => {
      sceneRef.current?.restyle();
      draw();
    };
    restyle();
    // The typeface may arrive after the first drawing.
    document.fonts.ready.then(restyle);
  }, [theme]);

  useEffect(() => {
    flightRef.current = Math.min(flightRef.current, SHORT_FLIGHT);
  }, [drive]);

  useEffect(() => fit(), [layout, locale]);

  useEffect(() => {
    if (!running) return;
    const tick = ({ delta }: FrameData) => play(delta / 1000);
    frame.update(tick, true);
    return () => cancelFrame(tick);
  }, [running]);

  useEffect(() => {
    if (running) return () => sound?.rest();
  }, [running, sound]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={t.game.canvas}
      className="absolute inset-0 size-full"
    />
  );
}
