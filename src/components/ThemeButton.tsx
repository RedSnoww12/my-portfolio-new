"use client";

import { Moon, Sun } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import IconButton from "@/components/IconButton";
import { useTheme } from "@/components/ThemeProvider";

interface ThemeButtonProps {
  className?: string;
}

export default function ThemeButton({ className }: ThemeButtonProps) {
  const { t } = useLocale();
  const { theme, toggle } = useTheme();
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <IconButton
      label={theme === "dark" ? t.theme.light : t.theme.dark}
      onClick={toggle}
      className={className}
    >
      <Icon size={20} />
    </IconButton>
  );
}
