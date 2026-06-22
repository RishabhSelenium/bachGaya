import { Image, ImageStyle, StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import {
  CharacterExpression,
  CharacterId,
  getCharacterExpressionAsset,
  getCharacterName,
} from '../../theme/characterAssets';
import { colors, radii } from '../../theme';

type CharacterAvatarProps = {
  characterId: CharacterId;
  expression?: CharacterExpression;
  size?: number;
  showLabel?: boolean;
  labelPosition?: 'top' | 'bottom';
  style?: StyleProp<ImageStyle>;
  containerStyle?: StyleProp<ViewStyle>;
};

export function CharacterAvatar({
  characterId,
  containerStyle,
  expression = 'neutral',
  labelPosition = 'bottom',
  showLabel = false,
  size,
  style,
}: CharacterAvatarProps) {
  const name = getCharacterName(characterId);
  const image = (
    <Image
      accessibilityIgnoresInvertColors
      accessibilityLabel={`${name} avatar`}
      source={getCharacterExpressionAsset(characterId, expression)}
      style={[size ? { width: size, height: size } : null, style]}
    />
  );

  if (!showLabel) {
    return image;
  }

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {labelPosition === 'top' ? <Text style={styles.label}>{name}</Text> : null}
      {image}
      {labelPosition === 'bottom' ? <Text style={styles.label}>{name}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    gap: 6,
  },
  label: {
    color: colors.textDark,
    backgroundColor: colors.cream,
    borderRadius: radii.pill,
    borderWidth: 2,
    borderColor: colors.ink,
    paddingHorizontal: 10,
    paddingVertical: 4,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
});
