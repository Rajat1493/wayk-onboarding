export const colors = {
  bg: "#FFFFFF",
  bgSoft: "#F6F6F4",
  text: "#111111",
  muted: "#8E8E93",
  muted2: "#AEAEB2",
  line: "#EBEBEB",
  track: "#EDEDED",
  card: "#F3F3F5",
  black: "#111111",
  white: "#FFFFFF",
  green: "#34C759",
  greenSoft: "#E8F8EE",
  greenText: "#1F8A46",
  red: "#EF4444",
  redSoft: "#FDE8E8",
  orange: "#E85D04",
  gold: "#FFCC00",
  yellow: "#F5C518",
};

export const space = {
  screen: 22,
  sm: 8,
  md: 12,
  lg: 18,
  xl: 28,
};

export const radius = {
  card: 16,
  pill: 999,
  sheet: 40,
};

export const type = {
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800" as const,
    letterSpacing: -0.6,
    color: colors.text,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "400" as const,
    color: colors.muted,
  },
  body: {
    fontSize: 16,
    lineHeight: 23,
    color: colors.text,
  },
};
