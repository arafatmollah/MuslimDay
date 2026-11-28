export const SCHEMA_V1 = `
-- Application Settings Key-Value Store
CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Dashboard Widgets Configuration
CREATE TABLE IF NOT EXISTS dashboard_widgets (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL,
  config TEXT
);

-- Prayer Logs for tracking daily Salah
CREATE TABLE IF NOT EXISTS prayer_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  prayer_name TEXT NOT NULL,
  status TEXT NOT NULL, -- 'on_time' | 'jamaah' | 'late' | 'missed' | 'qada'
  prayed_at TEXT,
  UNIQUE(date, prayer_name)
);

-- Daily Worship Checklist Items
CREATE TABLE IF NOT EXISTS worship_checklist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  item_key TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  UNIQUE(date, item_key)
);

-- Digital Tasbeeh Presets & User Dhikr
CREATE TABLE IF NOT EXISTS tasbeeh_items (
  id TEXT PRIMARY KEY,
  arabic TEXT NOT NULL,
  transliteration TEXT NOT NULL,
  translation TEXT NOT NULL,
  bengali_translation TEXT,
  target_count INTEGER NOT NULL DEFAULT 33,
  current_count INTEGER NOT NULL DEFAULT 0,
  total_count INTEGER NOT NULL DEFAULT 0,
  is_custom INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

-- Quran Reading Bookmarks
CREATE TABLE IF NOT EXISTS quran_bookmarks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  surah_number INTEGER NOT NULL,
  ayah_number INTEGER NOT NULL,
  surah_name TEXT NOT NULL,
  ayah_text TEXT,
  note TEXT,
  created_at TEXT NOT NULL
);

-- Quran Last Read State
CREATE TABLE IF NOT EXISTS quran_last_read (
  id INTEGER PRIMARY KEY DEFAULT 1,
  surah_number INTEGER NOT NULL,
  ayah_number INTEGER NOT NULL,
  surah_name TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Personal Worship Journal
CREATE TABLE IF NOT EXISTS journal_entries (
  id TEXT PRIMARY KEY,
  date TEXT NOT NULL,
  title TEXT,
  content TEXT NOT NULL,
  gratitude TEXT,
  mood TEXT,
  tags TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- Qada Missed Prayer Counts
CREATE TABLE IF NOT EXISTS qada_prayers (
  prayer_name TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);

-- Dua Bookmarks
CREATE TABLE IF NOT EXISTS dua_bookmarks (
  dua_id TEXT PRIMARY KEY,
  category_id TEXT NOT NULL,
  created_at TEXT NOT NULL
);
`;
