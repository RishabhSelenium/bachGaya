import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '../components/AppButton';
import { ComicStamp, Panel } from '../components/GamePieces';
import { ScreenShell } from '../components/ScreenShell';
import { GameSettings } from '../storage/settingsStorage';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;
type SettingsScreenProps = Props & {
  bestScore: number;
  settings: GameSettings;
  onResetBestScore: () => void;
  onUpdateSettings: (settings: GameSettings) => void;
};

type ToggleKey = keyof Pick<GameSettings, 'soundEnabled' | 'musicEnabled' | 'hapticsEnabled'>;

const rows: { key: ToggleKey; title: string; caption: string }[] = [
  {
    key: 'soundEnabled',
    title: 'Sound',
    caption: 'Plays result screen win, fail, and twist effects.',
  },
  {
    key: 'musicEnabled',
    title: 'Music',
    caption: 'Keeps the option saved locally.',
  },
  {
    key: 'hapticsEnabled',
    title: 'Vibration',
    caption: 'Controls tap and result feedback.',
  },
];

export function SettingsScreen({
  bestScore,
  navigation,
  onResetBestScore,
  onUpdateSettings,
  settings,
}: SettingsScreenProps) {
  const toggle = (key: ToggleKey) => {
    onUpdateSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <ScreenShell background={require('../../assets/backgrounds/home_bg_navy.png')}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <ComicStamp label="Local only" tone="green" />
      </View>

      <Panel>
        <View style={styles.scoreRow}>
          <Text style={styles.scoreLabel}>Best Score</Text>
          <Text style={styles.scoreValue}>{bestScore.toLocaleString()}</Text>
        </View>
      </Panel>

      <View style={styles.toggleStack}>
        {rows.map((row) => {
          const enabled = settings[row.key];

          return (
            <Pressable key={row.key} style={styles.toggleRow} onPress={() => toggle(row.key)}>
              <View style={styles.toggleCopy}>
                <Text style={styles.toggleTitle}>{row.title}</Text>
                <Text style={styles.toggleCaption}>{row.caption}</Text>
              </View>
              <View style={[styles.switchTrack, enabled && styles.switchTrackOn]}>
                <View style={[styles.switchKnob, enabled && styles.switchKnobOn]} />
              </View>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.actionStack}>
        <AppButton label="Reset Best" variant="red" onPress={onResetBestScore} />
        <AppButton label="Home" variant="dark" onPress={() => navigation.navigate('Home')} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  title: {
    color: colors.primaryGold,
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '900',
    textTransform: 'uppercase',
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  scoreRow: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scoreLabel: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  scoreValue: {
    color: colors.primaryGold,
    fontSize: 30,
    fontWeight: '900',
  },
  toggleStack: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  toggleRow: {
    minHeight: 92,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: radii.card,
    borderWidth: 4,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    padding: spacing.md,
    ...shadow.button,
  },
  toggleCopy: {
    flex: 1,
    paddingRight: spacing.md,
  },
  toggleTitle: {
    color: colors.textDark,
    fontSize: 19,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  toggleCaption: {
    color: '#6B4B14',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  switchTrack: {
    width: 66,
    height: 38,
    justifyContent: 'center',
    borderRadius: radii.pill,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: '#AAB4C4',
    paddingHorizontal: 4,
  },
  switchTrackOn: {
    backgroundColor: colors.successGreen,
  },
  switchKnob: {
    width: 24,
    height: 24,
    borderRadius: 10,
    backgroundColor: colors.cream,
    borderWidth: 2,
    borderColor: colors.ink,
  },
  switchKnobOn: {
    alignSelf: 'flex-end',
  },
  actionStack: {
    gap: spacing.md,
    marginTop: spacing.xl,
  },
});
