import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { Card } from '@/components/common/Card';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import type { Ministry } from '@/types';

export default function CommunityScreen() {
  const router = useRouter();
  const colors = useColors();
  const [ministries, setMinistries] = useState<Ministry[]>([]);

  useEffect(() => {
    supabase.from('ministries').select('*').then(({ data }) => setMinistries(data ?? []));
  }, []);

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Get Involved</Text>
      <Text style={styles.subtitle}>Find your place in the body</Text>
      <FlatList
        data={ministries}
        keyExtractor={(m) => m.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.cardWrapper}
            onPress={() => router.push(`/community/${item.id}`)}
            activeOpacity={0.8}
          >
            <Card style={styles.card}>
              <Text style={styles.icon}>{item.icon}</Text>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.count}>{item.member_count} members</Text>
            </Card>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>Ministries coming soon</Text>
        }
      />
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  title: {
    fontFamily: fonts.display,
    fontSize: 24,
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
  },
  subtitle: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: colors.textSub,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.md,
  },
  list: { paddingHorizontal: spacing.md, paddingBottom: 40 },
  row: { justifyContent: 'space-between', marginBottom: spacing.sm },
  cardWrapper: { width: '48%' },
  card: { gap: spacing.xs },
  icon: { fontSize: 28, marginBottom: spacing.xs },
  name: { fontFamily: fonts.bodyMedium, fontSize: 14, color: colors.text },
  desc: { fontFamily: fonts.body, fontSize: 12, color: colors.textSub, lineHeight: 18 },
  count: { fontFamily: fonts.body, fontSize: 11, color: colors.gold, marginTop: spacing.xs },
  empty: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSub,
    textAlign: 'center',
    marginTop: 60,
  },
});
