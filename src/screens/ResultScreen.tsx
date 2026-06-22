import { useEffect, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AudioPlayer, useAudioPlayer } from 'expo-audio';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { CharacterAvatar } from '../components/CharacterAvatar';
import { ResultVerdictCard } from '../components/game/ResultVerdictCard';
import { ComicStamp } from '../components/GamePieces';
import { ScreenShell } from '../components/ScreenShell';
import { RoundResult } from '../game/types';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;
type ResultScreenProps = Props & {
  lastResult: RoundResult | null;
  onNextRound: () => void;
  onRetry: () => void;
  soundEnabled: boolean;
};

function playSound(player: AudioPlayer) {
  player.seekTo(0).catch(() => {});
  player.play();
}

export function ResultScreen({
  lastResult,
  navigation,
  onNextRound,
  onRetry,
  soundEnabled,
}: ResultScreenProps) {
  const [twistRevealed, setTwistRevealed] = useState(false);
  const successPlayer = useAudioPlayer(require('../../assets/audio/result_success_bach_gaye.wav'));
  const failPlayer = useAudioPlayer(require('../../assets/audio/result_fail_pakde_gaye.wav'));
  const twistPlayer = useAudioPlayer(require('../../assets/audio/result_twist_flip.wav'));

  useEffect(() => {
    setTwistRevealed(false);

    if (!lastResult?.nearMiss) {
      return undefined;
    }

    const timer = setTimeout(() => {
      setTwistRevealed(true);
    }, 1350);

    return () => clearTimeout(timer);
  }, [lastResult?.answerTitle, lastResult?.nearMiss, lastResult?.situationPrompt]);

  useEffect(() => {
    if (!soundEnabled || !lastResult) {
      return;
    }

    if (lastResult.nearMiss) {
      if (twistRevealed) {
        playSound(twistPlayer);
      } else {
        playSound(successPlayer);
      }
      return;
    }

    playSound(lastResult.success ? successPlayer : failPlayer);
  }, [
    failPlayer,
    lastResult,
    soundEnabled,
    successPlayer,
    twistPlayer,
    twistRevealed,
  ]);

  if (!lastResult) {
    return (
      <ScreenShell background={require('../../assets/backgrounds/home_bg_navy.png')}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No result yet</Text>
          <Text style={styles.emptyText}>Answer a question first, then the result will appear here.</Text>
          <AppButton label="Back to game" onPress={() => navigation.navigate('Gameplay')} />
        </View>
      </ScreenShell>
    );
  }

  const reachedGameOver = lastResult.suspicionAfter >= 100;
  const isTwistPreview = lastResult.nearMiss && !twistRevealed;
  const looksSuccessful = lastResult.success || isTwistPreview;
  const background = looksSuccessful
    ? require('../../assets/backgrounds/success_bg_green.png')
    : require('../../assets/backgrounds/fail_bg_red.png');
  const headline = looksSuccessful ? 'Bach Gaye!' : lastResult.nearMiss ? 'Pakde Gaye!' : 'Galat Excuse!';
  const subHeadline = looksSuccessful ? 'Kamal Kiya!' : lastResult.nearMiss ? 'Twist Aa Gaya!' : 'Suspicion Badhi!';
  const stampLabel = looksSuccessful
    ? 'Accepted somehow'
    : lastResult.nearMiss
      ? 'Almost worked'
      : `${lastResult.npcName} not buying it`;
  const reactionMessage = isTwistPreview
    ? 'Sahi lag raha hai... bach gaye?'
    : lastResult.message.replace(/\bNPC\b/g, lastResult.npcName);

  const handleNext = () => {
    if (reachedGameOver) {
      navigation.navigate('GameOver');
      return;
    }

    onNextRound();
    navigation.navigate('Gameplay');
  };

  const handleRetry = () => {
    onRetry();
    navigation.navigate('Gameplay');
  };

  return (
    <ScreenShell background={background}>
      <View style={styles.header}>
        <View style={styles.confettiDots}>
          <View style={[styles.dot, { backgroundColor: colors.primaryGold }]} />
          <View style={[styles.dot, { backgroundColor: '#FF5BAA' }]} />
          <View style={[styles.dot, { backgroundColor: '#70E7FF' }]} />
        </View>
      </View>

      <Text style={styles.headline}>{headline}</Text>
      <Text style={styles.subHeadline}>{subHeadline}</Text>

      <View style={styles.reactionCard}>
        <View style={styles.verdictStamp}>
          <ComicStamp label={stampLabel} tone={looksSuccessful ? 'green' : lastResult.nearMiss ? 'gold' : 'red'} />
        </View>
        <CharacterAvatar
          characterId={lastResult.npcId}
          expression={looksSuccessful ? 'happy' : 'angry'}
          style={styles.boss}
        />
        <View style={styles.reactionBubble}>
          <Text style={styles.reactionText}>{reactionMessage}</Text>
        </View>
      </View>

      {isTwistPreview ? (
        <View style={styles.twistHoldCard}>
          <Text style={styles.twistHoldTitle}>Wait...</Text>
          <Text style={styles.twistHoldText}>{lastResult.npcName} ne ek detail pakad li.</Text>
        </View>
      ) : (
        <ResultVerdictCard
          compact
          totalScore={lastResult.scoreAfter.toLocaleString()}
          stats={[
            {
              label: 'Suspicion',
              value: `${lastResult.suspicionDelta > 0 ? '+' : ''}${lastResult.suspicionDelta}`,
              positive: lastResult.suspicionDelta <= 0,
            },
            {
              label: 'Total Suspicion',
              value: `${lastResult.suspicionAfter}/100`,
              positive: lastResult.suspicionAfter < 75,
            },
            {
              label: 'Score',
              value: `+${lastResult.scoreDelta}`,
              positive: lastResult.scoreDelta > 0,
            },
            {
              label: 'Time Left',
              value: `${lastResult.remainingSeconds}s`,
              positive: lastResult.remainingSeconds > 0,
            },
          ]}
        />
      )}

      {!isTwistPreview && lastResult.suspicionAfter >= 75 ? (
        <View style={styles.dangerBadge}>
          <Text style={styles.dangerText}>Almost caught!</Text>
        </View>
      ) : null}

      <View style={[styles.excuseStrip, isTwistPreview && styles.excuseStripPreview]}>
        <Text style={styles.excuseLabel}>{lastResult.isTimeout ? 'Timeout' : 'Your answer'}</Text>
        <Text style={styles.excuseText}>{lastResult.answerTitle}</Text>
        <Text style={styles.promptText}>{lastResult.situationPrompt}</Text>
        {!isTwistPreview ? <View style={styles.reasonsBox}>
          <Text style={styles.whyTitle}>Why?</Text>
          {lastResult.reasons.map((reason) => (
            <Text key={reason} style={styles.reasonText}>
              - {reason}
            </Text>
          ))}
        </View> : null}
      </View>

      {!isTwistPreview ? <View style={styles.actionRow}>
        <AppButton
          label={reachedGameOver ? 'Game Over' : 'Next'}
          size="compact"
          style={styles.nextButton}
          variant={reachedGameOver ? 'red' : 'gold'}
          onPress={handleNext}
        />
        {!lastResult.success ? (
          <AppButton
            label="Retry"
            size="compact"
            style={styles.retryButton}
            variant="green"
            onPress={handleRetry}
          />
        ) : null}
        <AppButton
          label="Home"
          size="compact"
          style={styles.homeButton}
          variant="dark"
          onPress={() => navigation.navigate('Home')}
        />
      </View> : null}
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginBottom: 2,
  },
  confettiDots: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 5,
    transform: [{ rotate: '18deg' }],
  },
  headline: {
    color: colors.primaryGold,
    fontSize: 38,
    lineHeight: 42,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: '#0A4D1E',
    textShadowOffset: { width: 0, height: 5 },
    textShadowRadius: 0,
  },
  subHeadline: {
    color: colors.text,
    fontSize: 22,
    lineHeight: 27,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
    textShadowColor: '#0A4D1E',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  reactionCard: {
    minHeight: 176,
    borderRadius: radii.panel,
    backgroundColor: 'rgba(255,244,219,0.2)',
    borderWidth: 3,
    borderColor: colors.ink,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    ...shadow.sticker,
  },
  verdictStamp: {
    position: 'absolute',
    left: 10,
    top: 10,
    zIndex: 4,
  },
  boss: {
    position: 'absolute',
    left: 18,
    bottom: -8,
    width: 170,
    height: 170,
  },
  reactionBubble: {
    position: 'absolute',
    right: 14,
    top: 44,
    width: 142,
    minHeight: 78,
    borderRadius: 22,
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderColor: colors.textDark,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  reactionText: {
    color: colors.textDark,
    fontSize: 14,
    lineHeight: 18,
    textAlign: 'center',
    fontWeight: '900',
  },
  twistHoldCard: {
    backgroundColor: 'rgba(8,17,31,0.94)',
    borderRadius: radii.panel,
    borderWidth: 3,
    borderColor: colors.ink,
    padding: spacing.sm,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  twistHoldTitle: {
    color: colors.primaryGold,
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  twistHoldText: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  excuseStrip: {
    backgroundColor: colors.cream,
    borderRadius: radii.card,
    borderWidth: 3,
    borderColor: colors.ink,
    padding: spacing.sm,
    marginBottom: spacing.sm,
  },
  excuseStripPreview: {
    opacity: 0.94,
  },
  excuseLabel: {
    color: '#86580B',
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  excuseText: {
    color: colors.textDark,
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '900',
  },
  promptText: {
    color: '#744013',
    fontSize: 11,
    lineHeight: 15,
    fontWeight: '800',
    marginTop: 4,
  },
  reasonsBox: {
    gap: 4,
    marginTop: spacing.sm,
    borderTopWidth: 2,
    borderTopColor: '#E1C58C',
    paddingTop: 6,
  },
  whyTitle: {
    color: colors.dangerRed,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  reasonText: {
    color: colors.textDark,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
  },
  dangerBadge: {
    alignSelf: 'center',
    borderRadius: radii.pill,
    backgroundColor: colors.dangerRed,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginBottom: spacing.sm,
    ...shadow.button,
  },
  dangerText: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  nextButton: {
    flex: 1,
  },
  retryButton: {
    flex: 1,
  },
  homeButton: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.md,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  emptyText: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    textAlign: 'center',
  },
});
