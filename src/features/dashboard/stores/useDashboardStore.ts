import { create } from 'zustand';
import {
  WidgetRepository,
  DashboardWidgetEntity,
} from '@/core/database/repositories/widgetRepository';

interface DashboardStoreState {
  widgets: DashboardWidgetEntity[];
  isLoading: boolean;
  loadWidgets: () => Promise<void>;
  toggleWidget: (id: string, enabled: boolean) => Promise<void>;
  reorderWidgets: (widgetIds: string[]) => Promise<void>;
}

export const useDashboardStore = create<DashboardStoreState>((set, get) => ({
  widgets: [
    { id: 'prayer_hero', title: 'Next Prayer Countdown', enabled: 1, sort_order: 1 },
    { id: 'prayer_strip', title: 'Today Prayer Times', enabled: 1, sort_order: 2 },
    { id: 'quick_actions', title: 'Quick Navigation', enabled: 1, sort_order: 3 },
    { id: 'daily_verse', title: 'Ayah of the Day', enabled: 1, sort_order: 4 },
    { id: 'daily_hadith', title: 'Hadith of the Day', enabled: 1, sort_order: 5 },
    { id: 'worship_checklist', title: 'Daily Worship Checklist', enabled: 1, sort_order: 6 },
    { id: 'daily_reminder', title: 'Daily Islamic Reminder', enabled: 1, sort_order: 7 },
  ],
  isLoading: false,

  loadWidgets: async () => {
    try {
      set({ isLoading: true });
      const dbWidgets = await WidgetRepository.getAll();
      if (dbWidgets && dbWidgets.length > 0) {
        set({ widgets: dbWidgets });
      }
    } catch (e) {
      console.warn('Failed to load widgets from DB', e);
    } finally {
      set({ isLoading: false });
    }
  },

  toggleWidget: async (id: string, enabled: boolean) => {
    try {
      await WidgetRepository.toggleWidget(id, enabled);
      set((state) => ({
        widgets: state.widgets.map((w) =>
          w.id === id ? { ...w, enabled: enabled ? 1 : 0 } : w
        ),
      }));
    } catch (e) {
      console.warn('Failed to toggle widget', e);
    }
  },

  reorderWidgets: async (widgetIds: string[]) => {
    try {
      await WidgetRepository.updateWidgetOrder(widgetIds);
      await get().loadWidgets();
    } catch (e) {
      console.warn('Failed to reorder widgets', e);
    }
  },
}));
