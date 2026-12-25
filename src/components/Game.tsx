import type { Locale } from "@/i18n/translations";
import LocaleProvider from "@/i18n/LocaleProvider";
import DriveGame from "@/components/DriveGame";

interface GameProps {
  locale: Locale;
}

export default function Game({ locale }: GameProps) {
  return (
    <LocaleProvider initialLocale={locale}>
      <DriveGame />
    </LocaleProvider>
  );
}
