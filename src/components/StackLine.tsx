"use client";

import { useLocale } from "@/i18n/LocaleProvider";

interface StackLineProps {
  items: string[];
}

export default function StackLine({ items }: StackLineProps) {
  const { t } = useLocale();

  return (
    <p className="text-pretty text-muted">
      <span className="font-bold">{t.stack}</span> {items.join(", ")}
    </p>
  );
}
