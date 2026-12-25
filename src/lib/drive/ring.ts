import { ringRoad } from "@/data/ringRoad";
import { modulo } from "@/lib/traffic";

const SAMPLES = 1024;
/** Averages this many samples on either side, to round off the joints of the drawn path. */
const SMOOTHING = 5;

export interface RoadPoint {
  x: number;
  z: number;
  /** Direction of travel, in radians clockwise from east. */
  heading: number;
}

export type Ring = ReturnType<typeof createRing>;

function smooth(values: number[]) {
  return values.map((_, index) => {
    let sum = 0;
    for (let offset = -SMOOTHING; offset <= SMOOTHING; offset++) {
      sum += values[modulo(index + offset, values.length)];
    }
    return sum / (2 * SMOOTHING + 1);
  });
}

/** The ring road laid on the ground, in metres: x goes east, z goes south, and a lap measures `length`. */
export function createRing(length: number) {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", ringRoad.path);
  const drawnLength = path.getTotalLength();
  const scale = length / drawnLength;
  const points = Array.from({ length: SAMPLES }, (_, index) =>
    path.getPointAtLength((index / SAMPLES) * drawnLength),
  );
  const xs = smooth(points.map(({ x }) => x * scale));
  const zs = smooth(points.map(({ y }) => y * scale));

  return {
    /** Metres per unit of the drawing. */
    scale,

    /** The point `across` metres to the right of the centre line. */
    at(distance: number, across = 0): RoadPoint {
      const position = modulo((distance / length) * SAMPLES, SAMPLES);
      const index = Math.floor(position) % SAMPLES;
      const share = position - Math.floor(position);
      const [before, next, after] = [index + SAMPLES - 1, index + 1, index + 2].map(
        (sample) => sample % SAMPLES,
      );
      // The direction turns from that of the last joint to that of the next one.
      const dx = (xs[next] - xs[before]) * (1 - share) + (xs[after] - xs[index]) * share;
      const dz = (zs[next] - zs[before]) * (1 - share) + (zs[after] - zs[index]) * share;
      const heading = Math.atan2(dz, dx);

      return {
        x: xs[index] + (xs[next] - xs[index]) * share - Math.sin(heading) * across,
        z: zs[index] + (zs[next] - zs[index]) * share + Math.cos(heading) * across,
        heading,
      };
    },
  };
}
