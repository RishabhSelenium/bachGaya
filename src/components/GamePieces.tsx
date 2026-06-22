import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

import { CharacterAvatar } from './CharacterAvatar';
import { CharacterExpression, CharacterId } from '../theme/characterAssets';
import { colors, radii, shadow } from '../theme/tokens';

export function ResourcePill({
  icon,
  value,
  accent = colors.primaryGold,
}: {
  icon: ImageSourcePropType;
  value: string;
  accent?: string;
}) {
  return (
    <View style={styles.resourcePill}>
      <Image source={icon} style={styles.resourceIcon} />
      <Text style={[styles.resourceText, { color: accent }]}>{value}</Text>
      <View style={styles.plusBadge}>
        <Text style={styles.plusText}>+</Text>
      </View>
    </View>
  );
}

export function IconSquare({ icon, label }: { icon: ImageSourcePropType; label: string }) {
  return (
    <View style={styles.navItem}>
      <Image source={icon} style={styles.navIcon} />
      <Text style={styles.navLabel}>{label}</Text>
    </View>
  );
}

export function Panel({ children }: { children: React.ReactNode }) {
  return <View style={styles.panel}>{children}</View>;
}

export function ComicStamp({
  label,
  tone = 'gold',
}: {
  label: string;
  tone?: 'gold' | 'green' | 'red' | 'pink';
}) {
  const toneStyle = {
    gold: styles.stampGold,
    green: styles.stampGreen,
    red: styles.stampRed,
    pink: styles.stampPink,
  }[tone];

  return (
    <View style={[styles.stamp, toneStyle]}>
      <Text style={styles.stampText}>{label}</Text>
    </View>
  );
}

export function SpeechBubble({ text }: { text: string }) {
  return (
    <View style={styles.speechBubble}>
      <Text style={styles.speechText}>{text}</Text>
    </View>
  );
}

export function MeterBar({
  label,
  valueLabel,
  progress,
  fill = colors.primaryGold,
}: {
  label: string;
  valueLabel: string;
  progress: number;
  fill?: string;
}) {
  return (
    <View style={styles.meterBlock}>
      <View style={styles.meterHeader}>
        <Text style={styles.meterLabel}>{label}</Text>
        <Text style={styles.meterValue}>{valueLabel}</Text>
      </View>
      <View style={styles.meterTrack}>
        <View style={[styles.meterFill, { width: `${progress}%`, backgroundColor: fill }]} />
      </View>
    </View>
  );
}

export function StatDelta({
  label,
  value,
  positive,
}: {
  label: string;
  value: string;
  positive?: boolean;
}) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={[styles.statValue, positive ? styles.statPositive : styles.statNegative]}>
        {value}
      </Text>
    </View>
  );
}

export function ExcuseMiniCard({
  title,
  selected,
}: {
  title: string;
  selected?: boolean;
}) {
  return (
    <View style={[styles.excuseCard, selected && styles.excuseSelected]}>
      <Text style={styles.excuseTitle}>{title}</Text>
    </View>
  );
}

export function CharacterBadge({
  characterId,
  expression,
  name,
  caption,
}: {
  characterId: CharacterId;
  expression?: CharacterExpression;
  name: string;
  caption: string;
}) {
  return (
    <View style={styles.characterBadge}>
      <CharacterAvatar characterId={characterId} expression={expression} style={styles.characterThumb} />
      <View style={styles.characterCopy}>
        <Text style={styles.characterName}>{name}</Text>
        <Text style={styles.characterCaption}>{caption}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  resourcePill: {
    minWidth: 96,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#0C1320',
    borderRadius: radii.pill,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: '#29364A',
  },
  resourceIcon: {
    width: 22,
    height: 22,
  },
  resourceText: {
    fontSize: 15,
    fontWeight: '900',
  },
  plusBadge: {
    width: 20,
    height: 20,
    borderRadius: 7,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.successGreen,
  },
  plusText: {
    color: colors.textDark,
    fontSize: 16,
    lineHeight: 17,
    fontWeight: '900',
  },
  navItem: {
    width: 74,
    height: 62,
    borderRadius: 13,
    backgroundColor: '#243248',
    borderWidth: 2,
    borderColor: '#0B111D',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    width: 25,
    height: 25,
    marginBottom: 3,
  },
  navLabel: {
    color: colors.text,
    fontSize: 9,
    fontWeight: '900',
    textAlign: 'center',
  },
  panel: {
    backgroundColor: 'rgba(8,17,31,0.94)',
    borderRadius: radii.panel,
    borderWidth: 3,
    borderColor: colors.ink,
    padding: 16,
    ...shadow.card,
  },
  stamp: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    borderWidth: 3,
    borderColor: colors.ink,
    paddingHorizontal: 12,
    paddingVertical: 7,
    transform: [{ rotate: '-2deg' }],
    ...shadow.button,
  },
  stampGold: {
    backgroundColor: colors.primaryGold,
  },
  stampGreen: {
    backgroundColor: colors.successGreen,
  },
  stampRed: {
    backgroundColor: colors.dangerRed,
  },
  stampPink: {
    backgroundColor: colors.hotPink,
  },
  stampText: {
    color: colors.textDark,
    fontSize: 13,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  speechBubble: {
    maxWidth: 210,
    backgroundColor: colors.cream,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: colors.textDark,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  speechText: {
    color: colors.textDark,
    fontSize: 17,
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: '900',
  },
  meterBlock: {
    gap: 8,
  },
  meterHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  meterLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  meterValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
  },
  meterTrack: {
    height: 22,
    borderRadius: radii.pill,
    backgroundColor: colors.cream,
    borderWidth: 3,
    borderColor: colors.ink,
    overflow: 'hidden',
  },
  meterFill: {
    height: '100%',
    borderRadius: radii.pill,
  },
  statRow: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.18)',
    paddingHorizontal: 16,
  },
  statLabel: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '900',
  },
  statPositive: {
    color: '#9EFF65',
  },
  statNegative: {
    color: '#FF8F78',
  },
  excuseCard: {
    flex: 1,
    minHeight: 82,
    backgroundColor: '#FFF7E8',
    borderRadius: 13,
    borderWidth: 2,
    borderColor: '#101827',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 8,
  },
  excuseSelected: {
    borderColor: colors.successGreen,
    backgroundColor: '#FFF0B8',
  },
  excuseTitle: {
    color: colors.textDark,
    fontSize: 12,
    lineHeight: 16,
    textAlign: 'center',
    fontWeight: '900',
  },
  characterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.cream,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.ink,
    padding: 10,
    ...shadow.sticker,
  },
  characterThumb: {
    width: 64,
    height: 64,
  },
  characterCopy: {
    flex: 1,
  },
  characterName: {
    color: colors.textDark,
    fontSize: 18,
    fontWeight: '900',
  },
  characterCaption: {
    color: '#744013',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
  },
});
