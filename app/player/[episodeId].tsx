import React from 'react';
import {
  View, Text, TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import Slider from '@react-native-community/slider';
import { usePlayerStore } from '@/store/playerStore';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { formatDuration } from '@/utils/format';

const { width } = Dimensions.get('window');
const SPEEDS = [1, 1.25, 1.5, 2] as const;

export default function PlayerScreen() {
  const router = useRouter();
  const colors = useColors();
  const {
    track, playbackState, positionMs, durationMs,
    playbackSpeed, pause, resume, seek, skip, setSpeed, playNext, playPrevious,
  } = usePlayerStore();

  if (!track) {
    router.back();
    return null;
  }

  const isPlaying = playbackState === 'playing';
  const progress = durationMs > 0 ? positionMs / durationMs : 0;
  const styles = getStyles(colors);

  return (
    <LinearGradient
      colors={[track.thumbnailColor + 'cc', colors.background]}
      style={styles.container}
      start={{ x: 0.5, y: 0 }}
      end={{ x: 0.5, y: 1 }}
    >
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        {/* Close */}
        <TouchableOpacity style={styles.close} onPress={() => router.back()}>
          <Text style={styles.closeText}>↓</Text>
        </TouchableOpacity>

        {/* Artwork */}
        <View style={[styles.artwork, { backgroundColor: track.thumbnailColor + '44' }]}>
          <Text style={styles.artworkEmoji}>🎙</Text>
        </View>

        {/* Track info */}
        <View style={styles.info}>
          <Text style={styles.type}>{track.type === 'sermon' ? 'SERMON' : 'PODCAST'}</Text>
          <Text style={styles.title} numberOfLines={2}>{track.title}</Text>
          <Text style={styles.preacher}>{track.preacher}</Text>
        </View>

        {/* Scrubber */}
        <View style={styles.scrubber}>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={durationMs || 1}
            value={positionMs}
            onSlidingComplete={(val) => seek(val)}
            minimumTrackTintColor={colors.gold}
            maximumTrackTintColor='rgba(255,255,255,0.2)'
            thumbTintColor={colors.gold}
          />
          <View style={styles.times}>
            <Text style={styles.time}>{formatDuration(Math.floor(positionMs / 1000))}</Text>
            <Text style={styles.time}>{formatDuration(Math.floor(durationMs / 1000))}</Text>
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity onPress={playPrevious} style={styles.skipBtn}>
            <Text style={styles.skipText}>⏮</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => skip(-15)} style={styles.skipBtn}>
            <Text style={styles.skipText}>−15</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.playBtn, { backgroundColor: colors.gold }]}
            onPress={() => isPlaying ? pause() : resume()}
          >
            <Text style={styles.playIcon}>{isPlaying ? '⏸' : '▶'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => skip(15)} style={styles.skipBtn}>
            <Text style={styles.skipText}>+15</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={playNext} style={styles.skipBtn}>
            <Text style={styles.skipText}>⏭</Text>
          </TouchableOpacity>
        </View>

        {/* Speed */}
        <View style={styles.speedRow}>
          {SPEEDS.map((s) => (
            <TouchableOpacity
              key={s}
              style={[styles.speedBtn, playbackSpeed === s && styles.speedBtnActive]}
              onPress={() => setSpeed(s)}
            >
              <Text style={[styles.speedText, playbackSpeed === s && styles.speedTextActive]}>
                {s}×
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, alignItems: 'center', paddingHorizontal: spacing.xl },
  close: { alignSelf: 'center', marginTop: spacing.sm, marginBottom: spacing.lg },
  closeText: { fontSize: 24, color: colors.text, opacity: 0.6 },
  artwork: {
    width: width - spacing.xl * 4,
    height: width - spacing.xl * 4,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  artworkEmoji: { fontSize: 80 },
  info: { alignItems: 'center', marginBottom: spacing.xl, paddingHorizontal: spacing.md },
  type: {
    fontFamily: fonts.body,
    fontSize: 11,
    color: colors.gold,
    letterSpacing: 2,
    marginBottom: spacing.xs,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 22,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  preacher: { fontFamily: fonts.body, fontSize: 14, color: colors.textSub },
  scrubber: { width: '100%', marginBottom: spacing.lg },
  slider: { width: '100%', height: 40 },
  times: { flexDirection: 'row', justifyContent: 'space-between', marginTop: -spacing.sm },
  time: { fontFamily: fonts.body, fontSize: 12, color: colors.textSub },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginBottom: spacing.xl,
  },
  skipBtn: { padding: spacing.sm },
  skipText: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.text },
  playBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playIcon: { fontSize: 24 },
  speedRow: { flexDirection: 'row', gap: spacing.sm },
  speedBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.round,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  speedBtnActive: { backgroundColor: colors.royal, borderColor: colors.royal },
  speedText: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub },
  speedTextActive: { color: colors.white },
});
