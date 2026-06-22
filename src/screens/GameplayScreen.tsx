import { useEffect, useRef, useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useIsFocused } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { Animated, Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { AnswerCard } from '../components/game/AnswerCard';
import { NpcReactionPanel } from '../components/game/NpcReactionPanel';
import { ScreenShell } from '../components/ScreenShell';
import { RiskLevel } from '../components/ui/RiskTag';
import { SuspicionMeter } from '../components/ui/SuspicionMeter';
import { TimerBar } from '../components/ui/TimerBar';
import { ExcuseCard, GameSession, Round, RoundResult } from '../game/types';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Gameplay'>;
type GameplayScreenProps = Props & {
  currentRound: Round | null;
  hapticsEnabled: boolean;
  session: GameSession;
  onAnswer: (answerId: string, remainingSeconds: number) => RoundResult | null;
  onTimeout: () => RoundResult | null;
};

function getDisplayedRiskLevel(option: ExcuseCard): RiskLevel {
  return option.risk >= 40 || option.tags.includes('risky') || option.id === 'intern_deleted'
    ? 'risky'
    : 'safe';
}

function buzzResult(success: boolean, enabled: boolean) {
  if (!enabled) {
    return;
  }

  Haptics.notificationAsync(
    success ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Error,
  ).catch(() => {});
}

export function GameplayScreen({
  currentRound,
  hapticsEnabled,
  navigation,
  onAnswer,
  onTimeout,
  session,
}: GameplayScreenProps) {
  const isFocused = useIsFocused();
  const [timeLeft, setTimeLeft] = useState(0);
  const [activeRoundId, setActiveRoundId] = useState<string | null>(null);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const pulseScale = useRef(new Animated.Value(1)).current;
  const submittedRef = useRef(false);
  const transitionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!currentRound) {
      return;
    }

    submittedRef.current = false;
    setActiveRoundId(currentRound.id);
    setFeedbackText(null);
    setIsPaused(false);
    setSelectedAnswerId(null);
    setTimeLeft(currentRound.timerSeconds);
  }, [currentRound]);

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isFocused || !currentRound || activeRoundId !== currentRound.id || submittedRef.current || isPaused) {
      return;
    }

    if (timeLeft <= 0) {
      submittedRef.current = true;
      onTimeout();
      buzzResult(false, hapticsEnabled);
      navigation.navigate('Result');
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((previous) => Math.max(0, Number((previous - 0.5).toFixed(1))));
    }, 500);

    return () => clearTimeout(timer);
  }, [activeRoundId, currentRound, hapticsEnabled, isFocused, isPaused, navigation, onTimeout, timeLeft]);

  const handleAnswer = (answer: ExcuseCard) => {
    if (!isFocused || !currentRound || submittedRef.current) {
      return;
    }

    submittedRef.current = true;
    setSelectedAnswerId(answer.id);
    setFeedbackText(`${currentRound.npc.name} is judging...`);

    Animated.sequence([
      Animated.timing(pulseScale, {
        duration: 120,
      toValue: 1.04,
        useNativeDriver: true,
      }),
      Animated.timing(pulseScale, {
        duration: 160,
        toValue: 1,
        useNativeDriver: true,
      }),
    ]).start();

    transitionTimeoutRef.current = setTimeout(() => {
      const result = onAnswer(answer.id, timeLeft);
      buzzResult(Boolean(result?.success), hapticsEnabled);
      navigation.navigate('Result');
    }, 520);
  };

  const quitToHome = () => {
    submittedRef.current = true;
    setIsPaused(false);
    navigation.navigate('Home');
  };

  if (!currentRound) {
    return (
      <ScreenShell background={require('../../assets/backgrounds/office_bg.png')}>
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>No round loaded</Text>
          <Text style={styles.emptyText}>Choose a mode to start the first playable loop.</Text>
          <AppButton label="Choose Mode" onPress={() => navigation.navigate('ModeSelection')} />
        </View>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell background={require('../../assets/backgrounds/office_bg.png')} scroll={false}>
      <View style={styles.header}>
        <Pressable style={styles.pauseButton} onPress={() => setIsPaused(true)}>
          <Text style={styles.pauseText}>II</Text>
        </Pressable>
        <View style={styles.roundChip}>
          <Text style={styles.roundChipLabel}>Round</Text>
          <Text style={styles.roundChipValue}>{session.roundNumber}</Text>
        </View>
        <View style={styles.scoreBox}>
          <Text style={styles.scoreLabel}>Score</Text>
          <Text style={styles.scoreValue}>{session.score.toLocaleString()}</Text>
        </View>
      </View>

      <NpcReactionPanel
        characterId={currentRound.npc.id}
        expression="suspicious"
        speech={currentRound.situation.prompt}
        variant="compactGameplay"
      />

      <View style={styles.statusPanel}>
        <TimerBar compact current={timeLeft} total={currentRound.timerSeconds} label="Time" />
        <View style={styles.statusDivider} />
        <SuspicionMeter compact value={session.suspicion} label="Suspicion" />
      </View>

      <View style={styles.answersPanel}>
        <View style={styles.answersHeader}>
          <Text style={styles.answersTitle}>Pick one excuse</Text>
          <Text style={styles.answersHint}>{currentRound.npc.name} mood changes fast. Choose carefully.</Text>
        </View>
        {feedbackText ? <Text style={styles.feedbackText}>{feedbackText}</Text> : null}
        {currentRound.options.map((option, index) => (
          <AnswerCard
            compact
            key={option.id}
            testID={`answer-option-${index}`}
            title={option.title}
            type={option.type}
            riskLevel={getDisplayedRiskLevel(option)}
            selected={selectedAnswerId === option.id}
            onPress={() => handleAnswer(option)}
            animatedStyle={{ transform: [{ scale: pulseScale }] }}
          />
        ))}
      </View>

      <Modal transparent visible={isPaused} animationType="fade" onRequestClose={() => setIsPaused(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.pauseModal}>
            <Text style={styles.pauseTitle}>Paused</Text>
            <Text style={styles.pauseSubtitle}>Timer stopped. Excuse safely held.</Text>
            <AppButton label="Resume" variant="green" onPress={() => setIsPaused(false)} />
            <AppButton label="Quit to Home" variant="dark" onPress={quitToHome} />
          </View>
        </View>
      </Modal>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  pauseButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#101827',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.ink,
    ...shadow.button,
  },
  pauseText: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
  },
  roundChip: {
    minWidth: 74,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.ink,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    ...shadow.button,
  },
  roundChipLabel: {
    color: '#86580B',
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  roundChipValue: {
    color: colors.textDark,
    fontSize: 17,
    fontWeight: '900',
  },
  scoreBox: {
    alignItems: 'flex-end',
    minWidth: 74,
  },
  scoreLabel: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  scoreValue: {
    color: colors.primaryGold,
    fontSize: 22,
    fontWeight: '900',
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 0,
  },
  statusPanel: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(8,17,31,0.94)',
    borderRadius: radii.card,
    borderWidth: 3,
    borderColor: colors.ink,
    paddingHorizontal: spacing.sm,
    paddingVertical: 8,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  statusDivider: {
    width: 2,
    alignSelf: 'stretch',
    borderRadius: 2,
    backgroundColor: '#29364A',
  },
  answersPanel: {
    flexShrink: 1,
    marginTop: 0,
    marginBottom: 0,
    backgroundColor: 'rgba(8,17,31,0.94)',
    borderRadius: radii.card,
    borderWidth: 3,
    borderColor: colors.ink,
    padding: spacing.sm,
  },
  answersHeader: {
    marginBottom: 6,
  },
  answersTitle: {
    color: colors.primaryGold,
    fontSize: 15,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  answersHint: {
    color: colors.muted,
    fontSize: 10,
    fontWeight: '800',
    marginTop: 1,
  },
  feedbackText: {
    color: colors.limeGreen,
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.62)',
    padding: spacing.lg,
  },
  pauseModal: {
    width: '100%',
    maxWidth: 360,
    gap: spacing.md,
    borderRadius: radii.panel,
    backgroundColor: colors.backgroundCard,
    borderWidth: 2,
    borderColor: '#40516C',
    padding: spacing.lg,
    ...shadow.card,
  },
  pauseTitle: {
    color: colors.primaryGold,
    fontSize: 34,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  pauseSubtitle: {
    color: colors.text,
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '800',
    textAlign: 'center',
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
