import { getDatabase } from '../db';

export interface DashboardWidgetEntity {
  id: string;
  title: string;
  enabled: number; // 0 or 1
  sort_order: number;
  config?: string | null;
}

export const WidgetRepository = {
  async getAll(): Promise<DashboardWidgetEntity[]> {
    const db = await getDatabase();
    return await db.getAllAsync<DashboardWidgetEntity>(
      'SELECT id, title, enabled, sort_order, config FROM dashboard_widgets ORDER BY sort_order ASC;'
    );
  },

  async updateWidgetOrder(widgetIds: string[]): Promise<void> {
    const db = await getDatabase();
    await db.withTransactionAsync(async () => {
      for (let i = 0; i < widgetIds.length; i++) {
        await db.runAsync(
          'UPDATE dashboard_widgets SET sort_order = ? WHERE id = ?;',
          [i + 1, widgetIds[i]]
        );
      }
    });
  },

  async toggleWidget(id: string, enabled: boolean): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
      'UPDATE dashboard_widgets SET enabled = ? WHERE id = ?;',
      [enabled ? 1 : 0, id]
    );
  },
};
