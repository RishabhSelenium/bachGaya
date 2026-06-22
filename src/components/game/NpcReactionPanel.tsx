import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { CharacterAvatar } from './CharacterAvatar';
import { SpeechBubble } from '../ui/SpeechBubble';
import { CharacterExpression, CharacterId } from '../../theme/characterAssets';
import { colors, radii, shadow, spacing } from '../../theme';

type NpcReactionPanelProps = {
  characterId: CharacterId;
  characterName?: string;
  expression?: CharacterExpression;
  speech: string;
  stamp?: React.ReactNode;
  variant?: 'gameplay' | 'compactGameplay' | 'result';
  style?: StyleProp<ViewStyle>;
};

export function NpcReactionPanel({
  characterId,
  characterName,
  expression = 'suspicious',
  speech,
  stamp,
  style,
  variant = 'gameplay',
}: NpcReactionPanelProps) {
  const isResult = variant === 'result';
  const isCompact = variant === 'compactGameplay';

  return (
    <View style={[styles.panel, isCompact && styles.compactPanel, isResult && styles.resultPanel, style]}>
      {characterName ? <Text style={[styles.nameBadge, isCompact && styles.compactNameBadge]}>{characterName}</Text> : null}
      {stamp && !isCompact ? <View style={styles.stampSlot}>{stamp}</View> : null}
      <View style={[styles.speechSlot, isCompact && styles.compactSpeechSlot, isResult && styles.resultSpeechSlot]}>
        <SpeechBubble text={speech} style={isCompact ? styles.compactBubble : isResult ? styles.resultBubble : undefined} />
      </View>
      <CharacterAvatar
        characterId={characterId}
        expression={expression}
        style={[styles.avatar, isCompact && styles.compactAvatar, isResult && styles.resultAvatar]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    minHeight: 318,
    borderRadius: radii.panel,
    backgroundColor: 'rgba(255,244,219,0.18)',
    borderWidth: 4,
    borderColor: colors.ink,
    overflow: 'hidden',
    marginBottom: spacing.md,
    ...shadow.sticker,
  },
  compactPanel: {
    minHeight: 168,
    marginBottom: spacing.sm,
    borderWidth: 3,
  },
  resultPanel: {
    minHeight: 248,
    backgroundColor: 'rgba(255,244,219,0.2)',
  },
  nameBadge: {
    position: 'absolute',
    right: 14,
    top: 14,
    zIndex: 4,
    color: colors.text,
    backgroundColor: colors.ink,
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 5,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  compactNameBadge: {
    right: 10,
    top: 10,
    fontSize: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  stampSlot: {
    position: 'absolute',
    left: 14,
    top: 12,
    zIndex: 4,
  },
  speechSlot: {
    position: 'absolute',
    left: 22,
    top: 62,
    zIndex: 2,
  },
  compactSpeechSlot: {
    left: 12,
    top: 42,
    maxWidth: 210,
  },
  resultSpeechSlot: {
    left: undefined,
    right: 18,
    top: 56,
  },
  compactBubble: {
    width: 204,
    minHeight: 74,
    borderWidth: 2,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  resultBubble: {
    width: 134,
    minHeight: 92,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    position: 'absolute',
    right: -14,
    bottom: -10,
    width: 280,
    height: 280,
  },
  compactAvatar: {
    right: -8,
    bottom: -8,
    width: 166,
    height: 166,
  },
  resultAvatar: {
    left: 20,
    right: undefined,
    bottom: -8,
    width: 230,
    height: 230,
  },
});
