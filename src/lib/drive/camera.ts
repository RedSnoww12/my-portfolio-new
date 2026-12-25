export interface Pose {
  /** The point looked at, in metres. */
  x: number;
  y: number;
  z: number;
  /** From the camera to that point. */
  distance: number;
  /** Radians below the horizon. */
  pitch: number;
  /** Radians clockwise from east, like the road's. */
  heading: number;
}

export interface Lens {
  /** Width in pixels of one metre, one metre away. */
  focal: number;
  centerX: number;
  centerY: number;
}

const NEAR = 0.5;

export type Camera = ReturnType<typeof createCamera>;

/** A perspective camera for flat polygons. Points are x, y, z triples, with y up. */
export function createCamera() {
  const eye = { x: 0, y: 0, z: 0 };
  let lens: Lens = { focal: 1, centerX: 0, centerY: 0 };
  let [cosHeading, sinHeading, cosPitch, sinPitch] = [1, 0, 1, 0];

  /** Sideways, upwards and forwards from the camera. */
  function toView(x: number, y: number, z: number) {
    const dx = x - eye.x;
    const dy = y - eye.y;
    const dz = z - eye.z;
    const ahead = dx * cosHeading + dz * sinHeading;
    return [
      dz * cosHeading - dx * sinHeading,
      dy * cosPitch + ahead * sinPitch,
      ahead * cosPitch - dy * sinPitch,
    ];
  }

  return {
    eye,

    aim(pose: Pose, nextLens: Lens) {
      lens = nextLens;
      cosHeading = Math.cos(pose.heading);
      sinHeading = Math.sin(pose.heading);
      cosPitch = Math.cos(pose.pitch);
      sinPitch = Math.sin(pose.pitch);
      eye.x = pose.x - pose.distance * cosPitch * cosHeading;
      eye.y = pose.y + pose.distance * sinPitch;
      eye.z = pose.z - pose.distance * cosPitch * sinHeading;
    },

    depthOf: (x: number, y: number, z: number) => toView(x, y, z)[2],

    /** Where a point shows on screen, or null when it is behind the camera. */
    project(x: number, y: number, z: number) {
      const [side, up, depth] = toView(x, y, z);
      if (depth < NEAR) return null;
      const scale = lens.focal / depth;
      return { x: lens.centerX + side * scale, y: lens.centerY - up * scale, scale };
    },

    /** Adds a polygon to the current path, cut where it goes behind the camera. */
    trace(context: CanvasRenderingContext2D, corners: number[]) {
      const last = corners.length - 3;
      let previous = toView(corners[last], corners[last + 1], corners[last + 2]);
      let started = false;

      const lineTo = (side: number, up: number, depth: number) => {
        const scale = lens.focal / depth;
        const x = lens.centerX + side * scale;
        const y = lens.centerY - up * scale;
        if (started) context.lineTo(x, y);
        else context.moveTo(x, y);
        started = true;
      };

      for (let index = 0; index <= last; index += 3) {
        const current = toView(corners[index], corners[index + 1], corners[index + 2]);
        if (previous[2] < NEAR !== current[2] < NEAR) {
          const share = (NEAR - previous[2]) / (current[2] - previous[2]);
          lineTo(
            previous[0] + (current[0] - previous[0]) * share,
            previous[1] + (current[1] - previous[1]) * share,
            NEAR,
          );
        }
        if (current[2] >= NEAR) lineTo(current[0], current[1], current[2]);
        previous = current;
      }
      if (started) context.closePath();
    },
  };
}
