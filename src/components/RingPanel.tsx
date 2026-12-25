"use client";

import type { ReactNode, Ref } from "react";

interface RingPanelProps {
  title: string;
  titleRef?: Ref<HTMLHeadingElement>;
  intro: ReactNode;
  /** What stands in the middle of the ring. */
  children: ReactNode;
  actions: ReactNode;
}

/** Fills the ring with text on wide screens. On smaller ones it only holds its middle, as on the home page. */
export default function RingPanel({ title, titleRef, intro, children, actions }: RingPanelProps) {
  const inRing =
    "relative lg:translate-x-[calc(var(--ring)*0.03)] lg:justify-self-center lg:text-center lg:text-[length:max(1.0625rem,calc(var(--ring)*0.0185))]";

  return (
    <>
      <div className={`max-w-[34rem] pt-4 [grid-area:intro] lg:max-w-[calc(var(--ring)*0.66)] lg:pt-0 ${inRing}`}>
        <h1
          ref={titleRef}
          tabIndex={titleRef ? -1 : undefined}
          className="text-[clamp(2.25rem,1.1rem+6vw,4rem)] leading-none font-extrabold tracking-[-0.03em] text-balance outline-none landscape:max-lg:text-[2.25rem] lg:mx-auto lg:max-w-[calc(var(--ring)*0.5)] lg:text-[length:calc(var(--ring)*0.064)]"
        >
          {title}
        </h1>
        {intro}
      </div>
      {/* The ring leaves more room on its right. */}
      <div
        className={`flex flex-col items-center justify-center place-self-center [grid-area:ring] max-lg:translate-x-4 lg:flex-row lg:gap-x-6 landscape:max-lg:h-[calc(var(--ring)*0.818)] landscape:max-lg:self-start ${inRing}`}
      >
        {children}
      </div>
      <div className={`[grid-area:actions] ${inRing}`}>{actions}</div>
    </>
  );
}
