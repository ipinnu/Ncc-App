import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@services/supabase';
import { useAuthStore } from '@store/authStore';
import type { PrayerRequestWithCount } from '@types/index';

type Filter = 'All' | 'My Church' | 'Answered';

export const usePrayer = (filter: Filter = 'All') => {
  const [requests, setRequests] = useState<PrayerRequestWithCount[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const userId = useAuthStore((s) => s.user?.id);

  const fetchRequests = useCallback(async () => {
    setIsLoading(true);
    let query = supabase
      .from('prayer_requests')
      .select(`
        *,
        prayer_interactions(count),
        profiles(full_name, avatar_url)
      `)
      .order('created_at', { ascending: false });

    if (filter === 'Answered') query = query.eq('is_answered', true);
    else query = query.eq('is_answered', false);

    const { data } = await query.limit(50);

    const mapped: PrayerRequestWithCount[] = (data ?? []).map((r: any) => ({
      ...r,
      prayer_count: r.prayer_interactions?.[0]?.count ?? 0,
      has_prayed: false, // fetched separately below
      author_name: r.is_anonymous ? 'Anonymous' : (r.profiles?.full_name ?? 'Member'),
    }));

    setRequests(mapped);
    setIsLoading(false);
  }, [filter]);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const submitRequest = async (content: string, isAnonymous: boolean) => {
    if (!userId) return;
    const { error } = await supabase.from('prayer_requests').insert({
      user_id: userId,
      content,
      is_anonymous: isAnonymous,
      is_answered: false,
      church_id: 'NCC_CHURCH_ID', // replace with actual church ID from config
    });
    if (!error) fetchRequests();
    return error;
  };

  const prayForRequest = async (requestId: string) => {
    if (!userId) return;
    await supabase.from('prayer_interactions').insert({
      request_id: requestId,
      user_id: userId,
    });
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? { ...r, prayer_count: r.prayer_count + 1, has_prayed: true }
          : r,
      ),
    );
  };

  return { requests, isLoading, submitRequest, prayForRequest, refresh: fetchRequests };
};
