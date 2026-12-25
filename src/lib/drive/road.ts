import { bridges } from "@/data/paris";
import type { Camera } from "@/lib/drive/camera";
import { LANES, type Course } from "@/lib/drive/course";
import { LANE_WIDTH, type Drive } from "@/lib/drive/drive";
import type { Palette } from "@/lib/drive/palette";
import type { Ring } from "@/lib/drive/ring";

/** Half the width of the road, hard shoulders included. */
export const ROAD_EDGE = 7.9;

/** Metres from the middle of the road to the middle of a lane. */
export const laneOffset = (lane: number) => (lane - (LANES - 1) / 2) * LANE_WIDTH;

const BEHIND = 26;
/** How far ahead the lines, the rails and the colours of the lanes are painted. */
const REACH = { lines: 300, rails: 500, lanes: 600 };
/** A road that leaves on the right: how long it is, and how far aside it ends. */
const EXIT = { length: 170, aside: 66, halfWidth: 2.3 };
/** The stretch of an exit where it crosses the edge of the main road, which has no rail there. */
const EXIT_MOUTH = { from: 6, to: 48 };
const LINE_GAP = 12;
const DIAMOND_GAP = 24;
const RAIL_HEIGHT = 0.85;
/** The dashes of the ring road as the rest of the site draws it, in units of the drawing. */
const DRAWN_DASH = { length: 16, width: 3, count: 67 };
/** One line of speed on either side of the road for every stretch of this length, in metres. */
const STREAK_GAP = 22;

/** Metres from the middle of the main road to the middle of an exit, and how fast that grows. */
export function exitAcross(alongExit: number) {
  const share = Math.max(0, alongExit) / EXIT.length;
  return { across: laneOffset(LANES - 1) + share ** 2 * EXIT.aside, slope: (2 * share * EXIT.aside) / EXIT.length };
}

export interface RoadView {
  /** Where the car is. */
  distance: number;
  /** How much shows of the drawing that the road is, seen from the sky. */
  sketch: number;
  /** How much shows of its lanes, lines and rails. */
  detail: number;
  /** How many times wider than in reality the road is drawn. */
  widen: number;
}

/** Paints the road surface and everything flat on it. */
export function createRoad(context: CanvasRenderingContext2D, camera: Camera, ring: Ring, course: Course) {
  const exits = course.stages.flatMap((stage) => stage.exits);

  /** Where the road is cut into flat pieces: closer together near the car. */
  function cutsBetween(from: number, to: number, car: number) {
    const cuts = [from];
    for (let at = from; at < to; ) {
      at = Math.min(to, at + Math.min(12, Math.max(3, Math.abs(at - car) * 0.05)));
      cuts.push(at);
    }
    return cuts;
  }

  /** A band that follows the road, flat or upright. Offsets and heights are those of its two edges. */
  function band(cuts: number[], edges: [number, number] | ((cut: number) => number[]), color: string, heights = [0, 0]) {
    const edgesAt = typeof edges === "function" ? edges : () => edges;
    const pairs = cuts.map((cut) => edgesAt(cut).map((edge) => ring.at(cut, edge)));
    context.beginPath();
    for (let index = 1; index < pairs.length; index++) {
      const [left, right] = pairs[index - 1];
      const [nextLeft, nextRight] = pairs[index];
      camera.trace(context, [
        left.x, heights[0], left.z,
        nextLeft.x, heights[0], nextLeft.z,
        nextRight.x, heights[1], nextRight.z,
        right.x, heights[1], right.z,
      ]);
    }
    context.fillStyle = color;
    context.fill();
  }

  /** Adds a shape painted on the road to the current path, as distances along and across. */
  function traceMark(at: number, across: number, corners: [number, number][]) {
    const { x, z, heading } = ring.at(at, across);
    const [cos, sin] = [Math.cos(heading), Math.sin(heading)];
    camera.trace(
      context,
      corners.flatMap(([along, aside]) => [x + cos * along - sin * aside, 0, z + sin * along + cos * aside]),
    );
  }

  const traceDash = (at: number, across: number, length: number, width: number) =>
    traceMark(at, across, [
      [-length / 2, -width / 2],
      [length / 2, -width / 2],
      [length / 2, width / 2],
      [-length / 2, width / 2],
    ]);

  function paintBridges(palette: Palette) {
    context.beginPath();
    for (const bridge of bridges) {
      traceMark(bridge * course.length, 0, [
        [-24, -700],
        [24, -500],
        [24, 500],
        [-24, 700],
      ]);
    }
    context.fillStyle = palette.sky;
    context.fill();
  }

  /** Lanes that have a colour of their own during a stage. */
  function paintStages(palette: Palette, { distance }: RoadView) {
    for (const { stage, signAt, to } of course.stages) {
      const from = Math.max(signAt, distance - BEHIND);
      const until = Math.min(to, distance + REACH.lanes);
      if (!stage.lanes || from >= until) continue;

      const cuts = cutsBetween(from, until, distance);
      if (stage.lanes === "blueGreen") {
        band(cuts, [-2 * LANE_WIDTH, 0], palette.blue);
        band(cuts, [0, 2 * LANE_WIDTH], palette.green);
        continue;
      }

      band(cuts, [-2 * LANE_WIDTH, -LANE_WIDTH], palette.reserved);
      context.beginPath();
      const last = Math.min(until, distance + REACH.lines);
      for (let at = Math.ceil(from / DIAMOND_GAP) * DIAMOND_GAP; at < last; at += DIAMOND_GAP) {
        traceMark(at, laneOffset(0), [[-3, 0], [0, -0.9], [3, 0], [0, 0.9]]);
        traceMark(at, laneOffset(0), [[-2, 0], [0, 0.6], [2, 0], [0, -0.6]]);
      }
      context.fillStyle = palette.line;
      context.fill();
    }
  }

  function paintLines(palette: Palette, { distance, widen }: RoadView) {
    context.beginPath();
    const first = Math.ceil((distance - BEHIND) / LINE_GAP) * LINE_GAP;
    for (let at = first; at < distance + REACH.lines; at += LINE_GAP) {
      for (const line of [-1, 0, 1]) {
        traceDash(at, line * LANE_WIDTH * widen, 4, 0.22 * widen);
      }
    }
    context.fillStyle = palette.line;
    context.fill();
  }

  function paintExits(palette: Palette, { distance }: RoadView) {
    for (const exit of exits) {
      if (exit > distance + REACH.rails || exit + EXIT.length < distance - BEHIND) continue;
      const edges = (cut: number) => {
        const { across } = exitAcross(cut - exit);
        return [across - EXIT.halfWidth, across + EXIT.halfWidth];
      };
      band(cutsBetween(exit, exit + EXIT.length, distance), edges, palette.road);
    }
  }

  /** The stretches of an edge that no exit interrupts. */
  function edgeRuns(side: number, from: number, to: number) {
    const runs: [number, number][] = [];
    let start = from;
    for (const exit of side > 0 ? exits : []) {
      if (exit + EXIT_MOUTH.to < from || exit + EXIT_MOUTH.from > to) continue;
      runs.push([start, exit + EXIT_MOUTH.from]);
      start = exit + EXIT_MOUTH.to;
    }
    return [...runs, [start, to]].filter(([runStart, runEnd]) => runEnd > runStart);
  }

  function paintEdges(palette: Palette, { distance, detail, widen }: RoadView) {
    const height = RAIL_HEIGHT * detail;
    for (const side of [-1, 1]) {
      const line = side * 7.4 * widen;
      const rail = side * ROAD_EDGE * widen;
      for (const [from, to] of edgeRuns(side, distance - BEHIND, distance + REACH.rails)) {
        const cuts = cutsBetween(from, to, distance);
        band(cuts, [line - 0.1, line + 0.1], palette.line);
        band(cuts, [rail, rail], palette.metal.side, [0, height]);
        band(cuts, [rail, rail + side * 0.4], palette.metal.top, [height, height]);
      }
    }
  }

  return {
    paint(palette: Palette, view: RoadView) {
      const { distance, sketch, detail, widen } = view;
      const edge = ROAD_EDGE * widen;
      const start = distance - BEHIND;

      context.globalAlpha = detail;
      if (detail > 0) paintBridges(palette);
      context.globalAlpha = 1;

      band(cutsBetween(start, start + course.length, distance), [-edge, edge], palette.road);

      if (sketch > 0) {
        context.globalAlpha = sketch;
        context.beginPath();
        for (let dash = 0; dash < DRAWN_DASH.count; dash++) {
          traceDash(
            (dash / DRAWN_DASH.count) * course.length,
            0,
            DRAWN_DASH.length * ring.scale,
            DRAWN_DASH.width * ring.scale,
          );
        }
        for (const { from } of course.stages) {
          traceDash(from, 0, DRAWN_DASH.width * ring.scale, 2 * edge);
        }
        context.fillStyle = palette.line;
        context.fill();
      }

      if (detail > 0) {
        context.globalAlpha = detail;
        paintExits(palette, view);
        paintStages(palette, view);
        paintLines(palette, view);
        paintEdges(palette, view);
      }
      context.globalAlpha = 1;
    },

    /** A band of light across the road, for the message that runs ahead to every "?". */
    paintWave(palette: Palette, at: number) {
      band([at, at + 3.5, at + 7], [-ROAD_EDGE, ROAD_EDGE], palette.marking);
    },

    /** Lines in the air beside the road, which only make sense once they go past very fast. */
    paintStreaks(palette: Palette, distance: number, strength: number) {
      const first = Math.ceil((distance - BEHIND) / STREAK_GAP);
      context.beginPath();
      for (let index = first; index < first + 12; index++) {
        const at = index * STREAK_GAP;
        for (const side of [-1, 1]) {
          const spread = (index * 7 + (side + 1) * 3) % 5;
          const across = side * (ROAD_EDGE + 1.5 + spread);
          const above = 0.8 + ((index * 3 + side) % 4) * 1.1;
          const [near, far] = [ring.at(at, across), ring.at(at + 13, across)];
          camera.trace(context, [
            near.x, above, near.z,
            far.x, above, far.z,
            far.x, above + 0.09, far.z,
            near.x, above + 0.09, near.z,
          ]);
        }
      }
      context.globalAlpha = strength * 0.75;
      context.fillStyle = palette.marking;
      context.fill();
      context.globalAlpha = 1;
    },

    /** Marks where the player was stopped, in the shape of a vehicle, for the view from the sky. */
    paintStops(palette: Palette, stops: Drive["crashes"], widen: number) {
      context.beginPath();
      for (const { distance, across } of stops) {
        traceDash(distance, laneOffset(across) * widen, 5.4 * widen, 2.7 * widen);
      }
      context.fillStyle = palette.alert;
      context.fill();
    },
  };
}
