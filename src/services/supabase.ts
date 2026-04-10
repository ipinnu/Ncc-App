import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { config } from '@constants/config';
import type { Database } from '@types/database';
import { mockSupabase } from '@/mock/supabaseClient';

const IS_MOCK =
  !config.supabase.url ||
  config.supabase.url.includes('placeholder') ||
  config.supabase.url.includes('your-project');

export const supabase = IS_MOCK
  ? (mockSupabase as any)
  : createClient<Database>(
      config.supabase.url,
      config.supabase.anonKey,
      {
        auth: {
          storage: AsyncStorage,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
        },
      },
    );

// ─── Auth helpers ────────────────────────────────────────────────────────────

export const signUp = (email: string, password: string) =>
  supabase.auth.signUp({ email, password });

export const signIn = (email: string, password: string) =>
  supabase.auth.signInWithPassword({ email, password });

export const signOut = () => supabase.auth.signOut();

export const getSession = () => supabase.auth.getSession();

// ─── Profile helpers ─────────────────────────────────────────────────────────

export const getProfile = async (userId: string) => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .single();
  return { data, error };
};

export const upsertProfile = async (profile: Database['public']['Tables']['profiles']['Insert']) => {
  const { data, error } = await supabase
    .from('profiles')
    .upsert(profile)
    .select()
    .single();
  return { data, error };
};

export const uploadAvatar = async (userId: string, uri: string): Promise<string | null> => {
  const filename = `${userId}/avatar-${Date.now()}.jpg`;
  const response = await fetch(uri);
  const blob = await response.blob();

  const { error } = await supabase.storage
    .from('avatars')
    .upload(filename, blob, { contentType: 'image/jpeg', upsert: true });

  if (error) return null;

  const { data } = supabase.storage.from('avatars').getPublicUrl(filename);
  return data.publicUrl;
};

// ─── Live service helpers ────────────────────────────────────────────────────

export const getLiveService = async (churchId: string) => {
  const { data, error } = await supabase
    .from('live_services')
    .select('*')
    .eq('church_id', churchId)
    .single();
  return { data, error };
};

export const subscribeLiveService = (
  churchId: string,
  callback: (payload: any) => void,
) => {
  return supabase
    .channel('live_service')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'live_services',
        filter: `church_id=eq.${churchId}`,
      },
      callback,
    )
    .subscribe();
};

// ─── Realtime messages ───────────────────────────────────────────────────────

export const subscribeToMessages = (
  conversationId: string,
  callback: (payload: any) => void,
) => {
  return supabase
    .channel(`messages:${conversationId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `conversation_id=eq.${conversationId}`,
      },
      callback,
    )
    .subscribe();
};

// ─── Read-along realtime ─────────────────────────────────────────────────────

export const subscribeReadAlong = (
  churchId: string,
  callback: (payload: any) => void,
) => {
  return supabase
    .channel(`read_along:${churchId}`)
    .on('broadcast', { event: 'verse_update' }, callback)
    .subscribe();
};
