import { create } from 'zustand';
import {
  calculatePrayerTimes,
  CalculationMethodKey,
  MadhabKey,
  DayPrayerSchedule,
} from '../services/prayerCalculationService';
import { PrayerLogRepository, PrayerStatus } from '@/core/database/repositories/prayerLogRepository';

interface PrayerLocation {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface PrayerStoreState {
  location: PrayerLocation;
  method: CalculationMethodKey;
  madhab: MadhabKey;
  schedule: DayPrayerSchedule | null;
  prayerLogs: Record<string, PrayerStatus>; // prayerName -> status
  isLoading: boolean;

  // Actions
  setLocation: (location: PrayerLocation) => void;
  setCalculationMethod: (method: CalculationMethodKey) => void;
  setMadhab: (madhab: MadhabKey) => void;
  recalculate: () => void;
  loadTodayLogs: () => Promise<void>;
  updatePrayerStatus: (prayerName: string, status: PrayerStatus) => Promise<void>;
}

export const usePrayerStore = create<PrayerStoreState>((set, get) => ({
  location: {
    city: 'Dhaka',
    country: 'Bangladesh',
    latitude: 23.8103,
    longitude: 90.4125,
  },
  method: 'Karachi',
  madhab: 'Hanafi',
  schedule: null,
  prayerLogs: {},
  isLoading: false,

  setLocation: (loc) => {
    set({ location: loc });
    get().recalculate();
  },

  setCalculationMethod: (method) => {
    set({ method });
    get().recalculate();
  },

  setMadhab: (madhab) => {
    set({ madhab });
    get().recalculate();
  },

  recalculate: () => {
    const { location, method, madhab } = get();
    const schedule = calculatePrayerTimes(
      location.latitude,
      location.longitude,
      new Date(),
      method,
      madhab
    );
    set({ schedule });
  },

  loadTodayLogs: async () => {
    const todayStr = new Date().toISOString().split('T')[0];
    try {
      const logs = await PrayerLogRepository.getByDate(todayStr);
      const logMap: Record<string, PrayerStatus> = {};
      for (const l of logs) {
        logMap[l.prayer_name] = l.status;
      }
      set({ prayerLogs: logMap });
    } catch (e) {
      console.warn('Failed to load prayer logs', e);
    }
  },

  updatePrayerStatus: async (prayerName: string, status: PrayerStatus) => {
    const todayStr = new Date().toISOString().split('T')[0];
    try {
      await PrayerLogRepository.setPrayerStatus(todayStr, prayerName, status);
      set((state) => ({
        prayerLogs: {
          ...state.prayerLogs,
          [prayerName]: status,
        },
      }));
    } catch (e) {
      console.warn('Failed to update prayer log', e);
    }
  },
}));
