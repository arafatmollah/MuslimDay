import { getDatabase } from '../db';

export interface WorshipChecklistItem {
  id?: number;
  date: string;
  item_key: string;
  title: string;
  category: 'salah' | 'adhkar' | 'quran' | 'sunnah';
  completed: number;
  updated_at: string;
}

export const DEFAULT_CHECKLIST_TEMPLATE = [
  { item_key: 'fajr', title: 'Fajr Prayer', category: 'salah' as const },
  { item_key: 'morning_adhkar', title: 'Morning Adhkar', category: 'adhkar' as const },
  { item_key: 'quran_daily', title: 'Daily Quran Recitation', category: 'quran' as const },
  { item_key: 'dhuhr', title: 'Dhuhr Prayer', category: 'salah' as const },
  { item_key: 'asr', title: 'Asr Prayer', category: 'salah' as const },
  { item_key: 'evening_adhkar', title: 'Evening Adhkar', category: 'adhkar' as const },
  { item_key: 'maghrib', title: 'Maghrib Prayer', category: 'salah' as const },
  { item_key: 'isha', title: 'Isha Prayer', category: 'salah' as const },
  { item_key: 'durood_100', title: '100x Durood on the Prophet ﷺ', category: 'sunnah' as const },
  { item_key: 'istighfar_100', title: '100x Astaghfirullah', category: 'sunnah' as const },
];

export const WorshipChecklistRepository = {
  async getForDate(dateStr: string): Promise<WorshipChecklistItem[]> {
    const db = await getDatabase();
    const existing = await db.getAllAsync<WorshipChecklistItem>(
      'SELECT id, date, item_key, title, category, completed, updated_at FROM worship_checklist WHERE date = ? ORDER BY id ASC;',
      [dateStr]
    );

    if (existing && existing.length > 0) {
      return existing;
    }

    // Seed for today if not yet created
    const now = new Date().toISOString();
    await db.withTransactionAsync(async () => {
      for (const item of DEFAULT_CHECKLIST_TEMPLATE) {
        await db.runAsync(
          `INSERT OR IGNORE INTO worship_checklist 
           (date, item_key, title, category, completed, updated_at) 
           VALUES (?, ?, ?, ?, 0, ?);`,
          [dateStr, item.item_key, item.title, item.category, now]
        );
      }
    });

    return await db.getAllAsync<WorshipChecklistItem>(
      'SELECT id, date, item_key, title, category, completed, updated_at FROM worship_checklist WHERE date = ? ORDER BY id ASC;',
      [dateStr]
    );
  },

  async toggleItem(dateStr: string, itemKey: string, completed: boolean): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      'UPDATE worship_checklist SET completed = ?, updated_at = ? WHERE date = ? AND item_key = ?;',
      [completed ? 1 : 0, now, dateStr, itemKey]
    );
  },
};
