import { useEffect } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image, StyleSheet, Text, View } from 'react-native';

import { CharacterAvatar } from '../components/game/CharacterAvatar';
import { ScreenShell } from '../components/ScreenShell';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Home');
    }, 950);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ScreenShell background={require('../../assets/backgrounds/splash_bg_purple.png')} scroll={false}>
      <View style={styles.container}>
        <Image
          source={require('../../assets/ui/logo_bach_gaya.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <View style={styles.sceneCard}>
          <CharacterAvatar characterId="player" expression="worried" style={styles.player} />
          <View style={styles.bubble}>
            <Text style={styles.bubbleText}>Excuse machine warming up...</Text>
          </View>
        </View>
        <View style={styles.loaderTrack}>
          <View style={styles.loaderFill} />
        </View>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing.lg,
  },
  logo: {
    alignSelf: 'center',
    width: 288,
    height: 130,
  },
  sceneCard: {
    minHeight: 300,
    borderRadius: radii.panel,
    borderWidth: 4,
    borderColor: colors.ink,
    backgroundColor: 'rgba(17,24,39,0.88)',
    overflow: 'hidden',
    ...shadow.sticker,
  },
  player: {
    position: 'absolute',
    left: 52,
    bottom: -12,
    width: 250,
    height: 250,
  },
  bubble: {
    position: 'absolute',
    left: 26,
    right: 26,
    top: 24,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    padding: spacing.md,
  },
  bubbleText: {
    color: colors.textDark,
    fontSize: 21,
    lineHeight: 27,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  loaderTrack: {
    height: 24,
    borderRadius: radii.pill,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    overflow: 'hidden',
  },
  loaderFill: {
    width: '78%',
    height: '100%',
    backgroundColor: colors.successGreen,
  },
});
