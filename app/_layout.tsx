import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import {
  useFonts,
  PlayfairDisplay_700Bold,
  PlayfairDisplay_400Italic,
} from '@expo-google-fonts/playfair-display';
import {
  DMSans_400Regular,
  DMSans_500Medium,
} from '@expo-google-fonts/dm-sans';
import {
  CrimsonPro_400Regular_Italic,
} from '@expo-google-fonts/crimson-pro';
import { useAuthStore } from '@/store/authStore';
import { useBibleStore } from '@/store/bibleStore';
import { useAppStore } from '@/store/appStore';
import '../global.css';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const initialize = useAuthStore((s) => s.initialize);
  const loadDailyVerse = useBibleStore((s) => s.loadDailyVerse);
  const colorScheme = useAppStore((s) => s.colorScheme);
  const [ready, setReady] = useState(false);

  const [fontsLoaded] = useFonts({
    PlayfairDisplay_700Bold,
    PlayfairDisplay_400Italic,
    DMSans_400Regular,
    DMSans_500Medium,
    CrimsonPro_400Regular_Italic,
  });

  useEffect(() => {
    initialize();
    loadDailyVerse();
  }, []);

  useEffect(() => {
    // Show app once fonts load, or after 3s fallback (system fonts)
    if (fontsLoaded) {
      SplashScreen.hideAsync();
      setReady(true);
    }
  }, [fontsLoaded]);

  useEffect(() => {
    const t = setTimeout(() => {
      SplashScreen.hideAsync();
      setReady(true);
    }, 3000);
    return () => clearTimeout(t);
  }, []);

  if (!ready) return <View style={{ flex: 1, backgroundColor: '#0a0a18' }} />;

  return (
    <>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="events/[id]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="player/[episodeId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="community/[ministryId]" options={{ presentation: 'modal' }} />
        <Stack.Screen name="messages/[conversationId]" />
      </Stack>
    </>
  );
}
