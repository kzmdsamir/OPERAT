-- =============================================
-- EDITFLOW OS - MANUAL DATABASE SETUP
-- =============================================
-- Run this in Supabase SQL Editor: https://supabase.com/dashboard
-- Or use: psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -f setup.sql
-- =============================================

-- Create tables
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Activities table
CREATE TABLE IF NOT EXISTS activities (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  category TEXT NOT NULL CHECK (category IN ('product', 'marketing', 'portfolio', 'ai', 'revenue', 'general')),
  type TEXT NOT NULL,
  value NUMERIC NOT NULL DEFAULT 1,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_activities_user_date ON activities(user_id, date);
CREATE INDEX IF NOT EXISTS idx_activities_category ON activities(category);

-- Weekly schedule
CREATE TABLE IF NOT EXISTS weekly_schedule (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  day_name TEXT NOT NULL,
  focus_domain TEXT NOT NULL,
  intensity INTEGER NOT NULL DEFAULT 3,
  intensity_label TEXT DEFAULT 'MEDIUM',
  deep_work_blocks TEXT DEFAULT '',
  deliverable TEXT DEFAULT '',
  output_metric TEXT DEFAULT '',
  tools TEXT DEFAULT '',
  tags TEXT[] DEFAULT '{}',
  objective TEXT DEFAULT '',
  color TEXT DEFAULT '#00E5FF',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, day_of_week)
);

-- Daily blocks
CREATE TABLE IF NOT EXISTS daily_blocks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  start_time TEXT NOT NULL,
  activity TEXT NOT NULL,
  intensity TEXT DEFAULT 'MEDIUM',
  width_pct INTEGER DEFAULT 50,
  gradient TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- KPI targets
CREATE TABLE IF NOT EXISTS kpi_targets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  domain TEXT NOT NULL,
  metric_name TEXT NOT NULL,
  weekly_target TEXT DEFAULT '',
  ninety_day_goal TEXT DEFAULT '',
  current_value NUMERIC DEFAULT 0,
  target_value NUMERIC DEFAULT 0,
  unit TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, domain, metric_name)
);

-- Product rules
CREATE TABLE IF NOT EXISTS product_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  rule_code TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Roadmap phases
CREATE TABLE IF NOT EXISTS roadmap_phases (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  phase_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  day_range TEXT NOT NULL,
  domain TEXT NOT NULL,
  milestones TEXT[] DEFAULT '{}',
  color TEXT DEFAULT '#00E5FF',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Weekly reviews
CREATE TABLE IF NOT EXISTS weekly_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  week_start DATE NOT NULL,
  what_built TEXT DEFAULT '',
  what_learned TEXT DEFAULT '',
  what_posted TEXT DEFAULT '',
  what_improved TEXT DEFAULT '',
  kpi_snapshot JSONB DEFAULT '{}',
  next_week_focus TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, week_start)
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================
ALTER TABLE activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_schedule ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE kpi_targets ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmap_phases ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_reviews ENABLE ROW LEVEL SECURITY;

-- Activities policies
DROP POLICY IF EXISTS "Users can read own activities" ON activities;
CREATE POLICY "Users can read own activities" ON activities FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own activities" ON activities;
CREATE POLICY "Users can insert own activities" ON activities FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own activities" ON activities;
CREATE POLICY "Users can update own activities" ON activities FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own activities" ON activities;
CREATE POLICY "Users can delete own activities" ON activities FOR DELETE USING (auth.uid() = user_id);

-- Weekly schedule policies
DROP POLICY IF EXISTS "Users can read own schedule" ON weekly_schedule;
CREATE POLICY "Users can read own schedule" ON weekly_schedule FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own schedule" ON weekly_schedule;
CREATE POLICY "Users can insert own schedule" ON weekly_schedule FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own schedule" ON weekly_schedule;
CREATE POLICY "Users can update own schedule" ON weekly_schedule FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own schedule" ON weekly_schedule;
CREATE POLICY "Users can delete own schedule" ON weekly_schedule FOR DELETE USING (auth.uid() = user_id);

-- Daily blocks policies
DROP POLICY IF EXISTS "Users can read own blocks" ON daily_blocks;
CREATE POLICY "Users can read own blocks" ON daily_blocks FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own blocks" ON daily_blocks;
CREATE POLICY "Users can insert own blocks" ON daily_blocks FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own blocks" ON daily_blocks;
CREATE POLICY "Users can update own blocks" ON daily_blocks FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own blocks" ON daily_blocks;
CREATE POLICY "Users can delete own blocks" ON daily_blocks FOR DELETE USING (auth.uid() = user_id);

-- KPI targets policies
DROP POLICY IF EXISTS "Users can read own kpis" ON kpi_targets;
CREATE POLICY "Users can read own kpis" ON kpi_targets FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own kpis" ON kpi_targets;
CREATE POLICY "Users can insert own kpis" ON kpi_targets FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own kpis" ON kpi_targets;
CREATE POLICY "Users can update own kpis" ON kpi_targets FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own kpis" ON kpi_targets;
CREATE POLICY "Users can delete own kpis" ON kpi_targets FOR DELETE USING (auth.uid() = user_id);

-- Product rules policies
DROP POLICY IF EXISTS "Users can read own rules" ON product_rules;
CREATE POLICY "Users can read own rules" ON product_rules FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own rules" ON product_rules;
CREATE POLICY "Users can insert own rules" ON product_rules FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own rules" ON product_rules;
CREATE POLICY "Users can update own rules" ON product_rules FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own rules" ON product_rules;
CREATE POLICY "Users can delete own rules" ON product_rules FOR DELETE USING (auth.uid() = user_id);

-- Roadmap phases policies
DROP POLICY IF EXISTS "Users can read own roadmap" ON roadmap_phases;
CREATE POLICY "Users can read own roadmap" ON roadmap_phases FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own roadmap" ON roadmap_phases;
CREATE POLICY "Users can insert own roadmap" ON roadmap_phases FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own roadmap" ON roadmap_phases;
CREATE POLICY "Users can update own roadmap" ON roadmap_phases FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own roadmap" ON roadmap_phases;
CREATE POLICY "Users can delete own roadmap" ON roadmap_phases FOR DELETE USING (auth.uid() = user_id);

-- Weekly reviews policies
DROP POLICY IF EXISTS "Users can read own reviews" ON weekly_reviews;
CREATE POLICY "Users can read own reviews" ON weekly_reviews FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own reviews" ON weekly_reviews;
CREATE POLICY "Users can insert own reviews" ON weekly_reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own reviews" ON weekly_reviews;
CREATE POLICY "Users can update own reviews" ON weekly_reviews FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can delete own reviews" ON weekly_reviews;
CREATE POLICY "Users can delete own reviews" ON weekly_reviews FOR DELETE USING (auth.uid() = user_id);

-- =============================================
-- SEED FUNCTIONS
-- =============================================

-- Function to seed weekly schedule
CREATE OR REPLACE FUNCTION seed_weekly_schedule(target_user_id UUID)
RETURNS VOID AS $$
BEGIN
  INSERT INTO weekly_schedule (user_id, day_of_week, day_name, focus_domain, intensity, intensity_label, deep_work_blocks, deliverable, output_metric, tools, tags, objective, color) VALUES
  (target_user_id, 0, 'Monday', 'EditFlow Core Development', 5, 'HIGH INTENSITY', '2x 90-min blocks 09:20 & 14:00', '1 major feature shipped or core architecture advanced', 'Commits pushed + feature documented', 'VS Code, Supabase, Figma, GitHub, Cursor AI', ARRAY['Backend API', 'UI System', 'DB Schema', 'Auth Flow', 'Feature Logic'], 'Advance EditFlow core product — architecture, features, backend logic.', '#4f8fff'),
  (target_user_id, 1, 'Tuesday', 'Video Editing Portfolio', 3, 'MEDIUM INTENSITY', '1x 90-min edit session 09:20 AM', '1-2 portfolio videos completed and rendered', 'Uploaded to portfolio + shared', 'Premiere Pro, DaVinci, After Effects, YouTube', ARRAY['Client-style Edits', 'Before/After', 'Showreel', 'Case Study'], 'Create portfolio-grade video edits demonstrating technical skill.', '#a78bfa'),
  (target_user_id, 2, 'Wednesday', 'Marketing & Funnel', 3, 'MEDIUM INTENSITY', '1x 90-min funnel/content block', '1 post published, funnel improvement, 10 outreach', 'Impressions, replies, link clicks, signups', 'Twitter/X, LinkedIn, Framer, ConvertKit, Notion', ARRAY['Positioning', 'Landing Page', 'Content Post', 'Outreach', 'Email List'], 'Build audience acquisition machine for EditFlow.', '#ff7b35'),
  (target_user_id, 3, 'Thursday', 'AI Learning & RAG', 4, 'DEEP LEARNING', '2x 90-min study/build blocks', '1 learning summary + 1 prototype/test', 'Notes pages + code experiment pushed', 'LangChain, Pinecone, OpenAI API, Python, Notion', ARRAY['RAG Research', 'AI Testing', 'Automation', 'Integration Planning'], 'Invest in AI technical moat. Document everything.', '#22d3a0'),
  (target_user_id, 4, 'Friday', 'SaaS Explainer Content', 4, 'CREATIVE', '1x 90-min record/edit block', '1 explainer or demo video, scripted and published', 'Video published + engagement tracked', 'Screen recorder, Premiere, Descript, YouTube', ARRAY['Demo Video', 'Explainer', 'Tutorial', 'Feature Walkthrough'], 'Produce EditFlow demo and explainer content.', '#f472b6'),
  (target_user_id, 5, 'Saturday', 'Integration & Optimization', 2, 'LIGHT-MEDIUM', '1x 60-min integration session', 'Stability improvements + UX fixes', 'Bugs resolved + performance improvements', 'GitHub Issues, Chrome DevTools, Sentry', ARRAY[]::TEXT[], 'Connect dots. Fix broken. Improve UX. Integrate weekly modules.', '#fbbf24'),
  (target_user_id, 6, 'Sunday', 'Strategy & Planning', 1, 'LOW INTENSITY', '60-90 min review + planning session', 'Weekly report + next week plan', 'KPIs logged + priorities set', 'Notion, journal, spreadsheet tracker', ARRAY[]::TEXT[], 'Review, reflect, re-aim. Audit KPIs. Write next week priorities.', '#8fa3c8')
  ON CONFLICT (user_id, day_of_week) DO NOTHING;
END;
$$ LANGUAGE plpgsql;

-- Function to seed daily blocks
CREATE OR REPLACE FUNCTION seed_daily_blocks(target_user_id UUID)
RETURNS VOID AS $$
BEGIN
  INSERT INTO daily_blocks (user_id, start_time, activity, intensity, width_pct, gradient, sort_order) VALUES
  (target_user_id, '08:30', 'Wake + Water + 5-min intent setting', 'RAMP UP', 30, 'linear-gradient(90deg,#1a2540,#1e2d47)', 1),
  (target_user_id, '09:00', 'Daily Planning (20 min) — Top 3 tasks locked', 'FOCUS', 35, 'linear-gradient(90deg,#1a3060,#1a2f60)', 2),
  (target_user_id, '09:20', 'DEEP WORK BLOCK 1 — Primary domain (coding/editing/AI)', 'PEAK COGNITIVE', 100, 'linear-gradient(90deg,#1e3a7a,#1e50a8)', 3),
  (target_user_id, '10:50', 'Break — Walk/stretch/no screens', 'RESET', 20, 'linear-gradient(90deg,#1a2540,#131c2e)', 4),
  (target_user_id, '11:10', 'Output + Document — Commit code/render/post', 'HIGH', 75, 'linear-gradient(90deg,#1e4a40,#1e5a48)', 5),
  (target_user_id, '12:00', 'Outreach + Marketing Post (30 min batch)', 'MEDIUM', 60, 'linear-gradient(90deg,#3a2010,#4a2a15)', 6),
  (target_user_id, '12:30', 'Lunch + Rest — Zero screens. Full break.', 'RECOVERY', 30, 'linear-gradient(90deg,#131c2e,#0d1220)', 7),
  (target_user_id, '14:00', 'DEEP WORK BLOCK 2 — Secondary domain task', 'HIGH', 95, 'linear-gradient(90deg,#1e3a7a,#1a3566)', 8),
  (target_user_id, '15:30', 'Content Creation — Portfolio upload/dev post/SaaS clip', 'MEDIUM', 55, 'linear-gradient(90deg,#1e4050,#1a3848)', 9),
  (target_user_id, '16:30', 'Light tasks — Bug fixes/reply messages', 'LOW', 40, 'linear-gradient(90deg,#1a2030,#131c2e)', 10),
  (target_user_id, '19:30', 'Evening work — Small tasks/tomorrow prep', 'LIGHT', 35, 'linear-gradient(90deg,#1a2040,#111827)', 11),
  (target_user_id, '22:30', 'AI / RAG Strategic Learning — Research + notes', 'STRATEGIC', 65, 'linear-gradient(90deg,#1e3050,#1a2848)', 12),
  (target_user_id, '23:30', 'Wind down — Journal/reflect/sleep', 'REST', 25, 'linear-gradient(90deg,#0d1220,#080c14)', 13)
  ON CONFLICT DO NOTHING;
END;
$$ LANGUAGE plpgsql;

-- Function to seed KPI targets
CREATE OR REPLACE FUNCTION seed_kpi_targets(target_user_id UUID)
RETURNS VOID AS $$
BEGIN
  INSERT INTO kpi_targets (user_id, domain, metric_name, weekly_target, ninety_day_goal, target_value, unit) VALUES
  (target_user_id, 'product', 'Features shipped', '1-2', '36+', 36, 'features'),
  (target_user_id, 'product', 'Bugs resolved', '3-5', '60+', 60, 'bugs'),
  (target_user_id, 'product', 'UI screens built', '1', '12+', 12, 'screens'),
  (target_user_id, 'product', 'Code commits', '10+', '360+', 360, 'commits'),
  (target_user_id, 'product', 'AI features integrated', '0.5', '6+', 6, 'features'),
  (target_user_id, 'marketing', 'Posts published', '7', '90+', 90, 'posts'),
  (target_user_id, 'marketing', 'Followers gained', '20+', '300+', 300, 'followers'),
  (target_user_id, 'marketing', 'Outreach sent', '10', '130+', 130, 'messages'),
  (target_user_id, 'marketing', 'Email signups', '5+', '100+', 100, 'signups'),
  (target_user_id, 'portfolio', 'Videos completed', '1-2', '10+', 10, 'videos'),
  (target_user_id, 'portfolio', 'Case studies', '0.25', '2', 2, 'studies'),
  (target_user_id, 'portfolio', 'Showreel versions', '-', '1 final', 1, 'version'),
  (target_user_id, 'ai', 'AI concepts studied', '2-3', '30+', 30, 'concepts'),
  (target_user_id, 'ai', 'RAG experiments', '1', '12+', 12, 'experiments'),
  (target_user_id, 'ai', 'Automation built', '0.5', '6+', 6, 'automations'),
  (target_user_id, 'ai', 'Learning notes pages', '3+', '40+', 40, 'pages'),
  (target_user_id, 'revenue', 'Waitlist signups', '-', '100+', 100, 'signups'),
  (target_user_id, 'revenue', 'Beta users', '-', '20+', 20, 'users'),
  (target_user_id, 'revenue', 'Paid customers', '-', '5+', 5, 'customers'),
  (target_user_id, 'revenue', 'MRR', '-', '$500', 500, 'dollars')
  ON CONFLICT (user_id, domain, metric_name) DO NOTHING;
END;
$$ LANGUAGE plpgsql;

-- Function to seed product rules
CREATE OR REPLACE FUNCTION seed_product_rules(target_user_id UUID)
RETURNS VOID AS $$
BEGIN
  INSERT INTO product_rules (user_id, rule_code, title, description, sort_order) VALUES
  (target_user_id, 'R01', 'One Primary Focus Daily', 'Every day has a single domain. You are a full-stack founder but you are not a full-stack manager. Single-threading wins.', 1),
  (target_user_id, 'R02', 'Deep Work Blocks Are Sacred', 'Phone off. Notifications silenced. No tab switching. A 90-minute block broken in the first 20 minutes produces near-zero output.', 2),
  (target_user_id, 'R03', 'Task Batching Over Reactive Response', 'Outreach in batches of 10. Messages answered in two windows (12:30 and 7:30). Email once per day. Never in real-time.', 3),
  (target_user_id, 'R04', 'Ship Before You Polish', 'A feature shipped at 80% is infinitely more valuable than a feature at 95% that is not live. Feedback loops only activate on shipped work.', 4),
  (target_user_id, 'R05', 'Content Is a Byproduct, Not an Addition', 'Screenshot your code. Record your editing session. Post your AI experiment. Your work generates content.', 5),
  (target_user_id, 'R06', 'Measure Output, Not Hours', 'The KPI is "What shipped today?" — never "How many hours did I work?"', 6),
  (target_user_id, 'R07', 'Weekly Review Is Non-Negotiable', 'The Sunday review is a board meeting with yourself. Miss it once and you will drift for two weeks.', 7),
  (target_user_id, 'R08', 'Context Switches Kill Productivity', 'Switching from coding to editing to marketing in one morning produces none of them at full quality.', 8)
  ON CONFLICT DO NOTHING;
END;
$$ LANGUAGE plpgsql;

-- Function to seed roadmap phases
CREATE OR REPLACE FUNCTION seed_roadmap_phases(target_user_id UUID)
RETURNS VOID AS $$
BEGIN
  INSERT INTO roadmap_phases (user_id, phase_number, title, day_range, domain, milestones, color) VALUES
  (target_user_id, 1, 'MVP Foundation', 'Days 1-18', 'product', ARRAY['Project dashboard', 'Client management system', 'Video task workflow', 'User auth + DB schema', 'Basic UI shell'], '#4f8fff'),
  (target_user_id, 2, 'AI Integration', 'Days 19-36', 'ai', ARRAY['AI rewrite engine', 'Script suggestions (RAG)', 'Smart brief generator', 'Prompt engineering layer', 'Automation hooks'], '#22d3a0'),
  (target_user_id, 3, 'Collaboration', 'Days 37-54', 'product', ARRAY['Team workspace', 'Comments + feedback', 'File sharing + cloud', 'Client approval portal', 'Notification system'], '#a78bfa'),
  (target_user_id, 4, 'SaaS Scaling', 'Days 55-72', 'revenue', ARRAY['Billing + pricing page', 'Onboarding flow', 'Analytics dashboard', 'Performance optimization', 'Public beta launch'], '#ff7b35'),
  (target_user_id, 5, 'Growth Engine', 'Days 73-90', 'growth', ARRAY['AI recommendations engine', 'Referral system + virality', 'Advanced analytics', 'API access for power users', 'Affiliate/partner program'], '#f472b6')
  ON CONFLICT DO NOTHING;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- VERIFY SETUP
-- =============================================
SELECT 'Setup complete! Tables created and functions ready.' AS status;
