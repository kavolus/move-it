import React from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
} from "react-native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SavedStreetCard } from "../components/SavedStreetCard";
import { useAppContext } from "../context/AppContext";
import {
  streetSegments,
  cleaningSchedules,
  historicalRisk,
  aspSuspensions,
} from "../data/mockData";
import { Colors, Typography, Spacing, Radius } from "../utils/theme";
import { SavedStackParamList } from "../navigation/types";

type Props = {
  navigation: NativeStackNavigationProp<SavedStackParamList, "SavedStreets">;
};

export function SavedStreetsScreen({ navigation }: Props) {
  const { savedStreets, liveReports, unsaveStreet } = useAppContext();
  const now = new Date();

  const savedWithSegments = savedStreets
    .map((saved) => ({
      saved,
      segment: streetSegments.find((s) => s.id === saved.streetSegmentId),
    }))
    .filter(
      (
        item
      ): item is typeof item & {
        segment: NonNullable<typeof item.segment>;
      } => item.segment !== undefined
    );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg} />
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Saved</Text>
        </View>

        <FlatList
          data={savedWithSegments}
          keyExtractor={(item) => item.saved.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No saved streets</Text>
              <Text style={styles.emptySubtitle}>
                Tap the heart on any street to save it here.
              </Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.row}>
              <View style={styles.cardWrapper}>
                <SavedStreetCard
                  segment={item.segment}
                  schedules={cleaningSchedules}
                  historicalRisks={historicalRisk}
                  liveReports={liveReports}
                  suspensions={aspSuspensions}
                  now={now}
                  onPress={() =>
                    navigation.navigate("StreetDetail", {
                      segmentId: item.segment.id,
                    })
                  }
                />
              </View>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => unsaveStreet(item.segment.id)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Text style={styles.removeIcon}>✕</Text>
              </TouchableOpacity>
            </View>
          )}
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
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  list: {
    paddingBottom: 32,
    gap: Spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  cardWrapper: {
    flex: 1,
  },
  removeBtn: {
    padding: 6,
  },
  removeIcon: {
    fontSize: 13,
    color: Colors.textMuted,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 64,
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  emptyTitle: {
    fontSize: Typography.lg,
    fontWeight: "600",
    color: Colors.textPrimary,
  },
  emptySubtitle: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    textAlign: "center",
    lineHeight: 22,
  },
});
