import { create } from 'zustand';
import {
  WorshipChecklistRepository,
  WorshipChecklistItem,
} from '@/core/database/repositories/worshipChecklistRepository';

interface WorshipStoreState {
  items: WorshipChecklistItem[];
  isLoading: boolean;
  loadTodayChecklist: () => Promise<void>;
  toggleItem: (itemKey: string, completed: boolean) => Promise<void>;
  getCompletionStats: () => { total: number; completed: number; percentage: number };
}

export const useWorshipStore = create<WorshipStoreState>((set, get) => ({
  items: [],
  isLoading: false,

  loadTodayChecklist: async () => {
    const todayStr = new Date().toISOString().split('T')[0];
    try {
      set({ isLoading: true });
      const items = await WorshipChecklistRepository.getForDate(todayStr);
      set({ items });
    } catch (e) {
      console.warn('Failed to load worship checklist', e);
    } finally {
      set({ isLoading: false });
    }
  },

  toggleItem: async (itemKey: string, completed: boolean) => {
    const todayStr = new Date().toISOString().split('T')[0];
    try {
      await WorshipChecklistRepository.toggleItem(todayStr, itemKey, completed);
      set((state) => ({
        items: state.items.map((i) =>
          i.item_key === itemKey ? { ...i, completed: completed ? 1 : 0 } : i
        ),
      }));
    } catch (e) {
      console.warn('Failed to toggle worship item', e);
    }
  },

  getCompletionStats: () => {
    const items = get().items;
    if (items.length === 0) return { total: 0, completed: 0, percentage: 0 };
    const completed = items.filter((i) => i.completed === 1).length;
    return {
      total: items.length,
      completed,
      percentage: Math.round((completed / items.length) * 100),
    };
  },
}));
