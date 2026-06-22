export const radius = {
  sm: 10,
  md: 16,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const radii = {
  panel: radius.lg,
  card: 18,
  button: radius.md,
  pill: radius.pill,
} as const;
