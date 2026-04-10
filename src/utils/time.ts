import { formatDistanceToNow, format, isToday, isTomorrow, parseISO } from 'date-fns';

export const getGreeting = (name: string): string => {
  const hour = new Date().getHours();
  if (hour < 12) return `Good morning, ${name}`;
  if (hour < 17) return `Good afternoon, ${name}`;
  return `Good evening, ${name}`;
};

export const timeAgo = (dateStr: string): string =>
  formatDistanceToNow(parseISO(dateStr), { addSuffix: true });

export const formatEventDate = (dateStr: string): { day: string; month: string } => {
  const d = parseISO(dateStr);
  return {
    day: format(d, 'd'),
    month: format(d, 'MMM').toUpperCase(),
  };
};

export const formatEventTime = (start: string, end: string): string => {
  const s = parseISO(start);
  const e = parseISO(end);
  return `${format(s, 'h:mm a')} – ${format(e, 'h:mm a')}`;
};

export const formatEventDay = (dateStr: string): string => {
  const d = parseISO(dateStr);
  if (isToday(d)) return 'Today';
  if (isTomorrow(d)) return 'Tomorrow';
  return format(d, 'EEE, MMM d');
};

export const formatFullDate = (dateStr: string): string =>
  format(parseISO(dateStr), 'MMMM d, yyyy');

export const countdown = (targetDate: string): string => {
  const diff = parseISO(targetDate).getTime() - Date.now();
  if (diff <= 0) return 'Starting now';
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor((diff % 86_400_000) / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
};
