import { getDatabase } from '../db';

export type PrayerStatus = 'on_time' | 'jamaah' | 'late' | 'missed' | 'qada';

export interface PrayerLogEntity {
  id: number;
  date: string;
  prayer_name: string;
  status: PrayerStatus;
  prayed_at: string | null;
}

export const PrayerLogRepository = {
  async getByDate(dateStr: string): Promise<PrayerLogEntity[]> {
    const db = await getDatabase();
    return await db.getAllAsync<PrayerLogEntity>(
      'SELECT id, date, prayer_name, status, prayed_at FROM prayer_logs WHERE date = ?;',
      [dateStr]
    );
  },

  async setPrayerStatus(
    dateStr: string,
    prayerName: string,
    status: PrayerStatus
  ): Promise<void> {
    const db = await getDatabase();
    const now = new Date().toISOString();
    await db.runAsync(
      `INSERT INTO prayer_logs (date, prayer_name, status, prayed_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(date, prayer_name) DO UPDATE SET 
         status = excluded.status, 
         prayed_at = excluded.prayed_at;`,
      [dateStr, prayerName, status, now]
    );
  },

  async removePrayerLog(dateStr: string, prayerName: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      'DELETE FROM prayer_logs WHERE date = ? AND prayer_name = ?;',
      [dateStr, prayerName]
    );
  },

  async getCompletionCountForDate(dateStr: string): Promise<number> {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ count: number }>(
      "SELECT count(*) as count FROM prayer_logs WHERE date = ? AND status IN ('on_time', 'jamaah', 'late');",
      [dateStr]
    );
    return row ? row.count : 0;
  },
};
