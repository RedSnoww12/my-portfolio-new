"use client";

import { useState } from "react";
import { Check, Copy, X } from "lucide-react";
import { personalInfo } from "@/data/resume";
import { useLocale } from "@/i18n/LocaleProvider";

const icons = { copy: Copy, copied: Check, copyFailed: X };

export default function CopyEmailButton() {
  const { t } = useLocale();
  const [state, setState] = useState<keyof typeof icons>("copy");
  const Icon = icons[state];

  async function copy() {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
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
        className="flex min-h-12 cursor-pointer items-center gap-3 rounded-full bg-accent-foreground px-6 text-accent outline-accent-foreground hover:opacity-85"
      >
        <Icon size={18} />
        <span className="trim-label">{t.contact[state]}</span>
      </button>
      <span role="status" className="sr-only">
        {state !== "copy" && t.contact[state]}
      </span>
    </>
  );
}
