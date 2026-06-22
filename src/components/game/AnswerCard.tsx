import { Animated, Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { RiskLevel, RiskTag } from '../ui/RiskTag';
import { CardType } from '../../game/types';
import { colors, radii, shadow, spacing } from '../../theme';

type AnswerCardProps = {
  title: string;
  type: CardType;
  riskLevel: RiskLevel;
  selected?: boolean;
  compact?: boolean;
  disabled?: boolean;
  testID?: string;
  animatedStyle?: Animated.WithAnimatedValue<ViewStyle>;
  onPress?: () => void;
};

export function AnswerCard({
  animatedStyle,
  compact,
  disabled,
  onPress,
  riskLevel,
  selected,
  testID,
  title,
  type,
}: AnswerCardProps) {
  const showRisk = riskLevel !== 'safe';
  const typeStyle = cardTypeStyles[type];

  return (
    <Pressable
      accessibilityLabel={`Answer ${title}`}
      accessibilityRole="button"
      disabled={disabled}
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        compact && styles.compactCard,
        typeStyle.card,
        selected && styles.selected,
        disabled && styles.disabled,
        { transform: [{ scale: pressed ? 0.98 : 1 }] },
      ]}
    >
      <Animated.View style={[styles.content, compact && styles.compactContent, selected && animatedStyle]}>
        <View style={[styles.typePill, compact && styles.compactTypePill, typeStyle.pill]}>
          <Text style={[styles.typeText, compact && styles.compactTypeText]}>{type}</Text>
        </View>
        <Text style={[styles.title, compact && styles.compactTitle]} numberOfLines={compact ? 2 : undefined}>{title}</Text>
        {showRisk ? <RiskTag level={riskLevel} /> : null}
      </Animated.View>
    </Pressable>
  );
}

const cardTypeStyles: Record<CardType, { card: ViewStyle; pill: ViewStyle }> = {
  cause: {
    card: {
      borderLeftColor: colors.primaryOrange,
      borderLeftWidth: 8,
    },
    pill: {
      backgroundColor: colors.primaryOrange,
    },
  },
  emotion: {
    card: {
      borderLeftColor: colors.hotPink,
      borderLeftWidth: 8,
    },
    pill: {
      backgroundColor: colors.hotPink,
    },
  },
  proof: {
    card: {
      borderLeftColor: colors.comicPurple,
      borderLeftWidth: 8,
    },
    pill: {
      backgroundColor: colors.comicPurple,
    },
  },
};

const styles = StyleSheet.create({
  card: {
    minHeight: 64,
    backgroundColor: colors.cream,
    borderRadius: radii.button,
    borderWidth: 3,
    borderColor: colors.ink,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
    ...shadow.button,
  },
  compactCard: {
    minHeight: 48,
    borderWidth: 2,
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    marginBottom: 6,
  },
  selected: {
    borderColor: colors.successGreen,
    backgroundColor: '#FFF2A8',
    shadowColor: colors.successGreen,
    shadowOpacity: 0.45,
  },
  disabled: {
    opacity: 0.72,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  compactContent: {
    gap: 6,
  },
  typePill: {
    minWidth: 68,
    borderRadius: radii.pill,
    backgroundColor: colors.comicPurple,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
  },
  compactTypePill: {
    minWidth: 54,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  typeText: {
    color: colors.text,
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  compactTypeText: {
    fontSize: 8,
  },
  title: {
    flex: 1,
    color: colors.textDark,
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '900',
  },
  compactTitle: {
    fontSize: 14,
    lineHeight: 17,
  },
});
