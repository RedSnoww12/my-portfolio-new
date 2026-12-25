/**
 * Checks that the game can be won outright: every sign, every point, the insurance, and no crash.
 * Run it with "npm run check:road" after changing a road, or the technologies of a job.
 */
import { registerHooks } from "node:module";

// Lets Node read the TypeScript of the project through its "@/" names.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (!specifier.startsWith("@/")) return nextResolve(specifier, context);
    const { href } = new URL(`../src/${specifier.slice(2)}.ts`, import.meta.url);
    return { url: href, format: "module-typescript", shortCircuit: true };
  },
});

const { buildCourse } = await import("@/lib/drive/course");
const { FULL_CONDUCT, advance, createDrive, steer } = await import("@/lib/drive/drive");

/** Metres between two decisions of the driver: half a row. */
const STEP = 12;
const FRAME = 1 / 60;

const copy = (drive) => ({
  ...drive,
  collected: new Map(drive.collected),
  struck: new Map(drive.struck),
  retakes: new Map(drive.retakes),
  crashes: [...drive.crashes],
});

/** Two drives in the same state have the same future: only the better one is worth continuing. */
const stateOf = ({ lane, across, drift, gates, insured, releasedAt }) =>
  [lane, Math.round(across * 5), Math.round(drift), gates, insured, releasedAt !== null].join();

const scoreOf = ({ collected, conduct, crashes, gates }) =>
  collected.size * 100 + (conduct - crashes.length) * 30 + (gates ?? -1);

/** Tries every way round, and keeps the best. */
function findBestDrive(course) {
  let drives = [createDrive(course)];
  for (let goal = STEP; drives.some(({ finishedAt }) => finishedAt === null); goal += STEP) {
    const best = new Map();
    for (const drive of drives) {
      for (const side of [0, -1, 1]) {
        const next = copy(drive);
        if (side) steer(next, side);
        while (next.distance < goal && next.finishedAt === null) advance(next, FRAME);
        const known = best.get(stateOf(next));
        if (!known || scoreOf(next) > scoreOf(known)) best.set(stateOf(next), next);
      }
    }
    drives = [...best.values()];
  }
  return drives.sort((a, b) => scoreOf(b) - scoreOf(a))[0];
}

const course = buildCourse();
const best = findBestDrive(course);
const { collected, conduct, crashes, gates, finishedAt } = best;
const isPerfect =
  collected.size === course.technologies && conduct === FULL_CONDUCT && gates && !crashes.length;

console.log(
  `Best drive: ${collected.size}/${course.technologies} signs, ${conduct}/${FULL_CONDUCT} points, ` +
    `${gates ? "insured" : "not insured"}, ${crashes.length} crashes, in ${Math.round(finishedAt)} seconds.`,
);
for (const thing of course.things) {
  if (thing.kind !== "technology" || collected.has(thing)) continue;
  console.log(`Out of reach: ${thing.name}, in the stage "${course.stages[thing.stage].stage.id}".`);
}
if (best.releasedAt === null) console.log("Out of reach: the release.");
if (!isPerfect) {
  console.log("Nobody can win this outright. Leave more empty rows around the obstacles.");
  process.exitCode = 1;
}
