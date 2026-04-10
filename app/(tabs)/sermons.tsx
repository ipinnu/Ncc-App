import React, { useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity,
  StyleSheet, ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PodcastCard } from '@/components/common/PodcastCard';
import { useSermons } from '@/hooks/useSermons';
import { usePlayerStore } from '@/store/playerStore';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import type { Episode } from '@/types';

type Tab = 'Sermons' | 'Podcasts' | 'Series';
const TABS: Tab[] = ['Sermons', 'Podcasts', 'Series'];

export default function SermonsScreen() {
  const colors = useColors();
  const [activeTab, setActiveTab] = useState<Tab>('Sermons');
  const { episodes, series, isLoading } = useSermons(
    activeTab === 'Sermons' ? 'sermon' : activeTab === 'Podcasts' ? 'podcast' : undefined,
  );
  const { track, play } = usePlayerStore();

  const handlePlay = (ep: Episode) =>
    play({
      id: ep.id,
      title: ep.title,
      preacher: ep.preacher,
      muxPlaybackId: ep.mux_playback_id,
      thumbnailColor: ep.thumbnail_color,
      durationSeconds: ep.duration_seconds,
      type: ep.type,
    }, episodes.map((e) => ({
      id: e.id,
      title: e.title,
      preacher: e.preacher,
      muxPlaybackId: e.mux_playback_id,
      thumbnailColor: e.thumbnail_color,
      durationSeconds: e.duration_seconds,
      type: e.type,
    })));

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.screenTitle}>Media Library</Text>

      {/* Tabs */}
      <View style={styles.tabRow}>
        {TABS.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tab, activeTab === t && styles.tabActive]}
            onPress={() => setActiveTab(t)}
          >
            <Text style={[styles.tabText, activeTab === t && styles.tabTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {isLoading ? (
        <ActivityIndicator color={colors.gold} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={activeTab === 'Series' ? [] : episodes}
          keyExtractor={(ep) => ep.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <PodcastCard
              episode={item}
              isPlaying={track?.id === item.id}
              onPress={() => handlePlay(item)}
            />
          )}
          ListEmptyComponent={
            activeTab === 'Series' ? (
              <Text style={styles.emptyText}>Series view coming soon</Text>
            ) : (
              <Text style={styles.emptyText}>No episodes yet</Text>
            )
          }
        />
      )}
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  screenTitle: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  tabActive: { backgroundColor: colors.royal, borderColor: colors.royal },
  tabText: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub },
  tabTextActive: { color: colors.white },
  list: { paddingHorizontal: spacing.md, paddingBottom: 100 },
  row: { justifyContent: 'space-between', marginBottom: spacing.sm },
  emptyText: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSub,
    textAlign: 'center',
    marginTop: 40,
  },
});
