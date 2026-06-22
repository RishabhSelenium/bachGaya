import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenShell } from '../components/ScreenShell';
import { ModeTile } from '../components/ui/ModeTile';
import { colors, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'ModeSelection'>;
type ModeSelectionScreenProps = Props & {
  onStartGame: () => void;
};

const modes = [
  {
    title: 'Endless Mode',
    subtitle: 'Survive as long as you can',
    active: true,
    status: 'Live',
  },
  {
    title: 'Story Mode',
    subtitle: 'Coming soon',
    active: false,
    status: 'Soon',
  },
  {
    title: 'Daily Disaster',
    subtitle: 'Coming soon',
    active: false,
    status: 'Soon',
  },
  {
    title: 'Time Attack',
    subtitle: 'Coming soon',
    active: false,
    status: 'Soon',
  },
];

export function ModeSelectionScreen({ navigation, onStartGame }: ModeSelectionScreenProps) {
  const startPlayableMode = () => {
    onStartGame();
    navigation.navigate('Gameplay');
  };

  return (
    <ScreenShell background={require('../../assets/backgrounds/home_bg_navy.png')} scroll={false}>
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>{'<'}</Text>
        </Pressable>
        <Text style={styles.title}>Choose Mode</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.modeStack}>
        {modes.map((mode) => (
          <ModeTile
            key={mode.title}
            active={mode.active}
            compact
            title={mode.title}
            subtitle={mode.subtitle}
            status={mode.status}
            onPress={startPlayableMode}
          />
        ))}
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>Arcade rule</Text>
        <Text style={styles.tipText}>Endless is live. Other chaos machines are warming up.</Text>
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#20364D',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#0C1320',
  },
  backText: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '900',
  },
  title: {
    color: colors.primaryGold,
    fontSize: 25,
    fontWeight: '900',
    textTransform: 'uppercase',
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  headerSpacer: {
    width: 42,
  },
  modeStack: {
    gap: spacing.sm,
  },
  tipCard: {
    minHeight: 66,
    justifyContent: 'center',
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: '#0C1320',
    backgroundColor: 'rgba(8,17,31,0.92)',
  },
  tipTitle: {
    color: colors.primaryGold,
    fontSize: 14,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  tipText: {
    color: colors.text,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '700',
    marginTop: 2,
  },
});
