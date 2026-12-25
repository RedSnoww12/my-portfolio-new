"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useLocale } from "@/i18n/LocaleProvider";
import IconButton from "@/components/IconButton";

interface SoundButtonProps {
  on: boolean;
  onToggle: () => void;
}

export default function SoundButton({ on, onToggle }: SoundButtonProps) {
  const { t } = useLocale();
  const Icon = on ? Volume2 : VolumeX;

  return (
    <IconButton label={on ? t.game.soundOff : t.game.soundOn} onClick={onToggle}>
      <Icon size={20} />
    </IconButton>
  );
}
