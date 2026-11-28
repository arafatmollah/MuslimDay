import { getDatabase } from '../db';

export interface QadaPrayerEntity {
  prayer_name: string;
  count: number;
  updated_at: string;
}

export type QadaPrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' | 'witr';

export const QadaRepository = {
  async getAll(): Promise<Record<QadaPrayerKey, number>> {
    const db = await getDatabase();
    const rows = await db.getAllAsync<QadaPrayerEntity>(
      'SELECT prayer_name, count, updated_at FROM qada_prayers;'
    );

    const counts: Record<QadaPrayerKey, number> = {
      fajr: 0,
      dhuhr: 0,
      asr: 0,
      maghrib: 0,
      isha: 0,
      witr: 0,
    };

    rows.forEach((r) => {
      if (r.prayer_name in counts) {
        counts[r.prayer_name as QadaPrayerKey] = r.count;
      }
    });

    return counts;
  },

  async setCount(prayerName: QadaPrayerKey, count: number): Promise<void> {
    const db = await getDatabase();
    const safeCount = Math.max(0, count);
    const now = new Date().toISOString();
    await db.runAsync(
      `INSERT INTO qada_prayers (prayer_name, count, updated_at)
       VALUES (?, ?, ?)
       ON CONFLICT(prayer_name) DO UPDATE SET count = ?, updated_at = ?;`,
      [prayerName, safeCount, now, safeCount, now]
    );
  },

  async adjustCount(prayerName: QadaPrayerKey, delta: number): Promise<number> {
    const db = await getDatabase();
    const existing = await db.getFirstAsync<{ count: number }>(
      'SELECT count FROM qada_prayers WHERE prayer_name = ?;',
      [prayerName]
    );
    const current = existing ? existing.count : 0;
    const newCount = Math.max(0, current + delta);
    await this.setCount(prayerName, newCount);
    return newCount;
  },

  async bulkAdjust(delta: number): Promise<Record<QadaPrayerKey, number>> {
    const prayers: QadaPrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'witr'];
    for (const p of prayers) {
      await this.adjustCount(p, delta);
    }
    return await this.getAll();
  },

  async getTotalMissed(): Promise<number> {
    const all = await this.getAll();
    return Object.values(all).reduce((acc, curr) => acc + curr, 0);
  },
};
