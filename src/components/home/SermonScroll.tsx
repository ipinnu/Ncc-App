import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Section } from '@components/common/Section';
import { PodcastCard } from '@components/common/PodcastCard';
import { spacing } from '@constants/theme';
import { useSermons } from '@hooks/useSermons';
import { usePlayerStore } from '@store/playerStore';

export const SermonScroll: React.FC = () => {
  const router = useRouter();
  const { episodes } = useSermons('sermon');
  const { track, play } = usePlayerStore();

  return (
    <Section title="Latest Sermons" onSeeAll={() => router.push('/(tabs)/sermons')}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {episodes.slice(0, 6).map((ep) => (
          <PodcastCard
            key={ep.id}
            episode={ep}
            isPlaying={track?.id === ep.id}
            onPress={() =>
              play({
                id: ep.id,
                title: ep.title,
                preacher: ep.preacher,
                muxPlaybackId: ep.mux_playback_id,
                thumbnailColor: ep.thumbnail_color,
                durationSeconds: ep.duration_seconds,
                type: 'sermon',
              })
            }
          />
        ))}
      </ScrollView>
    </Section>
  );
};

const styles = StyleSheet.create({
  scroll: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xs,
  },
});
