import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors, Typography, Spacing, Radius } from "../utils/theme";

interface Props {
  displaySchedule: string;
  isActiveToday: boolean;
  isActiveNow: boolean;
  isSuspended?: boolean;
}

export function ScheduleCard({
  displaySchedule,
  isActiveToday,
  isActiveNow,
  isSuspended = false,
}: Props) {
  const { dotColor, label } = getStatus(isActiveNow, isActiveToday, isSuspended);

  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Text style={styles.scheduleText}>{displaySchedule}</Text>
        <View style={[styles.statusDot, { backgroundColor: dotColor }]} />
      </View>
      <Text style={[styles.statusLabel, { color: dotColor }]}>{label}</Text>
    </View>
  );
}

function getStatus(
  isActiveNow: boolean,
  isActiveToday: boolean,
  isSuspended: boolean
): { dotColor: string; label: string } {
  if (isSuspended) {
    return { dotColor: Colors.riskLow, label: "Suspended today" };
  }
  if (isActiveNow) {
    return { dotColor: Colors.riskHigh, label: "Active now" };
  }
  if (isActiveToday) {
    return { dotColor: Colors.riskMedium, label: "Active today" };
  }
  return { dotColor: Colors.textMuted, label: "Not today" };
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    gap: 3,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  scheduleText: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    fontWeight: "500",
    flex: 1,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
  },
  statusLabel: {
    fontSize: Typography.sm,
    fontWeight: "600",
  },
});
