"use client";

import { Pause, Play } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import type { TrafficMode } from "@/lib/traffic";

const modes: TrafficMode[] = ["before", "after"];
const icon = { size: 16, strokeWidth: 1.5, className: "fill-current" };

interface TrafficControlsProps {
  mode: TrafficMode;
  onModeChange: (mode: TrafficMode) => void;
  paused: boolean;
  onPausedChange: (paused: boolean) => void;
}

export default function TrafficControls({
  mode,
  onModeChange,
  paused,
  onPausedChange,
}: TrafficControlsProps) {
  const { t } = useLocale();

  return (
    <div className="flex items-center gap-1">
      <fieldset className="flex rounded-full bg-card p-1">
        <legend className="sr-only">{t.traffic.legend}</legend>
        {modes.map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center rounded-full px-5 font-bold has-checked:bg-accent has-checked:text-accent-foreground forced-colors:has-checked:underline has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-foreground"
          >
            <input
              type="radio"
              name="traffic"
              value={option}
              checked={mode === option}
              onChange={() => onModeChange(option)}
              // A click on the option already selected is a choice too: it ends the opening.
              onClick={() => onModeChange(option)}
              className="sr-only"
            />
            <span className="trim-label">{t[option]}</span>
          </label>
        ))}
      </fieldset>
      <button
        type="button"
        onClick={() => onPausedChange(!paused)}
        aria-label={paused ? t.traffic.play : t.traffic.pause}
        className="grid size-11 cursor-pointer place-items-center rounded-full text-muted hover:text-foreground"
      >
        {paused ? <Play {...icon} /> : <Pause {...icon} />}
      </button>
    </div>
  );
}
