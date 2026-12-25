"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";

interface DriveSteeringProps {
  onSteer: (side: -1 | 1) => void;
}

/** Each half of the screen steers to its own side. The arrows only show where there is no mouse. */
export default function DriveSteering({ onSteer }: DriveSteeringProps) {
  const { t } = useLocale();
  const sides = [
    { side: -1, label: t.game.left, Icon: ChevronLeft, place: "left-0 justify-start" },
    { side: 1, label: t.game.right, Icon: ChevronRight, place: "right-0 justify-end" },
  ] as const;

  return sides.map(({ side, label, Icon, place }) => (
    <button
      key={side}
      type="button"
      aria-label={label}
      onPointerDown={() => onSteer(side)}
      // Only a keyboard or a screen reader clicks without pressing first.
      onClick={({ detail }) => detail === 0 && onSteer(side)}
      className={`absolute inset-y-0 flex w-1/2 touch-none items-end p-5 pb-10 -outline-offset-4 ${place}`}
    >
      <span className="hidden size-18 place-items-center rounded-full bg-background text-foreground pointer-coarse:grid">
        <Icon size={36} strokeWidth={2.5} />
      </span>
    </button>
  ));
}
