import { DayOfWeek } from "../types";

const DAY_NAMES: DayOfWeek[] = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function getDayOfWeek(date: Date): DayOfWeek {
  return DAY_NAMES[date.getDay()];
}

/** Returns "HH:MM" for a given Date */
export function getTimeString(date: Date): string {
  const h = String(date.getHours()).padStart(2, "0");
  const m = String(date.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

/** Compare two "HH:MM" strings. Returns negative if a < b. */
export function compareTime(a: string, b: string): number {
  const [ah, am] = a.split(":").map(Number);
  const [bh, bm] = b.split(":").map(Number);
  return ah * 60 + am - (bh * 60 + bm);
}

/** Returns true if timeStr is within [start, end) */
export function isTimeInWindow(
  timeStr: string,
  start: string,
  end: string
): boolean {
  return compareTime(timeStr, start) >= 0 && compareTime(timeStr, end) < 0;
}

/** Returns minutes between two ISO timestamps */
export function minutesAgo(isoString: string, now: Date): number {
  const then = new Date(isoString);
  return (now.getTime() - then.getTime()) / 60000;
}
