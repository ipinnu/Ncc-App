import { create } from 'zustand';
import { supabase, getProfile } from '@services/supabase';
import type { AuthUser, Profile } from '@types/index';

interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isInitialized: boolean;
  // Actions
  initialize: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  setProfile: (profile: Profile) => void;
  refreshProfile: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: false,
  isInitialized: false,

  initialize: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session?.user) {
      const { data: profile } = await getProfile(data.session.user.id);
      set({
        user: {
          id: data.session.user.id,
          email: data.session.user.email ?? '',
          profile: profile ?? null,
        },
        isInitialized: true,
      });
    } else {
      set({ isInitialized: true });
    }

    // Listen for auth state changes
    supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const { data: profile } = await getProfile(session.user.id);
        set({
          user: {
            id: session.user.id,
            email: session.user.email ?? '',
            profile: profile ?? null,
          },
        });
      } else if (event === 'SIGNED_OUT') {
        set({ user: null });
      }
    });
  },

  signIn: async (email, password) => {
    set({ isLoading: true });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    set({ isLoading: false });
    return { error: error?.message ?? null };
  },

  signUp: async (email, password) => {
    set({ isLoading: true });
    const { error } = await supabase.auth.signUp({ email, password });
    set({ isLoading: false });
    return { error: error?.message ?? null };
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },

  setProfile: (profile) => {
    set((state) => ({
      user: state.user ? { ...state.user, profile } : null,
    }));
  },

  refreshProfile: async () => {
    const userId = get().user?.id;
    if (!userId) return;
    const { data } = await getProfile(userId);
    if (data) get().setProfile(data);
  },
}));
