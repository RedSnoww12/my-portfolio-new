import type { Ref } from "react";
import { ringRoad } from "@/data/ringRoad";

interface RingOutlineProps {
  /** Sets the road's width through `stroke-width`, in the units of the outline. */
  roadClassName: string;
  roadRef?: Ref<SVGPathElement>;
}

export default function RingOutline({ roadClassName, roadRef }: RingOutlineProps) {
  return (
    <svg viewBox={ringRoad.viewBox} aria-hidden="true" className="block w-full fill-none">
      <path ref={roadRef} d={ringRoad.path} className={`stroke-accent ${roadClassName}`} />
      <path
        d={ringRoad.path}
        pathLength={2814}
        strokeDasharray="16 26"
        className="stroke-background [stroke-width:3]"
      />
    </svg>
  );
}
