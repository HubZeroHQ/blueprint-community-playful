/**
 * Date formatting for Commonry.
 *
 * Content stores plain ISO strings without a zone offset, because every date
 * in this blueprint is a wall-clock time in Marrowfield. Passing those through
 * `new Date()` would interpret them in the *reader's* timezone, so a visitor
 * in another zone would see markup that disagrees with what the server sent.
 *
 * These helpers parse the string arithmetically instead, which produces the
 * same output on the server and on the client's first render, everywhere.
 *
 * Editorial conventions (US English, held across the whole blueprint):
 *   dates  - `Sep 5, 2026`
 *   times  - `9:30 AM`
 */

const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export interface DateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

export function parseDateParts(iso: string): DateParts {
  const [datePart, timePart = "00:00"] = iso.split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);

  return { year, month, day, hour, minute };
}

/** Days since the Unix epoch - a stable ordinal for comparing calendar dates. */
export function toDayNumber(iso: string): number {
  const { year, month, day } = parseDateParts(iso);

  return Math.floor(Date.UTC(year, month - 1, day) / 86_400_000);
}

/** Sortable minute-resolution ordinal, for ordering events within a day. */
export function toMinuteNumber(iso: string): number {
  const { hour, minute } = parseDateParts(iso);

  return toDayNumber(iso) * 1440 + hour * 60 + minute;
}

/** `Sep 5, 2026` */
export function formatDate(iso: string): string {
  const { year, month, day } = parseDateParts(iso);

  return `${MONTHS_SHORT[month - 1]} ${day}, ${year}`;
}

/** `September 5, 2026` */
export function formatDateLong(iso: string): string {
  const { year, month, day } = parseDateParts(iso);

  return `${MONTHS_LONG[month - 1]} ${day}, ${year}`;
}

/** `Saturday, September 5, 2026` */
export function formatDateWithWeekday(iso: string): string {
  return `${formatWeekday(iso)}, ${formatDateLong(iso)}`;
}

export function formatWeekday(iso: string): string {
  const { year, month, day } = parseDateParts(iso);

  return WEEKDAYS[new Date(Date.UTC(year, month - 1, day)).getUTCDay()];
}

/** `9:30 AM` */
export function formatTime(iso: string): string {
  const { hour, minute } = parseDateParts(iso);
  const meridiem = hour < 12 ? "AM" : "PM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;

  return `${displayHour}:${String(minute).padStart(2, "0")} ${meridiem}`;
}

/** `9:30 AM - 12:00 PM` */
export function formatTimeRange(startIso: string, endIso: string): string {
  return `${formatTime(startIso)} - ${formatTime(endIso)}`;
}

/** `Sep` / `5` - for the calendar chip on event cards. */
export function formatDateChip(iso: string): { month: string; day: number } {
  const { month, day } = parseDateParts(iso);

  return { month: MONTHS_SHORT[month - 1], day };
}

/**
 * Human-readable distance between two dates, measured against the directory
 * snapshot rather than the current clock so it never drifts or disagrees
 * between the server render and the client's first paint.
 */
export function formatRelative(iso: string, referenceIso: string): string {
  const days = toDayNumber(referenceIso) - toDayNumber(iso);

  if (days <= 0) return "today";
  if (days === 1) return "yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 14) return "last week";
  if (days < 60) return `${Math.round(days / 7)} weeks ago`;
  if (days < 365) return `${Math.round(days / 30)} months ago`;

  const years = Math.round(days / 365);

  return years === 1 ? "a year ago" : `${years} years ago`;
}

/** `in 3 weeks` / `tomorrow`, for upcoming events. */
export function formatUpcoming(iso: string, referenceIso: string): string {
  const days = toDayNumber(iso) - toDayNumber(referenceIso);

  if (days <= 0) return "today";
  if (days === 1) return "tomorrow";
  if (days < 7) return `in ${days} days`;
  if (days < 14) return "next week";
  if (days < 60) return `in ${Math.round(days / 7)} weeks`;

  return `in ${Math.round(days / 30)} months`;
}

/** `2026-09-05T09:30:00` → ISO 8601 with Marrowfield's offset, for structured data. */
export function toSchemaDateTime(iso: string): string {
  return `${iso}-05:00`;
}
