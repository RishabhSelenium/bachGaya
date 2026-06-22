import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../../theme';

type SuspicionMeterProps = {
  value: number;
  max?: number;
  label?: string;
  compact?: boolean;
};

export function SuspicionMeter({ compact, label = 'Suspicion Meter', max = 100, value }: SuspicionMeterProps) {
  const progress = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const fill = value >= 75 ? colors.dangerRed : value >= 45 ? colors.primaryOrange : colors.primaryGold;
  const isDanger = value >= 75;
  const isWarning = !isDanger && value >= 45;

  return (
    <View style={[styles.block, compact && styles.compactBlock]}>
      <View style={styles.header}>
        <Text style={[styles.label, compact && styles.compactText]}>{label}</Text>
        <Text
          style={[
            styles.value,
            compact && styles.compactText,
            isWarning && styles.warningValue,
            isDanger && styles.dangerValue,
          ]}
        >
          {value}/{max}
        </Text>
      </View>
      <View style={[styles.track, compact && styles.compactTrack]}>
        <View style={[styles.fill, { width: `${progress}%`, backgroundColor: fill }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    gap: spacing.sm,
  },
  compactBlock: {
    flex: 1,
    gap: 5,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  value: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  warningValue: {
    color: colors.primaryOrange,
  },
  dangerValue: {
    color: colors.dangerRed,
  },
  compactText: {
    fontSize: 12,
  },
  track: {
    height: 22,
    borderRadius: radii.pill,
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.ink,
    overflow: 'hidden',
  },
  compactTrack: {
    height: 14,
    borderWidth: 2,
  },
  fill: {
    height: '100%',
    borderRadius: radii.pill,
  },
});
