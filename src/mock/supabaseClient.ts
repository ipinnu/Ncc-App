// ─── Mock Supabase client ─────────────────────────────────────────────────────
// Returns mock data for all tables. Used when SUPABASE credentials are placeholders.

import {
  mockProfile,
  mockSession,
  mockEpisodes,
  mockSeries,
  mockEvents,
  mockPrayerRequests,
  mockMinistries,
  mockConversations,
  mockMessages,
  mockLiveService,
  MOCK_USER_ID,
} from './data';

// Map table names to mock data arrays
const TABLE_DATA: Record<string, any[]> = {
  profiles: [mockProfile],
  episodes: mockEpisodes,
  series: mockSeries,
  events: mockEvents,
  event_rsvps: [],
  prayer_requests: mockPrayerRequests,
  prayer_interactions: [],
  messages: mockMessages,
  conversations: mockConversations,
  ministries: mockMinistries,
  live_services: [mockLiveService],
  giving_transactions: [],
  highlights: [],
  notes: [],
};

type AuthStateChangeCallback = (event: string, session: any) => void;
const authListeners: AuthStateChangeCallback[] = [];

// Chainable query builder
function makeBuilder(rows: any[]): any {
  const state = { rows: [...rows] };

  const builder: any = {
    select: (_cols?: string) => builder,
    insert: (_val: any) => Promise.resolve({ data: null, error: null }),
    upsert: (_val: any) => builder,
    update: (_val: any) => builder,
    delete: () => builder,
    eq: (_col: string, _val: any) => builder,
    gte: (_col: string, _val: any) => builder,
    lte: (_col: string, _val: any) => builder,
    order: (_col: string, _opts?: any) => builder,
    limit: (_n: number) => builder,
    contains: (_col: string, _val: any) => builder,
    single: () =>
      Promise.resolve({ data: state.rows[0] ?? null, error: null }),
    then: (resolve: any, reject?: any) =>
      Promise.resolve({ data: state.rows, error: null }).then(resolve, reject),
    catch: (fn: any) =>
      Promise.resolve({ data: state.rows, error: null }).catch(fn),
  };

  return builder;
}

// Mock channel for realtime (does nothing)
function makeChannel(_name: string) {
  const channel: any = {
    on: (_event: string, _filter: any, _cb?: any) => channel,
    subscribe: (_cb?: any) => channel,
    unsubscribe: () => Promise.resolve(),
  };
  return channel;
}

export const mockSupabase = {
  from: (table: string) => makeBuilder(TABLE_DATA[table] ?? []),

  channel: (name: string) => makeChannel(name),

  auth: {
    getSession: () =>
      Promise.resolve({
        data: { session: { ...mockSession, user: mockSession.user } },
        error: null,
      }),

    signInWithPassword: (_creds: { email: string; password: string }) =>
      Promise.resolve({ data: { session: mockSession, user: mockSession.user }, error: null }),

    signUp: (_creds: { email: string; password: string }) =>
      Promise.resolve({ data: { session: mockSession, user: mockSession.user }, error: null }),

    signOut: () => {
      authListeners.forEach((cb) => cb('SIGNED_OUT', null));
      return Promise.resolve({ error: null });
    },

    onAuthStateChange: (cb: AuthStateChangeCallback) => {
      authListeners.push(cb);
      // Immediately fire SIGNED_IN with mock session
      setTimeout(() => cb('SIGNED_IN', mockSession), 0);
      return {
        data: {
          subscription: {
            unsubscribe: () => {
              const idx = authListeners.indexOf(cb);
              if (idx !== -1) authListeners.splice(idx, 1);
            },
          },
        },
      };
    },
  },

  storage: {
    from: (_bucket: string) => ({
      upload: (_path: string, _file: any, _opts?: any) =>
        Promise.resolve({ data: null, error: null }),
      getPublicUrl: (path: string) => ({
        data: { publicUrl: `https://placeholder.supabase.co/storage/v1/object/public/${path}` },
      }),
    }),
  },
};
