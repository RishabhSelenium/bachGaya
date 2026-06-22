import { Image, ImageStyle, StyleProp } from 'react-native';

import {
  CharacterExpression,
  CharacterId,
  getCharacterExpressionAsset,
  getCharacterName,
} from '../theme/characterAssets';

type CharacterAvatarProps = {
  characterId: CharacterId;
  expression?: CharacterExpression;
  style?: StyleProp<ImageStyle>;
};

export function CharacterAvatar({
  characterId,
  expression = 'neutral',
  style,
}: CharacterAvatarProps) {
  return (
    <Image
      accessibilityIgnoresInvertColors
      accessibilityLabel={`${getCharacterName(characterId)} avatar`}
      source={getCharacterExpressionAsset(characterId, expression)}
      style={style}
    />
  );
}
