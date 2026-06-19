import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { colors, spacing } from '@/lib/theme';

interface ScreenProps {
  children: ReactNode;
  /** Disable the default horizontal padding (e.g. for full-bleed lists). */
  noPadding?: boolean;
}

/** Themed safe-area screen wrapper used across the app. */
export function Screen({ children, noPadding = false }: ScreenProps) {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <View style={[styles.content, noPadding && styles.noPadding]}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.md,
  },
  noPadding: {
    paddingHorizontal: 0,
  },
});
