import { ringRoad } from "@/data/ringRoad";
import type { Lens, Pose } from "@/lib/drive/camera";
import { clamp, ease, lerp } from "@/lib/drive/curves";
import { GRACE_SECONDS, type Drive } from "@/lib/drive/drive";
import type { Ring } from "@/lib/drive/ring";
import { ROAD_EDGE, laneOffset } from "@/lib/drive/road";

/** The camera looks this far ahead of the car, in metres. */
const LOOKS_AHEAD = 6;
/** How much of the car's move across the road the camera follows. */
const FOLLOWS = 0.7;

const SHAKE = { seconds: 0.6, metres: 0.5 };

/** Above this speed, in metres per second, the view widens until the fastest. */
const RUSH = { from: 48, to: 72, widening: 0.16 };

export const rushOf = ({ speed }: Drive) =>
  ease(clamp((speed - RUSH.from) / (RUSH.to - RUSH.from)));

/** Where the camera stands: over the ring, behind the car, or on its way from one to the other. */
export function createViewpoint(ring: Ring) {
  let lens: Lens = { focal: 1, centerX: 0, centerY: 0 };
  let wheel = { distance: 1, pitch: 0, height: 0 };
  let sky: Pose = { x: 0, y: 0, z: 0, distance: 1, pitch: Math.PI / 2, heading: -Math.PI / 2 };

  function atWheel({ distance, across, time, graceUntil, crashes }: Drive, calm: boolean): Pose {
    const { x, z, heading } = ring.at(distance + LOOKS_AHEAD, laneOffset(across) * FOLLOWS);
    const sinceCrash = time - (graceUntil - GRACE_SECONDS);
    const shaken = !calm && crashes.length > 0;
    const shake = shaken ? clamp(1 - sinceCrash / SHAKE.seconds) ** 2 * SHAKE.metres : 0;
    return {
      x: x + Math.sin(time * 71) * shake,
      y: wheel.height + Math.sin(time * 83) * shake,
      z: z + Math.cos(time * 67) * shake,
      distance: wheel.distance,
      pitch: wheel.pitch,
      heading,
    };
  }

  return {
    /** Comes down fast at first, then turns and tilts to end up behind the car. */
    pose(drive: Drive, flight: number, calm: boolean): Pose {
      const goal = atWheel(drive, calm);
      if (flight === 1) return goal;

      const share = ease(flight);
      const distance = sky.distance ** (1 - share) * goal.distance ** share;
      const away = (distance / sky.distance) ** 1.4 * (1 - share);
      const turn = goal.heading - sky.heading;
      return {
        x: lerp(goal.x, sky.x, away),
        y: goal.y * share,
        z: lerp(goal.z, sky.z, away),
        distance,
        pitch: lerp(sky.pitch, goal.pitch, share ** 2),
        heading: sky.heading + Math.atan2(Math.sin(turn), Math.cos(turn)) * share,
      };
    },

    lens: (rush: number): Lens => ({ ...lens, focal: lens.focal * (1 - RUSH.widening * rush) }),

    /** Fits the road in a canvas of this size, and the ring seen from the sky in its box, in pixels. */
    fit(width: number, height: number, ringBox: { left: number; top: number; width: number }) {
      // Tall screens look down on the road from higher up, wide ones from right behind the car.
      const wide = clamp((width / height - 0.55) / 0.85);
      wheel = {
        distance: lerp(26, 21, wide),
        pitch: lerp(0.42, 0.25, wide),
        height: lerp(0.5, 1, wide),
      };
      const roadWidth = lerp(0.95, 0.72, wide) * width;
      lens = {
        focal: Math.min((roadWidth * wheel.distance) / (2 * ROAD_EDGE), height * 1.55),
        centerX: width / 2,
        centerY: height * lerp(0.58, 0.6, wide),
      };

      const unit = ringBox.width / ringRoad.width;
      sky = {
        ...sky,
        x: ((lens.centerX - ringBox.left) / unit - ringRoad.margin) * ring.scale,
        z: ((lens.centerY - ringBox.top) / unit - ringRoad.margin) * ring.scale,
        distance: (lens.focal * ring.scale) / unit,
      };
    },
  };
}
