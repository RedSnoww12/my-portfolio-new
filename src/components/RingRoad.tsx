"use client";

import { useEffect, useRef } from "react";
import { cancelFrame, frame, useInView, type FrameData } from "framer-motion";
import { createRingScene, type RingScene } from "@/lib/ringScene";
import type { TrafficMode } from "@/lib/traffic";
import RingOutline from "@/components/RingOutline";
import { useTheme } from "@/components/ThemeProvider";

interface RingRoadProps {
  mode: TrafficMode;
  paused: boolean;
}

export default function RingRoad({ mode, paused }: RingRoadProps) {
  const { theme } = useTheme();
  const roadRef = useRef<SVGPathElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<RingScene>(null);
  const shownMode = useRef<TrafficMode>(mode);
  const inView = useInView(canvasRef);

  useEffect(() => {
    if (!canvasRef.current || !roadRef.current) return;
    const scene = createRingScene(canvasRef.current, roadRef.current);
    sceneRef.current = scene;
    scene.reset(shownMode.current);

    const observer = new ResizeObserver(() => {
      if (scene.resize()) scene.reset(shownMode.current);
      else scene.draw();
    });
    observer.observe(canvasRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    sceneRef.current?.readColors();
    sceneRef.current?.draw();
  }, [theme]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    const changed = shownMode.current !== mode;
    shownMode.current = mode;

    if (paused) {
      if (changed) scene.reset(mode);
      return;
    }

    if (!inView) return;
    const tick = ({ delta }: FrameData) => scene.advance(mode, delta / 1000);
    frame.update(tick, true);
    return () => cancelFrame(tick);
  }, [mode, paused, inView]);

  return (
    <>
      <RingOutline
        roadRef={roadRef}
        roadClassName="[stroke-width:72] sm:[stroke-width:56] lg:[stroke-width:42]"
      />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full" />
    </>
  );
}
