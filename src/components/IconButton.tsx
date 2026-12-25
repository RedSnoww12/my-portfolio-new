"use client";

import type { ComponentProps } from "react";

interface IconButtonProps extends ComponentProps<"button"> {
  label: string;
}

export default function IconButton({ label, className = "grid", ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`size-11 shrink-0 cursor-pointer place-items-center rounded-full font-bold hover:bg-card ${className}`}
      {...props}
    />
  );
}
