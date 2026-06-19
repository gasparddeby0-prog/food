// URL polyfill must be imported before the Supabase client is created in RN.
import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';

import type { Database } from '@/types/database';

import { ENV } from './env';

/**
 * Singleton Supabase client.
 *
 * - Session is persisted in AsyncStorage and auto-refreshed.
 * - `detectSessionInUrl` is disabled (no browser redirect flow on native).
 */
export const supabase = createClient<Database>(ENV.supabaseUrl, ENV.supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
