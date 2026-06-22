import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, shadow, spacing } from '../../theme';

type ModeTileProps = {
  title: string;
  subtitle: string;
  active?: boolean;
  compact?: boolean;
  status?: string;
  onPress?: () => void;
};

export function ModeTile({ active, compact, onPress, status, subtitle, title }: ModeTileProps) {
  return (
    <Pressable
      disabled={!active}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        compact && styles.compactCard,
        active && styles.active,
        !active && styles.disabled,
        { transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      {status ? (
        <View style={[styles.ribbon, active && styles.activeRibbon]}>
          <Text style={styles.ribbonText}>{status}</Text>
        </View>
      ) : null}
      <View style={styles.copy}>
        <Text style={[styles.title, compact && styles.compactTitle, active && styles.activeText]}>{title}</Text>
        <Text style={[styles.subtitle, compact && styles.compactSubtitle, active && styles.activeSubtitle]}>{subtitle}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    minHeight: 112,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.card,
    padding: spacing.md,
    backgroundColor: colors.cream,
    borderWidth: 4,
    borderColor: colors.ink,
    overflow: 'hidden',
    ...shadow.sticker,
  },
  compactCard: {
    minHeight: 82,
    gap: spacing.sm,
    borderWidth: 3,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  active: {
    backgroundColor: colors.primaryGold,
  },
  disabled: {
    opacity: 0.72,
  },
  ribbon: {
    position: 'absolute',
    right: -30,
    top: 14,
    width: 112,
    alignItems: 'center',
    backgroundColor: colors.hotPink,
    paddingVertical: 4,
    transform: [{ rotate: '35deg' }],
  },
  activeRibbon: {
    backgroundColor: colors.successGreen,
  },
  ribbonText: {
    color: colors.text,
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.textDark,
    fontSize: 21,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  compactTitle: {
    fontSize: 18,
  },
  activeText: {
    color: '#171100',
  },
  subtitle: {
    color: '#553D12',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  compactSubtitle: {
    fontSize: 12,
    lineHeight: 16,
    marginTop: 2,
  },
  activeSubtitle: {
    color: '#3C2B05',
  },
});
