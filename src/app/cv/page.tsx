import type { Metadata } from "next";
import LocaleProvider from "@/i18n/LocaleProvider";
import CvSheet from "@/components/CvSheet";

export const metadata: Metadata = {
  alternates: { canonical: "/cv" },
  robots: { index: false },
};

export default function CvPage() {
  return (
    <LocaleProvider initialLocale="fr">
      <CvSheet />
    </LocaleProvider>
  );
}
