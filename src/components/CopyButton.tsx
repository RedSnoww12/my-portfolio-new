"use client";

import { useState } from "react";
import { Check, Copy, X } from "lucide-react";

const icons = { copy: Copy, copied: Check, copyFailed: X };

interface CopyButtonProps {
  text: string;
  /** What the button says before and after a click. */
  labels: Record<keyof typeof icons, string>;
  /** Colours, for the background the button stands on. */
  className: string;
}

export default function CopyButton({ text, labels, className }: CopyButtonProps) {
  const [state, setState] = useState<keyof typeof icons>("copy");
  const Icon = icons[state];

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("copyFailed");
    }
    setTimeout(() => setState("copy"), 2000);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-full px-6 ${className}`}
      >
        <Icon size={18} />
        <span className="trim-label">{labels[state]}</span>
      </button>
      <span role="status" className="sr-only">
        {state !== "copy" && labels[state]}
      </span>
    </>
  );
}
