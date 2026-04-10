export const brand = {
  royal: '#1a1aaa',
  royalDeep: '#0d0d7a',
  royalLight: '#3d3dcc',
  gold: '#c8a84b',
  goldLight: '#e0be6a',
  scarlet: '#b32000',
  white: '#ffffff',
  black: '#000000',
} as const;

export const darkColors = {
  ...brand,
  background: '#0a0a18',
  surface: '#12122e',
  card: '#1c1c3a',
  cardBorder: 'rgba(200,168,75,0.18)',
  text: '#ede9e0',
  textSub: '#8a8aaa',
  tabBar: '#0e0e26',
  // legacy aliases so existing code doesn't break immediately
  dark: '#0a0a18',
  mid: '#1c1c3a',
  cream: '#ede9e0',
  muted: '#8a8aaa',
  cardBg: '#1c1c3a',
  olive: '#2d6a2d',
  oliveLight: '#4a994a',
} as const;

export const lightColors = {
  ...brand,
  background: '#f2f0eb',
  surface: '#ffffff',
  card: '#ffffff',
  cardBorder: 'rgba(13,13,122,0.1)',
  text: '#0d0d3a',
  textSub: '#5c5c80',
  tabBar: '#ffffff',
  // legacy aliases
  dark: '#f2f0eb',
  mid: '#e8e6e0',
  cream: '#0d0d3a',
  muted: '#5c5c80',
  cardBg: '#ffffff',
  olive: '#2d6a2d',
  oliveLight: '#4a994a',
} as const;

export type AppColors = typeof darkColors;

export const getColors = (scheme: 'dark' | 'light'): AppColors =>
  scheme === 'dark' ? darkColors : lightColors;

// Default export for dark mode (backward compat - some files use this directly for non-themed styles)
export const colors = darkColors;

export const fonts = {
  display: 'PlayfairDisplay_700Bold',
  displayItalic: 'PlayfairDisplay_400Italic',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  scripture: 'CrimsonPro_400Regular_Italic',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  round: 9999,
} as const;

export const shadows = {
  sm: {
    shadowColor: brand.gold,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: brand.gold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  glow: {
    shadowColor: brand.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;

export const gradients = {
  darkToNavy: [darkColors.background, darkColors.royalDeep] as [string, string],
  navyToRoyal: [darkColors.royalDeep, darkColors.royal] as [string, string],
  goldShimmer: ['#c8a84b', '#e0be6a', '#c8a84b'] as [string, string, string],
  sermonCard: ['rgba(26,26,170,0.9)', 'rgba(10,10,24,0.95)'] as [string, string],
  liveGradient: ['#b32000', '#e03800'] as [string, string],
} as const;

export const eventCategoryColors: Record<string, string> = {
  Worship: brand.royal,
  Prayer: '#2d6a2d',
  Youth: brand.gold,
  Special: brand.scarlet,
  Conference: '#7c3aed',
};
