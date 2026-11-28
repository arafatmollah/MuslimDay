import { create } from 'zustand';
import { QadaRepository, QadaPrayerKey } from '@/core/database/repositories/qadaRepository';

interface QadaStoreState {
  counts: Record<QadaPrayerKey, number>;
  isLoading: boolean;
  loadCounts: () => Promise<void>;
  increment: (prayer: QadaPrayerKey) => Promise<void>;
  decrement: (prayer: QadaPrayerKey) => Promise<void>;
  setCount: (prayer: QadaPrayerKey, count: number) => Promise<void>;
  bulkAdd: (amount: number) => Promise<void>;
  getTotal: () => number;
}

export const useQadaStore = create<QadaStoreState>((set, get) => ({
  counts: {
    fajr: 0,
    dhuhr: 0,
    asr: 0,
    maghrib: 0,
    isha: 0,
    witr: 0,
  },
  isLoading: false,

  loadCounts: async () => {
    try {
      set({ isLoading: true });
      const counts = await QadaRepository.getAll();
      set({ counts });
    } catch (e) {
      console.warn('Failed to load Qada counts', e);
    } finally {
      set({ isLoading: false });
    }
  },

  increment: async (prayer: QadaPrayerKey) => {
    try {
      const newCount = await QadaRepository.adjustCount(prayer, 1);
      set((state) => ({
        counts: { ...state.counts, [prayer]: newCount },
      }));
    } catch (e) {
      console.warn(`Failed to increment Qada for ${prayer}`, e);
    }
  },

  decrement: async (prayer: QadaPrayerKey) => {
    try {
      const newCount = await QadaRepository.adjustCount(prayer, -1);
      set((state) => ({
        counts: { ...state.counts, [prayer]: newCount },
      }));
    } catch (e) {
      console.warn(`Failed to decrement Qada for ${prayer}`, e);
    }
  },

  setCount: async (prayer: QadaPrayerKey, count: number) => {
    try {
      await QadaRepository.setCount(prayer, count);
      set((state) => ({
        counts: { ...state.counts, [prayer]: Math.max(0, count) },
      }));
    } catch (e) {
      console.warn(`Failed to set Qada for ${prayer}`, e);
    }
  },

  bulkAdd: async (amount: number) => {
    try {
      const updated = await QadaRepository.bulkAdjust(amount);
      set({ counts: updated });
    } catch (e) {
      console.warn('Failed to bulk add Qada', e);
    }
  },

  getTotal: () => {
    const { counts } = get();
    return Object.values(counts).reduce((acc, curr) => acc + curr, 0);
  },
}));
