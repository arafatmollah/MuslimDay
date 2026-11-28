import { getDatabase } from '../db';

export interface TasbeehEntity {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  bengali_translation: string | null;
  target_count: number;
  current_count: number;
  total_count: number;
  is_custom: number;
  created_at: string;
}

export const TasbeehRepository = {
  async getAll(): Promise<TasbeehEntity[]> {
    const db = await getDatabase();
    return await db.getAllAsync<TasbeehEntity>(
      'SELECT id, arabic, transliteration, translation, bengali_translation, target_count, current_count, total_count, is_custom, created_at FROM tasbeeh_items ORDER BY is_custom ASC, id ASC;'
    );
  },

  async getById(id: string): Promise<TasbeehEntity | null> {
    const db = await getDatabase();
    return await db.getFirstAsync<TasbeehEntity>(
      'SELECT id, arabic, transliteration, translation, bengali_translation, target_count, current_count, total_count, is_custom, created_at FROM tasbeeh_items WHERE id = ?;',
      [id]
    );
  },

  async incrementCount(id: string): Promise<{ current_count: number; total_count: number }> {
    const db = await getDatabase();
    const item = await this.getById(id);
    if (!item) {
      throw new Error('Dhikr not found');
    }
    const newCurrent = item.current_count + 1;
    const newTotal = item.total_count + 1;

    await db.runAsync(
      'UPDATE tasbeeh_items SET current_count = ?, total_count = ? WHERE id = ?;',
      [newCurrent, newTotal, id]
    );

    return { current_count: newCurrent, total_count: newTotal };
  },

  async resetCount(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('UPDATE tasbeeh_items SET current_count = 0 WHERE id = ?;', [id]);
  },

  async addCustomDhikr(
    arabic: string,
    transliteration: string,
    translation: string,
    targetCount: number = 33
  ): Promise<TasbeehEntity> {
    const db = await getDatabase();
    const id = `custom_${Date.now()}`;
    const now = new Date().toISOString();

    await db.runAsync(
      `INSERT INTO tasbeeh_items 
       (id, arabic, transliteration, translation, bengali_translation, target_count, current_count, total_count, is_custom, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 0, 0, 1, ?);`,
      [id, arabic, transliteration, translation, null, targetCount, now]
    );

    return {
      id,
      arabic,
      transliteration,
      translation,
      bengali_translation: null,
      target_count: targetCount,
      current_count: 0,
      total_count: 0,
      is_custom: 1,
      created_at: now,
    };
  },
};
