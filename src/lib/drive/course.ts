import { experiences, projects, type Engagement } from "@/data/resume";
import { stages, type Stage } from "@/data/drivingTest";

export const LANES = 4;

const ROW_GAP = 24;
/** From the sign that opens a stage to its first row. */
const LEAD_IN = 72;
/** From the last row of a stage to the next sign. */
const RUN_OUT = 84;
/** The first sign stands further on, to be in sight from the start line. */
const FIRST_SIGN = 48;
const FINISH_STRAIGHT = 60;
/** An e-mail van turns off this long before the player would have met it. */
export const EXIT_LEAD = 60;

const kinds = {
  "+": "technology",
  c: "car",
  t: "truck",
  "#": "closedLane",
  r: "radar",
  g: "gate",
  m: "microservice",
  "?": "asker",
  "!": "release",
  e: "mail",
  ">": "leavingMail",
  "*": "retake",
} as const;

export type ThingKind = (typeof kinds)[keyof typeof kinds];

/** Moving things keep a share of the player's speed, so that each is always met at the same place. */
const pace: Partial<Record<ThingKind, number>> = {
  car: 0.4,
  truck: 0.4,
  microservice: 0.4,
  mail: 0.4,
  leavingMail: 0.4,
  asker: 0.6,
};

export interface Thing {
  kind: ThingKind;
  /** Which stage it belongs to. */
  stage: number;
  lane: number;
  /** Where the player meets it, in metres from the start line. */
  at: number;
  pace: number;
  /** Of the technology, for those that are one. */
  name: string;
  /** Which of the stage's words it carries, for gates and closed lanes. */
  word: number;
}

/** A row where some lanes are closed. */
export interface Closure {
  at: number;
  word: number;
  /** For each lane, from the left. */
  closed: boolean[];
}

export interface CourseStage {
  stage: Stage;
  engagement: Engagement;
  /** A project of Sacha's rather than a job. */
  isProject: boolean;
  /** Where the player starts it, and where the sign that says so stands. */
  from: number;
  signAt: number;
  /** Where its second rule takes over, if it has one. */
  thenAt: number;
  /** Where the last thing to avoid is behind the player. */
  overAt: number;
  to: number;
  closures: Closure[];
  /** Where a road leaves on the right. */
  exits: number[];
}

export interface Course {
  length: number;
  stages: CourseStage[];
  /** In the order they are met. */
  things: Thing[];
  /** How many there are to pick up. */
  technologies: number;
}

/** Technologies added to the CV after the road was drawn get a row of their own at the end. */
function withRoomFor(technologies: string[], road: string[]) {
  const drawn = road.join("").split("+").length - 1;
  const missing = Math.max(0, technologies.length - drawn);
  return [...road, ...Array.from({ length: missing }, (_, index) => (index % 2 ? ".+.." : "..+."))];
}

/** Turns the characters of a stage's road into things, closed lanes and exits, from `firstRow` on. */
function readRoad({ road, release }: Stage, index: number, stack: string[], firstRow: number) {
  const names = stack.filter((name) => name !== release?.technology);
  const rows = withRoomFor(names, road);
  const things: Thing[] = [];
  const closures: Closure[] = [];
  const exits: number[] = [];
  let word = -1;
  let overAt = firstRow;

  rows.forEach((row, rowIndex) => {
    const at = firstRow + rowIndex * ROW_GAP;
    if (/[^.+*]/.test(row)) overAt = at + ROW_GAP / 2;
    if (/[g#>]/.test(row)) word += 1;
    if (row.includes("#")) closures.push({ at, word, closed: [...row].map((mark) => mark === "#") });
    if (row.includes(">")) exits.push(at - EXIT_LEAD);

    [...row].forEach((mark, lane) => {
      if (mark === ".") return;
      const kind = kinds[mark as keyof typeof kinds];
      const name =
        kind === "technology" ? names.shift() : kind === "release" ? release?.technology : "";
      // There are fewer technologies than signs when some were taken off the CV.
      if (name === undefined) return;
      things.push({ kind, stage: index, lane, at, pace: pace[kind] ?? 0, name, word });
    });
  });
  return { things, closures, exits, overAt, lastRow: firstRow + (rows.length - 1) * ROW_GAP };
}

/** Lays the stages end to end along one lap. */
export function buildCourse(): Course {
  const engagements = [...experiences, ...projects];
  const course: Course = { length: 0, stages: [], things: [], technologies: 0 };

  stages.forEach((stage, index) => {
    const engagement = engagements.find(({ id }) => id === stage.id);
    if (!engagement) throw new Error(`No experience or project has the id "${stage.id}"`);

    const from = course.length;
    const firstRow = from + LEAD_IN;
    const { things, lastRow, ...marks } = readRoad(stage, index, engagement.stack, firstRow);
    const to = lastRow + RUN_OUT;

    course.stages.push({
      stage,
      engagement,
      isProject: projects.some(({ id }) => id === stage.id),
      from,
      signAt: from || FIRST_SIGN,
      thenAt: stage.then ? firstRow + stage.then.row * ROW_GAP : Infinity,
      to,
      ...marks,
    });
    course.things.push(...things);
    course.technologies += new Set(things.map(({ name }) => name).filter(Boolean)).size;
    course.length = to;
  });

  course.length += FINISH_STRAIGHT;
  return course;
}
