import { ImageSourcePropType } from 'react-native';

export type CharacterId =
  | 'player'
  | 'boss'
  | 'mom'
  | 'aunty'
  | 'girlfriend'
  | 'hr'
  | 'landlord';

export type CharacterExpression =
  | 'neutral'
  | 'happy'
  | 'worried'
  | 'angry'
  | 'suspicious'
  | 'confused'
  | 'relieved'
  | 'scared'
  | 'shocked'
  | 'smug'
  | 'disappointed'
  | 'emotional';

type CharacterAssetSet = {
  name: string;
  expressions: Partial<Record<CharacterExpression, ImageSourcePropType>> & {
    neutral: ImageSourcePropType;
  };
};

export const characterAssets: Record<CharacterId, CharacterAssetSet> = {
  player: {
    name: 'Player',
    expressions: {
      neutral: require('../../assets/characters/player.png'),
    },
  },
  boss: {
    name: 'Boss',
    expressions: {
      neutral: require('../../assets/characters/boss.png'),
    },
  },
  mom: {
    name: 'Mom',
    expressions: {
      neutral: require('../../assets/characters/mom.png'),
    },
  },
  aunty: {
    name: 'Aunty',
    expressions: {
      neutral: require('../../assets/characters/aunty.png'),
    },
  },
  girlfriend: {
    name: 'Girlfriend',
    expressions: {
      neutral: require('../../assets/characters/girlfriend.png'),
    },
  },
  hr: {
    name: 'HR',
    expressions: {
      neutral: require('../../assets/characters/hr.png'),
    },
  },
  landlord: {
    name: 'Landlord',
    expressions: {
      neutral: require('../../assets/characters/landlord.png'),
    },
  },
};

export function getCharacterName(characterId: CharacterId) {
  return characterAssets[characterId]?.name ?? characterAssets.player.name;
}

export function getCharacterExpressionAsset(
  characterId: CharacterId,
  expression: CharacterExpression = 'neutral',
) {
  const assets = characterAssets[characterId]?.expressions ?? characterAssets.player.expressions;

  return assets[expression] ?? assets.neutral;
}
