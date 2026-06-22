import { StyleSheet, Text, View } from 'react-native';

import { CharacterAvatar } from './CharacterAvatar';
import { CharacterExpression, CharacterId } from '../../theme/characterAssets';
import { colors, radii, shadow, spacing } from '../../theme';

type HallOfShameCardProps = {
  title: string;
  stamp: string;
  excuse: string;
  score: number;
  suspicion: number;
  roundsPlayed: number;
  characterId: CharacterId;
  expression?: CharacterExpression;
};

export function HallOfShameCard({
  characterId,
  excuse,
  expression = 'angry',
  roundsPlayed,
  score,
  stamp,
  suspicion,
  title,
}: HallOfShameCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.forwardedPill}>
        <Text style={styles.forwardedText}>Forwarded many times</Text>
      </View>

      <View style={styles.avatarWrap}>
        <CharacterAvatar characterId={characterId} expression={expression} style={styles.avatar} />
      </View>

      <Text style={styles.title}>{title}</Text>
      <Text style={styles.excuseLabel}>My excuse</Text>
      <Text style={styles.excuseText}>"{excuse}"</Text>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{suspicion}/100</Text>
          <Text style={styles.statLabel}>Suspicion</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>{score.toLocaleString()}</Text>
          <Text style={styles.statLabel}>Score</Text>
        </View>
      </View>

      <View style={styles.stamp}>
        <Text style={styles.stampText}>{stamp}</Text>
      </View>

      <Text style={styles.footer}>
        Survived {roundsPlayed} round{roundsPlayed === 1 ? '' : 's'} in Bach Gaya!
      </Text>
      <Text style={styles.hashtag}>#ExcuseFactory</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: 'center',
    borderRadius: radii.panel,
    backgroundColor: colors.paper,
    borderWidth: 4,
    borderColor: colors.ink,
    padding: spacing.lg,
    ...shadow.sticker,
  },
  forwardedPill: {
    alignSelf: 'flex-start',
    borderRadius: radii.pill,
    backgroundColor: '#DFF9E8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: spacing.md,
  },
  forwardedText: {
    color: '#147A3E',
    fontSize: 12,
    fontWeight: '900',
  },
  avatarWrap: {
    width: 132,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 32,
    backgroundColor: colors.stickerWhite,
    borderWidth: 4,
    borderColor: colors.ink,
    marginBottom: spacing.md,
  },
  avatar: {
    width: 112,
    height: 112,
  },
  title: {
    color: colors.textDark,
    fontSize: 28,
    lineHeight: 32,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  excuseLabel: {
    color: '#86580B',
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginTop: spacing.lg,
  },
  excuseText: {
    color: colors.textDark,
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    borderRadius: radii.card,
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.ink,
    padding: spacing.md,
  },
  statValue: {
    color: colors.dangerRed,
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: '#86580B',
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginTop: 4,
  },
  stamp: {
    borderRadius: 12,
    borderWidth: 3,
    borderColor: colors.dangerRed,
    paddingHorizontal: 14,
    paddingVertical: 9,
    marginTop: spacing.lg,
    transform: [{ rotate: '-4deg' }],
  },
  stampText: {
    color: colors.dangerRed,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  footer: {
    color: colors.textDark,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing.lg,
  },
  hashtag: {
    color: colors.comicPurple,
    fontSize: 14,
    fontWeight: '900',
    marginTop: 4,
  },
});
