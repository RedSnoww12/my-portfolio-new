import { ringRoad } from "@/data/ringRoad";
import {
  FREE_SPEED,
  createLane,
  modulo,
  step,
  type Lane,
  type TrafficMode,
  type Vehicle,
} from "@/lib/traffic";

const SAMPLES = 720;

// As shares of the road width.
const VEHICLE_LENGTH = 0.42;
const VEHICLE_WIDTH = 0.21;

export type RingScene = ReturnType<typeof createRingScene>;

interface RoadPoint {
  x: number;
  y: number;
  /** Unit vector along the road. */
  dx: number;
  dy: number;
}

function sampleRoad(road: SVGPathElement, total: number): RoadPoint[] {
  const points = Array.from({ length: SAMPLES }, (_, index) =>
    road.getPointAtLength((index / SAMPLES) * total),
  );

  return points.map(({ x, y }, index) => {
    const next = points[(index + 1) % SAMPLES];
    const distance = Math.hypot(next.x - x, next.y - y);
    return { x, y, dx: (next.x - x) / distance, dy: (next.y - y) / distance };
  });
}

/** Draws two carriageways of simulated traffic over the ring road's SVG path. */
export function createRingScene(canvas: HTMLCanvasElement, road: SVGPathElement) {
  const context = canvas.getContext("2d")!;
  const total = road.getTotalLength();
  const points = sampleRoad(road, total);
  let roadWidth = 0;
  let lanes: Lane[] = [];
  let colors = { vehicle: "", stopped: "" };

  function drawVehicle({ position, speed, opacity }: Vehicle, loop: number, direction: 1 | -1) {
    const at = modulo((direction * position * SAMPLES) / loop, SAMPLES);
    const { x, y, dx, dy } = points[Math.floor(at)];
    const along = ((at % 1) * total) / SAMPLES;
    // Traffic drives on the right: clockwise vehicles take the inner carriageway.
    // Vehicles joining or leaving do so from the hard shoulder.
    const across = direction * roadWidth * (0.25 + 0.15 * (1 - opacity));
    const scale = canvas.width / ringRoad.width;
    const length = roadWidth * VEHICLE_LENGTH;
    const width = roadWidth * VEHICLE_WIDTH;

    context.setTransform(
      scale * dx,
      scale * dy,
      -scale * dy,
      scale * dx,
      scale * (ringRoad.margin + x + dx * along - dy * across),
      scale * (ringRoad.margin + y + dy * along + dx * across),
    );
    context.beginPath();
    context.roundRect(-length / 2, -width / 2, length, width, width / 3);
    context.globalAlpha = Math.max(0, opacity);
    context.fillStyle = colors.vehicle;
    context.fill();

    const stoppedness = Math.min(1, Math.max(0, (0.4 - speed / FREE_SPEED) / 0.3));
    if (stoppedness === 0) return;
    context.globalAlpha *= stoppedness;
    context.fillStyle = colors.stopped;
    context.fill();
  }

  function draw() {
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    lanes.forEach(({ vehicles, length }, carriageway) => {
      vehicles.forEach((vehicle) => drawVehicle(vehicle, length, carriageway === 0 ? 1 : -1));
    });
  }

  /** Matches the canvas to its box. Returns true when the road changed width, which voids the traffic. */
  function resize() {
    const ratio = Math.min(window.devicePixelRatio, 2);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);

    const previous = roadWidth;
    roadWidth = parseFloat(getComputedStyle(road).strokeWidth);
    return roadWidth !== previous;
  }

  resize();

  return {
    draw,
    resize,

    /** Replaces the traffic with an already settled one. */
    reset(mode: TrafficMode) {
      const loop = total / (roadWidth * VEHICLE_LENGTH);
      lanes = [createLane(loop, mode), createLane(loop, mode)];
      draw();
    },

    advance(mode: TrafficMode, seconds: number) {
      lanes.forEach((lane) => step(lane, mode, seconds));
      draw();
    },

    readColors() {
      const style = getComputedStyle(canvas);
      colors = {
        vehicle: style.getPropertyValue("--background"),
        stopped: style.getPropertyValue("--alert"),
      };
    },
  };
}
