import { useState, useEffect } from 'react';
import { supabase } from '@services/supabase';
import { useAuthStore } from '@store/authStore';
import type { EventWithRSVP } from '@types/index';

export const useEvents = (limit?: number) => {
  const [events, setEvents] = useState<EventWithRSVP[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const userId = useAuthStore((s) => s.user?.id);

  useEffect(() => {
    const fetch = async () => {
      setIsLoading(true);
      let query = supabase
        .from('events')
        .select(`*, event_rsvps(count)`)
        .gte('end_time', new Date().toISOString())
        .order('start_time', { ascending: true });

      if (limit) query = query.limit(limit);

      const { data } = await query;
      const mapped: EventWithRSVP[] = (data ?? []).map((e: any) => ({
        ...e,
        rsvp_count: e.event_rsvps?.[0]?.count ?? 0,
        has_rsvped: false,
      }));
      setEvents(mapped);
      setIsLoading(false);
    };

    fetch();
  }, [limit]);

  const rsvp = async (eventId: string) => {
    if (!userId) return;
    const { error } = await supabase
      .from('event_rsvps')
      .insert({ event_id: eventId, user_id: userId });
    if (!error) {
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId
            ? { ...e, rsvp_count: e.rsvp_count + 1, has_rsvped: true }
            : e,
        ),
      );
    }
  };

  const cancelRsvp = async (eventId: string) => {
    if (!userId) return;
    await supabase
      .from('event_rsvps')
      .delete()
      .eq('event_id', eventId)
      .eq('user_id', userId);
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId
          ? { ...e, rsvp_count: Math.max(0, e.rsvp_count - 1), has_rsvped: false }
          : e,
      ),
    );
  };

  return { events, isLoading, rsvp, cancelRsvp };
};
