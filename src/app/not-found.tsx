import LocaleProvider from "@/i18n/LocaleProvider";
import BrokenRing from "@/components/BrokenRing";

export default function NotFound() {
  return (
    <LocaleProvider initialLocale="fr">
      <BrokenRing />
    </LocaleProvider>
  );
}
