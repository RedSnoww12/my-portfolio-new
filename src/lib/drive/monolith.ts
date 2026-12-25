import { LANES, type Course } from "@/lib/drive/course";
import { clamp, ease, lerp } from "@/lib/drive/curves";
import { gapTo, type Drive } from "@/lib/drive/drive";
import type { Lettering } from "@/lib/drive/lettering";
import { standOn, type Painter, type Solid, type Standing } from "@/lib/drive/painter";
import type { Palette } from "@/lib/drive/palette";
import type { Ring } from "@/lib/drive/ring";
import { laneOffset } from "@/lib/drive/road";

const IN_SIGHT = 630;
const BEHIND = -22;

/** It splits this far before its first piece is met, over this distance, one piece after the other. */
const SPLIT = { before: 150, length: 62, stagger: 4 };
const HOP = 2.5;

const cell = { width: 3.6, height: 3.4, length: 7 };
export const microservice: Solid = { rear: -2, front: 2, halfWidth: 1.2, bottom: 0.25, top: 2.6 };

interface Tools {
  context: CanvasRenderingContext2D;
  painter: Painter;
  lettering: Lettering;
  palette: Palette;
}

/** One block across the whole road, which comes apart into microservices as the player gets near. */
export function createMonolith(course: Course, ring: Ring, tools: Tools) {
  const { context, painter, lettering, palette } = tools;
  const pieces = course.things.filter(({ kind }) => kind === "microservice");
  const height = Math.ceil(pieces.length / LANES) * cell.height;
  const block: Solid = {
    rear: -cell.length / 2,
    front: cell.length / 2,
    halfWidth: (LANES * cell.width) / 2,
    bottom: microservice.bottom,
    top: height,
  };

  function whole(at: number, name: string): Standing {
    const point = ring.at(at);
    const frame = standOn(point);
    return {
      ...point,
      paint() {
        painter.solid(frame, block, palette.traffic);
        painter.board(frame, [block.rear, 0, height / 2], (_, scale) => {
          context.fillStyle = palette.trafficMark;
          lettering.write([name], 0, 0, { size: 330, maxWidth: 1240 }, scale);
        });
      },
    };
  }

  /** From its cell in the block to its own place on the road. */
  function apart(drive: Drive, blockGap: number, travelled: number): Standing[] {
    return pieces.flatMap((piece, index) => {
      const gap = gapTo(drive, piece);
      if (gap < BEHIND || drive.struck.has(piece)) return [];

      const turn = (index * 5) % pieces.length;
      const share = ease(clamp((travelled - turn * SPLIT.stagger) / SPLIT.length));
      const point = ring.at(
        drive.distance + lerp(blockGap, gap, share),
        lerp(laneOffset(index % LANES), laneOffset(piece.lane), share),
      );
      const level = Math.floor(index / LANES);
      const frame = standOn(point, {
        lift: lerp(level * cell.height, 0, share) + Math.sin(Math.PI * share) * HOP,
      });
      const solid: Solid = {
        rear: lerp(block.rear, microservice.rear, share),
        front: lerp(block.front, microservice.front, share),
        halfWidth: lerp(cell.width / 2, microservice.halfWidth, share),
        bottom: microservice.bottom,
        top: lerp(cell.height, microservice.top, share),
      };
      return [{ ...point, paint: () => painter.solid(frame, solid, palette.traffic) }];
    });
  }

  return {
    standing(drive: Drive, name: string): Standing[] {
      if (pieces.length === 0) return [];
      const blockGap = gapTo(drive, pieces[0]);
      const travelled = drive.distance - (pieces[0].at - SPLIT.before);
      if (blockGap > IN_SIGHT) return [];
      if (travelled < 0) return [whole(drive.distance + blockGap, name)];
      return apart(drive, blockGap, travelled);
    },
  };
}
