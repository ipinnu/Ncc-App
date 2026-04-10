-- =============================================
-- NCC App — Initial Supabase Schema
-- New Covenant Church, Lagos, Nigeria
-- =============================================

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── churches ────────────────────────────────────────────────────────────────
CREATE TABLE churches (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  location      TEXT NOT NULL,
  logo_url      TEXT,
  primary_color TEXT NOT NULL DEFAULT '#1a1aaa'
);

INSERT INTO churches (id, name, location, primary_color)
VALUES ('00000000-0000-0000-0000-000000000001', 'New Covenant Church', 'Lagos, Nigeria', '#1a1aaa');

-- ─── branches ────────────────────────────────────────────────────────────────
CREATE TABLE branches (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id  UUID REFERENCES churches(id) ON DELETE CASCADE,
  name       TEXT NOT NULL,
  address    TEXT NOT NULL,
  pastor     TEXT NOT NULL
);

-- ─── profiles ────────────────────────────────────────────────────────────────
CREATE TABLE profiles (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  full_name         TEXT NOT NULL,
  phone             TEXT,
  branch_id         UUID REFERENCES branches(id),
  translation_pref  TEXT NOT NULL DEFAULT 'NIV',
  avatar_url        TEXT,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── series ──────────────────────────────────────────────────────────────────
CREATE TABLE series (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id   UUID REFERENCES churches(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT,
  artwork_url TEXT
);

-- ─── episodes ────────────────────────────────────────────────────────────────
CREATE TABLE episodes (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id         UUID REFERENCES churches(id) ON DELETE CASCADE,
  type              TEXT NOT NULL CHECK (type IN ('sermon', 'podcast')),
  title             TEXT NOT NULL,
  preacher          TEXT NOT NULL,
  description       TEXT,
  mux_playback_id   TEXT NOT NULL,
  thumbnail_color   TEXT NOT NULL DEFAULT '#1a1aaa',
  series_id         UUID REFERENCES series(id),
  duration_seconds  INTEGER NOT NULL DEFAULT 0,
  published_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── events ──────────────────────────────────────────────────────────────────
CREATE TABLE events (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id    UUID REFERENCES churches(id) ON DELETE CASCADE,
  title        TEXT NOT NULL,
  description  TEXT,
  start_time   TIMESTAMPTZ NOT NULL,
  end_time     TIMESTAMPTZ NOT NULL,
  location     TEXT NOT NULL,
  category     TEXT NOT NULL CHECK (category IN ('Worship', 'Prayer', 'Youth', 'Special', 'Conference')),
  image_url    TEXT,
  is_recurring BOOLEAN NOT NULL DEFAULT FALSE
);

-- ─── event_rsvps ─────────────────────────────────────────────────────────────
CREATE TABLE event_rsvps (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id   UUID REFERENCES events(id) ON DELETE CASCADE,
  user_id    UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (event_id, user_id)
);

-- ─── ministries ──────────────────────────────────────────────────────────────
CREATE TABLE ministries (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id    UUID REFERENCES churches(id) ON DELETE CASCADE,
  name         TEXT NOT NULL,
  description  TEXT NOT NULL,
  icon         TEXT NOT NULL DEFAULT '⛪',
  leader_name  TEXT NOT NULL,
  member_count INTEGER NOT NULL DEFAULT 0
);

-- ─── ministry_members ────────────────────────────────────────────────────────
CREATE TABLE ministry_members (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ministry_id UUID REFERENCES ministries(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  status      TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved')),
  joined_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (ministry_id, user_id)
);

-- ─── prayer_requests ─────────────────────────────────────────────────────────
CREATE TABLE prayer_requests (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content      TEXT NOT NULL,
  is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  is_answered  BOOLEAN NOT NULL DEFAULT FALSE,
  church_id    UUID REFERENCES churches(id) ON DELETE CASCADE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── prayer_interactions ─────────────────────────────────────────────────────
CREATE TABLE prayer_interactions (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  request_id  UUID REFERENCES prayer_requests(id) ON DELETE CASCADE,
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (request_id, user_id)
);

-- ─── conversations ────────────────────────────────────────────────────────────
CREATE TABLE conversations (
  id        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id UUID REFERENCES churches(id) ON DELETE CASCADE,
  type      TEXT NOT NULL CHECK (type IN ('direct', 'group')),
  name      TEXT,
  members   UUID[] NOT NULL DEFAULT '{}'
);

-- ─── messages ────────────────────────────────────────────────────────────────
CREATE TABLE messages (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id       UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  content         TEXT NOT NULL,
  type            TEXT NOT NULL DEFAULT 'text' CHECK (type IN ('text', 'scripture', 'prayer')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── highlights ───────────────────────────────────────────────────────────────
CREATE TABLE highlights (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  book        TEXT NOT NULL,
  chapter     INTEGER NOT NULL,
  verse       INTEGER NOT NULL,
  translation TEXT NOT NULL DEFAULT 'NIV',
  color       TEXT NOT NULL DEFAULT '#c8a84b',
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── notes ────────────────────────────────────────────────────────────────────
CREATE TABLE notes (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id     UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  book        TEXT NOT NULL,
  chapter     INTEGER NOT NULL,
  verse       INTEGER NOT NULL,
  content     TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── reading_plans ────────────────────────────────────────────────────────────
CREATE TABLE reading_plans (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id   UUID REFERENCES churches(id) ON DELETE CASCADE,
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  days        INTEGER NOT NULL,
  plan_data   JSONB NOT NULL DEFAULT '{}'
);

-- ─── user_reading_progress ───────────────────────────────────────────────────
CREATE TABLE user_reading_progress (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id      UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id      UUID REFERENCES reading_plans(id) ON DELETE CASCADE,
  current_day  INTEGER NOT NULL DEFAULT 1,
  completed_at TIMESTAMPTZ,
  UNIQUE (user_id, plan_id)
);

-- ─── live_services ────────────────────────────────────────────────────────────
CREATE TABLE live_services (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  church_id    UUID REFERENCES churches(id) ON DELETE CASCADE UNIQUE,
  is_live      BOOLEAN NOT NULL DEFAULT FALSE,
  title        TEXT NOT NULL DEFAULT 'Sunday Service',
  preacher     TEXT NOT NULL DEFAULT '',
  stream_url   TEXT NOT NULL DEFAULT '',
  viewer_count INTEGER NOT NULL DEFAULT 0,
  started_at   TIMESTAMPTZ
);

INSERT INTO live_services (church_id, is_live, title, preacher)
VALUES ('00000000-0000-0000-0000-000000000001', FALSE, 'Sunday Worship Service', '');

-- ─── giving_transactions ─────────────────────────────────────────────────────
CREATE TABLE giving_transactions (
  id         UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id    UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  church_id  UUID REFERENCES churches(id) ON DELETE CASCADE,
  amount     INTEGER NOT NULL, -- in NGN (not kobo)
  category   TEXT NOT NULL CHECK (category IN ('Tithe', 'Offering', 'Building Fund', 'Missions', 'Welfare')),
  reference  TEXT NOT NULL UNIQUE,
  status     TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'success', 'failed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Indexes ──────────────────────────────────────────────────────────────────
CREATE INDEX idx_episodes_church ON episodes (church_id, published_at DESC);
CREATE INDEX idx_events_church ON events (church_id, start_time);
CREATE INDEX idx_prayer_church ON prayer_requests (church_id, created_at DESC);
CREATE INDEX idx_messages_conv ON messages (conversation_id, created_at);
CREATE INDEX idx_highlights_user ON highlights (user_id);

-- ─── Row Level Security ───────────────────────────────────────────────────────
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE highlights ENABLE ROW LEVEL SECURITY;
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE prayer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE prayer_interactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_rsvps ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE giving_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_reading_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE ministry_members ENABLE ROW LEVEL SECURITY;

-- Profiles: users can read/update their own
CREATE POLICY "profiles_own" ON profiles
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Highlights: private to owner
CREATE POLICY "highlights_own" ON highlights
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Notes: private to owner
CREATE POLICY "notes_own" ON notes
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Prayer requests: public read, own write
CREATE POLICY "prayer_read_all" ON prayer_requests FOR SELECT USING (TRUE);
CREATE POLICY "prayer_insert_own" ON prayer_requests FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "prayer_update_own" ON prayer_requests FOR UPDATE USING (auth.uid() = user_id);

-- Prayer interactions: public read, own insert
CREATE POLICY "prayer_int_read" ON prayer_interactions FOR SELECT USING (TRUE);
CREATE POLICY "prayer_int_insert" ON prayer_interactions FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Event RSVPs: own
CREATE POLICY "rsvp_own" ON event_rsvps USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Messages: members of the conversation
CREATE POLICY "messages_conv" ON messages
  USING (
    EXISTS (
      SELECT 1 FROM conversations c
      WHERE c.id = conversation_id
        AND auth.uid() = ANY(c.members)
    )
  );

-- Giving: private to owner
CREATE POLICY "giving_own" ON giving_transactions
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Reading progress: own
CREATE POLICY "reading_own" ON user_reading_progress
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Ministry members: own
CREATE POLICY "ministry_members_own" ON ministry_members
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── Realtime ─────────────────────────────────────────────────────────────────
ALTER PUBLICATION supabase_realtime ADD TABLE live_services;
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
