import { CleaningSchedule, DayOfWeek } from "../types";
import { getDayOfWeek, isTimeInWindow, getTimeString } from "../utils/dateUtils";
import { formatDays, formatTime } from "../utils/formatUtils";

export interface ScheduleStatus {
  isActiveToday: boolean;
  isActiveNow: boolean;
  isSuspended: boolean;
  schedule: CleaningSchedule | null;
  /** Human-readable schedule string, e.g. "Mon & Thu • 9:00 AM–10:30 AM" */
  displaySchedule: string;
  /** Next cleaning day name, e.g. "Thursday" */
  nextDay: DayOfWeek | null;
}

/** Returns "YYYY-MM-DD" for a given Date in local time */
function toDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getScheduleStatus(
  segmentId: string,
  schedules: CleaningSchedule[],
  now: Date,
  suspensions: string[] = []
): ScheduleStatus {
  const segmentSchedules = schedules.filter(
    (s) => s.streetSegmentId === segmentId
  );

  if (segmentSchedules.length === 0) {
    return {
      isActiveToday: false,
      isActiveNow: false,
      isSuspended: false,
      schedule: null,
      displaySchedule: "No schedule found",
      nextDay: null,
    };
  }

  // Check if ASP is suspended today
  const todayStr = toDateString(now);
  const isSuspended = suspensions.includes(todayStr);

  const today = getDayOfWeek(now);
  const currentTime = getTimeString(now);

  const todaySchedule = segmentSchedules.find((s) =>
    s.daysOfWeek.includes(today)
  );

  // Suspension overrides active status — schedule still shows but isn't enforced
  const isActiveToday = !isSuspended && !!todaySchedule;
  const isActiveNow =
    isActiveToday
      ? isTimeInWindow(currentTime, todaySchedule!.startTime, todaySchedule!.endTime)
      : false;

  const schedule = todaySchedule ?? segmentSchedules[0];
  const displaySchedule = `${formatDays(schedule.daysOfWeek)} • ${formatTime(
    schedule.startTime
  )}–${formatTime(schedule.endTime)}`;

  const nextDay = isSuspended
    ? findNextCleaningDay(schedule.daysOfWeek, today)
    : findNextCleaningDay(schedule.daysOfWeek, today);

  return {
    isActiveToday,
    isActiveNow,
    isSuspended,
    schedule: todaySchedule ?? null,
    displaySchedule,
    nextDay,
  };
}

function findNextCleaningDay(
  days: DayOfWeek[],
  today: DayOfWeek
): DayOfWeek | null {
  const order: DayOfWeek[] = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday",
  ];
  const todayIdx = order.indexOf(today);
  for (let i = 1; i <= 7; i++) {
    const candidate = order[(todayIdx + i) % 7];
    if (days.includes(candidate)) return candidate;
  }
  return null;
}
