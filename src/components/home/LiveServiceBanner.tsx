import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { supabase } from '@services/supabase';
import { useLiveServiceRealtime } from '@hooks/useRealtime';
import { LiveBadge } from '@components/common/LiveBadge';
import { fonts, spacing, radius, shadows } from '@constants/theme';
import { useColors } from '@hooks/useColors';
import { formatViewerCount } from '@utils/format';
import { countdown } from '@utils/time';
import type { LiveService } from '@types/index';

const CHURCH_ID = 'NCC_CHURCH_ID'; // replace with real ID from config/env

export const LiveServiceBanner: React.FC = () => {
  const router = useRouter();
  const colors = useColors();
  const [service, setService] = useState<LiveService | null>(null);
  const [nextServiceTime] = useState('2025-03-23T09:00:00.000Z'); // TODO: pull from events

  useEffect(() => {
    supabase
      .from('live_services')
      .select('*')
      .eq('church_id', CHURCH_ID)
      .single()
      .then(({ data }) => setService(data));
  }, []);

  useLiveServiceRealtime(CHURCH_ID, setService);

  const styles = getStyles(colors);

  if (!service) return null;

  if (service.is_live) {
    return (
      <TouchableOpacity
        style={styles.wrapper}
        onPress={() => router.push(`/player/${service.id}`)}
        activeOpacity={0.9}
      >
        <LinearGradient
          colors={['#b32000dd', '#0d0d7add']}
          style={styles.banner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.topRow}>
            <LiveBadge />
            <Text style={styles.viewers}>
              👁 {formatViewerCount(service.viewer_count)} watching
            </Text>
          </View>
          <Text style={styles.title}>{service.title}</Text>
          <Text style={styles.preacher}>Preaching: {service.preacher}</Text>
          <TouchableOpacity style={styles.joinBtn} activeOpacity={0.85}>
            <Text style={styles.joinBtnText}>Join service →</Text>
          </TouchableOpacity>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  // Not live — show countdown
  return (
    <View style={styles.wrapper}>
      <LinearGradient
        colors={[colors.royalDeep + 'dd', colors.background + 'dd']}
        style={styles.banner}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.nextLabel}>Next service</Text>
        <Text style={styles.countdown}>{countdown(nextServiceTime)}</Text>
        <Text style={styles.nextTitle}>Sunday Worship Service</Text>
      </LinearGradient>
    </View>
  );
};

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  wrapper: {
    marginHorizontal: spacing.md,
    marginBottom: spacing.lg,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadows.md,
  },
  banner: {
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(200,168,75,0.3)',
    borderRadius: radius.xl,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  viewers: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.text,
    opacity: 0.8,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 20,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  preacher: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.gold,
    marginBottom: spacing.md,
  },
  joinBtn: {
    alignSelf: 'flex-start',
    backgroundColor: colors.scarlet,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.round,
  },
  joinBtnText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    color: colors.white,
    letterSpacing: 0.5,
  },
  nextLabel: {
    fontFamily: fonts.body,
    fontSize: 12,
    color: colors.gold,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.xs,
  },
  countdown: {
    fontFamily: fonts.display,
    fontSize: 36,
    color: colors.text,
  },
  nextTitle: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSub,
    marginTop: spacing.xs,
  },
});
