import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { ConfidenceLevel } from "../types";
import { Colors, Typography, Radius } from "../utils/theme";

const BADGE_COLORS: Record<ConfidenceLevel, string> = {
  High: "#22C55E22",
  Medium: "#EAB30822",
  Low: "#88888822",
};

const TEXT_COLORS: Record<ConfidenceLevel, string> = {
  High: "#22C55E",
  Medium: "#EAB308",
  Low: "#AAAAAA",
};

interface Props {
  level: ConfidenceLevel;
}

export function ConfidenceBadge({ level }: Props) {
  return (
    <View style={[styles.badge, { backgroundColor: BADGE_COLORS[level] }]}>
      <Text style={[styles.text, { color: TEXT_COLORS[level] }]}>
        {level} confidence
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.sm,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: Typography.xs,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
});
