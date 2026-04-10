import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { View, ActivityIndicator } from 'react-native';
import { useColors } from '@/hooks/useColors';

export default function Index() {
  const { isInitialized, user } = useAuthStore();
  const colors = useColors();
  const isAuthenticated = !!user;

  if (!isInitialized) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator color={colors.gold} />
      </View>
    );
  }

  if (!isAuthenticated) return <Redirect href="/(auth)" />;
  if (!user?.profile) return <Redirect href="/(auth)/onboarding" />;
  return <Redirect href="/(tabs)" />;
}
