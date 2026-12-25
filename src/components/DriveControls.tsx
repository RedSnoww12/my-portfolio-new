"use client";

import { useLocale } from "@/i18n/LocaleProvider";

/** How to steer: with the keys, or by touch where there is no mouse. */
export default function DriveControls() {
  const { t } = useLocale();

  return (
    <>
      <span className="pointer-coarse:hidden">{t.game.keys}</span>
      <span className="hidden pointer-coarse:inline">{t.game.touch}</span>
    </>
  );
}
