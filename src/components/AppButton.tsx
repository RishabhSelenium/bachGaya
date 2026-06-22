import { Image, ImageSourcePropType, Pressable, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, radii, shadow } from '../theme/tokens';

type Variant = 'gold' | 'green' | 'blue' | 'red' | 'dark' | 'pink' | 'paper';

type AppButtonProps = {
  label: string;
  subtitle?: string;
  icon?: ImageSourcePropType;
  variant?: Variant;
  size?: 'md' | 'compact';
  disabled?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
};

const variantColors: Record<Variant, string> = {
  gold: colors.primaryGold,
  green: colors.successGreen,
  blue: colors.blue,
  red: colors.dangerRed,
  dark: colors.backgroundCard,
  pink: colors.hotPink,
  paper: colors.cream,
};

export function AppButton({
  label,
  subtitle,
  icon,
  disabled,
  size = 'md',
  variant = 'gold',
  onPress,
  style,
}: AppButtonProps) {
  const darkText = variant === 'gold' || variant === 'paper';

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        size === 'compact' && styles.compactButton,
        {
          backgroundColor: variantColors[variant],
          opacity: disabled ? 0.58 : 1,
          transform: [{ translateY: pressed && !disabled ? 3 : 0 }, { scale: pressed && !disabled ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      {icon ? <Image source={icon} style={[styles.icon, size === 'compact' && styles.compactIcon]} /> : null}
      <Text style={[styles.label, size === 'compact' && styles.compactLabel, darkText && styles.darkLabel]}>{label}</Text>
      {subtitle ? <Text style={[styles.subtitle, size === 'compact' && styles.compactSubtitle, darkText && styles.darkSubtitle]}>{subtitle}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 64,
    borderRadius: radii.button,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: 3,
    borderColor: colors.ink,
    ...shadow.button,
  },
  compactButton: {
    minHeight: 48,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  icon: {
    width: 30,
    height: 30,
    marginBottom: 2,
  },
  compactIcon: {
    width: 22,
    height: 22,
    marginBottom: 0,
  },
  label: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.32)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 0,
  },
  compactLabel: {
    fontSize: 14,
    textShadowOffset: { width: 0, height: 1 },
  },
  subtitle: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 2,
  },
  compactSubtitle: {
    fontSize: 10,
    marginTop: 1,
  },
  darkLabel: {
    color: colors.textDark,
  },
  darkSubtitle: {
    color: '#4A3610',
  },
});
