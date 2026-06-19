// URL polyfill must be imported before the Supabase client is created in RN.
import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database';

import { ENV, isSupabaseConfigured } from './env';

/**
 * Fallback values used ONLY when the project has not been configured yet (no
 * `.env`). They let the app boot (so the UI shell is browsable) instead of
 * throwing at import time. Any real network call will fail until valid
 * EXPO_PUBLIC_SUPABASE_* values are provided — use `isSupabaseConfigured()` to
 * guard features that require the backend.
 */
const FALLBACK_URL = 'https://placeholder.supabase.co';
const FALLBACK_ANON_KEY = 'public-anon-key-placeholder';

if (!isSupabaseConfigured() && __DEV__) {
  console.warn(
    '[supabase] Configuration manquante. Copiez .env.example vers .env et ' +
      'renseignez EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY.',
  );
}

/**
 * Singleton Supabase client.
 *
 * - Session is persisted in AsyncStorage and auto-refreshed.
 * - `detectSessionInUrl` is disabled (no browser redirect flow on native).
 */
export const supabase = createClient<Database>(
  ENV.supabaseUrl || FALLBACK_URL,
  ENV.supabaseAnonKey || FALLBACK_ANON_KEY,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
