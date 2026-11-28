import { getDatabase } from '../db';
import { QuranBookmark, QuranLastRead, QuranSurahDetail } from '@/features/quran/types/quran';

export const QuranRepository = {
  // Bookmarks
  async getBookmarks(): Promise<QuranBookmark[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<{
      id: number;
      surah_number: number;
      ayah_number: number;
      surah_name: string;
      ayah_text: string | null;
      note: string | null;
      created_at: string;
    }>('SELECT id, surah_number, ayah_number, surah_name, ayah_text, note, created_at FROM quran_bookmarks ORDER BY id DESC;');

    return rows.map((r) => ({
      id: r.id,
      surahNumber: r.surah_number,
      ayahNumber: r.ayah_number,
      surahName: r.surah_name,
      ayahText: r.ayah_text || undefined,
      note: r.note || undefined,
      createdAt: r.created_at,
    }));
  },

  async addBookmark(
    surahNumber: number,
    ayahNumber: number,
    surahName: string,
    ayahText?: string,
    note?: string
  ): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      `INSERT INTO quran_bookmarks (surah_number, ayah_number, surah_name, ayah_text, note, created_at)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [surahNumber, ayahNumber, surahName, ayahText || null, note || null, now]
    );
  },

  async removeBookmark(surahNumber: number, ayahNumber: number): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      'DELETE FROM quran_bookmarks WHERE surah_number = ? AND ayah_number = ?;',
      [surahNumber, ayahNumber]
    );
  },

  async isBookmarked(surahNumber: number, ayahNumber: number): Promise<boolean> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ count: number }>(
      'SELECT count(*) as count FROM quran_bookmarks WHERE surah_number = ? AND ayah_number = ?;',
      [surahNumber, ayahNumber]
    );
    return (row?.count || 0) > 0;
  },

  // Last Read Position
  async getLastRead(): Promise<QuranLastRead | null> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{
      surah_number: number;
      ayah_number: number;
      surah_name: string;
      updated_at: string;
    }>('SELECT surah_number, ayah_number, surah_name, updated_at FROM quran_last_read WHERE id = 1;');

    if (!row) return null;
    return {
      surahNumber: row.surah_number,
      ayahNumber: row.ayah_number,
      surahName: row.surah_name,
      updatedAt: row.updated_at,
    };
  },

  async setLastRead(surahNumber: number, ayahNumber: number, surahName: string): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      `INSERT INTO quran_last_read (id, surah_number, ayah_number, surah_name, updated_at)
       VALUES (1, ?, ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET 
         surah_number = excluded.surah_number, 
         ayah_number = excluded.ayah_number, 
         surah_name = excluded.surah_name, 
         updated_at = excluded.updated_at;`,
      [surahNumber, ayahNumber, surahName, now]
    );
  },
};
