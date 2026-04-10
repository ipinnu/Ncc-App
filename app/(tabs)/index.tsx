import React from 'react';
import { ScrollView, StyleSheet, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useColors } from '@/hooks/useColors';
import { GreetingHeader } from '@/components/home/GreetingHeader';
import { LiveServiceBanner } from '@/components/home/LiveServiceBanner';
import { QuickActions } from '@/components/home/QuickActions';
import { SermonScroll } from '@/components/home/SermonScroll';
import { UpcomingEvents } from '@/components/home/UpcomingEvents';
import { PrayerWallPreview } from '@/components/home/PrayerWallPreview';

export default function HomeScreen() {
  const colors = useColors();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    // individual sections handle their own data; a global refetch key could be added here
    setTimeout(() => setRefreshing(false), 1000);
  };

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.gold}
          />
        }
      >
        <GreetingHeader />
        <LiveServiceBanner />
        <QuickActions />
        <SermonScroll />
        <UpcomingEvents />
        <PrayerWallPreview />
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: 100 },
});
