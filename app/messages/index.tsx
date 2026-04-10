import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { useAuthStore } from '@/store/authStore';
import { Avatar } from '@/components/common/Avatar';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { timeAgo } from '@/utils/time';
import type { ConversationPreview } from '@/types';

export default function MessagesScreen() {
  const router = useRouter();
  const colors = useColors();
  const userId = useAuthStore((s) => s.user?.id);
  const [conversations, setConversations] = useState<ConversationPreview[]>([]);

  useEffect(() => {
    if (!userId) return;
    supabase
      .from('conversations')
      .select('*')
      .contains('members', [userId])
      .then(({ data }) => {
        setConversations(
          (data ?? []).map((c) => ({ ...c, last_message: null, unread_count: 0 })),
        );
      });
  }, [userId]);

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Messages</Text>
      <FlatList
        data={conversations}
        keyExtractor={(c) => c.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => router.push(`/messages/${item.id}`)}
            activeOpacity={0.7}
          >
            <Avatar name={item.name ?? 'Group'} size={48} />
            <View style={styles.info}>
              <Text style={styles.convName}>{item.name ?? 'Direct message'}</Text>
              <Text style={styles.lastMsg} numberOfLines={1}>
                {item.last_message?.content ?? 'No messages yet'}
              </Text>
            </View>
            {item.unread_count > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.unread_count}</Text>
              </View>
            )}
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No conversations yet</Text>
        }
        contentContainerStyle={styles.list}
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
    paddingBottom: spacing.sm,
  },
  list: { paddingBottom: 40 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
    gap: spacing.sm,
  },
  info: { flex: 1 },
  convName: { fontFamily: fonts.bodyMedium, fontSize: 15, color: colors.text },
  lastMsg: { fontFamily: fonts.body, fontSize: 13, color: colors.textSub, marginTop: 2 },
  badge: {
    backgroundColor: colors.royal,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.white },
  empty: {
    fontFamily: fonts.body,
    fontSize: 14,
    color: colors.textSub,
    textAlign: 'center',
    marginTop: 60,
  },
});
