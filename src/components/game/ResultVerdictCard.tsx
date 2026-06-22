import { StyleSheet, Text, View } from 'react-native';

import { ComicPanel } from '../ui/ComicPanel';
import { colors, spacing } from '../../theme';

type ResultStat = {
  label: string;
  value: string;
  positive?: boolean;
};

type ResultVerdictCardProps = {
  compact?: boolean;
  stats: ResultStat[];
  totalScore: string;
};

export function ResultVerdictCard({ compact, stats, totalScore }: ResultVerdictCardProps) {
  return (
    <ComicPanel variant="dark" style={[styles.panel, compact && styles.compactPanel]}>
      {stats.map((stat) => (
        <View key={stat.label} style={[styles.statRow, compact && styles.compactStatRow]}>
          <Text style={[styles.statLabel, compact && styles.compactStatLabel]}>{stat.label}</Text>
          <Text style={[styles.statValue, compact && styles.compactStatValue, stat.positive ? styles.positive : styles.negative]}>
            {stat.value}
          </Text>
        </View>
      ))}
      <View style={[styles.totalRow, compact && styles.compactTotalRow]}>
        <Text style={[styles.totalLabel, compact && styles.compactTotalLabel]}>Total Score</Text>
        <Text style={[styles.totalValue, compact && styles.compactTotalValue]}>{totalScore}</Text>
      </View>
    </ComicPanel>
  );
}

const styles = StyleSheet.create({
  panel: {
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  compactPanel: {
    gap: 6,
    marginBottom: spacing.sm,
  },
  statRow: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.18)',
    paddingHorizontal: 16,
  },
  compactStatRow: {
    minHeight: 38,
    paddingHorizontal: 12,
  },
  statLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  compactStatLabel: {
    fontSize: 13,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  compactStatValue: {
    fontSize: 17,
  },
  positive: {
    color: colors.limeGreen,
  },
  negative: {
    color: '#FF8F78',
  },
  totalRow: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    marginTop: spacing.sm,
  },
  compactTotalRow: {
    minHeight: 42,
    marginTop: 2,
    paddingHorizontal: 12,
  },
  totalLabel: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  compactTotalLabel: {
    fontSize: 14,
  },
  totalValue: {
    color: colors.primaryGold,
    fontSize: 32,
    fontWeight: '900',
  },
  compactTotalValue: {
    fontSize: 26,
  },
});
