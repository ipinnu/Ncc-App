import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? {};

export const config = {
  supabase: {
    url: process.env.EXPO_PUBLIC_SUPABASE_URL ?? '',
    anonKey: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '',
  },
  bibleApi: {
    baseUrl: 'https://api.scripture.api.bible/v1',
    key: process.env.EXPO_PUBLIC_BIBLE_API_KEY ?? '',
    // Bible IDs on api.bible
    bibles: {
      NIV: 'de4e12af7fb64a98-02',
      KJV: 'de4e12af7fb64a98-01',
      AMP: '7142879509583d59-04',
      YCB: 'Yoruba-Contemporary-Bible', // placeholder — use actual ID
    },
  },
  paystack: {
    publicKey: process.env.EXPO_PUBLIC_PAYSTACK_PUBLIC_KEY ?? '',
    baseUrl: 'https://api.paystack.co',
  },
  mux: {
    envKey: process.env.EXPO_PUBLIC_MUX_ENV_KEY ?? '',
    streamBaseUrl: 'https://stream.mux.com',
    imageBaseUrl: 'https://image.mux.com',
  },
  church: {
    name: 'New Covenant Church',
    shortName: 'NCC',
    location: 'Lagos, Nigeria',
    defaultTranslation: 'NIV' as const,
  },
} as const;

export type TranslationKey = keyof typeof config.bibleApi.bibles;
export const TRANSLATIONS: TranslationKey[] = ['NIV', 'KJV', 'AMP', 'YCB'];
