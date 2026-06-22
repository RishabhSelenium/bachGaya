import { ReactNode } from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { colors, radii, shadow, spacing } from '../../theme';

type ComicPanelVariant = 'default' | 'dark' | 'danger' | 'success' | 'warning';

type ComicPanelProps = {
  children: ReactNode;
  variant?: ComicPanelVariant;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
};

const variantStyles: Record<ComicPanelVariant, ViewStyle> = {
  default: {
    backgroundColor: colors.cream,
  },
  dark: {
    backgroundColor: 'rgba(8,17,31,0.94)',
  },
  danger: {
    backgroundColor: colors.dangerRed,
  },
  success: {
    backgroundColor: colors.successGreen,
  },
  warning: {
    backgroundColor: colors.primaryGold,
  },
};

export function ComicPanel({
  children,
  padded = true,
  style,
  variant = 'default',
}: ComicPanelProps) {
  return (
    <View style={[styles.panel, variantStyles[variant], padded && styles.padded, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderRadius: radii.panel,
    borderWidth: 4,
    borderColor: colors.ink,
    ...shadow.card,
  },
  padded: {
    padding: spacing.md,
  },
});
