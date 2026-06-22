import { ReactNode } from 'react';
import {
  Image,
  ImageSourcePropType,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { colors } from '../theme/tokens';

type ScreenShellProps = {
  children: ReactNode;
  background?: ImageSourcePropType;
  scroll?: boolean;
};

export function ScreenShell({ children, background, scroll = true }: ScreenShellProps) {
  const content = (
    <SafeAreaView style={styles.safeArea}>
      {scroll ? (
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.phoneFrame}>{children}</View>
        </ScrollView>
      ) : (
        <View style={styles.centerContent}>
          <View style={styles.phoneFrame}>{children}</View>
        </View>
      )}
    </SafeAreaView>
  );

  return (
    <View style={styles.root}>
      {background ? <Image source={background} style={styles.backdrop} resizeMode="cover" /> : null}
      {content}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    width: '100%',
    overflow: 'hidden',
    backgroundColor: colors.backgroundDark,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    width: '100%',
    height: '100%',
    opacity: 0.16,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  phoneFrame: {
    width: '100%',
    maxWidth: 430,
    flexGrow: 1,
    flexShrink: 1,
  },
});
