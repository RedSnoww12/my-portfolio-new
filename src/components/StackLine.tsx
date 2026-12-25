"use client";

import { useLocale } from "@/i18n/LocaleProvider";

interface StackLineProps {
  items: string[];
  /** "Stack" unless said otherwise. */
  label?: string;
}

export default function StackLine({ items, label }: StackLineProps) {
  const { t } = useLocale();

  return (
    <p className="text-pretty text-muted">
      <span className="font-bold">{label ?? t.stack}</span> {items.join(", ")}
    </p>
  );
}
