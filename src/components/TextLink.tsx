"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  /** File name for the download. */
  download?: string;
  newTab?: boolean;
}

export default function TextLink({ href, children, download, newTab }: TextLinkProps) {
  const { t } = useLocale();

  return (
    <a
      href={href}
      download={download}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
      className="flex min-h-12 items-center underline decoration-2 underline-offset-4 hover:decoration-4"
    >
      {children}
      {newTab && <span className="sr-only"> {t.opensInNewTab}</span>}
    </a>
  );
}
