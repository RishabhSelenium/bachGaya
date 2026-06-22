import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { CharacterAvatar } from '../components/game/CharacterAvatar';
import { ScreenShell } from '../components/ScreenShell';
import { ArcadeButton } from '../components/ui/ArcadeButton';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;
type HomeScreenProps = Props & {
  bestScore: number;
};

export function HomeScreen({ bestScore, navigation }: HomeScreenProps) {
  return (
    <ScreenShell background={require('../../assets/backgrounds/home_bg_navy.png')} scroll={false}>
      <View style={styles.topBar}>
        <View style={styles.scorePill}>
          <Text style={styles.scorePillLabel}>Best</Text>
          <Text style={styles.scorePillValue} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.72}>
            {bestScore.toLocaleString()}
          </Text>
        </View>
        <AppButton
          label="Settings"
          size="compact"
          variant="dark"
          style={styles.settingsButton}
          onPress={() => navigation.navigate('Settings')}
        />
      </View>

      <View style={styles.logoWrap}>
        <Image
          source={require('../../assets/ui/logo_bach_gaya.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={styles.heroCard}>
        <View style={styles.posterBurst}>
          <Text style={styles.posterBurstText}>MVP</Text>
        </View>
        <CharacterAvatar characterId="player" expression="worried" style={styles.player} />
        <View style={styles.homeBubble}>
          <Text style={styles.homeBubbleText}>Aaj kisko bachana hai?</Text>
        </View>
      </View>

      <View style={styles.ctaStack}>
        <ArcadeButton
          title="Play Endless"
          subtitle="Survive the awkwardness"
          size="lg"
          style={styles.playButton}
          onPress={() => navigation.navigate('ModeSelection')}
        />
      </View>

      <View style={styles.navGrid}>
        <AppButton
          label="Story"
          size="compact"
          variant="blue"
          style={styles.navButton}
          onPress={() => navigation.navigate('StoryMap')}
        />
        <AppButton
          label="Crew"
          size="compact"
          variant="paper"
          style={styles.navButton}
          onPress={() => navigation.navigate('Characters')}
        />
        <AppButton
          label="Shame"
          size="compact"
          variant="pink"
          style={styles.navButton}
          onPress={() => navigation.navigate('HallOfShame')}
        />
      </View>

      <View style={styles.chaosHook}>
        <Text style={styles.chaosHookLabel}>Today's chaos</Text>
        <Text style={styles.chaosHookValue}>60 awkward questions - 6 characters waiting</Text>
      </View>

    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  logoWrap: {
    alignItems: 'center',
    marginTop: 2,
    marginBottom: spacing.sm,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: 6,
  },
  scorePill: {
    minHeight: 44,
    minWidth: 104,
    maxWidth: 168,
    flexShrink: 1,
    borderRadius: radii.card,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    ...shadow.button,
  },
  scorePillLabel: {
    color: '#86580B',
    fontSize: 10,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  scorePillValue: {
    color: colors.textDark,
    fontSize: 18,
    fontWeight: '900',
  },
  settingsButton: {
    minHeight: 44,
    width: 100,
  },
  logo: {
    width: 226,
    height: 86,
  },
  heroCard: {
    minHeight: 176,
    borderRadius: radii.panel,
    backgroundColor: 'rgba(32,42,59,0.96)',
    borderWidth: 4,
    borderColor: colors.ink,
    overflow: 'hidden',
    marginBottom: spacing.sm,
    ...shadow.sticker,
  },
  posterBurst: {
    position: 'absolute',
    left: 12,
    top: 12,
    zIndex: 3,
    borderRadius: 14,
    backgroundColor: colors.hotPink,
    borderWidth: 3,
    borderColor: colors.ink,
    paddingHorizontal: 10,
    paddingVertical: 5,
    transform: [{ rotate: '-7deg' }],
  },
  posterBurstText: {
    color: colors.text,
    fontSize: 11,
    fontWeight: '900',
  },
  scoreBadge: {
    display: 'none',
  },
  player: {
    position: 'absolute',
    left: -4,
    bottom: -14,
    width: 178,
    height: 178,
  },
  homeBubble: {
    position: 'absolute',
    right: 12,
    bottom: 30,
    width: 148,
    minHeight: 78,
    borderRadius: 22,
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.textDark,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  homeBubbleText: {
    color: colors.textDark,
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '900',
    textAlign: 'center',
  },
  ctaStack: {
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  playButton: {
    minHeight: 62,
    paddingVertical: 8,
  },
  navGrid: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: 0,
  },
  navButton: {
    flex: 1,
    minHeight: 56,
  },
  chaosHook: {
    marginTop: spacing.sm,
    minHeight: 42,
    borderRadius: radii.card,
    borderWidth: 2,
    borderColor: colors.ink,
    backgroundColor: 'rgba(255, 244, 219, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    ...shadow.card,
  },
  chaosHookLabel: {
    color: '#86580B',
    fontSize: 9,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  chaosHookValue: {
    color: colors.textDark,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '900',
    textAlign: 'center',
  },
});
