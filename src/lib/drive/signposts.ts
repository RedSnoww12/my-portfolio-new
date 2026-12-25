import { gates } from "@/data/drivingTest";
import type { Locale } from "@/i18n/translations";
import type { Course } from "@/lib/drive/course";
import type { Drive } from "@/lib/drive/drive";
import { standOn, type Frame, type Standing } from "@/lib/drive/painter";
import type { Ring } from "@/lib/drive/ring";
import { ROAD_EDGE } from "@/lib/drive/road";
import type { Signs } from "@/lib/drive/signs";
import { startYear } from "@/lib/period";

const IN_SIGHT = 620;
/** How long before an exit its sign stands. */
const EXIT_NOTICE = 26;
/** From the middle of the road to the signs beside it. */
const ASIDE = ROAD_EDGE + 4.6;

/** The signs that belong to the place rather than to the traffic: they never move. */
export function createSignposts(course: Course, ring: Ring, signs: Signs) {
  return {
    standing({ distance }: Drive, locale: Locale, today: string): Standing[] {
      const posts: Standing[] = [];
      const place = (at: number, across: number, paint: (frame: Frame) => void) => {
        if (at < distance || at > distance + IN_SIGHT) return;
        const point = ring.at(at, across);
        posts.push({ ...point, paint: () => paint(standOn(point)) });
      };

      for (const { stage, signAt, engagement, closures, exits } of course.stages) {
        const name = engagement.name[locale];
        const words = stage.words?.[locale] ?? [];
        place(signAt, 0, (frame) => signs.stage(frame, name, startYear(engagement)));
        for (const { at, word, closed } of closures) {
          place(at, 0, (frame) => signs.laneSignals(frame, words[word] ?? "", closed));
        }
        exits.forEach((exit, index) => {
          place(exit - EXIT_NOTICE, ASIDE, (frame) => signs.exit(frame, words[index] ?? ""));
        });
      }
      for (const { name, at } of gates) {
        place(at * course.length, ASIDE, (frame) => signs.gateOfParis(frame, name));
      }
      const year = String(new Date().getFullYear());
      place(course.length, 0, (frame) => signs.stage(frame, today, year));
      return posts;
    },
  };
}
