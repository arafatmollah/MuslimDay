import { create } from 'zustand';
import { TasbeehRepository, TasbeehEntity } from '@/core/database/repositories/tasbeehRepository';

interface TasbeehStoreState {
  items: TasbeehEntity[];
  activeItem: TasbeehEntity | null;
  isLoading: boolean;
  hapticEnabled: boolean;
  soundEnabled: boolean;
  loadItems: () => Promise<void>;
  setActiveItem: (item: TasbeehEntity) => void;
  incrementCount: () => Promise<void>;
  resetCount: () => Promise<void>;
  setTargetCount: (target: number) => Promise<void>;
  addCustomDhikr: (
    arabic: string,
    transliteration: string,
    translation: string,
    targetCount?: number
  ) => Promise<TasbeehEntity>;
  toggleHaptic: () => void;
  toggleSound: () => void;
  getTotalCountAll: () => number;
}

export const useTasbeehStore = create<TasbeehStoreState>((set, get) => ({
  items: [],
  activeItem: null,
  isLoading: false,
  hapticEnabled: true,
  soundEnabled: false,

  loadItems: async () => {
    try {
      set({ isLoading: true });
      const items = await TasbeehRepository.getAll();
      set({
        items,
        activeItem: items.length > 0 ? (get().activeItem || items[0]) : null,
      });
    } catch (e) {
      console.warn('Failed to load Tasbeeh items', e);
    } finally {
      set({ isLoading: false });
    }
  },

  setActiveItem: (item: TasbeehEntity) => {
    set({ activeItem: item });
  },

  incrementCount: async () => {
    const active = get().activeItem;
    if (!active) return;

    try {
      const res = await TasbeehRepository.incrementCount(active.id);
      const updatedActive: TasbeehEntity = {
        ...active,
        current_count: res.current_count,
        total_count: res.total_count,
      };

      set((state) => ({
        activeItem: updatedActive,
        items: state.items.map((i) => (i.id === active.id ? updatedActive : i)),
      }));
    } catch (e) {
      console.warn('Failed to increment Tasbeeh', e);
    }
  },

  resetCount: async () => {
    const active = get().activeItem;
    if (!active) return;

    try {
      await TasbeehRepository.resetCount(active.id);
      const updatedActive: TasbeehEntity = {
        ...active,
        current_count: 0,
      };

      set((state) => ({
        activeItem: updatedActive,
        items: state.items.map((i) => (i.id === active.id ? updatedActive : i)),
      }));
    } catch (e) {
      console.warn('Failed to reset Tasbeeh', e);
    }
  },

  setTargetCount: async (target: number) => {
    const active = get().activeItem;
    if (!active) return;

    const safeTarget = Math.max(1, target);
    const updatedActive: TasbeehEntity = {
      ...active,
      target_count: safeTarget,
    };

    set((state) => ({
      activeItem: updatedActive,
      items: state.items.map((i) => (i.id === active.id ? updatedActive : i)),
    }));
  },

  addCustomDhikr: async (arabic, transliteration, translation, targetCount = 33) => {
    try {
      const newItem = await TasbeehRepository.addCustomDhikr(
        arabic,
        transliteration,
        translation,
        targetCount
      );
      set((state) => ({
        items: [...state.items, newItem],
        activeItem: newItem,
      }));
      return newItem;
    } catch (e) {
      console.warn('Failed to add custom Dhikr', e);
      throw e;
    }
  },

  toggleHaptic: () => {
    set((state) => ({ hapticEnabled: !state.hapticEnabled }));
  },

  toggleSound: () => {
    set((state) => ({ soundEnabled: !state.soundEnabled }));
  },

  getTotalCountAll: () => {
    return get().items.reduce((sum, item) => sum + item.total_count, 0);
  },
}));
