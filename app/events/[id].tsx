import React, { useState, useEffect } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, ActivityIndicator, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '@/services/supabase';
import { useAuthStore } from '@/store/authStore';
import { fonts, spacing, radius, eventCategoryColors } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { formatFullDate, formatEventTime } from '@/utils/time';
import type { EventWithRSVP } from '@/types';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const colors = useColors();
  const userId = useAuthStore((s) => s.user?.id);
  const [event, setEvent] = useState<EventWithRSVP | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('events')
      .select('*, event_rsvps(count)')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        if (data) {
          setEvent({ ...data, rsvp_count: (data as any).event_rsvps?.[0]?.count ?? 0, has_rsvped: false });
        }
        setIsLoading(false);
      });
  }, [id]);

  const handleRSVP = async () => {
    if (!userId || !event) return;
    const { error } = await supabase.from('event_rsvps').insert({ event_id: event.id, user_id: userId });
    if (!error) {
      setEvent((e) => e ? { ...e, rsvp_count: e.rsvp_count + 1, has_rsvped: true } : e);
    } else {
      Alert.alert('Already registered', 'You have already RSVP\'d for this event.');
    }
  };

  const styles = getStyles(colors);

  if (isLoading) return <ActivityIndicator color={colors.gold} style={{ flex: 1, backgroundColor: colors.background }} />;
  if (!event) return null;

  const categoryColor = eventCategoryColors[event.category] ?? colors.royal;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView>
        {/* Hero */}
        <LinearGradient
          colors={[categoryColor + 'aa', colors.background]}
          style={styles.hero}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        >
          <TouchableOpacity style={styles.back} onPress={() => router.back()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
            <Text style={styles.categoryText}>{event.category}</Text>
          </View>
          <Text style={styles.title}>{event.title}</Text>
        </LinearGradient>

        {/* Details */}
        <View style={styles.body}>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>📅</Text>
            <Text style={styles.metaValue}>{formatFullDate(event.start_time)}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>⏰</Text>
            <Text style={styles.metaValue}>{formatEventTime(event.start_time, event.end_time)}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>📍</Text>
            <Text style={styles.metaValue}>{event.location}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>👥</Text>
            <Text style={styles.metaValue}>{event.rsvp_count} people going</Text>
          </View>

          {event.description && (
            <Text style={styles.description}>{event.description}</Text>
          )}

          <TouchableOpacity
            style={[styles.rsvpBtn, event.has_rsvped && styles.rsvpBtnDone]}
            onPress={handleRSVP}
            disabled={event.has_rsvped}
            activeOpacity={0.85}
          >
            <Text style={styles.rsvpBtnText}>
              {event.has_rsvped ? "✓ You're going!" : "I'm going →"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  hero: { padding: spacing.xl, paddingTop: spacing.xxl, minHeight: 200 },
  back: { marginBottom: spacing.lg },
  backText: { fontFamily: fonts.body, fontSize: 14, color: colors.text, opacity: 0.7 },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: radius.round,
    marginBottom: spacing.sm,
  },
  categoryText: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.white },
  title: { fontFamily: fonts.display, fontSize: 26, color: colors.text },
  body: { padding: spacing.xl, gap: spacing.md },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  metaLabel: { fontSize: 16, width: 24 },
  metaValue: { fontFamily: fonts.body, fontSize: 14, color: colors.text, flex: 1 },
  description: {
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    opacity: 0.8,
    lineHeight: 22,
    marginTop: spacing.sm,
  },
  rsvpBtn: {
    backgroundColor: colors.gold,
    paddingVertical: spacing.md + 2,
    borderRadius: radius.round,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  rsvpBtnDone: { backgroundColor: colors.royal },
  rsvpBtnText: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.background },
});
