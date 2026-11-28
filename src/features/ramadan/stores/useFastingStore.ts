import { create } from 'zustand';
import { SettingsRepository } from '@/core/database/repositories/settingsRepository';

interface FastingStoreState {
  isFastingToday: boolean;
  qadaCount: number;
  completedQadaCount: number;
  fastedDates: Record<string, boolean>; // date string -> boolean
  isLoading: boolean;

  loadFastingData: () => Promise<void>;
  toggleFastingToday: () => Promise<void>;
  incrementQada: () => Promise<void>;
  decrementQada: () => Promise<void>;
  markQadaCompleted: () => Promise<void>;
}

export const useFastingStore = create<FastingStoreState>((set, get) => ({
  isFastingToday: false,
  qadaCount: 0,
  completedQadaCount: 0,
  fastedDates: {},
  isLoading: false,

  loadFastingData: async () => {
    try {
      const todayStr = new Date().toISOString().split('T')[0];
      const settings = await SettingsRepository.getAll();

      const qada = parseInt(settings['qada_fasts_count'] || '0', 10);
      const completedQada = parseInt(settings['completed_qada_count'] || '0', 10);
      const isTodayFasting = settings[`fasting_${todayStr}`] === 'true';

      set({
        qadaCount: qada,
        completedQadaCount: completedQada,
        isFastingToday: isTodayFasting,
      });
    } catch (e) {
      console.warn('Failed to load fasting data', e);
    }
  },

  toggleFastingToday: async () => {
    const todayStr = new Date().toISOString().split('T')[0];
    const nextState = !get().isFastingToday;
    await SettingsRepository.set(`fasting_${todayStr}`, nextState ? 'true' : 'false');
    set((state) => ({
      isFastingToday: nextState,
      fastedDates: { ...state.fastedDates, [todayStr]: nextState },
    }));
  },

  incrementQada: async () => {
    const newCount = get().qadaCount + 1;
    await SettingsRepository.set('qada_fasts_count', newCount.toString());
    set({ qadaCount: newCount });
  },

  decrementQada: async () => {
    const newCount = Math.max(0, get().qadaCount - 1);
    await SettingsRepository.set('qada_fasts_count', newCount.toString());
    set({ qadaCount: newCount });
  },

  markQadaCompleted: async () => {
    const { qadaCount, completedQadaCount } = get();
    if (qadaCount <= 0) return;
    const nextQada = qadaCount - 1;
    const nextCompleted = completedQadaCount + 1;
    await SettingsRepository.set('qada_fasts_count', nextQada.toString());
    await SettingsRepository.set('completed_qada_count', nextCompleted.toString());
    set({ qadaCount: nextQada, completedQadaCount: nextCompleted });
  },
}));
