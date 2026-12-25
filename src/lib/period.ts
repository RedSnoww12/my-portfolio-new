import type { Engagement } from "@/data/resume";
import type { Locale, Translations } from "@/i18n/translations";

type Dates = Pick<Engagement, "start" | "end">;

const months: Record<Locale, Intl.DateTimeFormat> = {
  fr: new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric", timeZone: "UTC" }),
  en: new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }),
};

const isYear = (date: string) => date.length === 4;

const formatDate = (date: string, locale: Locale) =>
  isYear(date) ? date : months[locale].format(new Date(`${date}-01`));

export function formatPeriod({ start, end }: Dates, locale: Locale, t: Translations) {
  if (!end) return t.period.since(formatDate(start, locale));
  if (start === end) return formatDate(start, locale);
  return t.period.range(formatDate(start, locale), formatDate(end, locale));
}

export const startYear = ({ start }: Dates) => start.slice(0, 4);

/** Counted from year 0. A bare year stands for its January. */
function toMonths(date: string) {
  const [year, month = 1] = date.split("-").map(Number);
  return year * 12 + month - 1;
}

export function formatTenure({ start, end }: Dates, t: Translations) {
  if (!end) return t.period.now;
  return t.period.years(Math.round((toMonths(end) - toMonths(start)) / 12));
}

/** Full years covered by the periods. Months they share count once, and a bare end year counts whole. */
export function countYears(periods: Dates[], today: string) {
  const covered = new Set(
    periods.flatMap(({ start, end = today }) => {
      const from = toMonths(start);
      const to = toMonths(end) + (isYear(end) ? 12 : 0);
      return Array.from({ length: to - from }, (_, index) => from + index);
    }),
  );
  return Math.floor(covered.size / 12);
}
