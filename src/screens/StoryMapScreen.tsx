import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

import situationsJson from '../../data/situations.json';
import { AppButton } from '../components/AppButton';
import { ComicStamp } from '../components/GamePieces';
import { ScreenShell } from '../components/ScreenShell';
import { Situation } from '../game/types';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'StoryMap'>;

const situations = situationsJson as Situation[];

const chapterNames: Record<string, string> = {
  office_monday: 'Office Monday',
  family_function: 'Family Function',
  shaadi_pack: 'Shaadi Pack',
  dating_disaster: 'Dating Disaster',
  rent_due: 'Rent Due',
  startup_chaos: 'Startup Chaos',
};

function getChapterCounts() {
  return situations.reduce<Record<string, number>>((counts, situation) => {
    counts[situation.chapter] = (counts[situation.chapter] ?? 0) + 1;

    return counts;
  }, {});
}

export function StoryMapScreen({ navigation }: Props) {
  const chapterCounts = getChapterCounts();
  const chapters = Object.entries(chapterCounts);

  return (
    <ScreenShell background={require('../../assets/backgrounds/map_bg.png')}>
      <Text style={styles.title}>Story Map</Text>
      <ImageBackground
        source={require('../../assets/backgrounds/map_bg.png')}
        imageStyle={styles.mapImage}
        style={styles.mapPanel}
      >
        <ComicStamp label="Preview path" tone="gold" />
        <View style={styles.nodes}>
          {chapters.map(([chapter, count], index) => {
            const unlocked = index === 0;

            return (
              <View key={chapter} style={styles.nodeRow}>
                <View style={[styles.node, unlocked && styles.nodeUnlocked]}>
                  <Text style={styles.nodeNumber}>{index + 1}</Text>
                </View>
                <View style={styles.nodeCopy}>
                  <Text style={styles.nodeTitle}>{chapterNames[chapter] ?? chapter}</Text>
                  <Text style={styles.nodeCaption}>
                    {unlocked ? `${count} disasters in Endless` : 'Locked after MVP tuning'}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ImageBackground>
      <View style={styles.actions}>
        <AppButton label="Play Endless" variant="green" onPress={() => navigation.navigate('ModeSelection')} />
        <AppButton label="Home" variant="dark" onPress={() => navigation.navigate('Home')} />
      </View>
    </ScreenShell>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.primaryGold,
    fontSize: 34,
    fontWeight: '900',
    textAlign: 'center',
    textTransform: 'uppercase',
    marginBottom: spacing.lg,
    textShadowColor: '#000',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 0,
  },
  mapPanel: {
    minHeight: 520,
    borderRadius: radii.panel,
    borderWidth: 4,
    borderColor: colors.ink,
    overflow: 'hidden',
    padding: spacing.lg,
    ...shadow.sticker,
  },
  mapImage: {
    opacity: 0.58,
  },
  nodes: {
    gap: spacing.md,
    marginTop: spacing.xl,
  },
  nodeRow: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.card,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: 'rgba(255,244,219,0.92)',
    padding: spacing.md,
  },
  node: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.ink,
    backgroundColor: '#9CA3AF',
  },
  nodeUnlocked: {
    backgroundColor: colors.successGreen,
  },
  nodeNumber: {
    color: colors.textDark,
    fontSize: 20,
    fontWeight: '900',
  },
  nodeCopy: {
    flex: 1,
  },
  nodeTitle: {
    color: colors.textDark,
    fontSize: 18,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  nodeCaption: {
    color: '#60420E',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
    marginTop: 4,
  },
  actions: {
    gap: spacing.md,
    marginTop: spacing.lg,
  },
});
