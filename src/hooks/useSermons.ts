import { useState, useEffect } from 'react';
import { supabase } from '@services/supabase';
import type { Episode, Series } from '@types/index';

export const useSermons = (type?: 'sermon' | 'podcast') => {
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [series, setSeries] = useState<Series[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEpisodes = async () => {
      setIsLoading(true);
      let query = supabase
        .from('episodes')
        .select('*')
        .order('published_at', { ascending: false });

      if (type) query = query.eq('type', type);

      const { data } = await query.limit(30);
      setEpisodes(data ?? []);
      setIsLoading(false);
    };

    const fetchSeries = async () => {
      const { data } = await supabase.from('series').select('*');
      setSeries(data ?? []);
    };

    fetchEpisodes();
    fetchSeries();
  }, [type]);

  return { episodes, series, isLoading };
};

export const useEpisode = (id: string) => {
  const [episode, setEpisode] = useState<Episode | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    supabase
      .from('episodes')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data }) => {
        setEpisode(data);
        setIsLoading(false);
      });
  }, [id]);

  return { episode, isLoading };
};
