import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { usePlayerStore } from '@store/playerStore';
import { fonts, spacing, shadows } from '@constants/theme';
import { useColors } from '@hooks/useColors';
import { formatDuration } from '@utils/format';

export const MiniPlayer: React.FC = () => {
  const router = useRouter();
  const colors = useColors();
  const { track, playbackState, positionMs, durationMs, pause, resume } = usePlayerStore();

  if (!track) return null;

  const progress = durationMs > 0 ? positionMs / durationMs : 0;
  const isPlaying = playbackState === 'playing';
  const styles = getStyles(colors);

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => router.push(`/player/${track.id}`)}
      activeOpacity={0.95}
    >
      {/* Progress bar at top */}
      <View style={styles.progressBg}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` }]} />
      </View>

      <LinearGradient
        colors={[colors.royalDeep, colors.background]}
        style={styles.inner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      >
        {/* Thumbnail dot */}
        <View style={[styles.dot, { backgroundColor: track.thumbnailColor }]} />

        {/* Track info */}
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>{track.title}</Text>
          <Text style={styles.preacher} numberOfLines={1}>{track.preacher}</Text>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <Text style={styles.time}>
            {formatDuration(Math.floor(positionMs / 1000))}
          </Text>
          <TouchableOpacity
            style={styles.playBtn}
            onPress={(e) => {
              e.stopPropagation();
              isPlaying ? pause() : resume();
            }}
          >
            <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    ...shadows.md,
  },
  progressBg: {
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  progressFill: {
    height: 2,
    backgroundColor: colors.gold,
  },
  inner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 8,
  },
  info: { flex: 1 },
  title: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.text,
  },
  preacher: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  time: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
  },
  playBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: { fontSize: 14 },
});
