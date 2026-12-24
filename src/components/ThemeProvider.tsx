"use client";

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { createPreference, usePreference } from "@/lib/preference";

type Theme = "dark" | "light";

const themePreference = createPreference<Theme>("theme", ["dark", "light"]);

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({
  theme: "dark",
  toggle: () => {},
});

export const useTheme = () => useContext(ThemeContext);

/** Reads the preference rather than React state: hydration starts from the default theme. */
function applyTheme() {
  const root = document.documentElement;
  root.classList.toggle("light", themePreference.get() === "light");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", getComputedStyle(root).getPropertyValue("--background"));
}

interface ThemeProviderProps {
  children: ReactNode;
}

export default function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = usePreference(themePreference);

  useEffect(() => {
    applyTheme();
    return themePreference.subscribe(applyTheme);
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, toggle: () => themePreference.set(theme === "dark" ? "light" : "dark") }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
