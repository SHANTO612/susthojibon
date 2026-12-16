-- SusthoJibon (সুস্থ জীবন) Database Schema
-- Compatible with both Cloudflare D1 (SQLite) and local Node.js SQLite

CREATE TABLE IF NOT EXISTS news_articles (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  summary_bn TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  content_type TEXT NOT NULL DEFAULT 'research_finding',
  is_ai_summary INTEGER NOT NULL DEFAULT 1,
  is_featured INTEGER NOT NULL DEFAULT 0,
  published_at TEXT NOT NULL,
  fetched_at TEXT NOT NULL,
  dedup_hash TEXT NOT NULL UNIQUE
);

CREATE INDEX IF NOT EXISTS idx_news_published ON news_articles(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_news_category ON news_articles(category);

CREATE TABLE IF NOT EXISTS foods (
  id TEXT PRIMARY KEY,
  name_bn TEXT NOT NULL,
  name_en TEXT NOT NULL,
  category TEXT NOT NULL,
  serving_size_g REAL NOT NULL,
  serving_label_bn TEXT NOT NULL,
  serving_label_en TEXT NOT NULL,
  calories REAL NOT NULL,
  protein_g REAL NOT NULL,
  carbs_g REAL NOT NULL,
  fat_g REAL NOT NULL,
  fiber_g REAL NOT NULL,
  sodium_mg REAL NOT NULL,
  potassium_mg REAL NOT NULL,
  estimated_cost_bdt REAL NOT NULL,
  heart_healthy_score INTEGER NOT NULL DEFAULT 7,
  bp_friendly INTEGER NOT NULL DEFAULT 1,
  cholesterol_friendly INTEGER NOT NULL DEFAULT 1,
  diabetes_friendly INTEGER NOT NULL DEFAULT 1,
  seasonality TEXT NOT NULL DEFAULT 'year_round',
  source_note TEXT NOT NULL,
  alternatives_bn TEXT NOT NULL,
  alternatives_en TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_foods_category ON foods(category);

CREATE TABLE IF NOT EXISTS user_profiles (
  id TEXT PRIMARY KEY,
  age INTEGER,
  gender TEXT,
  height_cm REAL,
  weight_kg REAL,
  activity_level TEXT,
  daily_budget_bdt INTEGER DEFAULT 150,
  food_preferences TEXT,
  food_allergies TEXT,
  dietary_restrictions TEXT,
  health_goals TEXT,
  bp_status TEXT,
  cholesterol_status TEXT,
  diabetes_status TEXT,
  other_conditions TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS saved_diet_plans (
  id TEXT PRIMARY KEY,
  profile_id TEXT,
  budget_bdt INTEGER NOT NULL,
  goal TEXT NOT NULL,
  plan_json TEXT NOT NULL,
  total_calories REAL NOT NULL,
  total_cost_bdt REAL NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_diet_plans_created ON saved_diet_plans(created_at DESC);

CREATE TABLE IF NOT EXISTS chat_messages (
  id TEXT PRIMARY KEY,
  session_id TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'bn',
  provider TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_chat_session ON chat_messages(session_id, created_at ASC);

CREATE TABLE IF NOT EXISTS checklist_progress (
  session_id TEXT NOT NULL,
  date_dhaka TEXT NOT NULL,
  completed_ids_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (session_id, date_dhaka)
);

CREATE TABLE IF NOT EXISTS ingestion_logs (
  id TEXT PRIMARY KEY,
  run_at TEXT NOT NULL,
  trigger_type TEXT NOT NULL,
  sources_checked INTEGER NOT NULL,
  articles_added INTEGER NOT NULL,
  articles_skipped INTEGER NOT NULL,
  status TEXT NOT NULL,
  details TEXT
);
