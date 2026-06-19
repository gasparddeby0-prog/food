import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

import type { Profile } from '@/types/database';

/**
 * Lightweight global store for the authenticated session and the user profile.
 * Auth persistence itself is handled by the Supabase client (AsyncStorage); this
 * store mirrors the in-memory session for synchronous access across the UI.
 */
interface UserState {
  session: Session | null;
  profile: Profile | null;
  /** True until the initial session has been resolved on app launch. */
  isInitializing: boolean;
  setSession: (session: Session | null) => void;
  setProfile: (profile: Profile | null) => void;
  setInitializing: (value: boolean) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  session: null,
  profile: null,
  isInitializing: true,
  setSession: (session) => set({ session }),
  setProfile: (profile) => set({ profile }),
  setInitializing: (value) => set({ isInitializing: value }),
  reset: () => set({ session: null, profile: null }),
}));
