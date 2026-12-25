"use client";

import { useLocale } from "@/i18n/LocaleProvider";
import IconButton from "@/components/IconButton";

export default function LocaleButton() {
  const { locale, t, toggleLocale } = useLocale();

  return (
    <IconButton label={t.switchLocale} onClick={toggleLocale}>
      <span className="trim-label">{locale === "fr" ? "EN" : "FR"}</span>
    </IconButton>
  );
}
