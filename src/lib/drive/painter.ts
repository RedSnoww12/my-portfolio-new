import type { Camera } from "@/lib/drive/camera";
import type { Tones } from "@/lib/drive/palette";
import type { RoadPoint } from "@/lib/drive/ring";

type Vector = [number, number, number];

/** A place in the scene and the directions of what stands there. Lengths of 1 are one metre. */
export interface Frame {
  origin: Vector;
  forward: Vector;
  right: Vector;
  up: Vector;
}

/** Something upright, painted after everything that is behind it. */
export interface Standing {
  x: number;
  z: number;
  paint: () => void;
}

interface Stance {
  lift?: number;
  /** Radians, clockwise seen from above. */
  turn?: number;
  /** Radians, towards the right. */
  roll?: number;
  scale?: number;
}

export function standOn(
  { x, z, heading }: RoadPoint,
  { lift = 0, turn = 0, roll = 0, scale = 1 }: Stance = {},
): Frame {
  const [cos, sin] = [Math.cos(heading + turn), Math.sin(heading + turn)];
  const [cosRoll, sinRoll] = [Math.cos(roll), Math.sin(roll)];
  const sized = (x: number, y: number, z: number): Vector => [x * scale, y * scale, z * scale];
  return {
    origin: [x, lift, z],
    forward: sized(cos, 0, sin),
    right: sized(-sin * cosRoll, -sinRoll, cos * cosRoll),
    up: sized(-sin * sinRoll, cosRoll, cos * sinRoll),
  };
}

function reach({ origin, forward, right, up }: Frame, along: number, across: number, above: number) {
  return origin.map(
    (start, axis) => start + forward[axis] * along + right[axis] * across + up[axis] * above,
  ) as Vector;
}

/** The same frame, moved sideways. */
export const beside = (frame: Frame, across: number): Frame => ({
  ...frame,
  origin: reach(frame, 0, across, 0),
});

/** A box, in metres from the middle of its frame. Its top can be smaller than its base. */
export interface Solid {
  rear: number;
  front: number;
  halfWidth: number;
  bottom: number;
  top: number;
  /** How far the edges of the top come in: at the rear, at the front and on both sides. */
  inset?: [number, number, number];
}

const faces = [
  { corners: [3, 2, 6, 7], tone: "end" },
  { corners: [0, 3, 7, 4], tone: "side" },
  { corners: [1, 2, 6, 5], tone: "side" },
  { corners: [0, 1, 5, 4], tone: "end" },
  { corners: [4, 5, 6, 7], tone: "top" },
] as const;

const subtract = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

/** Draws in the plane it is given. `scale` is the length of one unit on screen, in pixels. */
export type Draw = (context: CanvasRenderingContext2D, scale: number) => void;

export type Painter = ReturnType<typeof createPainter>;

/** Paints flat shapes standing in the scene. */
export function createPainter(context: CanvasRenderingContext2D, camera: Camera) {
  function fill(corners: Vector[], color: string) {
    context.beginPath();
    camera.trace(context, corners.flat());
    context.fillStyle = color;
    context.fill();
  }

  return {
    /** A polygon, given as distances along, across and above the frame. */
    patch(frame: Frame, corners: Vector[], color: string) {
      fill(
        corners.map((corner) => reach(frame, ...corner)),
        color,
      );
    },

    solid(frame: Frame, solid: Solid, tones: Tones) {
      const { rear, front, halfWidth, bottom, top, inset = [0, 0, 0] } = solid;
      const narrow = halfWidth - inset[2];
      const corners = [
        reach(frame, rear, -halfWidth, bottom),
        reach(frame, rear, halfWidth, bottom),
        reach(frame, front, halfWidth, bottom),
        reach(frame, front, -halfWidth, bottom),
        reach(frame, rear + inset[0], -narrow, top),
        reach(frame, rear + inset[0], narrow, top),
        reach(frame, front - inset[1], narrow, top),
        reach(frame, front - inset[1], -narrow, top),
      ];
      const middle = reach(frame, (rear + front) / 2, 0, (bottom + top) / 2);
      const eye: Vector = [camera.eye.x, camera.eye.y, camera.eye.z];

      for (const face of faces) {
        const [a, b, c, d] = face.corners.map((index) => corners[index]);
        const normal = cross(subtract(b, a), subtract(c, a));
        const pointsOut = dot(normal, subtract(a, middle)) > 0;
        const pointsAtEye = dot(normal, subtract(eye, a)) > 0;
        if (pointsOut === pointsAtEye) fill([a, b, c, d], tones[face.tone]);
      }
    },

    /** Draws on an upright plane that faces the traffic, in centimetres from the given point, y down. */
    board(frame: Frame, [along, across, above]: Vector, draw: Draw) {
      const project = (dx: number, dy: number) =>
        camera.project(...reach(frame, along, across + dx, above + dy));
      const middle = project(0, 0);
      const [left, right] = [project(-0.5, 0), project(0.5, 0)];
      const [low, high] = [project(0, -0.5), project(0, 0.5)];
      if (!middle || !left || !right || !low || !high) return;

      const [rightX, rightY] = [(right.x - left.x) / 100, (right.y - left.y) / 100];
      const [downX, downY] = [(low.x - high.x) / 100, (low.y - high.y) / 100];
      context.setTransform(rightX, rightY, downX, downY, middle.x, middle.y);
      draw(context, Math.hypot(rightX, rightY));
      context.resetTransform();
    },

    /** Draws an outline that always faces the camera, in metres from its foot, y down. */
    outline(x: number, z: number, draw: Draw) {
      const foot = camera.project(x, 0, z);
      if (!foot) return;
      context.setTransform(foot.scale, 0, 0, foot.scale, foot.x, foot.y);
      draw(context, foot.scale);
      context.resetTransform();
    },
  };
}
