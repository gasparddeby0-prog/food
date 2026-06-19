import { Stack } from 'expo-router';

import { colors } from '@/lib/theme';

/** Auth flow stack: sign-in, sign-up and onboarding (implemented in Phase 2). */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="sign-in" options={{ title: 'Connexion' }} />
      <Stack.Screen name="sign-up" options={{ title: 'Inscription' }} />
      <Stack.Screen name="onboarding" options={{ title: 'Bienvenue' }} />
    </Stack>
  );
}
