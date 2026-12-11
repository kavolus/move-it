import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { RiskCard } from "../components/RiskCard";
import { ScheduleCard } from "../components/ScheduleCard";
import { useAppContext } from "../context/AppContext";
import {
  streetSegments,
  cleaningSchedules,
  historicalRisk,
  aspSuspensions,
} from "../data/mockData";
import { computePrediction } from "../services/riskEngine";
import { getScheduleStatus } from "../services/scheduleService";
import { formatRelativeTime, formatReportType, formatTime } from "../utils/formatUtils";
import { Colors, Typography, Spacing, Radius } from "../utils/theme";
import { HomeStackParamList } from "../navigation/types";

type Props = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "StreetDetail">;
  route: RouteProp<HomeStackParamList, "StreetDetail">;
};

const REPORT_ICONS: Record<string, string> = {
  ticketing_seen: "🚨",
  no_ticketing_seen: "✅",
  sweeper_passed: "🚛",
  cars_still_parked: "🚗",
  street_looks_clear: "👀",
};

export function StreetDetailScreen({ navigation, route }: Props) {
  const { segmentId } = route.params;
  const { liveReports, saveStreet, unsaveStreet, isSaved } = useAppContext();
  const now = new Date();

  const segment = streetSegments.find((s) => s.id === segmentId);
  if (!segment) return null;

  const prediction = computePrediction(
    segmentId,
    cleaningSchedules,
    historicalRisk,
    liveReports,
    now,
    aspSuspensions
  );

  const status = getScheduleStatus(
    segmentId,
    cleaningSchedules,
    now,
    aspSuspensions
  );

  const segmentReports = useMemo(
    () =>
      liveReports
        .filter((r) => r.streetSegmentId === segmentId)
        .sort(
          (a, b) =>
            new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime()
        )
        .slice(0, 8),
    [liveReports, segmentId]
  );

  const saved = isSaved(segmentId);

  const nextSchedule =
    !prediction.isActiveToday && !prediction.isSuspended && status.nextDay
      ? cleaningSchedules.find(
          (s) =>
            s.streetSegmentId === segmentId &&
            s.daysOfWeek.includes(status.nextDay!)
        ) ?? null
      : null;

  function handleSaveToggle() {
    if (saved) {
      unsaveStreet(segmentId);
    } else {
      saveStreet({
        id: `saved_${Date.now()}`,
        streetSegmentId: segmentId,
        createdAt: now.toISOString(),
      });
    }
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Block identity */}
        <View style={styles.blockHeader}>
          <View style={styles.blockHeaderRow}>
            <Text style={styles.borough}>{segment.borough.toUpperCase()}</Text>
            <TouchableOpacity
              onPress={handleSaveToggle}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={[styles.saveIcon, saved && styles.saveIconActive]}>
                {saved ? "♥" : "♡"}
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.blockName}>{segment.displayName}</Text>
        </View>

        {/* Suspension banner */}
        {prediction.isSuspended && (
          <View style={styles.suspensionBanner}>
            <Text style={styles.suspensionText}>
              ASP suspended today — no street cleaning enforcement
            </Text>
          </View>
        )}

        {/* Risk verdict — core of the screen */}
        <RiskCard prediction={prediction} />

        {/* Schedule */}
        <ScheduleCard
          displaySchedule={status.displaySchedule}
          isActiveToday={status.isActiveToday}
          isActiveNow={status.isActiveNow}
          isSuspended={status.isSuspended}
        />

        {/* Forward-looking context for inactive days */}
        {nextSchedule && status.nextDay && (
          <Text style={styles.nextCleaning}>
            No ASP today{"  ·  "}Next: {status.nextDay}{"  ·  "}{formatTime(nextSchedule.startTime)}–{formatTime(nextSchedule.endTime)}
          </Text>
        )}

        {/* Report CTA */}
        <TouchableOpacity
          style={styles.reportBtn}
          onPress={() => navigation.navigate("Report", { segmentId })}
          activeOpacity={0.85}
        >
          <Text style={styles.reportBtnText}>Report what you see</Text>
        </TouchableOpacity>

        {/* Live reports */}
        {segmentReports.length > 0 && (
          <View style={styles.reportsSection}>
            <Text style={styles.sectionLabel}>Live reports</Text>
            <View style={styles.reportsList}>
              {segmentReports.map((report, index) => (
                <View
                  key={report.id}
                  style={[
                    styles.reportRow,
                    index === segmentReports.length - 1 && styles.reportRowLast,
                  ]}
                >
                  <Text style={styles.reportIcon}>
                    {REPORT_ICONS[report.reportType] ?? "📍"}
                  </Text>
                  <View style={styles.reportBody}>
                    <Text style={styles.reportType}>
                      {formatReportType(report.reportType)}
                    </Text>
                    {report.note ? (
                      <Text style={styles.reportNote}>{report.note}</Text>
                    ) : null}
                  </View>
                  <Text style={styles.reportTime}>
                    {formatRelativeTime(report.reportedAt, now)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          Risk estimate only. Always verify posted signs.{"\n"}
          Move It does not guarantee parking legality.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: 48,
    gap: 12,
  },

  // Block header
  blockHeader: {
    gap: 4,
    paddingTop: 4,
  },
  blockHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  borough: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    fontWeight: "700",
    letterSpacing: 1,
  },
  saveIcon: {
    fontSize: 22,
    color: Colors.textMuted,
    lineHeight: 26,
  },
  saveIconActive: {
    color: Colors.textPrimary,
  },
  blockName: {
    fontSize: Typography.xl,
    fontWeight: "700",
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 30,
  },

  // Suspension banner
  suspensionBanner: {
    backgroundColor: "#0D1F13",
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: "#1A3B22",
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
  },
  suspensionText: {
    fontSize: Typography.sm,
    color: Colors.riskLow,
    fontWeight: "600",
  },

  // Next cleaning info
  nextCleaning: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    fontWeight: "500",
    textAlign: "center",
    paddingVertical: 2,
  },

  // Report button
  reportBtn: {
    backgroundColor: Colors.textPrimary,
    borderRadius: Radius.md,
    paddingVertical: 15,
    alignItems: "center",
  },
  reportBtnText: {
    fontSize: Typography.base,
    fontWeight: "700",
    color: Colors.bg,
    letterSpacing: 0.1,
  },

  // Live reports
  reportsSection: {
    gap: Spacing.sm,
  },
  sectionLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
  },
  reportsList: {
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: "hidden",
  },
  reportRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.separator,
    gap: 10,
  },
  reportRowLast: {
    borderBottomWidth: 0,
  },
  reportIcon: {
    fontSize: 15,
    marginTop: 1,
    width: 20,
    textAlign: "center",
  },
  reportBody: {
    flex: 1,
    gap: 2,
  },
  reportType: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    fontWeight: "500",
  },
  reportNote: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  reportTime: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    marginTop: 2,
  },

  // Disclaimer
  disclaimer: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    textAlign: "center",
    lineHeight: 17,
    paddingTop: 4,
  },
});
