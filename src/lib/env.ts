import Constants from 'expo-constants';

interface ExtraConfig {
  supabaseUrl?: string;
  supabaseAnonKey?: string;
}

const extra = (Constants.expoConfig?.extra ?? {}) as ExtraConfig;

/**
 * Public runtime environment. Values resolve from `app.config.ts` `extra`
 * (populated from EXPO_PUBLIC_* vars) with a direct env fallback for tests.
 *
 * NOTE: only NON-secret values belong here. The Anthropic API key must never
 * reach the client bundle — it stays in Supabase Edge Function secrets.
 */
export const ENV = {
  supabaseUrl: extra.supabaseUrl ?? process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
  supabaseAnonKey:
    extra.supabaseAnonKey ?? process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
} as const;

/** True when the Supabase configuration is present. */
export function isSupabaseConfigured(): boolean {
  return Boolean(ENV.supabaseUrl && ENV.supabaseAnonKey);
}
