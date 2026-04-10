import { create } from 'zustand';
import type { PlayerTrack } from '@types/index';

type PlaybackState = 'idle' | 'loading' | 'playing' | 'paused';

interface PlayerState {
  track: PlayerTrack | null;
  playbackState: PlaybackState;
  positionMs: number;
  durationMs: number;
  playbackSpeed: 1 | 1.25 | 1.5 | 2;
  isMinimized: boolean;
  queue: PlayerTrack[];
  // Actions
  play: (track: PlayerTrack, queue?: PlayerTrack[]) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  seek: (positionMs: number) => void;
  skip: (seconds: number) => void;
  setSpeed: (speed: PlayerState['playbackSpeed']) => void;
  setPosition: (positionMs: number) => void;
  setDuration: (durationMs: number) => void;
  minimize: () => void;
  expand: () => void;
  playNext: () => void;
  playPrevious: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  track: null,
  playbackState: 'idle',
  positionMs: 0,
  durationMs: 0,
  playbackSpeed: 1,
  isMinimized: false,
  queue: [],

  play: (track, queue = []) => {
    set({ track, playbackState: 'loading', positionMs: 0, queue, isMinimized: false });
  },

  pause: () => set({ playbackState: 'paused' }),

  resume: () => set({ playbackState: 'playing' }),

  stop: () => set({ track: null, playbackState: 'idle', positionMs: 0, durationMs: 0 }),

  seek: (positionMs) => set({ positionMs }),

  skip: (seconds) => {
    const { positionMs, durationMs } = get();
    const next = Math.max(0, Math.min(positionMs + seconds * 1000, durationMs));
    set({ positionMs: next });
  },

  setSpeed: (speed) => set({ playbackSpeed: speed }),

  setPosition: (positionMs) => set({ positionMs }),

  setDuration: (durationMs) => set({ durationMs }),

  minimize: () => set({ isMinimized: true }),

  expand: () => set({ isMinimized: false }),

  playNext: () => {
    const { track, queue } = get();
    if (!track || queue.length === 0) return;
    const idx = queue.findIndex((t) => t.id === track.id);
    const next = queue[idx + 1];
    if (next) set({ track: next, positionMs: 0, playbackState: 'loading' });
  },

  playPrevious: () => {
    const { track, queue, positionMs } = get();
    if (!track || queue.length === 0) return;
    if (positionMs > 5000) {
      set({ positionMs: 0 });
      return;
    }
    const idx = queue.findIndex((t) => t.id === track.id);
    const prev = queue[idx - 1];
    if (prev) set({ track: prev, positionMs: 0, playbackState: 'loading' });
  },
}));
