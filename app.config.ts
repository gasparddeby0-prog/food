import type { ConfigContext, ExpoConfig } from 'expo/config';

/**
 * Dynamic Expo configuration.
 *
 * Public configuration values (Supabase URL + anon key) are injected from
 * `EXPO_PUBLIC_*` environment variables. These are safe to ship in the client
 * bundle: the anon key only grants access permitted by Row Level Security.
 *
 * The secret `ANTHROPIC_API_KEY` is NEVER referenced here — it lives only in
 * Supabase Edge Function secrets on the server side.
 */
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'NutriAI',
  slug: 'nutri-ai',
  scheme: 'nutriai',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.nutriai.app',
    // Required for "Sign in with Apple".
    usesAppleSignIn: true,
    infoPlist: {
      // Clear, App Store review friendly permission strings (French UI).
      NSCameraUsageDescription:
        'NutriAI utilise la caméra pour photographier vos repas et scanner les codes-barres des produits.',
      NSPhotoLibraryUsageDescription:
        'NutriAI accède à vos photos pour analyser des repas déjà pris en photo.',
      // No custom/non-exempt encryption — speeds up TestFlight submission.
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    package: 'com.nutriai.app',
    adaptiveIcon: {
      backgroundColor: '#2D6A4F',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    permissions: ['CAMERA', 'READ_EXTERNAL_STORAGE', 'WRITE_EXTERNAL_STORAGE'],
    predictiveBackGestureEnabled: false,
  },
  web: {
    favicon: './assets/favicon.png',
    bundler: 'metro',
  },
  plugins: [
    'expo-router',
    'expo-apple-authentication',
    [
      'expo-splash-screen',
      {
        image: './assets/splash-icon.png',
        backgroundColor: '#FAF7F2',
        imageWidth: 180,
      },
    ],
    [
      'expo-camera',
      {
        cameraPermission:
          'NutriAI utilise la caméra pour photographier vos repas et scanner les codes-barres.',
      },
    ],
    [
      'expo-image-picker',
      {
        photosPermission:
          'NutriAI accède à vos photos pour analyser des repas déjà pris en photo.',
      },
    ],
    'expo-notifications',
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    // Read in src/lib/env.ts via expo-constants.
    supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL,
    supabaseAnonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  },
});
