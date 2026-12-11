import { DayOfWeek, ReportType } from "../types";

/** "09:00" → "9:00 AM", "13:30" → "1:30 PM" */
export function formatTime(time24: string): string {
  const [hourStr, minuteStr] = time24.split(":");
  const hour = parseInt(hourStr, 10);
  const minute = minuteStr;
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12}:${minute} ${period}`;
}

/** ["Monday", "Thursday"] → "Mon & Thu" */
export function formatDays(days: DayOfWeek[]): string {
  const abbrev: Record<DayOfWeek, string> = {
    Monday: "Mon",
    Tuesday: "Tue",
    Wednesday: "Wed",
    Thursday: "Thu",
    Friday: "Fri",
    Saturday: "Sat",
    Sunday: "Sun",
  };
  return days.map((d) => abbrev[d]).join(" & ");
}

/** ISO string → "9:08 AM" */
export function formatReportTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

/** ISO string → relative label like "12 min ago" or "just now" */
export function formatRelativeTime(isoString: string, now: Date): string {
  const then = new Date(isoString);
  const diffMs = now.getTime() - then.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "just now";
  if (diffMin === 1) return "1 min ago";
  if (diffMin < 60) return `${diffMin} min ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr === 1) return "1 hr ago";
  return `${diffHr} hrs ago`;
}

export function formatReportType(type: ReportType): string {
  const labels: Record<ReportType, string> = {
    ticketing_seen: "Ticketing seen",
    no_ticketing_seen: "No ticketing seen",
    sweeper_passed: "Sweeper passed",
    cars_still_parked: "Cars still parked",
    street_looks_clear: "Street looks clear",
  };
  return labels[type];
}

/** 0.66 → "66%" */
export function formatRiskPercent(score: number): string {
  return `${Math.round(score * 100)}%`;
}
