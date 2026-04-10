import { useEffect, useRef } from 'react';
import { supabase, subscribeLiveService, subscribeReadAlong } from '@services/supabase';
import { useBibleStore } from '@store/bibleStore';
import type { LiveService } from '@types/index';
import type { RealtimeChannel } from '@supabase/supabase-js';

export const useLiveServiceRealtime = (
  churchId: string,
  onUpdate: (service: LiveService) => void,
) => {
  const channelRef = useRef<RealtimeChannel | null>(null);

  useEffect(() => {
    channelRef.current = subscribeLiveService(churchId, (payload) => {
      if (payload.new) onUpdate(payload.new as LiveService);
    });
    return () => {
      channelRef.current?.unsubscribe();
    };
  }, [churchId]);
};

export const useReadAlongRealtime = (churchId: string) => {
  const syncReadAlongVerse = useBibleStore((s) => s.syncReadAlongVerse);
  const channelRef = useRef<RealtimeChannel | null>(null);

  useEffect(() => {
    channelRef.current = subscribeReadAlong(churchId, ({ payload }) => {
      if (payload?.verseId && payload?.count !== undefined) {
        syncReadAlongVerse(payload.verseId, payload.count);
      }
    });
    return () => {
      channelRef.current?.unsubscribe();
    };
  }, [churchId]);
};

export const useMessagesRealtime = (
  conversationId: string,
  onNewMessage: (msg: any) => void,
) => {
  const channelRef = useRef<RealtimeChannel | null>(null);

  useEffect(() => {
    if (!conversationId) return;
    channelRef.current = supabase
      .channel(`messages:${conversationId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${conversationId}`,
        },
        (payload) => onNewMessage(payload.new),
      )
      .subscribe();
    return () => {
      channelRef.current?.unsubscribe();
    };
  }, [conversationId]);
};
