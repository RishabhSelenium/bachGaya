import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import npcsJson from '../../data/npcs.json';
import { AppButton } from '../components/AppButton';
import { CharacterAvatar } from '../components/game/CharacterAvatar';
import { ScreenShell } from '../components/ScreenShell';
import { Npc } from '../game/types';
import { colors, radii, shadow, spacing } from '../theme/tokens';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Characters'>;

const npcs = npcsJson as Npc[];

export function CharactersScreen({ navigation }: Props) {
  return (
    <ScreenShell background={require('../../assets/backgrounds/home_bg_navy.png')}>
      <Text style={styles.title}>Characters</Text>
      <View style={styles.roster}>
        {npcs.map((npc) => (
          <View key={npc.id} style={styles.characterRow}>
            <View style={[styles.avatarWrap, { backgroundColor: `${npc.color}33` }]}>
              <CharacterAvatar characterId={npc.id} expression="suspicious" style={styles.avatar} />
            </View>
            <View style={styles.copy}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{npc.name}</Text>
                <Text style={[styles.difficulty, { backgroundColor: npc.color }]}>{npc.difficulty}</Text>
              </View>
              <Text style={styles.archetype}>{npc.archetype}</Text>
              <Text style={styles.catchphrase}>"{npc.catchphrase}"</Text>
            </View>
          </View>
        ))}
      </View>
      <AppButton label="Home" variant="dark" onPress={() => navigation.navigate('Home')} />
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
  roster: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  characterRow: {
    minHeight: 116,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radii.card,
    borderWidth: 4,
    borderColor: colors.ink,
    backgroundColor: colors.cream,
    padding: spacing.md,
    ...shadow.button,
  },
  avatarWrap: {
    width: 78,
    height: 78,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 3,
    borderColor: colors.ink,
  },
  avatar: {
    width: 68,
    height: 68,
  },
  copy: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  name: {
    flex: 1,
    color: colors.textDark,
    fontSize: 19,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  difficulty: {
    overflow: 'hidden',
    borderRadius: radii.pill,
    color: colors.text,
    fontSize: 10,
    fontWeight: '900',
    paddingHorizontal: 9,
    paddingVertical: 5,
    textTransform: 'uppercase',
  },
  archetype: {
    color: '#86580B',
    fontSize: 13,
    fontWeight: '900',
    marginTop: 3,
    textTransform: 'uppercase',
  },
  catchphrase: {
    color: '#4B3611',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
    marginTop: 6,
  },
});
