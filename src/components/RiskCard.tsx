import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Prediction } from "../types";
import { Colors, Typography, Spacing, Radius, getRiskColor } from "../utils/theme";
import { ConfidenceBadge } from "./ConfidenceBadge";
import { formatRiskPercent } from "../utils/formatUtils";

interface Props {
  prediction: Prediction;
}

export function RiskCard({ prediction }: Props) {
  // No ASP today (includes suspended) — render a muted "you're fine" state
  if (!prediction.isActiveToday) {
    return (
      <View style={styles.inactiveCard}>
        <View style={styles.inactiveRow}>
          <Text style={styles.inactiveVerdict}>Chance it</Text>
          <Text style={styles.inactivePercent}>{formatRiskPercent(prediction.riskScore)}</Text>
        </View>
        <Text style={styles.inactiveExplanation}>{prediction.explanation}</Text>
      </View>
    );
  }

  const riskColor = getRiskColor(prediction.riskScore);
  const riskPercent = Math.round(prediction.riskScore * 100);

  return (
    <View style={styles.card}>
      {/* Colored top accent bar */}
      <View style={[styles.accentBar, { backgroundColor: riskColor }]} />

      <View style={styles.body}>
        {/* Verdict row: recommendation + risk % */}
        <View style={styles.verdictRow}>
          <Text style={[styles.recommendation, { color: riskColor }]}>
            {prediction.recommendation}
          </Text>
          <Text style={[styles.riskScore, { color: riskColor }]}>
            {formatRiskPercent(prediction.riskScore)}
          </Text>
        </View>

        {/* Risk bar */}
        <View style={styles.barTrack}>
          <View
            style={[
              styles.barFill,
              { width: `${riskPercent}%`, backgroundColor: riskColor },
            ]}
          />
        </View>

        {/* Confidence badge */}
        <ConfidenceBadge level={prediction.confidence} />

        {/* Explanation */}
        <Text style={styles.explanation}>{prediction.explanation}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Active risk card
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: "hidden",
  },
  accentBar: {
    height: 4,
    width: "100%",
  },
  body: {
    padding: Spacing.md,
    gap: 10,
  },
  verdictRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  recommendation: {
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: -1.5,
    lineHeight: 44,
  },
  riskScore: {
    fontSize: Typography.xxl,
    fontWeight: "700",
    letterSpacing: -1,
    lineHeight: 44,
  },
  barTrack: {
    height: 5,
    backgroundColor: Colors.cardBorder,
    borderRadius: 3,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 3,
  },
  explanation: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
    lineHeight: 19,
  },

  // Inactive / no-ASP state
  inactiveCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: Spacing.md,
    gap: 6,
  },
  inactiveRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  inactiveVerdict: {
    fontSize: 40,
    fontWeight: "800",
    letterSpacing: -1.5,
    lineHeight: 44,
    color: Colors.textMuted,
  },
  inactivePercent: {
    fontSize: Typography.xxl,
    fontWeight: "700",
    letterSpacing: -1,
    color: Colors.textMuted,
  },
  inactiveExplanation: {
    fontSize: Typography.sm,
    color: Colors.textMuted,
    lineHeight: 19,
  },
});
