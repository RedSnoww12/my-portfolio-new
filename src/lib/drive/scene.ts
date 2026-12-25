import type { Locale } from "@/i18n/translations";
import { createCamera, type Pose } from "@/lib/drive/camera";
import { createCity } from "@/lib/drive/city";
import type { Course } from "@/lib/drive/course";
import { clamp, ease } from "@/lib/drive/curves";
import { LANE_WIDTH, type Drive } from "@/lib/drive/drive";
import { createLettering } from "@/lib/drive/lettering";
import { createMonolith } from "@/lib/drive/monolith";
import { createPainter, standOn, type Standing } from "@/lib/drive/painter";
import { readPalette } from "@/lib/drive/palette";
import { createRing } from "@/lib/drive/ring";
import { ROAD_EDGE, createRoad, laneOffset } from "@/lib/drive/road";
import { createSignposts } from "@/lib/drive/signposts";
import { createSigns } from "@/lib/drive/signs";
import { createSkyline } from "@/lib/drive/skyline";
import { createThings, waveGap } from "@/lib/drive/things";
import { createVehicles } from "@/lib/drive/vehicles";
import { createViewpoint, rushOf } from "@/lib/drive/viewpoint";
import { startYear } from "@/lib/period";

/** Width of the road seen from the sky, in units of the ring drawing, as on the home page. */
const DRAWN_ROAD = 56;
const CITY_DISTANCE = 1300;
const FLASH_SECONDS = 0.3;

/** The names around the ring: their size in CSS pixels, and their distance in units of the drawing. */
const NAMES = { size: 17, distance: 16 };

export interface View {
  /** From 0, the whole ring seen from the sky, to 1, at the wheel. */
  flight: number;
  /** Leaves out the shaking, the flash and the lines of speed. */
  calm: boolean;
  locale: Locale;
  /** Words painted in the scene that do not come from the CV. */
  words: { drivingSchool: string; monolith: string; today: string; project: string };
}

export type DriveScene = ReturnType<typeof createDriveScene>;

/** Draws the drive, from the ring seen from the sky to the road seen from behind the car. */
export function createDriveScene(canvas: HTMLCanvasElement, course: Course) {
  const context = canvas.getContext("2d")!;
  const ring = createRing(course.length);
  const camera = createCamera();
  const viewpoint = createViewpoint(ring);
  const painter = createPainter(context, camera);
  const road = createRoad(context, camera, ring, course);
  const city = createCity(painter, ring, course.length);
  const skyline = createSkyline(context, ring);
  let pixelRatio = 1;
  let styled = readStyle();

  /** Everything that depends on the colours and the typeface of the page. */
  function readStyle() {
    const palette = readPalette(canvas);
    const lettering = createLettering(context, getComputedStyle(canvas).fontFamily);
    const signs = createSigns(painter, lettering, palette);
    const vehicles = createVehicles(painter, lettering, palette, course.technologies);
    const tools = { context, painter, lettering, palette, signs, vehicles };
    return {
      palette,
      lettering,
      vehicles,
      signposts: createSignposts(course, ring, signs),
      things: createThings(course, ring, tools),
      monolith: createMonolith(course, ring, tools),
    };
  }

  /** The sky, the landmarks, and the ground up to the horizon: where a point very far ahead shows. */
  function paintBackdrop({ heading }: Pose, focal: number, flight: number, rise: number) {
    const { width, height } = canvas;
    const { palette } = styled;
    const { x, z } = camera.eye;
    const horizon = camera.project(x + Math.cos(heading) * 1e5, 0, z + Math.sin(heading) * 1e5);

    context.fillStyle = palette.sky;
    context.fillRect(0, 0, width, height);
    if (horizon && rise > 0) {
      skyline.paint(camera.eye, heading, { ...horizon, focal }, palette.landmark, rise);
    }
    const top = Math.max(0, horizon?.y ?? 0);
    context.fillStyle = palette.groundAt(flight);
    context.fillRect(0, top, width, height - top);
  }

  /** The name and the year of each stage around the ring, on screens with room for all of them. */
  function paintStageNames(widen: number, locale: Locale, project: string) {
    const { palette, lettering } = styled;
    const size = NAMES.size * pixelRatio;
    const outside = -(ROAD_EDGE * widen + NAMES.distance * ring.scale);

    const names = course.stages.flatMap(({ from, to, engagement, isProject }) => {
      const { x, z, heading } = ring.at((from + to) / 2, outside);
      const point = camera.project(x, 0, z);
      if (!point) return [];
      const name = engagement.name[locale];
      const width = lettering.widthOf(name, 700) * size;
      // The way out of the ring is a quarter turn to the left of the road.
      const [right, down] = [Math.sin(heading), -Math.cos(heading)];
      const align: "left" | "center" | "right" =
        right > 0.25 ? "left" : right < -0.25 ? "right" : "center";
      const left = point.x - width * { left: 0, center: 0.5, right: 1 }[align];
      const year = isProject ? `${project}, ${startYear(engagement)}` : startYear(engagement);
      return [{ name, year, align, left, width, x: point.x, y: point.y + down * size }];
    });

    const fits = names.every(
      ({ left, width, y }) =>
        left > size && left + width < canvas.width - size && y + 1.2 * size < canvas.height,
    );
    if (!fits) return;

    context.fillStyle = palette.text;
    for (const { name, year, align, width, x, y } of names) {
      const style = { size, align, maxWidth: width };
      lettering.write([name], x, y - size * 0.6, { ...style, weight: 700 }, 1);
      lettering.write([year], x, y + size * 0.6, { ...style, weight: 400 }, 1);
    }
  }

  function player(drive: Drive, widen: number, drivingSchool: string): Standing {
    const point = ring.at(drive.distance, laneOffset(drive.across) * widen);
    const sideways = drive.drift * LANE_WIDTH;
    const frame = standOn(point, {
      turn: Math.atan2(sideways, Math.max(22, drive.speed)) * 0.45,
      roll: sideways * -0.0022,
      scale: widen,
    });
    const state = { braking: drive.time < drive.graceUntil, insured: drive.insured };
    return { ...point, paint: () => styled.vehicles.player(frame, drivingSchool, state) };
  }

  /** From the farthest to the nearest, so that each hides what is behind it. */
  function paintStanding(standing: Standing[]) {
    const { x: eyeX, z: eyeZ } = camera.eye;
    standing
      .map((it) => ({ ...it, away: Math.hypot(it.x - eyeX, it.z - eyeZ) }))
      .filter(({ x, z, away }) => away < CITY_DISTANCE && camera.depthOf(x, 0, z) > -12)
      .sort((a, b) => b.away - a.away)
      .forEach(({ paint }) => paint());
  }

  function paintFlash(strength: number) {
    context.globalAlpha = strength * 0.85;
    context.fillStyle = styled.palette.marking;
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.globalAlpha = 1;
  }

  return {
    draw(drive: Drive, { flight, calm, locale, words }: View) {
      const { palette, signposts, things, monolith } = styled;
      const share = ease(flight);
      // The drawing of the ring fades first, then the lanes, the city and the traffic appear.
      const sketch = clamp(1 - flight * 2);
      const detail = clamp(flight * 2 - 1);
      const widen = ((DRAWN_ROAD * ring.scale) / (2 * ROAD_EDGE)) ** (1 - share);
      const rush = calm ? 0 : detail * rushOf(drive);
      const lens = viewpoint.lens(rush);
      const pose = viewpoint.pose(drive, flight, calm);
      const wave = waveGap(drive);
      const flash = calm ? 0 : clamp(1 - (drive.time - drive.flashedAt) / FLASH_SECONDS);

      context.resetTransform();
      camera.aim(pose, lens);
      paintBackdrop(pose, lens.focal, share, ease(detail));
      road.paint(palette, { distance: drive.distance, sketch, detail, widen });
      if (wave !== null) road.paintWave(palette, drive.distance + wave);
      if (sketch > 0) road.paintStops(palette, drive.crashes, widen);
      if (flight === 0) paintStageNames(widen, locale, words.project);

      const standing = [player(drive, widen, words.drivingSchool)];
      if (detail > 0) {
        standing.push(
          ...city.standing(palette, ease(detail)),
          ...signposts.standing(drive, locale, words.today),
          ...things.standing(drive, locale),
          ...monolith.standing(drive, words.monolith),
        );
      }
      paintStanding(standing);
      if (rush > 0) road.paintStreaks(palette, drive.distance, rush);
      if (flash > 0) paintFlash(flash);
    },

    /** Matches the canvas to its box, and the ring seen from the sky to the place kept for it. */
    resize(ringBox: DOMRect) {
      const box = canvas.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(box.width * pixelRatio);
      canvas.height = Math.round(box.height * pixelRatio);
      viewpoint.fit(canvas.width, canvas.height, {
        left: (ringBox.left - box.left) * pixelRatio,
        top: (ringBox.top - box.top) * pixelRatio,
        width: ringBox.width * pixelRatio,
      });
    },

    restyle() {
      styled = readStyle();
    },
  };
}
