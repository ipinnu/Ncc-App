import { create } from 'zustand';

interface AppState {
  isOnline: boolean;
  fontSize: 'sm' | 'md' | 'lg';
  // NCC is dark-mode first — light mode is optional
  colorScheme: 'dark' | 'light';
  notificationsEnabled: boolean;
  // Actions
  setOnline: (val: boolean) => void;
  setFontSize: (size: AppState['fontSize']) => void;
  toggleColorScheme: () => void;
  setNotificationsEnabled: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  isOnline: true,
  fontSize: 'md',
  colorScheme: 'dark',
  notificationsEnabled: true,

  setOnline: (val) => set({ isOnline: val }),
  setFontSize: (size) => set({ fontSize: size }),
  toggleColorScheme: () =>
    set((s) => ({ colorScheme: s.colorScheme === 'dark' ? 'light' : 'dark' })),
  setNotificationsEnabled: (val) => set({ notificationsEnabled: val }),
}));
