import { Image, ImageSourcePropType, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

import { colors, radii, shadow } from '../../theme';

export type ArcadeButtonVariant = 'primary' | 'danger' | 'success' | 'secondary' | 'ghost' | 'dark' | 'paper';
type ArcadeButtonSize = 'md' | 'lg';

type ArcadeButtonProps = {
  title: string;
  subtitle?: string;
  icon?: ImageSourcePropType;
  variant?: ArcadeButtonVariant;
  size?: ArcadeButtonSize;
  disabled?: boolean;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

const variantColors: Record<ArcadeButtonVariant, string> = {
  primary: colors.primaryGold,
  danger: colors.dangerRed,
  success: colors.successGreen,
  secondary: colors.hotPink,
  ghost: colors.cream,
  dark: colors.backgroundCard,
  paper: colors.cream,
};

export function ArcadeButton({
  disabled,
  icon,
  onPress,
  size = 'md',
  style,
  subtitle,
  title,
  variant = 'primary',
}: ArcadeButtonProps) {
  const darkText = variant === 'primary' || variant === 'ghost' || variant === 'paper';

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        size === 'lg' && styles.large,
        {
          backgroundColor: variantColors[variant],
          opacity: disabled ? 0.58 : 1,
          transform: [{ translateY: pressed ? 3 : 0 }, { scale: pressed ? 0.98 : 1 }],
        },
        style,
      ]}
    >
      {icon ? <Image source={icon} style={styles.icon} /> : null}
      <Text style={[styles.title, darkText && styles.darkTitle]}>{title}</Text>
      {subtitle ? <Text style={[styles.subtitle, darkText && styles.darkSubtitle]}>{subtitle}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 64,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.button,
    borderWidth: 3,
    borderColor: colors.ink,
    paddingHorizontal: 18,
    paddingVertical: 12,
    ...shadow.button,
  },
  large: {
    minHeight: 74,
  },
  icon: {
    width: 30,
    height: 30,
    marginBottom: 2,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0,0,0,0.32)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 0,
  },
  darkTitle: {
    color: colors.textDark,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.86)',
    fontSize: 11,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: 2,
  },
  darkSubtitle: {
    color: '#4A3610',
  },
});
