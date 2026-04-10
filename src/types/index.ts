import type { Database } from './database';

// Row convenience types
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Episode = Database['public']['Tables']['episodes']['Row'];
export type Series = Database['public']['Tables']['series']['Row'];
export type Event = Database['public']['Tables']['events']['Row'];
export type Ministry = Database['public']['Tables']['ministries']['Row'];
export type PrayerRequest = Database['public']['Tables']['prayer_requests']['Row'];
export type Message = Database['public']['Tables']['messages']['Row'];
export type Conversation = Database['public']['Tables']['conversations']['Row'];
export type Highlight = Database['public']['Tables']['highlights']['Row'];
export type Note = Database['public']['Tables']['notes']['Row'];
export type LiveService = Database['public']['Tables']['live_services']['Row'];
export type GivingTransaction = Database['public']['Tables']['giving_transactions']['Row'];
export type ReadingPlan = Database['public']['Tables']['reading_plans']['Row'];

// Bible API types
export interface BibleVerse {
  id: string;
  reference: string;
  content: string;
  bookId: string;
  bookName: string;
  chapterId: string;
  verseCount: number;
}

export interface BibleChapter {
  id: string;
  bookId: string;
  bookName: string;
  number: string;
  verses: BibleVerse[];
}

export interface BibleBook {
  id: string;
  name: string;
  nameLong: string;
  chapters: number;
}

// Player types
export interface PlayerTrack {
  id: string;
  title: string;
  preacher: string;
  muxPlaybackId: string;
  thumbnailColor: string;
  durationSeconds: number;
  type: 'sermon' | 'podcast';
}

// Prayer with interaction count
export interface PrayerRequestWithCount extends PrayerRequest {
  prayer_count: number;
  has_prayed: boolean;
  author_name: string;
}

// Event with RSVP info
export interface EventWithRSVP extends Event {
  rsvp_count: number;
  has_rsvped: boolean;
}

// Message with sender info
export interface MessageWithSender extends Message {
  sender: Pick<Profile, 'full_name' | 'avatar_url'>;
}

// Conversation with last message
export interface ConversationPreview extends Conversation {
  last_message: MessageWithSender | null;
  unread_count: number;
}

// Giving categories
export type GivingCategory = GivingTransaction['category'];
export const GIVING_CATEGORIES: GivingCategory[] = [
  'Tithe',
  'Offering',
  'Building Fund',
  'Missions',
  'Welfare',
];

// Event categories
export type EventCategory = Event['category'];

// Auth state
export interface AuthUser {
  id: string;
  email: string;
  profile: Profile | null;
}

// Read-along sync state
export interface ReadAlongState {
  bookId: string;
  chapterId: string;
  verseId: string;
  readerCount: number;
}
