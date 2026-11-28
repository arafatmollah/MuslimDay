import { create } from 'zustand';
import { SettingsRepository } from '@/core/database/repositories/settingsRepository';
import { CalculationMethodKey, MadhabKey } from '@/features/prayer/services/prayerCalculationService';

interface SettingsStoreState {
  isInitialized: boolean;
  onboardingCompleted: boolean;
  language: 'bn' | 'en';
  calculationMethod: CalculationMethodKey;
  madhab: MadhabKey;
  notificationsEnabled: boolean;

  // Actions
  loadSettings: () => Promise<void>;
  setOnboardingCompleted: (val: boolean) => Promise<void>;
  setLanguage: (lang: 'bn' | 'en') => Promise<void>;
  setCalculationMethod: (method: CalculationMethodKey) => Promise<void>;
  setMadhab: (madhab: MadhabKey) => Promise<void>;
  setNotificationsEnabled: (enabled: boolean) => Promise<void>;
}

export const useSettingsStore = create<SettingsStoreState>((set) => ({
  isInitialized: false,
  onboardingCompleted: false,
  language: 'bn',
  calculationMethod: 'Karachi',
  madhab: 'Hanafi',
  notificationsEnabled: true,

  loadSettings: async () => {
    try {
      const all = await SettingsRepository.getAll();
      set({
        isInitialized: true,
        onboardingCompleted: all['onboarding_completed'] === 'true',
        language: (all['language'] as 'bn' | 'en') || 'bn',
        calculationMethod: (all['calculation_method'] as CalculationMethodKey) || 'Karachi',
        madhab: (all['madhab'] as MadhabKey) || 'Hanafi',
        notificationsEnabled: all['notifications_enabled'] !== 'false',
      });
    } catch (e) {
      console.warn('Failed to load settings', e);
      set({ isInitialized: true });
    }
  },

  setOnboardingCompleted: async (val: boolean) => {
    await SettingsRepository.set('onboarding_completed', val ? 'true' : 'false');
    set({ onboardingCompleted: val });
  },

  setLanguage: async (lang: 'bn' | 'en') => {
    await SettingsRepository.set('language', lang);
    set({ language: lang });
  },

  setCalculationMethod: async (method: CalculationMethodKey) => {
    await SettingsRepository.set('calculation_method', method);
    set({ calculationMethod: method });
  },

  setMadhab: async (madhab: MadhabKey) => {
    await SettingsRepository.set('madhab', madhab);
    set({ madhab });
  },

  setNotificationsEnabled: async (enabled: boolean) => {
    await SettingsRepository.set('notifications_enabled', enabled ? 'true' : 'false');
    set({ notificationsEnabled: enabled });
  },
}));
