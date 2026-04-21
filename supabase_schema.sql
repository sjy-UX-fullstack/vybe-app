-- ==========================================
-- VYBE SUPABASE SCHEMA MIGRATION
-- Run this in your Supabase SQL Editor
-- ==========================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES
CREATE TABLE public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    age INTEGER CHECK (age >= 18),
    gender TEXT,
    bio TEXT,
    avatar_url TEXT,
    trust_score INTEGER DEFAULT 50,
    status TEXT CHECK (status IN ('active', 'suspended', 'warned', 'pending')) DEFAULT 'pending',
    instagram_handle TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 2. EVENTS
CREATE TABLE public.events (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    venue_name TEXT NOT NULL,
    venue_address TEXT,
    start_time TIMESTAMP WITH TIME ZONE NOT NULL,
    end_time TIMESTAMP WITH TIME ZONE,
    cover_image_url TEXT,
    status TEXT CHECK (status IN ('upcoming', 'live', 'completed', 'cancelled')) DEFAULT 'upcoming',
    capacity INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 3. BENTO WIDGETS
CREATE TABLE public.bento_widgets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    type TEXT CHECK (type IN ('photo', 'spotify', 'voice', 'prompt', 'flags', 'dna', 'mood')) NOT NULL,
    title TEXT NOT NULL,
    content TEXT,
    span INTEGER DEFAULT 1,
    color TEXT,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- 4. DAILY DROPS
CREATE TABLE public.daily_drops (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    target_profile_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    drop_date DATE DEFAULT CURRENT_DATE,
    viewed BOOLEAN DEFAULT FALSE,
    action_taken TEXT CHECK (action_taken IN ('none', 'invited', 'passed')) DEFAULT 'none',
    match_score INTEGER
);

-- 5. INVITES & CHATS
CREATE TABLE public.invites (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    sender_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    receiver_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    event_id UUID REFERENCES public.events(id) ON DELETE SET NULL,
    message TEXT,
    status TEXT CHECK (status IN ('pending', 'accepted', 'declined')) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW())
);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

-- Profiles: Anyone can read active profiles. Only the user can update their own profile.
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles
    FOR SELECT USING (status = 'active');

CREATE POLICY "Users can insert their own profile" ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON public.profiles
    FOR UPDATE USING (auth.uid() = id);


-- Bento Widgets: Anyone can read, users manage their own.
ALTER TABLE public.bento_widgets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Widgets are viewable by everyone" ON public.bento_widgets
    FOR SELECT USING (true);

CREATE POLICY "Users can manage their own widgets" ON public.bento_widgets
    FOR ALL USING (auth.uid() = profile_id);


-- Events: Anyone can view, only admins can manage (assuming simple model here)
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Events are viewable by everyone" ON public.events
    FOR SELECT USING (true);


-- Daily Drops: Users can only see their own drops
ALTER TABLE public.daily_drops ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can see their own drops" ON public.daily_drops
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update their own drops" ON public.daily_drops
    FOR UPDATE USING (auth.uid() = user_id);


-- Invites: Sender and Receiver can view. Sender can insert. Receiver can update.
ALTER TABLE public.invites ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can see invites they sent or received" ON public.invites
    FOR SELECT USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "Users can send invites" ON public.invites
    FOR INSERT WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Receivers can update invite status" ON public.invites
    FOR UPDATE USING (auth.uid() = receiver_id);

-- Enable realtime for chats/invites
ALTER PUBLICATION supabase_realtime ADD TABLE invites;
