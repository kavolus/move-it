import {
  CleaningSchedule,
  ConfidenceLevel,
  HistoricalRisk,
  LiveReport,
  Prediction,
  Recommendation,
} from "../types";
import { getDayOfWeek, minutesAgo } from "../utils/dateUtils";
import { getScheduleStatus } from "./scheduleService";

// Adjustment weights for live reports (applied if within window)
const ADJUSTMENTS: Record<string, { windowMin: number; delta: number }> = {
  ticketing_seen:     { windowMin: 45, delta: +0.25 },
  sweeper_passed:     { windowMin: 30, delta: +0.10 },
  no_ticketing_seen:  { windowMin: 30, delta: -0.10 },
  cars_still_parked:  { windowMin: 30, delta: -0.07 },
  street_looks_clear: { windowMin: 30, delta: -0.05 },
};

export function computePrediction(
  segmentId: string,
  schedules: CleaningSchedule[],
  historicalRisks: HistoricalRisk[],
  liveReports: LiveReport[],
  now: Date,
  suspensions: string[] = []
): Prediction {
  const status = getScheduleStatus(segmentId, schedules, now, suspensions);

  // ASP suspended today — no enforcement regardless of schedule
  if (status.isSuspended) {
    return {
      streetSegmentId: segmentId,
      date: now.toISOString(),
      riskScore: 0.01,
      confidence: "High",
      recommendation: "Chance it",
      explanation: "ASP is suspended today. No street cleaning enforcement.",
      historicalComponent: 0,
      liveComponent: 0,
      isActiveToday: false,
      isSuspended: true,
    };
  }

  // ASP not scheduled today
  if (!status.isActiveToday) {
    return {
      streetSegmentId: segmentId,
      date: now.toISOString(),
      riskScore: 0.01,
      confidence: "High",
      recommendation: "Chance it",
      explanation: "No ASP scheduled today. Low risk of ticketing.",
      historicalComponent: 0,
      liveComponent: 0,
      isActiveToday: false,
      isSuspended: false,
    };
  }

  const today = getDayOfWeek(now);

  // Find historical baseline for this segment/day
  const hist = historicalRisks.find(
    (h) => h.streetSegmentId === segmentId && h.dayOfWeek === today
  );

  const baseline = hist ? hist.baselineRiskScore : 0.5;
  const sampleSize = hist ? hist.sampleSize : 0;

  // Apply adjustments from recent reports
  const segmentReports = liveReports.filter(
    (r) => r.streetSegmentId === segmentId
  );

  let liveAdjustment = 0;
  let recentReportCount = 0;

  for (const report of segmentReports) {
    const adj = ADJUSTMENTS[report.reportType];
    if (!adj) continue;
    const age = minutesAgo(report.reportedAt, now);
    if (age >= 0 && age <= adj.windowMin) {
      liveAdjustment += adj.delta;
      recentReportCount++;
    }
  }

  const rawScore = baseline + liveAdjustment;
  const riskScore = Math.min(0.99, Math.max(0.01, rawScore));

  const confidence = computeConfidence(sampleSize, recentReportCount);
  const recommendation = computeRecommendation(riskScore);
  const explanation = buildExplanation(baseline, liveAdjustment, recentReportCount);

  return {
    streetSegmentId: segmentId,
    date: now.toISOString(),
    riskScore,
    confidence,
    recommendation,
    explanation,
    historicalComponent: baseline,
    liveComponent: liveAdjustment,
    isActiveToday: true,
    isSuspended: false,
  };
}

function computeConfidence(
  sampleSize: number,
  recentReportCount: number
): ConfidenceLevel {
  if (sampleSize >= 40 && recentReportCount >= 2) return "High";
  if (sampleSize >= 20 || recentReportCount >= 1) return "Medium";
  return "Low";
}

function computeRecommendation(riskScore: number): Recommendation {
  if (riskScore >= 0.6) return "Move it";
  if (riskScore >= 0.3) return "Up to you";
  return "Chance it";
}

function buildExplanation(
  baseline: number,
  liveAdjustment: number,
  recentReportCount: number
): string {
  const basePercent = Math.round(baseline * 100);
  if (recentReportCount === 0) {
    return `Based on historical data: ${basePercent}% of cars on this block get ticketed on this day.`;
  }
  const direction = liveAdjustment > 0 ? "raised" : "lowered";
  const adjPercent = Math.abs(Math.round(liveAdjustment * 100));
  return `Historical baseline: ${basePercent}%. ${recentReportCount} live ${
    recentReportCount === 1 ? "report" : "reports"
  } ${direction} the estimate by ${adjPercent}%.`;
}
