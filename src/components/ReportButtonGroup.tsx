import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { ReportType } from "../types";
import { Colors, Typography, Spacing, Radius } from "../utils/theme";
import { formatReportType } from "../utils/formatUtils";

const REPORT_TYPES: ReportType[] = [
  "ticketing_seen",
  "no_ticketing_seen",
  "sweeper_passed",
  "cars_still_parked",
  "street_looks_clear",
];

const REPORT_ICONS: Record<ReportType, string> = {
  ticketing_seen: "🚨",
  no_ticketing_seen: "✅",
  sweeper_passed: "🚛",
  cars_still_parked: "🚗",
  street_looks_clear: "👀",
};

interface Props {
  selected: ReportType | null;
  onSelect: (type: ReportType) => void;
}

export function ReportButtonGroup({ selected, onSelect }: Props) {
  return (
    <View style={styles.grid}>
      {REPORT_TYPES.map((type) => {
        const isSelected = selected === type;
        return (
          <TouchableOpacity
            key={type}
            style={[styles.button, isSelected && styles.buttonSelected]}
            onPress={() => onSelect(type)}
            activeOpacity={0.7}
          >
            <Text style={styles.icon}>{REPORT_ICONS[type]}</Text>
            <Text style={[styles.label, isSelected && styles.labelSelected]}>
              {formatReportType(type)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    gap: Spacing.sm,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: 14,
    paddingHorizontal: Spacing.md,
  },
  buttonSelected: {
    borderColor: Colors.textPrimary,
    backgroundColor: "#FFFFFF12",
  },
  icon: {
    fontSize: 18,
  },
  label: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    fontWeight: "500",
  },
  labelSelected: {
    color: Colors.textPrimary,
  },
});
