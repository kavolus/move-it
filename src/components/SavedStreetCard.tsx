import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { StreetSegment, CleaningSchedule, HistoricalRisk, LiveReport } from "../types";
import { Colors, Typography, Spacing, Radius, getRiskColor } from "../utils/theme";
import { computePrediction } from "../services/riskEngine";
import { getScheduleStatus } from "../services/scheduleService";
import { formatRiskPercent, formatDays, formatTime } from "../utils/formatUtils";

interface Props {
  segment: StreetSegment;
  schedules: CleaningSchedule[];
  historicalRisks: HistoricalRisk[];
  liveReports: LiveReport[];
  suspensions?: string[];
  now: Date;
  onPress: () => void;
}

export function SavedStreetCard({
  segment,
  schedules,
  historicalRisks,
  liveReports,
  suspensions = [],
  now,
  onPress,
}: Props) {
  const prediction = computePrediction(
    segment.id,
    schedules,
    historicalRisks,
    liveReports,
    now,
    suspensions
  );
  const status = getScheduleStatus(segment.id, schedules, now, suspensions);
  const riskColor = getRiskColor(prediction.riskScore);

  const scheduleText = status.schedule
    ? `${formatDays(status.schedule.daysOfWeek)} • ${formatTime(
        status.schedule.startTime
      )}–${formatTime(status.schedule.endTime)}`
    : "No schedule";

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.left}>
        <Text style={styles.name} numberOfLines={1}>
          {segment.displayName}
        </Text>
        <Text style={styles.schedule}>{scheduleText}</Text>
      </View>
      <View style={styles.right}>
        {prediction.isSuspended ? (
          <Text style={styles.suspended}>Suspended</Text>
        ) : prediction.isActiveToday ? (
          <>
            <Text style={[styles.risk, { color: riskColor }]}>
              {formatRiskPercent(prediction.riskScore)}
            </Text>
            <Text style={[styles.rec, { color: riskColor }]}>
              {prediction.recommendation}
            </Text>
          </>
        ) : (
          <Text style={styles.notToday}>Not today</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: 13,
  },
  left: {
    flex: 1,
    gap: 3,
    paddingRight: Spacing.md,
  },
  name: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    fontWeight: "500",
  },
  schedule: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  right: {
    alignItems: "flex-end",
    gap: 2,
  },
  risk: {
    fontSize: Typography.lg,
    fontWeight: "700",
    lineHeight: 24,
  },
  rec: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  notToday: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  suspended: {
    fontSize: Typography.sm,
    color: Colors.riskLow,
    fontWeight: "600",
  },
});
