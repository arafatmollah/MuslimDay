import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

export interface DatabaseInterface {
  execAsync: (sql: string) => Promise<void>;
  runAsync: (sql: string, params?: any[]) => Promise<any>;
  getAllAsync: <T>(sql: string, params?: any[]) => Promise<T[]>;
  getFirstAsync: <T>(sql: string, params?: any[]) => Promise<T | null>;
  withTransactionAsync: (cb: () => Promise<void>) => Promise<void>;
}

let dbInstance: DatabaseInterface | null = null;

// Memory/Web Storage fallback for web browser testing
class WebDatabaseFallback implements DatabaseInterface {
  private tables: Record<string, any[]> = {
    app_settings: [],
    dashboard_widgets: [],
    prayer_logs: [],
    worship_checklist: [],
    tasbeeh_items: [],
    quran_bookmarks: [],
    quran_last_read: [],
    journal_entries: [],
  };
  private userVersion = 0;

  async execAsync(sql: string): Promise<void> {
    if (sql.includes('PRAGMA user_version =')) {
      const match = sql.match(/PRAGMA user_version\s*=\s*(\d+)/);
      if (match) this.userVersion = parseInt(match[1], 10);
    }
  }

  async runAsync(sql: string, params: any[] = []): Promise<any> {
    // Basic SQL dispatcher for web fallback
    if (sql.includes('INSERT INTO app_settings') || sql.includes('INSERT OR IGNORE INTO app_settings')) {
      const [key, value, updated_at] = params;
      const existing = this.tables.app_settings.find((r) => r.key === key);
      if (existing) {
        existing.value = value;
        existing.updated_at = updated_at;
      } else {
        this.tables.app_settings.push({ key, value, updated_at });
      }
      return { changes: 1 };
    }

    if (sql.includes('INSERT INTO dashboard_widgets')) {
      const [id, title, enabled, sort_order] = params;
      const existing = this.tables.dashboard_widgets.find((r) => r.id === id);
      if (!existing) {
        this.tables.dashboard_widgets.push({ id, title, enabled, sort_order });
      }
      return { changes: 1 };
    }

    if (sql.includes('UPDATE dashboard_widgets SET enabled = ? WHERE id = ?')) {
      const [enabled, id] = params;
      const widget = this.tables.dashboard_widgets.find((r) => r.id === id);
      if (widget) widget.enabled = enabled;
      return { changes: 1 };
    }

    if (sql.includes('UPDATE dashboard_widgets SET sort_order = ? WHERE id = ?')) {
      const [sort_order, id] = params;
      const widget = this.tables.dashboard_widgets.find((r) => r.id === id);
      if (widget) widget.sort_order = sort_order;
      return { changes: 1 };
    }

    if (sql.includes('INSERT INTO tasbeeh_items')) {
      const [id, arabic, transliteration, translation, bengali_translation, target_count, now] = params;
      this.tables.tasbeeh_items.push({
        id,
        arabic,
        transliteration,
        translation,
        bengali_translation,
        target_count,
        current_count: 0,
        total_count: 0,
        is_custom: 0,
        created_at: now,
      });
      return { changes: 1 };
    }

    if (sql.includes('INSERT INTO prayer_logs')) {
      const [date, prayer_name, status, prayed_at] = params;
      const idx = this.tables.prayer_logs.findIndex(
        (p) => p.date === date && p.prayer_name === prayer_name
      );
      if (idx >= 0) {
        this.tables.prayer_logs[idx] = { date, prayer_name, status, prayed_at };
      } else {
        this.tables.prayer_logs.push({ date, prayer_name, status, prayed_at });
      }
      return { changes: 1 };
    }

    if (sql.includes('INSERT OR IGNORE INTO worship_checklist')) {
      const [date, item_key, title, category, completed, updated_at] = params;
      const existing = this.tables.worship_checklist.find(
        (c) => c.date === date && c.item_key === item_key
      );
      if (!existing) {
        this.tables.worship_checklist.push({
          date,
          item_key,
          title,
          category,
          completed,
          updated_at,
        });
      }
      return { changes: 1 };
    }

    if (sql.includes('UPDATE worship_checklist SET completed = ?')) {
      const [completed, updated_at, date, item_key] = params;
      const item = this.tables.worship_checklist.find(
        (c) => c.date === date && c.item_key === item_key
      );
      if (item) {
        item.completed = completed;
        item.updated_at = updated_at;
      }
      return { changes: 1 };
    }

    return { changes: 0 };
  }

  async getAllAsync<T>(sql: string, params: any[] = []): Promise<T[]> {
    if (sql.includes('FROM app_settings')) {
      return [...this.tables.app_settings] as T[];
    }
    if (sql.includes('FROM dashboard_widgets')) {
      return [...this.tables.dashboard_widgets].sort(
        (a, b) => a.sort_order - b.sort_order
      ) as T[];
    }
    if (sql.includes('FROM prayer_logs')) {
      const date = params[0];
      return this.tables.prayer_logs.filter((p) => p.date === date) as T[];
    }
    if (sql.includes('FROM worship_checklist')) {
      const date = params[0];
      return this.tables.worship_checklist.filter((c) => c.date === date) as T[];
    }
    if (sql.includes('FROM tasbeeh_items')) {
      return [...this.tables.tasbeeh_items] as T[];
    }
    return [];
  }

  async getFirstAsync<T>(sql: string, params: any[] = []): Promise<T | null> {
    if (sql.includes('PRAGMA user_version')) {
      return { user_version: this.userVersion } as T;
    }
    if (sql.includes('SELECT count(*) as count FROM dashboard_widgets')) {
      return { count: this.tables.dashboard_widgets.length } as T;
    }
    if (sql.includes('SELECT count(*) as count FROM tasbeeh_items')) {
      return { count: this.tables.tasbeeh_items.length } as T;
    }
    if (sql.includes('SELECT value FROM app_settings WHERE key = ?')) {
      const key = params[0];
      const found = this.tables.app_settings.find((r) => r.key === key);
      return (found ? { value: found.value } : null) as T | null;
    }
    return null;
  }

  async withTransactionAsync(cb: () => Promise<void>): Promise<void> {
    await cb();
  }
}

export const getDatabase = async (): Promise<DatabaseInterface> => {
  if (!dbInstance) {
    if (Platform.OS === 'web') {
      try {
        const nativeDb = await SQLite.openDatabaseAsync('noordaily.db');
        dbInstance = nativeDb as DatabaseInterface;
      } catch (err) {
        console.warn('Falling back to web in-memory database store for web environment', err);
        dbInstance = new WebDatabaseFallback();
      }
    } else {
      const nativeDb = await SQLite.openDatabaseAsync('noordaily.db');
      await nativeDb.execAsync('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL;');
      dbInstance = nativeDb as DatabaseInterface;
    }
  }
  return dbInstance;
};
