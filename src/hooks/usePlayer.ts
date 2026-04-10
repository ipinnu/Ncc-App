import { useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import { usePlayerStore } from '@store/playerStore';
import { getStreamUrl } from '@services/mux';

export const usePlayer = () => {
  const store = usePlayerStore();
  const soundRef = useRef<Audio.Sound | null>(null);

  useEffect(() => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
    });
  }, []);

  // Load and play when track changes
  useEffect(() => {
    if (!store.track) return;

    const load = async () => {
      if (soundRef.current) {
        await soundRef.current.unloadAsync();
      }

      const { sound } = await Audio.Sound.createAsync(
        { uri: getStreamUrl(store.track!.muxPlaybackId) },
        { shouldPlay: true, rate: store.playbackSpeed },
        (status) => {
          if (!status.isLoaded) return;
          store.setPosition(status.positionMillis ?? 0);
          store.setDuration(status.durationMillis ?? 0);
          if (status.didJustFinish) {
            store.playNext();
          }
        },
      );

      soundRef.current = sound;
      store.resume();
    };

    load();

    return () => {
      soundRef.current?.unloadAsync();
    };
  }, [store.track?.id]);

  // Sync play/pause
  useEffect(() => {
    if (!soundRef.current) return;
    if (store.playbackState === 'playing') {
      soundRef.current.playAsync();
    } else if (store.playbackState === 'paused') {
      soundRef.current.pauseAsync();
    }
  }, [store.playbackState]);

  // Sync speed
  useEffect(() => {
    soundRef.current?.setRateAsync(store.playbackSpeed, true);
  }, [store.playbackSpeed]);

  return store;
};
