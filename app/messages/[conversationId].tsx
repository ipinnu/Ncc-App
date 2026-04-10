import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, FlatList, TextInput,
  TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/services/supabase';
import { useAuthStore } from '@/store/authStore';
import { useMessagesRealtime } from '@/hooks/useRealtime';
import { fonts, spacing, radius } from '@/constants/theme';
import { useColors } from '@/hooks/useColors';
import { timeAgo } from '@/utils/time';
import type { MessageWithSender } from '@/types';

export default function ConversationScreen() {
  const { conversationId } = useLocalSearchParams<{ conversationId: string }>();
  const router = useRouter();
  const colors = useColors();
  const userId = useAuthStore((s) => s.user?.id);
  const [messages, setMessages] = useState<MessageWithSender[]>([]);
  const [text, setText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    supabase
      .from('messages')
      .select('*, profiles(full_name, avatar_url)')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true })
      .then(({ data }) => {
        setMessages((data as any) ?? []);
      });
  }, [conversationId]);

  useMessagesRealtime(conversationId, (msg) => {
    setMessages((prev) => [...prev, msg]);
    setTimeout(() => flatListRef.current?.scrollToEnd(), 100);
  });

  const send = async () => {
    if (!text.trim() || !userId) return;
    const msg = {
      conversation_id: conversationId,
      sender_id: userId,
      content: text.trim(),
      type: 'text' as const,
    };
    setText('');
    await supabase.from('messages').insert(msg);
  };

  const styles = getStyles(colors);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.kav}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const isMine = item.sender_id === userId;
            return (
              <View style={[styles.bubble, isMine ? styles.bubbleMine : styles.bubbleTheirs]}>
                {!isMine && (
                  <Text style={styles.senderName}>
                    {(item as any).profiles?.full_name ?? 'Member'}
                  </Text>
                )}
                <Text style={[styles.bubbleText, isMine && styles.bubbleTextMine]}>
                  {item.content}
                </Text>
                <Text style={styles.bubbleTime}>{timeAgo(item.created_at)}</Text>
              </View>
            );
          }}
        />

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Type a message…"
            placeholderTextColor={colors.textSub}
            multiline
          />
          <TouchableOpacity
            style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]}
            onPress={send}
            disabled={!text.trim()}
          >
            <Text style={styles.sendIcon}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const getStyles = (colors: ReturnType<typeof useColors>) => StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  backText: { fontFamily: fonts.body, fontSize: 14, color: colors.textSub },
  kav: { flex: 1 },
  list: { padding: spacing.md, paddingBottom: spacing.md, gap: spacing.sm },
  bubble: {
    maxWidth: '78%',
    padding: spacing.sm + 2,
    borderRadius: radius.lg,
  },
  bubbleMine: {
    backgroundColor: colors.royal,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  bubbleTheirs: {
    backgroundColor: colors.surface,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
  },
  senderName: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.gold, marginBottom: 2 },
  bubbleText: { fontFamily: fonts.body, fontSize: 14, color: colors.text },
  bubbleTextMine: { color: colors.white },
  bubbleTime: { fontFamily: fonts.body, fontSize: 10, color: colors.textSub, marginTop: 4, textAlign: 'right' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontFamily: fonts.body,
    fontSize: 15,
    color: colors.text,
    maxHeight: 100,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.royal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { opacity: 0.4 },
  sendIcon: { fontFamily: fonts.bodyMedium, fontSize: 16, color: colors.white },
});
