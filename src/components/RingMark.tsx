import { ringRoad } from "@/data/ringRoad";

interface RingMarkProps {
  className?: string;
}

export default function RingMark({ className }: RingMarkProps) {
  return (
    <svg viewBox="-75 -75 1150 953" aria-hidden="true" className={className}>
      <path d={ringRoad.path} className="fill-none stroke-current [stroke-width:150]" />
    </svg>
  );
}
