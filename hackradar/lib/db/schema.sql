-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Hackathons Table
CREATE TABLE hackathons (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title                 TEXT NOT NULL,
  description           TEXT,
  url                   TEXT UNIQUE NOT NULL,
  source                TEXT,           -- 'devpost', 'devfolio', 'mlh', 'unstop', etc.
  hackathon_type        TEXT[],         -- ['online', 'in-person', 'hybrid']
  themes                TEXT[],         -- ['AI/ML', 'Web3', 'HealthTech', etc.]
  difficulty            TEXT,           -- 'beginner', 'intermediate', 'advanced', 'open'
  country               TEXT,
  state                 TEXT,
  city                  TEXT,
  is_online             BOOLEAN DEFAULT FALSE,
  start_date            TIMESTAMPTZ,
  end_date              TIMESTAMPTZ,
  registration_deadline TIMESTAMPTZ,
  prize_pool            TEXT,           -- Raw string e.g. "$10,000" or "₹5 Lakhs"
  prize_pool_usd        NUMERIC,        -- Normalized to USD for sorting
  organizer             TEXT,
  team_size_min         INT,
  team_size_max         INT,
  tags                  TEXT[],
  thumbnail_url         TEXT,
  is_featured           BOOLEAN DEFAULT FALSE,
  created_at            TIMESTAMPTZ DEFAULT NOW(),
  updated_at            TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Users Table (Extends Supabase auth.users)
CREATE TABLE users (
  id              UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email           TEXT UNIQUE NOT NULL,
  phone           TEXT,
  full_name       TEXT,
  avatar_url      TEXT,
  is_subscribed   BOOLEAN DEFAULT FALSE,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

-- Note: Ensure you create a trigger in Supabase to auto-insert into `users` 
-- when a new user signs up in `auth.users`.

-- 3. User Preferences Table
CREATE TABLE user_preferences (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id           UUID REFERENCES users(id) ON DELETE CASCADE UNIQUE,
  country           TEXT,
  state             TEXT,
  city              TEXT,
  include_online    BOOLEAN DEFAULT TRUE,
  hackathon_types   TEXT[],           -- ['online', 'in-person', 'hybrid']
  themes            TEXT[],
  difficulty        TEXT[],
  notify_email      BOOLEAN DEFAULT TRUE,
  notify_browser    BOOLEAN DEFAULT TRUE,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Saved Hackathons Table
CREATE TABLE saved_hackathons (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  hackathon_id    UUID REFERENCES hackathons(id) ON DELETE CASCADE,
  saved_at        TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, hackathon_id)
);

-- 5. Notifications Log Table
CREATE TABLE notifications_log (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id         UUID REFERENCES users(id) ON DELETE CASCADE,
  hackathon_id    UUID REFERENCES hackathons(id) ON DELETE CASCADE,
  channel         TEXT NOT NULL,      -- 'email', 'browser'
  sent_at         TIMESTAMPTZ DEFAULT NOW(),
  status          TEXT NOT NULL       -- 'sent', 'failed', 'skipped'
);

-- 6. Row Level Security (RLS) Policies
ALTER TABLE hackathons ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_preferences ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_hackathons ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications_log ENABLE ROW LEVEL SECURITY;

-- Hackathons: Everyone can read, only service role can write
CREATE POLICY "Hackathons are viewable by everyone" ON hackathons
  FOR SELECT USING (true);

-- Users: Users can read and update their own profiles
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

-- User Preferences: Users can manage their own preferences
CREATE POLICY "Users can view own preferences" ON user_preferences
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own preferences" ON user_preferences
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own preferences" ON user_preferences
  FOR UPDATE USING (auth.uid() = user_id);

-- Saved Hackathons: Users can manage their saved hackathons
CREATE POLICY "Users can view own saved hackathons" ON saved_hackathons
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can save hackathons" ON saved_hackathons
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can unsave hackathons" ON saved_hackathons
  FOR DELETE USING (auth.uid() = user_id);

-- Notifications: Users can view their own notifications
CREATE POLICY "Users can view own notifications" ON notifications_log
  FOR SELECT USING (auth.uid() = user_id);
