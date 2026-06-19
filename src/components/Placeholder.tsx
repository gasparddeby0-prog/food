import { StyleSheet, Text, View } from 'react-native';

import { Screen } from './Screen';
import { colors, spacing, typography } from '@/lib/theme';

interface PlaceholderProps {
  emoji: string;
  title: string;
  description: string;
  /** Which roadmap phase will implement this screen. */
  phase: string;
}

/** Temporary screen scaffold shown until a feature is implemented. */
export function Placeholder({ emoji, title, description, phase }: PlaceholderProps) {
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.emoji}>{emoji}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{phase}</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  emoji: {
    fontSize: 56,
    marginBottom: spacing.sm,
  },
  title: {
    ...typography.title,
    color: colors.primary,
    textAlign: 'center',
  },
  description: {
    ...typography.body,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  badge: {
    marginTop: spacing.md,
    backgroundColor: colors.primaryLight,
    borderRadius: 999,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    color: colors.surface,
    fontWeight: '600',
  },
});
