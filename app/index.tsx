import { Redirect } from 'expo-router';

/**
 * Entry route.
 *
 * Phase 1: redirect straight to the main tabs so the app shell is browsable.
 * Phase 2 will replace this with auth-aware routing (onboarding / sign-in vs
 * the authenticated tab navigator).
 */
export default function Index() {
  return <Redirect href="/(tabs)/journal" />;
}
