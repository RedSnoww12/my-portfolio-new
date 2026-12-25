import { landmarks } from "@/data/paris";
import type { Ring } from "@/lib/drive/ring";

/**
 * The road always curves away from what is inside the ring, so none of it would ever show ahead.
 * Drivers turn their heads and the camera cannot: it brings the landmarks closer to its axis instead.
 */
const HEAD_TURN = 0.36;
const WIDEST_ANGLE = 1.45;

interface Horizon {
  x: number;
  y: number;
  /** Pixels per radian, near enough. */
  focal: number;
}

/** The monuments, at their true distances and, but for the turn of the head, in their true directions. */
export function createSkyline(context: CanvasRenderingContext2D, ring: Ring) {
  const outlines = landmarks.map(({ x, y, height, path }) => ({
    x: x * ring.scale,
    z: y * ring.scale,
    height: height * ring.scale,
    outline: new Path2D(path),
  }));

  return {
    paint(eye: { x: number; z: number }, heading: number, horizon: Horizon, color: string, rise: number) {
      const seen = outlines
        .map((landmark) => {
          const [dx, dz] = [landmark.x - eye.x, landmark.z - eye.z];
          const bearing = Math.atan2(dz, dx) - heading;
          return {
            ...landmark,
            distance: Math.hypot(dx, dz),
            angle: Math.atan2(Math.sin(bearing), Math.cos(bearing)),
          };
        })
        .filter(({ angle }) => Math.abs(angle) < WIDEST_ANGLE)
        .sort((a, b) => b.distance - a.distance);

      context.fillStyle = color;
      for (const { angle, distance, height, outline } of seen) {
        const scale = (horizon.focal * height) / 100 / distance;
        context.setTransform(
          scale,
          0,
          0,
          scale * rise,
          horizon.x + Math.tan(angle * HEAD_TURN) * horizon.focal,
          horizon.y + 1,
        );
        context.fill(outline, "evenodd");
      }
      context.resetTransform();
    },
  };
}
