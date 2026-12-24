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

/** "2025-09" becomes 2025.67. */
export function toDecimalYear(date: string) {
  const [year, month = 1] = date.split("-").map(Number);
  return year + (month - 1) / 12;
}

/** Start and end as decimal years. A bare end year counts in full. */
export function toSpan({ start, end }: Dates, today: string) {
  const last = end ?? today;
  return { from: toDecimalYear(start), to: toDecimalYear(last) + (isYear(last) ? 1 : 0) };
}

export function formatTenure({ start, end }: Dates, t: Translations) {
  if (!end) return t.period.now;
  return t.period.years(Math.round(toDecimalYear(end) - toDecimalYear(start)));
}
