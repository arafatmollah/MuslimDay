import { getDatabase } from './db';
import { SCHEMA_V1 } from './schema';

export const INITIAL_WIDGETS = [
  { id: 'prayer_hero', title: 'Next Prayer Countdown', enabled: 1, sort_order: 1 },
  { id: 'prayer_strip', title: 'Today Prayer Times', enabled: 1, sort_order: 2 },
  { id: 'quick_actions', title: 'Quick Navigation', enabled: 1, sort_order: 3 },
  { id: 'daily_verse', title: 'Ayah of the Day', enabled: 1, sort_order: 4 },
  { id: 'daily_hadith', title: 'Hadith of the Day', enabled: 1, sort_order: 5 },
  { id: 'worship_checklist', title: 'Daily Worship Checklist', enabled: 1, sort_order: 6 },
  { id: 'daily_reminder', title: 'Daily Islamic Reminder', enabled: 1, sort_order: 7 },
];

export const INITIAL_TASBEEH = [
  {
    id: 'subhanallah',
    arabic: 'سُبْحَانَ اللَّهِ',
    transliteration: 'SubhanAllah',
    translation: 'Glory be to Allah',
    bengali_translation: 'আল্লাহ অতি পবিত্র ও মহিমান্বিত',
    target_count: 33,
  },
  {
    id: 'alhamdulillah',
    arabic: 'الْحَمْدُ لِلَّهِ',
    transliteration: 'Alhamdulillah',
    translation: 'All praise is due to Allah',
    bengali_translation: 'সকল প্রশংসা আল্লাহর জন্য',
    target_count: 33,
  },
  {
    id: 'allahu_akbar',
    arabic: 'اللَّهُ أَكْبَرُ',
    transliteration: 'Allahu Akbar',
    translation: 'Allah is the Greatest',
    bengali_translation: 'আল্লাহ সর্বশ্রেষ্ঠ',
    target_count: 34,
  },
  {
    id: 'astaghfirullah',
    arabic: 'أَسْتَغْفِرُ اللَّهَ',
    transliteration: 'Astaghfirullah',
    translation: 'I seek forgiveness from Allah',
    bengali_translation: 'আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি',
    target_count: 100,
  },
  {
    id: 'la_ilaha_illallah',
    arabic: 'لَا إِلَٰهَ إِلَّا ٱللَّٰهُ',
    transliteration: 'La ilaha illallah',
    translation: 'There is no god but Allah',
    bengali_translation: 'আল্লাহ ছাড়া কোনো উপাস্য নেই',
    target_count: 100,
  },
  {
    id: 'durood',
    arabic: 'اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ',
    transliteration: 'Allahumma Salli Ala Muhammad',
    translation: 'O Allah, send blessings upon Muhammad',
    bengali_translation: 'হে আল্লাহ, মুহাম্মদ (সাঃ) এর উপর রহমত বর্ষণ করুন',
    target_count: 100,
  },
];

export const runMigrations = async (): Promise<void> => {
  const db = await getDatabase();

  // Get current user version
  const versionRow = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version;');
  const currentVersion = versionRow?.user_version || 0;

  if (currentVersion < 1) {
    await db.withTransactionAsync(async () => {
      // Execute Schema DDL
      await db.execAsync(SCHEMA_V1);

      // Seed Initial Widgets if empty
      const existingWidgets = await db.getFirstAsync<{ count: number }>(
        'SELECT count(*) as count FROM dashboard_widgets;'
      );
      if (!existingWidgets || existingWidgets.count === 0) {
        for (const w of INITIAL_WIDGETS) {
          await db.runAsync(
            'INSERT INTO dashboard_widgets (id, title, enabled, sort_order) VALUES (?, ?, ?, ?);',
            [w.id, w.title, w.enabled, w.sort_order]
          );
        }
      }

      // Seed Initial Tasbeeh Presets if empty
      const existingTasbeeh = await db.getFirstAsync<{ count: number }>(
        'SELECT count(*) as count FROM tasbeeh_items;'
      );
      if (!existingTasbeeh || existingTasbeeh.count === 0) {
        const now = new Date().toISOString();
        for (const t of INITIAL_TASBEEH) {
          await db.runAsync(
            `INSERT INTO tasbeeh_items 
             (id, arabic, transliteration, translation, bengali_translation, target_count, current_count, total_count, is_custom, created_at) 
             VALUES (?, ?, ?, ?, ?, ?, 0, 0, 0, ?);`,
            [t.id, t.arabic, t.transliteration, t.translation, t.bengali_translation, t.target_count, now]
          );
        }
      }

      // Seed Default App Settings
      await db.runAsync(
        `INSERT OR IGNORE INTO app_settings (key, value, updated_at) VALUES 
         ('onboarding_completed', 'false', ?),
         ('calculation_method', 'Karachi', ?),
         ('madhab', 'Hanafi', ?),
         ('location_city', 'Dhaka', ?),
         ('location_country', 'Bangladesh', ?),
         ('location_latitude', '23.8103', ?),
         ('location_longitude', '90.4125', ?),
         ('notifications_enabled', 'true', ?);`,
        [new Date().toISOString(), new Date().toISOString(), new Date().toISOString(),
         new Date().toISOString(), new Date().toISOString(), new Date().toISOString(),
         new Date().toISOString(), new Date().toISOString()]
      );

      // Set user_version to 1
      await db.execAsync('PRAGMA user_version = 1;');
    });
  }

  // Ensure Phase 4 tables exist for all databases
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS qada_prayers (
      prayer_name TEXT PRIMARY KEY,
      count INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS dua_bookmarks (
      dua_id TEXT PRIMARY KEY,
      category_id TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  // Seed initial Qada records if empty
  const qadaExisting = await db.getFirstAsync<{ count: number }>(
    'SELECT count(*) as count FROM qada_prayers;'
  );
  if (!qadaExisting || qadaExisting.count === 0) {
    const now = new Date().toISOString();
    const defaultPrayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'witr'];
    for (const p of defaultPrayers) {
      await db.runAsync(
        'INSERT OR IGNORE INTO qada_prayers (prayer_name, count, updated_at) VALUES (?, 0, ?);',
        [p, now]
      );
    }
  }
};
