import { StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing } from '../../theme';

type TimerBarProps = {
  current: number;
  total: number;
  label?: string;
  compact?: boolean;
};

export function TimerBar({ compact, current, label = 'Time Left', total }: TimerBarProps) {
  const progress = total > 0 ? Math.max(0, Math.min(100, (current / total) * 100)) : 0;
  const timeLabel = Number.isInteger(current) ? `${current}s` : `${current.toFixed(1)}s`;
  const fill = current <= 3 ? colors.dangerRed : progress <= 45 ? colors.warning : colors.successGreen;
  const isDanger = current <= 3;
  const isWarning = !isDanger && progress <= 45;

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
          {timeLabel}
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
    color: colors.warning,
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
