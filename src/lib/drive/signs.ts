import { breakInTwo, type Lettering } from "@/lib/drive/lettering";
import { beside, type Draw, type Frame, type Painter, type Solid } from "@/lib/drive/painter";
import type { Palette } from "@/lib/drive/palette";
import { ROAD_EDGE, laneOffset } from "@/lib/drive/road";

const BEAM_TOP = 6.4;

const post = (halfWidth: number, top: number, bottom = 0): Solid => ({
  rear: -halfWidth,
  front: halfWidth,
  halfWidth,
  bottom,
  top,
});

export type Signs = ReturnType<typeof createSigns>;

/** Everything that stands beside or over the road. Panels follow the sign of the skills section. */
export function createSigns(painter: Painter, lettering: Lettering, palette: Palette) {
  const { marking, ink, sign, signInk, alert, metal } = palette;
  const white = { fill: marking, ink };
  const official = { fill: sign, ink: signInk };

  function panel(
    frame: Frame,
    above: number,
    { width, height }: { width: number; height: number },
    colors: { fill: string; ink: string },
    draw: Draw,
  ) {
    painter.board(frame, [0, 0, above], (context, scale) => {
      const margin = height * 0.06;
      context.fillStyle = colors.fill;
      context.beginPath();
      context.roundRect(-width / 2, -height / 2, width, height, height * 0.14);
      context.fill();
      context.strokeStyle = colors.ink;
      context.lineWidth = height * 0.03;
      context.beginPath();
      context.roundRect(
        -width / 2 + margin,
        -height / 2 + margin,
        width - 2 * margin,
        height - 2 * margin,
        height * 0.09,
      );
      context.stroke();
      context.fillStyle = colors.ink;
      draw(context, scale);
    });
  }

  function gantry(frame: Frame) {
    const beam: Solid = {
      rear: -0.2,
      front: 0.2,
      halfWidth: ROAD_EDGE + 1.2,
      bottom: BEAM_TOP - 0.5,
      top: BEAM_TOP,
    };
    for (const side of [-1, 1]) {
      painter.solid(beside(frame, side * (ROAD_EDGE + 1)), post(0.22, BEAM_TOP), metal);
    }
    painter.solid(frame, beam, metal);
  }

  return {
    /** Opens a stage: a name on the left and a year on the right, like a place and its distance. */
    stage(frame: Frame, name: string, year: string) {
      gantry(frame);
      panel(frame, 8.2, { width: 1440, height: 340 }, official, (_, scale) => {
        const lines = breakInTwo(name, 16);
        lettering.write(lines, -640, 0, { size: 150, maxWidth: 850, align: "left" }, scale);
        lettering.write([year], 640, 0, { size: 150, maxWidth: 400, weight: 400, align: "right" }, scale);
      });
    },

    gateOfParis(frame: Frame, name: string) {
      for (const side of [-1, 1]) painter.solid(beside(frame, side * 1.7), post(0.09, 3), metal);
      panel(frame, 3.6, { width: 600, height: 140 }, official, (_, scale) => {
        lettering.write([name], 0, 0, { size: 60, maxWidth: 520, weight: 700 }, scale);
      });
    },

    /** Before a road that leaves on the right. */
    exit(frame: Frame, name: string) {
      for (const side of [-1, 1]) painter.solid(beside(frame, side * 1.7), post(0.09, 3), metal);
      panel(frame, 3.6, { width: 600, height: 150 }, official, (context, scale) => {
        lettering.write([name], -225, 0, { size: 76, maxWidth: 330, align: "left" }, scale);
        context.strokeStyle = signInk;
        context.lineWidth = 13;
        context.beginPath();
        context.moveTo(150, 40);
        context.lineTo(222, -32);
        context.moveTo(168, -36);
        context.lineTo(226, -36);
        context.lineTo(226, 22);
        context.stroke();
      });
    },

    technology(frame: Frame, name: string) {
      panel(frame, 1.35, { width: 324, height: 168 }, white, (_, scale) => {
        lettering.write(breakInTwo(name, 9), 0, 0, { size: 66, maxWidth: 272 }, scale);
      });
    },

    /** One of the three lanes to go through in turn. */
    gate(frame: Frame, word: string) {
      const paint = { top: marking, side: marking, end: marking };
      for (const side of [-1, 1]) painter.solid(beside(frame, side * 1.65), post(0.13, 3.9), paint);
      panel(frame, 4.4, { width: 420, height: 150 }, white, (_, scale) => {
        lettering.write([word], 0, 0, { size: 74, maxWidth: 360 }, scale);
      });
    },

    release(frame: Frame) {
      panel(frame, 1.6, { width: 250, height: 270 }, white, (_, scale) => {
        lettering.write(["!"], 0, 0, { size: 230, maxWidth: 200 }, scale);
      });
    },

    closedLane(frame: Frame) {
      for (const side of [-1, 1]) painter.solid(beside(frame, side * 1.15), post(0.07, 0.9), metal);
      painter.board(frame, [-0.1, 0, 0.95], (context) => {
        context.save();
        context.beginPath();
        context.roundRect(-162, -42, 324, 84, 10);
        context.clip();
        context.fillStyle = marking;
        context.fillRect(-162, -42, 324, 84);
        context.fillStyle = alert;
        for (let x = -220; x < 162; x += 92) {
          context.beginPath();
          context.moveTo(x, 42);
          context.lineTo(x + 46, 42);
          context.lineTo(x + 100, -42);
          context.lineTo(x + 54, -42);
          context.fill();
        }
        context.restore();
      });
    },

    /** Over a row with closed lanes: a red cross above those, an arrow above the others. */
    laneSignals(frame: Frame, word: string, closed: boolean[]) {
      gantry(frame);
      closed.forEach((isClosed, lane) => {
        painter.board(frame, [-0.25, laneOffset(lane), BEAM_TOP - 0.25], (context) => {
          context.fillStyle = ink;
          context.beginPath();
          context.roundRect(-80, -80, 160, 160, 22);
          context.fill();
          context.strokeStyle = isClosed ? alert : marking;
          context.lineWidth = 24;
          context.beginPath();
          if (isClosed) {
            context.moveTo(-42, -42);
            context.lineTo(42, 42);
            context.moveTo(42, -42);
            context.lineTo(-42, 42);
          } else {
            context.moveTo(0, -52);
            context.lineTo(0, 38);
            context.moveTo(-40, 4);
            context.lineTo(0, 46);
            context.lineTo(40, 4);
          }
          context.stroke();
        });
      });
      panel(frame, 8.6, { width: 660, height: 190 }, official, (_, scale) => {
        lettering.write([word], 0, 0, { size: 104, maxWidth: 560 }, scale);
      });
    },

    radar(frame: Frame) {
      painter.solid(frame, post(0.1, 2.5), metal);
      painter.solid(frame, { ...post(0.45, 3.5, 2.4), halfWidth: 0.5 }, metal);
      painter.board(frame, [-0.46, 0, 2.95], (context) => {
        context.fillStyle = marking;
        context.beginPath();
        context.arc(0, 0, 28, 0, Math.PI * 2);
        context.fill();
      });
    },
  };
}
