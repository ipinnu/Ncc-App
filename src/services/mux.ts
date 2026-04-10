import { config } from '@constants/config';

// ─── Playback URL builders ────────────────────────────────────────────────────

export const getStreamUrl = (playbackId: string): string =>
  `${config.mux.streamBaseUrl}/${playbackId}.m3u8`;

export const getThumbnailUrl = (
  playbackId: string,
  options: { width?: number; height?: number; time?: number } = {},
): string => {
  const { width = 400, height = 225, time = 0 } = options;
  return `${config.mux.imageBaseUrl}/${playbackId}/thumbnail.jpg?width=${width}&height=${height}&time=${time}`;
};

export const getAnimatedThumbnailUrl = (playbackId: string): string =>
  `${config.mux.imageBaseUrl}/${playbackId}/animated.gif?width=320`;

// ─── Format duration ──────────────────────────────────────────────────────────

export const formatDuration = (seconds: number): string => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
};
