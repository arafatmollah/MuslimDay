import { create } from 'zustand';
import { AllahName, NamesProgress } from '../types/name';
import { ALL_99_NAMES } from '../data/names99';
import { SettingsRepository } from '@/core/database/repositories/settingsRepository';

interface NamesStoreState {
  names: AllahName[];
  favorites: number[];
  memorized: number[];
  searchQuery: string;
  activeFilter: 'all' | 'favorites' | 'memorized';
  selectedName: AllahName | null;
  isLoading: boolean;

  loadData: () => Promise<void>;
  toggleFavorite: (id: number) => Promise<void>;
  toggleMemorized: (id: number) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setActiveFilter: (filter: 'all' | 'favorites' | 'memorized') => void;
  setSelectedName: (name: AllahName | null) => void;
  getProgress: () => NamesProgress;
}

export const useNamesStore = create<NamesStoreState>((set, get) => ({
  names: ALL_99_NAMES,
  favorites: [],
  memorized: [],
  searchQuery: '',
  activeFilter: 'all',
  selectedName: null,
  isLoading: false,

  loadData: async () => {
    try {
      const all = await SettingsRepository.getAll();
      const favsStr = all['names_favorites'] || '[]';
      const memStr = all['names_memorized'] || '[]';

      set({
        favorites: JSON.parse(favsStr),
        memorized: JSON.parse(memStr),
      });
    } catch (e) {
      console.warn('Failed to load names progress', e);
    }
  },

  toggleFavorite: async (id: number) => {
    const { favorites } = get();
    const isFav = favorites.includes(id);
    const updated = isFav ? favorites.filter((item) => item !== id) : [...favorites, id];
    await SettingsRepository.set('names_favorites', JSON.stringify(updated));
    set({ favorites: updated });
  },

  toggleMemorized: async (id: number) => {
    const { memorized } = get();
    const isMem = memorized.includes(id);
    const updated = isMem ? memorized.filter((item) => item !== id) : [...memorized, id];
    await SettingsRepository.set('names_memorized', JSON.stringify(updated));
    set({ memorized: updated });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveFilter: (filter) => set({ activeFilter: filter }),
  setSelectedName: (name) => set({ selectedName: name }),

  getProgress: () => {
    const memorizedCount = get().memorized.length;
    return {
      total: 99,
      memorized: memorizedCount,
      percentage: Math.round((memorizedCount / 99) * 100),
    };
  },
}));
