import type { Engagement } from "@/data/resume";
import PollingCalculator from "@/components/PollingCalculator";
import RingOutline from "@/components/RingOutline";

interface EngagementFigureProps {
  name: NonNullable<Engagement["figure"]>;
}

export default function EngagementFigure({ name }: EngagementFigureProps) {
  if (name === "polling") return <PollingCalculator />;

  return (
    <div className="max-w-80">
      <RingOutline roadClassName="[stroke-width:64]" />
    </div>
  );
}
