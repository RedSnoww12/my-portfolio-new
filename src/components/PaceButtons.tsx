"use client";

import type { Ref } from "react";

interface PaceButtonsProps {
  labels: { go: string; slower: string; faster: string };
  /** The pace of the first button. The second one offers the other. */
  gentle: boolean;
  onGo: (gentle: boolean) => void;
  goRef?: Ref<HTMLButtonElement>;
}

/** Starts, resumes or replays, and lets everyone choose how fast. */
export default function PaceButtons({ labels, gentle, onGo, goRef }: PaceButtonsProps) {
  return (
    <>
      <button
        ref={goRef}
        type="button"
        onClick={() => onGo(gentle)}
        className="flex min-h-12 cursor-pointer items-center rounded-full bg-accent px-6 font-bold text-accent-foreground outline-foreground hover:bg-foreground hover:text-background"
      >
        <span className="trim-label">{labels.go}</span>
      </button>
      <button
        type="button"
        onClick={() => onGo(!gentle)}
        className="min-h-12 cursor-pointer font-bold underline decoration-2 underline-offset-4 hover:decoration-4"
      >
        {gentle ? labels.faster : labels.slower}
      </button>
    </>
  );
}
