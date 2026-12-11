export const Colors = {
  bg: "#0A0A0A",
  card: "#181818",
  cardBorder: "#272727",
  textPrimary: "#FFFFFF",
  textSecondary: "#888888",
  textMuted: "#555555",
  inputBg: "#1C1C1C",
  inputBorder: "#303030",
  separator: "#222222",
  tabBar: "#111111",
  tabBarBorder: "#222222",

  // Risk colors
  riskLow: "#22C55E",     // green  ≤ 0.29
  riskMedium: "#EAB308",  // yellow 0.30–0.59
  riskHigh: "#EF4444",    // red    ≥ 0.60

  // Accents
  accent: "#FFFFFF",
  accentMuted: "#AAAAAA",
};

export function getRiskColor(score: number): string {
  if (score >= 0.6) return Colors.riskHigh;
  if (score >= 0.3) return Colors.riskMedium;
  return Colors.riskLow;
}

export const Typography = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 26,
  xxl: 34,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
};
