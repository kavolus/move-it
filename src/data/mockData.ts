import {
  CleaningSchedule,
  HistoricalRisk,
  LiveReport,
  SavedStreet,
  StreetSegment,
} from "../types";

// Seed data drawn from real NYC datasets (see /data in the repo root):
//   - Block faces, cleaning days, and windows: DOT parking signs
//     (data/street_sweeping_schedules.csv)
//   - Risk numbers: data/block_face_enforcement_rates.csv, Jul 2025 - May 2026
//     sampleSize   = effective (non-suspended) cleaning windows observed
//     ticketsCount = street-cleaning tickets matched to this exact block face
//     baselineRiskScore = rate_percentile / 100 — how this block's enforcement
//     intensity ranks against all 2,987 Williamsburg/Greenpoint block faces.

export const streetSegments: StreetSegment[] = [
  {
    id: "seg_frost_woodpoint_humboldt",
    borough: "Brooklyn",
    streetName: "Frost St",
    fromStreet: "Woodpoint Rd",
    toStreet: "Humboldt St",
    displayName: "Frost St between Woodpoint Rd and Humboldt St",
  },
  {
    id: "seg_ainslie_union_lorimer",
    borough: "Brooklyn",
    streetName: "Ainslie St",
    fromStreet: "Union Ave",
    toStreet: "Lorimer St",
    displayName: "Ainslie St between Union Ave and Lorimer St",
  },
  {
    id: "seg_devoe_lorimer_union",
    borough: "Brooklyn",
    streetName: "Devoe St",
    fromStreet: "Lorimer St",
    toStreet: "Union Ave",
    displayName: "Devoe St between Lorimer St and Union Ave",
  },
  {
    id: "seg_driggs_s9_division",
    borough: "Brooklyn",
    streetName: "Driggs Ave",
    fromStreet: "S 9th St",
    toStreet: "Division Ave",
    displayName: "Driggs Ave between S 9th St and Division Ave",
  },
  {
    id: "seg_india_franklin_manhattan",
    borough: "Brooklyn",
    streetName: "India St",
    fromStreet: "Franklin St",
    toStreet: "Manhattan Ave",
    displayName: "India St between Franklin St and Manhattan Ave",
  },
  {
    id: "seg_java_manhattan_franklin",
    borough: "Brooklyn",
    streetName: "Java St",
    fromStreet: "Manhattan Ave",
    toStreet: "Franklin St",
    displayName: "Java St between Manhattan Ave and Franklin St",
  },
  {
    id: "seg_bedford_division_s9",
    borough: "Brooklyn",
    streetName: "Bedford Ave",
    fromStreet: "Division Ave",
    toStreet: "S 9th St",
    displayName: "Bedford Ave between Division Ave and S 9th St",
  },
  {
    id: "seg_bedford_division_s10",
    borough: "Brooklyn",
    streetName: "Bedford Ave",
    fromStreet: "Division Ave",
    toStreet: "S 10th St",
    displayName: "Bedford Ave between Division Ave and S 10th St",
  },
  {
    id: "seg_nassau_apollo_hausman",
    borough: "Brooklyn",
    streetName: "Nassau Ave",
    fromStreet: "Apollo St",
    toStreet: "Hausman St",
    displayName: "Nassau Ave between Apollo St and Hausman St",
  },
  {
    id: "seg_mcguinness_clay_dupont",
    borough: "Brooklyn",
    streetName: "McGuinness Blvd",
    fromStreet: "Clay St",
    toStreet: "Dupont St",
    displayName: "McGuinness Blvd between Clay St and Dupont St",
  },
];

export const cleaningSchedules: CleaningSchedule[] = [
  {
    id: "sched_frost",
    streetSegmentId: "seg_frost_woodpoint_humboldt",
    daysOfWeek: ["Tuesday"],
    startTime: "11:30",
    endTime: "13:00",
    ruleType: "ASP",
  },
  {
    id: "sched_ainslie",
    streetSegmentId: "seg_ainslie_union_lorimer",
    daysOfWeek: ["Wednesday"],
    startTime: "08:30",
    endTime: "10:00",
    ruleType: "ASP",
  },
  {
    id: "sched_devoe",
    streetSegmentId: "seg_devoe_lorimer_union",
    daysOfWeek: ["Wednesday"],
    startTime: "08:30",
    endTime: "10:00",
    ruleType: "ASP",
  },
  {
    id: "sched_driggs",
    streetSegmentId: "seg_driggs_s9_division",
    daysOfWeek: ["Tuesday", "Friday"],
    startTime: "11:30",
    endTime: "13:00",
    ruleType: "ASP",
  },
  {
    id: "sched_india",
    streetSegmentId: "seg_india_franklin_manhattan",
    daysOfWeek: ["Monday", "Thursday"],
    startTime: "08:30",
    endTime: "10:00",
    ruleType: "ASP",
  },
  {
    id: "sched_java",
    streetSegmentId: "seg_java_manhattan_franklin",
    daysOfWeek: ["Tuesday", "Friday"],
    startTime: "08:30",
    endTime: "10:00",
    ruleType: "ASP",
  },
  {
    id: "sched_bedford_s9",
    streetSegmentId: "seg_bedford_division_s9",
    daysOfWeek: ["Tuesday", "Friday"],
    startTime: "11:30",
    endTime: "13:00",
    ruleType: "ASP",
  },
  {
    id: "sched_bedford_s10",
    streetSegmentId: "seg_bedford_division_s10",
    daysOfWeek: ["Monday", "Thursday"],
    startTime: "11:30",
    endTime: "13:00",
    ruleType: "ASP",
  },
  {
    id: "sched_nassau",
    streetSegmentId: "seg_nassau_apollo_hausman",
    daysOfWeek: ["Monday", "Thursday"],
    startTime: "08:00",
    endTime: "09:30",
    ruleType: "ASP",
  },
  {
    id: "sched_mcguinness",
    streetSegmentId: "seg_mcguinness_clay_dupont",
    daysOfWeek: ["Monday", "Thursday"],
    startTime: "11:30",
    endTime: "13:00",
    ruleType: "ASP",
  },
];

export const historicalRisk: HistoricalRisk[] = [
  // Frost St — 69 tickets in 35 windows (~2 per cleaning): 97th percentile
  {
    id: "hist_frost_tue",
    streetSegmentId: "seg_frost_woodpoint_humboldt",
    dayOfWeek: "Tuesday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 35,
    ticketsCount: 69,
    baselineRiskScore: 0.97,
  },
  // Ainslie St — 184 tickets in 36 windows (~5 per cleaning): hottest block
  {
    id: "hist_ainslie_wed",
    streetSegmentId: "seg_ainslie_union_lorimer",
    dayOfWeek: "Wednesday",
    timeWindowStart: "08:30",
    timeWindowEnd: "10:00",
    sampleSize: 36,
    ticketsCount: 184,
    baselineRiskScore: 1.0,
  },
  // Devoe St — 174 tickets in 36 windows
  {
    id: "hist_devoe_wed",
    streetSegmentId: "seg_devoe_lorimer_union",
    dayOfWeek: "Wednesday",
    timeWindowStart: "08:30",
    timeWindowEnd: "10:00",
    sampleSize: 36,
    ticketsCount: 174,
    baselineRiskScore: 1.0,
  },
  // Driggs Ave — 53 tickets in 71 windows
  {
    id: "hist_driggs_tue",
    streetSegmentId: "seg_driggs_s9_division",
    dayOfWeek: "Tuesday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 71,
    ticketsCount: 53,
    baselineRiskScore: 0.84,
  },
  {
    id: "hist_driggs_fri",
    streetSegmentId: "seg_driggs_s9_division",
    dayOfWeek: "Friday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 71,
    ticketsCount: 53,
    baselineRiskScore: 0.84,
  },
  // India St — 353 tickets in 69 windows (~5 per cleaning): hottest block
  {
    id: "hist_india_mon",
    streetSegmentId: "seg_india_franklin_manhattan",
    dayOfWeek: "Monday",
    timeWindowStart: "08:30",
    timeWindowEnd: "10:00",
    sampleSize: 69,
    ticketsCount: 353,
    baselineRiskScore: 1.0,
  },
  {
    id: "hist_india_thu",
    streetSegmentId: "seg_india_franklin_manhattan",
    dayOfWeek: "Thursday",
    timeWindowStart: "08:30",
    timeWindowEnd: "10:00",
    sampleSize: 69,
    ticketsCount: 353,
    baselineRiskScore: 1.0,
  },
  // Java St — 219 tickets in 71 windows
  {
    id: "hist_java_tue",
    streetSegmentId: "seg_java_manhattan_franklin",
    dayOfWeek: "Tuesday",
    timeWindowStart: "08:30",
    timeWindowEnd: "10:00",
    sampleSize: 71,
    ticketsCount: 219,
    baselineRiskScore: 0.99,
  },
  {
    id: "hist_java_fri",
    streetSegmentId: "seg_java_manhattan_franklin",
    dayOfWeek: "Friday",
    timeWindowStart: "08:30",
    timeWindowEnd: "10:00",
    sampleSize: 71,
    ticketsCount: 219,
    baselineRiskScore: 0.99,
  },
  // Bedford Ave (Division-S 9th) — zero tickets all year: genuinely quiet
  {
    id: "hist_bedford_s9_tue",
    streetSegmentId: "seg_bedford_division_s9",
    dayOfWeek: "Tuesday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 71,
    ticketsCount: 0,
    baselineRiskScore: 0.42,
  },
  {
    id: "hist_bedford_s9_fri",
    streetSegmentId: "seg_bedford_division_s9",
    dayOfWeek: "Friday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 71,
    ticketsCount: 0,
    baselineRiskScore: 0.42,
  },
  // Bedford Ave (Division-S 10th) — 1 ticket all year
  {
    id: "hist_bedford_s10_mon",
    streetSegmentId: "seg_bedford_division_s10",
    dayOfWeek: "Monday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 69,
    ticketsCount: 1,
    baselineRiskScore: 0.43,
  },
  {
    id: "hist_bedford_s10_thu",
    streetSegmentId: "seg_bedford_division_s10",
    dayOfWeek: "Thursday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 69,
    ticketsCount: 1,
    baselineRiskScore: 0.43,
  },
  // Nassau Ave — 61 tickets in 69 windows
  {
    id: "hist_nassau_mon",
    streetSegmentId: "seg_nassau_apollo_hausman",
    dayOfWeek: "Monday",
    timeWindowStart: "08:00",
    timeWindowEnd: "09:30",
    sampleSize: 69,
    ticketsCount: 61,
    baselineRiskScore: 0.87,
  },
  {
    id: "hist_nassau_thu",
    streetSegmentId: "seg_nassau_apollo_hausman",
    dayOfWeek: "Thursday",
    timeWindowStart: "08:00",
    timeWindowEnd: "09:30",
    sampleSize: 69,
    ticketsCount: 61,
    baselineRiskScore: 0.87,
  },
  // McGuinness Blvd — 86 tickets in 69 windows
  {
    id: "hist_mcguinness_mon",
    streetSegmentId: "seg_mcguinness_clay_dupont",
    dayOfWeek: "Monday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 69,
    ticketsCount: 86,
    baselineRiskScore: 0.93,
  },
  {
    id: "hist_mcguinness_thu",
    streetSegmentId: "seg_mcguinness_clay_dupont",
    dayOfWeek: "Thursday",
    timeWindowStart: "11:30",
    timeWindowEnd: "13:00",
    sampleSize: 69,
    ticketsCount: 86,
    baselineRiskScore: 0.93,
  },
];

/** Returns an ISO timestamp N minutes before the current device time. */
function minsAgo(minutes: number): string {
  return new Date(Date.now() - minutes * 60 * 1000).toISOString();
}

// reportedAt offsets are chosen to fall within each report type's adjustment window:
//   ticketing_seen     → 45-min window  (use 38 min, 22 min)
//   sweeper_passed     → 30-min window  (use 12 min)
//   no_ticketing_seen  → 30-min window  (use 20 min, 15 min)
//   cars_still_parked  → 30-min window  (use 25 min)
//   street_looks_clear → 30-min window  (use  8 min)
export const liveReports: LiveReport[] = [
  {
    id: "rep_india_1",
    streetSegmentId: "seg_india_franklin_manhattan",
    reportType: "ticketing_seen",
    reportedAt: minsAgo(38),
  },
  {
    id: "rep_india_2",
    streetSegmentId: "seg_india_franklin_manhattan",
    reportType: "ticketing_seen",
    reportedAt: minsAgo(22),
  },
  {
    id: "rep_frost_1",
    streetSegmentId: "seg_frost_woodpoint_humboldt",
    reportType: "cars_still_parked",
    reportedAt: minsAgo(25),
  },
  {
    id: "rep_ainslie_1",
    streetSegmentId: "seg_ainslie_union_lorimer",
    reportType: "sweeper_passed",
    reportedAt: minsAgo(12),
  },
  {
    id: "rep_java_1",
    streetSegmentId: "seg_java_manhattan_franklin",
    reportType: "no_ticketing_seen",
    reportedAt: minsAgo(20),
    note: "Cars still sitting on the block.",
  },
  {
    id: "rep_mcguinness_1",
    streetSegmentId: "seg_mcguinness_clay_dupont",
    reportType: "ticketing_seen",
    reportedAt: minsAgo(31),
  },
  {
    id: "rep_driggs_1",
    streetSegmentId: "seg_driggs_s9_division",
    reportType: "street_looks_clear",
    reportedAt: minsAgo(8),
  },
  {
    id: "rep_bedford_1",
    streetSegmentId: "seg_bedford_division_s9",
    reportType: "no_ticketing_seen",
    reportedAt: minsAgo(15),
  },
];

/**
 * Dates when NYC suspends alternate side parking rules (YYYY-MM-DD).
 * Source: official NYC DOT ASP Suspension Calendar 2026
 * (nyc.gov/html/dot/downloads/pdf/asp-calendar-2026.pdf).
 * ASP is not enforced on these days regardless of posted signs.
 * To test the suspension UI, temporarily add today's date here.
 */
export const aspSuspensions: string[] = [
  "2026-07-03", // Independence Day (observed)
  "2026-07-04", // Independence Day
  "2026-07-23", // Tisha B'Av
  "2026-08-15", // Feast of the Assumption
  "2026-09-07", // Labor Day
  "2026-09-12", // Rosh Hashanah
  "2026-09-13", // Rosh Hashanah
  "2026-09-21", // Yom Kippur
  "2026-09-26", // Succoth
  "2026-09-27", // Succoth
  "2026-10-03", // Shemini Atzereth
  "2026-10-04", // Simchas Torah
  "2026-10-12", // Columbus Day
  "2026-11-01", // All Saints' Day
  "2026-11-03", // Election Day
  "2026-11-08", // Diwali
  "2026-11-11", // Veterans Day
  "2026-11-26", // Thanksgiving Day
  "2026-12-08", // Immaculate Conception
  "2026-12-25", // Christmas Day
  "2027-01-01", // New Year's Day
];

export const savedStreets: SavedStreet[] = [
  {
    id: "saved_1",
    streetSegmentId: "seg_india_franklin_manhattan",
    createdAt: "2026-07-01T08:00:00-04:00",
  },
  {
    id: "saved_2",
    streetSegmentId: "seg_frost_woodpoint_humboldt",
    createdAt: "2026-07-01T08:01:00-04:00",
  },
  {
    id: "saved_3",
    streetSegmentId: "seg_bedford_division_s9",
    createdAt: "2026-07-01T08:02:00-04:00",
  },
];
