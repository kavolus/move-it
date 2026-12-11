import React, { useState, useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SearchBar } from "../components/SearchBar";
import { useAppContext } from "../context/AppContext";
import {
  streetSegments,
  cleaningSchedules,
  historicalRisk,
  aspSuspensions,
} from "../data/mockData";
import { computePrediction } from "../services/riskEngine";
import { getScheduleStatus } from "../services/scheduleService";
import { Colors, Typography, Spacing, Radius, getRiskColor } from "../utils/theme";
import { formatRiskPercent, formatDays, formatTime } from "../utils/formatUtils";
import { HomeStackParamList } from "../navigation/types";

type Props = {
  navigation: NativeStackNavigationProp<HomeStackParamList, "Home">;
};

export function HomeScreen({ navigation }: Props) {
  const [query, setQuery] = useState("");
  const { liveReports } = useAppContext();
  const now = new Date();

  const filtered = useMemo(() => {
    if (!query.trim()) return streetSegments;
    const q = query.toLowerCase();
    return streetSegments.filter(
      (s) =>
        s.displayName.toLowerCase().includes(q) ||
        s.streetName.toLowerCase().includes(q) ||
        s.fromStreet.toLowerCase().includes(q) ||
        s.toStreet.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appName}>Move It</Text>
          <Text style={styles.subtitle}>Move it... or chance it.</Text>
        </View>

        {/* Search */}
        <SearchBar
          value={query}
          onChangeText={setQuery}
          onClear={() => setQuery("")}
        />

        {/* Street list */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          ListHeaderComponent={
            <Text style={styles.sectionLabel}>
              {query.trim()
                ? `${filtered.length} result${filtered.length !== 1 ? "s" : ""}`
                : "Streets"}
            </Text>
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>No streets match that search.</Text>
          }
          renderItem={({ item }) => {
            const prediction = computePrediction(
              item.id,
              cleaningSchedules,
              historicalRisk,
              liveReports,
              now,
              aspSuspensions
            );
            const status = getScheduleStatus(
              item.id,
              cleaningSchedules,
              now,
              aspSuspensions
            );
            const riskColor = getRiskColor(prediction.riskScore);
            const scheduleText = status.schedule
              ? `${formatDays(status.schedule.daysOfWeek)} • ${formatTime(
                  status.schedule.startTime
                )}–${formatTime(status.schedule.endTime)}`
              : "No schedule";

            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => navigation.navigate("StreetDetail", { segmentId: item.id })}
                activeOpacity={0.7}
              >
                <View style={styles.cardLeft}>
                  <Text style={styles.cardName} numberOfLines={2}>
                    {item.displayName}
                  </Text>
                  <Text style={styles.cardSchedule}>{scheduleText}</Text>
                </View>
                <View style={styles.cardRight}>
                  {prediction.isSuspended ? (
                    <Text style={styles.cardSuspended}>Suspended</Text>
                  ) : prediction.isActiveToday ? (
                    <>
                      <Text style={[styles.cardRisk, { color: riskColor }]}>
                        {formatRiskPercent(prediction.riskScore)}
                      </Text>
                      <Text style={[styles.cardRec, { color: riskColor }]}>
                        {prediction.recommendation}
                      </Text>
                    </>
                  ) : (
                    <Text style={styles.cardNotToday}>Not today</Text>
                  )}
                </View>
              </TouchableOpacity>
            );
          }}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    gap: 12,
  },
  header: {
    paddingTop: Spacing.md,
    gap: 2,
  },
  appName: {
    fontSize: 30,
    fontWeight: "800",
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  sectionLabel: {
    fontSize: Typography.xs,
    color: Colors.textMuted,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: Spacing.sm,
  },
  list: {
    paddingBottom: 32,
    gap: Spacing.sm,
  },
  emptyText: {
    fontSize: Typography.base,
    color: Colors.textMuted,
    textAlign: "center",
    marginTop: Spacing.xl,
  },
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
  cardLeft: {
    flex: 1,
    gap: 3,
    paddingRight: Spacing.md,
  },
  cardName: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    fontWeight: "500",
    lineHeight: 20,
  },
  cardSchedule: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  cardRight: {
    alignItems: "flex-end",
    gap: 2,
    minWidth: 68,
  },
  cardRisk: {
    fontSize: Typography.lg,
    fontWeight: "700",
    lineHeight: 24,
  },
  cardRec: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.3,
  },
  cardNotToday: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
  },
  cardSuspended: {
    fontSize: Typography.sm,
    color: Colors.riskLow,
    fontWeight: "600",
  },
});
