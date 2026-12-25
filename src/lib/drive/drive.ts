import type { Localized } from "@/data/resume";
import { LANES, type Course, type Thing, type ThingKind } from "@/lib/drive/course";

/** The scale of the French driving test. */
export const FULL_CONDUCT = 31;
export const CONDUCT_TO_PASS = 20;
/** The theory test, "le code": 35 right answers out of 40. */
const CODE_TO_PASS = 35 / 40;

export const CRASH_COST = 2;
export const FLASH_COST = 1;

export const LANE_WIDTH = 3.6;
const PLAYER = { length: 4.3, width: 1.8 };

interface Size {
  length: number;
  width: number;
}

const obstacleSize: Partial<Record<ThingKind, Size>> = {
  car: { length: 4.3, width: 1.8 },
  truck: { length: 11, width: 2.5 },
  asker: { length: 5, width: 2 },
  mail: { length: 5, width: 2 },
  microservice: { length: 4, width: 2.4 },
  closedLane: { length: 1, width: 3.2 },
};

/** How far bodies may overlap sideways before it counts, in metres. */
const TOLERANCE = 0.35;
/** How close to a sign, in metres and in lanes, to pick it up. */
const CATCH_LENGTH = 5;
const CATCH_WIDTH = 0.6;
/** Closer than this to the middle of a lane, in lanes, is being in it. */
const LANE_SHARE = 0.5;
const GATES = 3;

const ACCELERATION = 18;
const BRAKING = 32;
/** How fast the car settles in a new lane, in radians per second. */
const STEERING = 21;
const SPEED_AFTER_CRASH = 0.35;
export const GRACE_SECONDS = 1.5;
/** What is left of the speed after a pause. */
const SPEED_AFTER_PAUSE = 0.4;
const GENTLE_PACE = 0.75;
const LONGEST_STEP = 1 / 60;

const NOTICE_SECONDS = 2.2;
const PROGRESS_STEPS = 250;

export type Happening =
  | { kind: "stage" }
  | { kind: "technology"; name: string }
  | { kind: "gate"; passed: boolean; insured: boolean }
  | { kind: "release"; name: string }
  | { kind: "flash" }
  | { kind: "crash"; covered: boolean }
  | { kind: "finish" };

export interface Drive {
  course: Course;
  /** Multiplies every speed. */
  pace: number;
  time: number;
  /** Metres from the start line. */
  distance: number;
  speed: number;
  /** The lane the player asked for, from the left. */
  lane: number;
  /** Where the car really is, in lanes, and how fast it moves sideways. */
  across: number;
  drift: number;
  stage: number;
  /** Technologies, with the time and the lane each was picked up in. */
  collected: Map<Thing, { time: number; lane: number }>;
  conduct: number;
  /** Gates driven through so far, or null once one was missed. All of them make the player insured. */
  gates: number | null;
  insured: boolean;
  /** When the release was caught. */
  releasedAt: number | null;
  /** The technologies missed until then, by the place where they come back. */
  retakes: Map<Thing, Thing>;
  /** Things knocked off the road: when, where, and to which side. */
  struck: Map<Thing, { time: number; distance: number; side: 1 | -1 }>;
  /** Where the player was stopped: how far round, and in which lane. */
  crashes: { distance: number; across: number }[];
  graceUntil: number;
  /** When the radar last went off. */
  flashedAt: number;
  finishedAt: number | null;
  latest: { happening: Happening; time: number } | null;
}

/** A gentle drive has the same road and the same rules, but leaves more time to react. */
export function createDrive(course: Course, { gentle = false } = {}): Drive {
  return {
    course,
    pace: gentle ? GENTLE_PACE : 1,
    time: 0,
    distance: 0,
    speed: 0,
    lane: 2,
    across: 2,
    drift: 0,
    stage: 0,
    collected: new Map(),
    conduct: FULL_CONDUCT,
    gates: 0,
    insured: false,
    releasedAt: null,
    retakes: new Map(),
    struck: new Map(),
    crashes: [],
    graceUntil: 0,
    flashedAt: -Infinity,
    finishedAt: null,
    latest: null,
  };
}

export function steer(drive: Drive, side: 1 | -1) {
  drive.lane = Math.min(LANES - 1, Math.max(0, drive.lane + side));
}

/** Changes speed on the way, for the rest of the drive. */
export function setPace(drive: Drive, gentle: boolean) {
  drive.pace = gentle ? GENTLE_PACE : 1;
}

export const isGentle = ({ pace }: Drive) => pace < 1;

/** Sets off again slowly, to give the player time to look at the road. */
export function resume(drive: Drive) {
  drive.speed *= SPEED_AFTER_PAUSE;
}

/** Metres from the player to a thing, which may itself be moving. */
export const gapTo = (drive: Drive, thing: Thing) =>
  (thing.at - drive.distance) * (1 - thing.pace);

function cruisingSpeed({ course, pace, stage, releasedAt, finishedAt }: Drive) {
  if (finishedAt !== null) return 0;
  const { speed, release } = course.stages[stage].stage;
  return pace * (release && releasedAt === null ? release.jamSpeed : speed);
}

function touches(drive: Drive, thing: Thing) {
  const size = obstacleSize[thing.kind];
  if (!size || drive.struck.has(thing)) return false;
  if (thing.kind === "asker" && drive.releasedAt !== null) return false;

  return (
    Math.abs(gapTo(drive, thing)) < (size.length + PLAYER.length) / 2 &&
    Math.abs(drive.across - thing.lane) * LANE_WIDTH < (size.width + PLAYER.width) / 2 - TOLERANCE
  );
}

/** What is hit goes away from the player, or to the nearest side of the road if it was right ahead. */
function sideOff({ across }: Drive, { lane }: Thing) {
  const isAhead = Math.abs(lane - across) < LANE_SHARE;
  return lane < (isAhead ? LANES / 2 : across) ? -1 : 1;
}

function crash(drive: Drive, thing: Thing): Happening {
  const covered = drive.insured;
  drive.insured = false;
  if (!covered) drive.conduct = Math.max(0, drive.conduct - CRASH_COST);
  drive.speed *= SPEED_AFTER_CRASH;
  drive.graceUntil = drive.time + GRACE_SECONDS;
  drive.crashes.push({ distance: drive.distance, across: drive.across });
  drive.struck.set(thing, {
    time: drive.time,
    distance: drive.distance + gapTo(drive, thing),
    side: sideOff(drive, thing),
  });
  return { kind: "crash", covered };
}

/** Brings back what was missed so far, for as long as there are places for it. */
function planRetakes({ course, distance, collected, retakes }: Drive) {
  const missed = course.things.filter(
    (thing) => thing.kind === "technology" && thing.at < distance && !collected.has(thing),
  );
  const places = course.things.filter(({ kind }) => kind === "retake");
  missed.slice(0, places.length).forEach((thing, index) => retakes.set(places[index], thing));
}

function pickUp(drive: Drive, thing: Thing): Happening | null {
  const isRelease = thing.kind === "release" && drive.releasedAt === null;
  const technology = thing.kind === "technology" ? thing : drive.retakes.get(thing);
  const found = isRelease ? thing : technology;
  if (
    !found ||
    drive.collected.has(found) ||
    Math.abs(thing.at - drive.distance) > CATCH_LENGTH ||
    Math.abs(thing.lane - drive.across) > CATCH_WIDTH
  ) {
    return null;
  }

  drive.collected.set(found, { time: drive.time, lane: thing.lane });
  if (!isRelease) return { kind: "technology", name: found.name };
  drive.releasedAt = drive.time;
  planRetakes(drive);
  return { kind: "release", name: found.name };
}

/** What counts at the very moment it is passed. */
function pass(drive: Drive, thing: Thing): Happening | null {
  const offset = Math.abs(drive.across - thing.lane);

  switch (thing.kind) {
    case "radar":
      if (offset > LANE_SHARE) return null;
      drive.conduct = Math.max(0, drive.conduct - FLASH_COST);
      drive.flashedAt = drive.time;
      return { kind: "flash" };

    case "gate": {
      if (drive.gates === null) return null;
      const passed = offset < LANE_SHARE;
      drive.gates = passed ? drive.gates + 1 : null;
      const insured = drive.gates === GATES;
      drive.insured ||= insured;
      return { kind: "gate", passed, insured };
    }

    default:
      return null;
  }
}

function advanceOnce(drive: Drive, seconds: number, happenings: Happening[]) {
  const { course } = drive;
  const target = cruisingSpeed(drive);
  const from = drive.distance;

  drive.time += seconds;
  drive.speed += Math.min(
    ACCELERATION * seconds,
    Math.max(-BRAKING * seconds, target - drive.speed),
  );
  drive.distance += drive.speed * seconds;
  drive.drift +=
    (STEERING ** 2 * (drive.lane - drive.across) - 2 * STEERING * drive.drift) * seconds;
  drive.across += drive.drift * seconds;
  if (drive.finishedAt !== null) return;

  if (drive.stage + 1 < course.stages.length && drive.distance >= course.stages[drive.stage + 1].from) {
    drive.stage += 1;
    happenings.push({ kind: "stage" });
  }

  for (const thing of course.things) {
    const passing = thing.at > from && thing.at <= drive.distance;
    const happening = pickUp(drive, thing) ?? (passing ? pass(drive, thing) : null);
    if (happening) happenings.push(happening);
    if (drive.time > drive.graceUntil && touches(drive, thing)) {
      happenings.push(crash(drive, thing));
    }
  }

  if (drive.distance >= course.length) {
    drive.finishedAt = drive.time;
    happenings.push({ kind: "finish" });
  }
}

/** Moves the drive forward and says what happened on the way. After the finish line, the car slows to a halt. */
export function advance(drive: Drive, elapsed: number) {
  const happenings: Happening[] = [];
  for (let left = elapsed; left > 0; left -= LONGEST_STEP) {
    advanceOnce(drive, Math.min(left, LONGEST_STEP), happenings);
  }
  // The road already shows the name of what was picked up.
  const happening = happenings.findLast(({ kind }) => kind !== "technology");
  if (happening) drive.latest = { happening, time: drive.time };
  return happenings;
}

/** What the player is shown of the drive. */
export interface Tally {
  /** Share of the lap, in steps just fine enough for the ring that shows it. */
  progress: number;
  /** What to do, or what the stage that ends had to do with the CV. Null until the first sign. */
  line: Localized | null;
  stage: number;
  code: number;
  conduct: number;
  /** The latest thing worth a word, for as long as it takes to read it. */
  notice: Happening | null;
}

function currentLine({ course, distance, stage, gates, releasedAt, retakes, collected }: Drive) {
  const { signAt, thenAt, overAt, stage: { rule, then, truth, release } } = course.stages[stage];
  const isComing = ([place, thing]: [Thing, Thing]) => place.at > distance && !collected.has(thing);
  if (distance < signAt) return null;
  if (release && [...retakes].some(isComing)) return release.rule;
  if (distance > overAt || releasedAt !== null) return truth;
  // Once a gate is missed, there is nothing left to go under.
  return then && (distance > thenAt || gates === null) ? then.rule : rule;
}

export function readTally(drive: Drive): Tally {
  const { course, distance, stage, collected, conduct, latest, time, finishedAt } = drive;
  const isFresh = latest && (finishedAt !== null || time - latest.time < NOTICE_SECONDS);

  return {
    line: currentLine(drive),
    progress: Math.min(1, Math.floor((distance / course.length) * PROGRESS_STEPS) / PROGRESS_STEPS),
    stage,
    code: collected.size,
    conduct,
    notice: isFresh ? latest.happening : null,
  };
}

export const codeToPass = (course: Course) => Math.ceil(course.technologies * CODE_TO_PASS);
