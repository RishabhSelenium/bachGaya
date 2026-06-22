import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

import { colors } from '../../theme';

type SpeechBubbleProps = {
  text: string;
  style?: StyleProp<ViewStyle>;
};

export function SpeechBubble({ style, text }: SpeechBubbleProps) {
  return (
    <View style={[styles.bubble, style]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    maxWidth: 210,
    backgroundColor: colors.cream,
    borderRadius: 24,
    borderWidth: 3,
    borderColor: colors.textDark,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  text: {
    color: colors.textDark,
    fontSize: 17,
    lineHeight: 22,
    textAlign: 'center',
    fontWeight: '900',
  },
});
