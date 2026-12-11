export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export type ReportType =
  | "ticketing_seen"
  | "no_ticketing_seen"
  | "sweeper_passed"
  | "cars_still_parked"
  | "street_looks_clear";

export type ConfidenceLevel = "Low" | "Medium" | "High";

export type Recommendation = "Move it" | "Up to you" | "Chance it";

export interface StreetSegment {
  id: string;
  borough: string;
  streetName: string;
  fromStreet: string;
  toStreet: string;
  sideOfStreet?: string;
  displayName: string;
}

export interface CleaningSchedule {
  id: string;
  streetSegmentId: string;
  daysOfWeek: DayOfWeek[];
  startTime: string; // "HH:MM" 24h
  endTime: string;   // "HH:MM" 24h
  ruleType: "ASP";
}

export interface HistoricalRisk {
  id: string;
  streetSegmentId: string;
  dayOfWeek: DayOfWeek;
  timeWindowStart: string;
  timeWindowEnd: string;
  sampleSize: number;
  ticketsCount: number;
  baselineRiskScore: number;
}

export interface LiveReport {
  id: string;
  streetSegmentId: string;
  reportType: ReportType;
  reportedAt: string; // ISO 8601
  note?: string;
}

export interface SavedStreet {
  id: string;
  streetSegmentId: string;
  createdAt: string;
}

export interface Prediction {
  streetSegmentId: string;
  date: string;
  riskScore: number;
  confidence: ConfidenceLevel;
  recommendation: Recommendation;
  explanation: string;
  historicalComponent: number;
  liveComponent: number;
  isActiveToday: boolean;
  isSuspended: boolean;
}
