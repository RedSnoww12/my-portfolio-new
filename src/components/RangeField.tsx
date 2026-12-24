"use client";

interface RangeFieldProps {
  label: string;
  value: number;
  /** The value as read by people, with its unit. */
  display: string;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
}

export default function RangeField({ label, display, onChange, ...range }: RangeFieldProps) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4">
        {label}
        {/* Read out through aria-valuetext instead. */}
        <span aria-hidden="true" className="font-bold whitespace-nowrap tabular-nums">
          {display}
        </span>
      </span>
      <input
        type="range"
        {...range}
        aria-valuetext={display}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        className="range-road rounded-lg -outline-offset-4"
      />
    </label>
  );
}
