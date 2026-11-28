import { getDatabase } from '../db';
import { JournalEntry } from '@/features/journal/types/journal';

export const JournalRepository = {
  async getAll(): Promise<JournalEntry[]> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<{
      id: string;
      date: string;
      title: string | null;
      content: string;
      gratitude: string | null;
      mood: string | null;
      tags: string | null;
      created_at: string;
      updated_at: string;
    }>('SELECT id, date, title, content, gratitude, mood, tags, created_at, updated_at FROM journal_entries ORDER BY created_at DESC;');

    return rows.map((r) => ({
      id: r.id,
      date: r.date,
      title: r.title || 'শিরোনামহীন প্রতিফলন',
      content: r.content,
      gratitude: r.gratitude || undefined,
      mood: r.mood || undefined,
      tags: r.tags || undefined,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  },

  async create(
    title: string,
    content: string,
    gratitude?: string,
    mood?: string,
    tags?: string
  ): Promise<JournalEntry> {
    const db = await getDatabase();
    const id = `entry_${Date.now()}`;
    const now = new Date().toISOString();
    const dateStr = now.split('T')[0];

    await db.runAsync(
      `INSERT INTO journal_entries (id, date, title, content, gratitude, mood, tags, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [id, dateStr, title, content, gratitude || null, mood || null, tags || null, now, now]
    );

    return {
      id,
      date: dateStr,
      title,
      content,
      gratitude,
      mood,
      tags,
      createdAt: now,
      updatedAt: now,
    };
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM journal_entries WHERE id = ?;', [id]);
  },
};
