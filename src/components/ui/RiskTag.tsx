import { StyleSheet, Text, View } from 'react-native';

import { colors, radii } from '../../theme';

export type RiskLevel = 'safe' | 'risky' | 'veryRisky';

type RiskTagProps = {
  level: RiskLevel;
  label?: string;
};

const riskCopy: Record<RiskLevel, string> = {
  safe: 'Safe',
  risky: 'Risky',
  veryRisky: 'Very Risky',
};

const riskColor: Record<RiskLevel, string> = {
  safe: colors.successGreen,
  risky: colors.warning,
  veryRisky: colors.dangerRed,
};

export function RiskTag({ label, level }: RiskTagProps) {
  return (
    <View style={[styles.tag, { backgroundColor: riskColor[level] }]}>
      <Text style={styles.text}>{label ?? riskCopy[level]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: {
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.ink,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  text: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
});
