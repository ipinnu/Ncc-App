import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts, radius, spacing, shadows } from '@constants/theme';
import { useColors } from '@hooks/useColors';
import { formatDuration } from '@utils/format';
import type { Episode } from '@types/index';

interface PodcastCardProps {
  episode: Episode;
  onPress: () => void;
  isPlaying?: boolean;
}

export const PodcastCard: React.FC<PodcastCardProps> = ({
  episode,
  onPress,
  isPlaying = false,
}) => {
  const colors = useColors();
  const styles = getStyles(colors);

  return (
    <TouchableOpacity
      style={[styles.card, isPlaying && styles.cardActive]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Gradient thumbnail */}
      <LinearGradient
        colors={[episode.thumbnail_color, colors.background]}
        style={styles.thumbnail}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
      </LinearGradient>

      {/* Info */}
      <View style={styles.info}>
        <Text style={styles.preacher} numberOfLines={1}>{episode.preacher}</Text>
        <Text style={styles.title} numberOfLines={2}>{episode.title}</Text>
        <Text style={styles.duration}>{formatDuration(episode.duration_seconds)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  card: {
    width: 160,
    marginRight: spacing.sm,
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
    ...shadows.sm,
  },
  cardActive: {
    borderColor: colors.gold,
    ...shadows.glow,
  },
  thumbnail: {
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: {
    fontSize: 28,
  },
  info: {
    padding: spacing.sm,
  },
  preacher: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.gold,
    marginBottom: 2,
  },
  title: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.text,
    lineHeight: 18,
    marginBottom: spacing.xs,
  },
  duration: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.textSub,
  },
});
