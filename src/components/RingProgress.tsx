import { ringRoad } from "@/data/ringRoad";

interface RingProgressProps {
  /** Share of the lap already driven. */
  share: number;
  className?: string;
}

/** The site's mark, filled in from Porte de la Chapelle as the lap goes on. */
export default function RingProgress({ share, className }: RingProgressProps) {
  return (
    <svg viewBox="-75 -75 1150 953" aria-hidden="true" className={`fill-none [stroke-width:150] ${className}`}>
      <path d={ringRoad.path} className="stroke-card-border" />
      <path
        d={ringRoad.path}
        pathLength={1}
        strokeDasharray={`${share} 1`}
        className="stroke-accent"
      />
    </svg>
  );
}
