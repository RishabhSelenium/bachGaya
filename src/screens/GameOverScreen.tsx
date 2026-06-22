import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { CharacterAvatar } from '../components/CharacterAvatar';
import { ResultVerdictCard } from '../components/game/ResultVerdictCard';
import { ComicStamp } from '../components/GamePieces';
import { ScreenShell } from '../components/ScreenShell';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'GameOver'>;
type GameOverScreenProps = Props & {
  score: number;
  bestScore: number;
  suspicion: number;
  roundsPlayed: number;
  onRestart: () => void;
};

export function GameOverScreen({
  bestScore,
  navigation,
  onRestart,
  roundsPlayed,
  score,
  suspicion,
}: GameOverScreenProps) {
  const restartGame = () => {
    onRestart();
    navigation.navigate('Gameplay');
  };

  return (
    <ScreenShell background={require('../../assets/backgrounds/fail_bg_red.png')}>
      <ComicStamp label="Hall of Shame entry" tone="red" />
      <Text style={styles.title}>Game Over!</Text>

      <ResultVerdictCard
        totalScore={score.toLocaleString()}
        stats={[
          {
            label: 'Suspicion',
            value: `${suspicion}/100`,
            positive: suspicion < 75,
          },
          {
            label: 'Rounds',
            value: `${roundsPlayed}`,
            positive: roundsPlayed > 0,
          },
          {
            label: 'Best',
            value: bestScore.toLocaleString(),
            positive: score >= bestScore,
          },
        ]}
      />

      <View style={styles.scene}>
        <CharacterAvatar characterId="player" expression="worried" style={styles.player} />
        <View style={styles.failBubble}>
          <Text style={styles.failBubbleText}>Boss ne nikal diya!</Text>
        </View>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Final excuse status</Text>
        <Text style={styles.summaryLine}>
          You survived {roundsPlayed} round{roundsPlayed === 1 ? '' : 's'} before the excuse factory
          exploded.
        </Text>
      </View>

      <View style={styles.buttonRow}>
        <AppButton
          label="Play Again"
          variant="green"
          style={styles.button}
          onPress={restartGame}
        />
      </View>
      <View style={styles.secondaryButtonRow}>
        <AppButton
          label="Home"
          variant="dark"
          style={styles.button}
          onPress={() => navigation.navigate('Home')}
        />
        <AppButton
          label="Shame Card"
          variant="paper"
          style={styles.button}
          onPress={() => navigation.navigate('HallOfShame')}
        />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.dangerRed,
    fontSize: 44,
    lineHeight: 52,
    fontWeight: '900',
    textTransform: 'uppercase',
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.md,
    textShadowColor: '#1A0707',
    textShadowOffset: { width: 0, height: 5 },
    textShadowRadius: 0,
  },
  scene: {
    minHeight: 260,
    marginBottom: spacing.md,
  },
  player: {
    position: 'absolute',
    left: 72,
    bottom: -4,
    width: 245,
    height: 245,
  },
  failBubble: {
    position: 'absolute',
    left: 30,
    top: 18,
    right: 30,
    minHeight: 78,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderColor: colors.textDark,
    padding: spacing.md,
  },
  failBubbleText: {
    color: colors.textDark,
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  summaryCard: {
    backgroundColor: 'rgba(17,24,39,0.94)',
    borderRadius: radii.panel,
    borderWidth: 4,
    borderColor: colors.ink,
    padding: spacing.md,
    marginBottom: spacing.lg,
    ...shadow.card,
  },
  summaryTitle: {
    color: colors.primaryGold,
    fontSize: 17,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  summaryLine: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  secondaryButtonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  button: {
    flex: 1,
  },
});
