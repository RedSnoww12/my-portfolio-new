import type { Lettering } from "@/lib/drive/lettering";
import type { Draw, Frame, Painter, Solid } from "@/lib/drive/painter";
import type { Palette, Tones } from "@/lib/drive/palette";

const body: Solid = { rear: -2.1, front: 2.15, halfWidth: 0.9, bottom: 0.28, top: 0.88, inset: [0.05, 0.15, 0.06] };
const glass: Solid = { rear: -1.9, front: 1.05, halfWidth: 0.8, bottom: 0.88, top: 1.34, inset: [0.42, 0.8, 0.13] };
const roof: Solid = { rear: -1.5, front: 0.28, halfWidth: 0.7, bottom: 1.34, top: 1.42, inset: [0.06, 0.06, 0.05] };
const roofSign: Solid = { rear: -0.75, front: -0.5, halfWidth: 0.68, bottom: 1.42, top: 1.76 };
const van: Solid = { rear: -2.5, front: 2.5, halfWidth: 1, bottom: 0.3, top: 2.35, inset: [0, 0.7, 0.05] };
const chassis: Solid = { rear: -5.4, front: 5.4, halfWidth: 1.05, bottom: 0.35, top: 0.9 };
const cab: Solid = { rear: 3.4, front: 5.5, halfWidth: 1.2, bottom: 0.6, top: 3.1, inset: [0, 0.4, 0.05] };
const container: Solid = { rear: -5.5, front: 3.1, halfWidth: 1.25, bottom: 0.9, top: 3.7 };

export type Vehicles = ReturnType<typeof createVehicles>;

/** `signs` is how many there are to pick up: it goes on the player's number plate. */
export function createVehicles(painter: Painter, lettering: Lettering, palette: Palette, signs: number) {
  const plate = `SA-${String(signs).padStart(3, "0")}-CV`;

  function shadow(frame: Frame, halfLength: number, halfWidth: number) {
    painter.patch(
      frame,
      [
        [-halfLength, -halfWidth, 0.02],
        [halfLength, -halfWidth, 0.02],
        [halfLength, halfWidth, 0.02],
        [-halfLength, halfWidth, 0.02],
      ],
      palette.shade,
    );
  }

  /** A pair of lights at the rear, `spread` centimetres from the middle. */
  function lights(frame: Frame, along: number, above: number, spread: number, color: string) {
    painter.board(frame, [along, 0, above], (context) => {
      context.fillStyle = color;
      context.fillRect(-spread - 13, -8, 26, 16);
      context.fillRect(spread - 13, -8, 26, 16);
    });
  }

  function hatchback(frame: Frame, tones: Tones, windows: string, lamps: string) {
    shadow(frame, 2.3, 1.05);
    painter.board(frame, [-1.9, 0, 0.25], (context) => {
      context.fillStyle = palette.ink;
      context.fillRect(-88, -25, 26, 50);
      context.fillRect(62, -25, 26, 50);
    });
    painter.solid(frame, body, tones);
    painter.solid(frame, glass, { top: windows, side: windows, end: windows });
    painter.solid(frame, roof, tones);
    lights(frame, body.rear, 0.66, 70, lamps);
  }

  /** A van with something drawn on its rear doors. */
  function delivery(frame: Frame, lamps: string, draw: Draw) {
    shadow(frame, 2.7, 1.15);
    painter.solid(frame, van, palette.traffic);
    painter.board(frame, [van.rear, 0, 1.45], (context, scale) => {
      context.fillStyle = palette.trafficMark;
      draw(context, scale);
    });
    lights(frame, van.rear, 0.52, 80, lamps);
  }

  /** A line painted around the car, for as long as the next crash is covered. */
  function bumper(frame: Frame) {
    const [length, width, line] = [2.95, 1.5, 0.22];
    for (const side of [-1, 1]) {
      const [end, flank] = [side * length, side * width];
      painter.patch(
        frame,
        [
          [end, -width, 0.02],
          [end, width, 0.02],
          [end - side * line, width, 0.02],
          [end - side * line, -width, 0.02],
        ],
        palette.line,
      );
      painter.patch(
        frame,
        [
          [-length, flank, 0.02],
          [length, flank, 0.02],
          [length, flank - side * line, 0.02],
          [-length, flank - side * line, 0.02],
        ],
        palette.line,
      );
    }
  }

  return {
    /** As on the home page, a car that is stopped turns red all over. */
    car(frame: Frame, stopped: boolean) {
      if (stopped) hatchback(frame, palette.stopped, palette.ink, palette.marking);
      else hatchback(frame, palette.traffic, palette.lamp, palette.lamp);
    },

    truck(frame: Frame) {
      shadow(frame, 5.7, 1.4);
      painter.solid(frame, cab, palette.traffic);
      painter.solid(frame, chassis, palette.traffic);
      painter.solid(frame, container, palette.traffic);
      painter.board(frame, [container.rear, 0, 2.3], (context) => {
        context.fillStyle = palette.lamp;
        for (const x of [-104, -4, 96]) context.fillRect(x, -122, 8, 244);
      });
      lights(frame, chassis.rear, 0.62, 86, palette.lamp);
    },

    /** Partner software: it keeps asking "?" until the server says "!". */
    asker(frame: Frame, told: boolean) {
      delivery(frame, told ? palette.lamp : palette.alert, (context, scale) => {
        lettering.write([told ? "!" : "?"], 0, 0, { size: 165, maxWidth: 170 }, scale);
      });
    },

    mail(frame: Frame) {
      delivery(frame, palette.lamp, (context) => {
        context.strokeStyle = palette.trafficMark;
        context.lineWidth = 11;
        context.lineJoin = "round";
        context.strokeRect(-62, -42, 124, 84);
        context.beginPath();
        context.moveTo(-62, -42);
        context.lineTo(0, 10);
        context.lineTo(62, -42);
        context.stroke();
      });
    },

    /** The player's car, from a driving school. */
    player(frame: Frame, sign: string, { braking, insured }: { braking: boolean; insured: boolean }) {
      if (insured) bumper(frame);
      hatchback(frame, palette.player, palette.ink, braking ? palette.alert : palette.lamp);
      painter.board(frame, [body.rear, 0, 0.55], (context, scale) => {
        context.fillStyle = palette.ink;
        context.fillRect(-34, -9, 68, 18);
        context.fillStyle = palette.marking;
        lettering.write([plate], 0, 0, { size: 13, weight: 700, maxWidth: 60 }, scale);
      });
      painter.solid(frame, roofSign, palette.player);
      painter.board(frame, [roofSign.rear, 0, 1.59], (context, scale) => {
        context.strokeStyle = palette.ink;
        context.lineWidth = 3;
        context.strokeRect(-66, -15.5, 132, 31);
        context.fillStyle = palette.ink;
        lettering.write([sign], 0, 0, { size: 21, maxWidth: 120 }, scale);
      });
    },
  };
}
