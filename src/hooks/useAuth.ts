import { useEffect } from 'react';
import { useAuthStore } from '@store/authStore';

export const useAuth = () => {
  const store = useAuthStore();

  useEffect(() => {
    if (!store.isInitialized) {
      store.initialize();
    }
  }, []);

  return {
    user: store.user,
    profile: store.user?.profile ?? null,
    isAuthenticated: !!store.user,
    isLoading: store.isLoading,
    isInitialized: store.isInitialized,
    signIn: store.signIn,
    signUp: store.signUp,
    signOut: store.signOut,
    setProfile: store.setProfile,
    refreshProfile: store.refreshProfile,
  };
};
