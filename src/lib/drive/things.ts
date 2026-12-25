import type { Locale } from "@/i18n/translations";
import { EXIT_LEAD, LANES, type Course, type Thing } from "@/lib/drive/course";
import { clamp, ease, lerp } from "@/lib/drive/curves";
import { gapTo, type Drive } from "@/lib/drive/drive";
import { microservice } from "@/lib/drive/monolith";
import { standOn, type Frame, type Painter, type Standing } from "@/lib/drive/painter";
import type { Palette } from "@/lib/drive/palette";
import type { Ring } from "@/lib/drive/ring";
import { ROAD_EDGE, exitAcross, laneOffset } from "@/lib/drive/road";
import type { Signs } from "@/lib/drive/signs";
import type { Vehicles } from "@/lib/drive/vehicles";

const IN_SIGHT = 420;
const BEHIND = -22;

/** A sign that was picked up rises above the car, long enough to be read. */
const PICKUP = { seconds: 0.55, rise: 3.6 };

/** What was hit leaves the road, in metres and radians per second. */
const SPIN = { seconds: 1.4, ahead: 26, aside: 15, up: 5, gravity: 6, turn: 7, roll: 1.5, mostRoll: 0.35 };

/** The message runs ahead of the car at this speed, and each "?" it reaches leaves the road. */
const WAVE_SPEED = 160;
const LEAVING = { seconds: 0.9, aside: 7, turn: 0.35 };

/** How far ahead of the player the message has got, once the release is caught. */
export function waveGap({ releasedAt, time }: Drive) {
  const gap = releasedAt === null ? Infinity : (time - releasedAt) * WAVE_SPEED;
  return gap < IN_SIGHT ? gap : null;
}

/** An e-mail van changes lanes between these distances from the player. */
const MERGE = { from: 110, to: 58 };

interface Tools {
  context: CanvasRenderingContext2D;
  painter: Painter;
  palette: Palette;
  signs: Signs;
  vehicles: Vehicles;
}

/** Places what the course holds around the player. */
export function createThings(course: Course, ring: Ring, tools: Tools) {
  const { context, painter, palette, signs, vehicles } = tools;

  function paintThing(thing: Thing, frame: Frame, drive: Drive, locale: Locale) {
    switch (thing.kind) {
      case "car":
        return vehicles.car(frame, drive.struck.has(thing));
      case "truck":
        return vehicles.truck(frame);
      case "asker":
        return vehicles.asker(frame, false);
      case "mail":
      case "leavingMail":
        return vehicles.mail(frame);
      case "microservice":
        return painter.solid(frame, microservice, palette.traffic);
      case "technology":
        return signs.technology(frame, thing.name);
      case "release":
        return signs.release(frame);
      case "closedLane":
        return signs.closedLane(frame);
      case "gate":
        return signs.gate(frame, course.stages[thing.stage].stage.words?.[locale][thing.word] ?? "");
      case "radar":
        return signs.radar(frame);
    }
  }

  /** What was just picked up goes up above the car. */
  function rising(drive: Drive, locale: Locale): Standing[] {
    return [...drive.collected].flatMap(([thing, { time, lane }]) => {
      const share = (drive.time - time) / PICKUP.seconds;
      if (share > 1) return [];
      const point = ring.at(drive.distance + 1, laneOffset(lane));
      const frame = standOn(point, { lift: share * PICKUP.rise, scale: 1 - share ** 2 });
      return [{ ...point, paint: () => paintThing(thing, frame, drive, locale) }];
    });
  }

  function spinningOff(drive: Drive, thing: Thing, locale: Locale): Standing | null {
    const { time, distance, side } = drive.struck.get(thing)!;
    const elapsed = drive.time - time;
    if (elapsed > SPIN.seconds) return null;

    const point = ring.at(
      distance + elapsed * SPIN.ahead,
      laneOffset(thing.lane) + side * elapsed * SPIN.aside,
    );
    const frame = standOn(point, {
      lift: Math.max(0, elapsed * SPIN.up - elapsed ** 2 * SPIN.gravity),
      turn: side * elapsed * SPIN.turn,
      roll: side * Math.min(SPIN.mostRoll, elapsed * SPIN.roll),
    });
    return { ...point, paint: () => paintThing(thing, frame, drive, locale) };
  }

  /** Pulls over and fades, as vehicles do when they leave the ring of the home page. */
  function leaving(drive: Drive, thing: Thing, gap: number, releasedAt: number): Standing | null {
    const elapsed = drive.time - releasedAt - gap / WAVE_SPEED;
    if (elapsed > LEAVING.seconds) return null;

    const share = clamp(elapsed / LEAVING.seconds);
    const side = thing.lane < LANES / 2 ? -1 : 1;
    const across = laneOffset(thing.lane) + side * share ** 2 * LEAVING.aside;
    const point = ring.at(drive.distance + gap, across);
    const frame = standOn(point, { turn: side * share * LEAVING.turn });
    return {
      ...point,
      paint() {
        context.globalAlpha = 1 - share ** 3;
        vehicles.asker(frame, elapsed > 0);
        context.globalAlpha = 1;
      },
    };
  }

  /** Where a thing is across the road, and which way it is heading. */
  function placeAcross({ kind, lane, at }: Thing, position: number, gap: number) {
    if (kind === "radar") return { across: -(ROAD_EDGE + 1.1), slope: 0 };
    if (kind === "leavingMail") return exitAcross(position - (at - EXIT_LEAD));
    if (kind !== "mail") return { across: laneOffset(lane), slope: 0 };
    const share = ease(clamp((MERGE.from - gap) / (MERGE.from - MERGE.to)));
    return { across: lerp(laneOffset(lane - 1), laneOffset(lane), share), slope: 0 };
  }

  function stand(drive: Drive, thing: Thing, locale: Locale): Standing | null {
    const { releasedAt } = drive;
    // In the places kept for what was missed stands the technology that comes back, if any.
    const shown = thing.kind === "retake" ? drive.retakes.get(thing) : thing;
    if (!shown || drive.collected.has(shown)) return null;
    if (drive.struck.has(thing)) return spinningOff(drive, thing, locale);
    // Microservices are painted by the monolith, and a release is only good once.
    if (thing.kind === "microservice") return null;
    if (thing.kind === "release" && releasedAt !== null) return null;

    const gap = gapTo(drive, thing);
    if (gap < BEHIND || gap > IN_SIGHT) return null;
    if (thing.kind === "asker" && releasedAt !== null) return leaving(drive, thing, gap, releasedAt);

    const position = drive.distance + gap;
    const { across, slope } = placeAcross(thing, position, gap);
    const point = ring.at(position, across);
    const frame = standOn(point, { turn: Math.atan(slope) });
    return { ...point, paint: () => paintThing(shown, frame, drive, locale) };
  }

  return {
    standing: (drive: Drive, locale: Locale): Standing[] => [
      ...course.things.flatMap((thing) => stand(drive, thing, locale) ?? []),
      ...rising(drive, locale),
    ],
  };
}
