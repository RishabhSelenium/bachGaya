import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Share, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { HallOfShameCard } from '../components/game/HallOfShameCard';
import { ScreenShell } from '../components/ScreenShell';
import { RoundResult } from '../game/types';
import { saveHallOfShameReceipt } from '../storage/hallOfShameStorage';
import { colors, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'HallOfShame'>;

type HallOfShameScreenProps = Props & {
  lastResult: RoundResult | null;
  score: number;
  suspicion: number;
  roundsPlayed: number;
};

export function HallOfShameScreen({
  lastResult,
  navigation,
  roundsPlayed,
  score,
  suspicion,
}: HallOfShameScreenProps) {
  const title = lastResult?.success ? 'Bach Gaya Receipt' : 'Pakde Gaye Receipt';
  const stamp = lastResult?.success ? 'Somehow survived' : 'Forwarded to HR';
  const excuse = lastResult?.answerTitle ?? 'No excuse recorded.';
  const npcId = lastResult?.npcId ?? 'player';
  const shareText = `${title}\n${excuse}\nScore: ${score.toLocaleString()} | Suspicion: ${suspicion}/100\n#ExcuseFactory`;

  const shareReceipt = () => {
    Share.share({
      message: shareText,
      title,
    }).catch(() => {});
  };

  const saveReceipt = () => {
    saveHallOfShameReceipt({
      id: `${Date.now()}`,
      title,
      excuse,
      score,
      suspicion,
      roundsPlayed,
      savedAt: new Date().toISOString(),
    }).catch(() => {});
  };

  return (
    <ScreenShell background={require('../../assets/backgrounds/home_bg_navy.png')}>
      <Text style={styles.screenTitle}>Hall of Shame</Text>

      <HallOfShameCard
        title={title}
        stamp={stamp}
        excuse={excuse}
        score={score}
        suspicion={suspicion}
        roundsPlayed={roundsPlayed}
        characterId={npcId}
        expression={lastResult?.success ? 'confused' : 'angry'}
      />

      <View style={styles.actions}>
        <AppButton label="Share" variant="paper" onPress={shareReceipt} />
        <AppButton label="Save Local" variant="blue" onPress={saveReceipt} />
        <AppButton label="Home" variant="dark" onPress={() => navigation.navigate('Home')} />
        <AppButton label="Play Again" variant="green" onPress={() => navigation.navigate('ModeSelection')} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  screenTitle: {
    color: colors.primaryGold,
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
    marginBottom: spacing.md,
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
});
