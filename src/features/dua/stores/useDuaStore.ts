import { create } from 'zustand';
import { DuaItem, DuaCategory } from '../types/dua';
import { ALL_DUAS, DUA_CATEGORIES } from '../data/duasData';
import { getDatabase } from '@/core/database/db';

interface DuaStoreState {
  duas: DuaItem[];
  selectedCategory: DuaCategory | 'all';
  searchQuery: string;
  bookmarkedDuaIds: string[];
  counters: Record<string, number>; // duaId -> current count in this session
  isLoading: boolean;
  setSelectedCategory: (cat: DuaCategory | 'all') => void;
  setSearchQuery: (query: string) => void;
  loadBookmarks: () => Promise<void>;
  toggleBookmark: (duaId: string, categoryId: string) => Promise<void>;
  incrementCounter: (duaId: string, targetCount: number) => void;
  resetCounter: (duaId: string) => void;
  getFilteredDuas: () => DuaItem[];
}

export const useDuaStore = create<DuaStoreState>((set, get) => ({
  duas: ALL_DUAS,
  selectedCategory: 'all',
  searchQuery: '',
  bookmarkedDuaIds: [],
  counters: {},
  isLoading: false,

  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  loadBookmarks: async () => {
    try {
      set({ isLoading: true });
      const db = await getDatabase();
      const rows = await db.getAllAsync<{ dua_id: string }>(
        'SELECT dua_id FROM dua_bookmarks;'
      );
      set({ bookmarkedDuaIds: rows.map((r) => r.dua_id) });
    } catch (e) {
      console.warn('Failed to load Dua bookmarks', e);
    } finally {
      set({ isLoading: false });
    }
  },

  toggleBookmark: async (duaId: string, categoryId: string) => {
    const isBookmarked = get().bookmarkedDuaIds.includes(duaId);
    try {
      const db = await getDatabase();
      if (isBookmarked) {
        await db.runAsync('DELETE FROM dua_bookmarks WHERE dua_id = ?;', [duaId]);
        set((state) => ({
          bookmarkedDuaIds: state.bookmarkedDuaIds.filter((id) => id !== duaId),
        }));
      } else {
        const now = new Date().toISOString();
        await db.runAsync(
          'INSERT OR IGNORE INTO dua_bookmarks (dua_id, category_id, created_at) VALUES (?, ?, ?);',
          [duaId, categoryId, now]
        );
        set((state) => ({
          bookmarkedDuaIds: [...state.bookmarkedDuaIds, duaId],
        }));
      }
    } catch (e) {
      console.warn('Failed to toggle Dua bookmark', e);
    }
  },

  incrementCounter: (duaId: string, targetCount: number) => {
    set((state) => {
      const current = state.counters[duaId] || 0;
      const next = current >= targetCount ? targetCount : current + 1;
      return {
        counters: { ...state.counters, [duaId]: next },
      };
    });
  },

  resetCounter: (duaId: string) => {
    set((state) => ({
      counters: { ...state.counters, [duaId]: 0 },
    }));
  },

  getFilteredDuas: () => {
    const { duas, selectedCategory, searchQuery, bookmarkedDuaIds } = get();

    return duas.filter((d) => {
      // Category filter
      if (selectedCategory === 'all') {
        // all
      } else if (selectedCategory === ('bookmarks' as any)) {
        if (!bookmarkedDuaIds.includes(d.id)) return false;
      } else if (d.category !== selectedCategory) {
        return false;
      }

      // Search filter
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        d.titleBn.toLowerCase().includes(q) ||
        d.titleEn.toLowerCase().includes(q) ||
        d.translationBn.toLowerCase().includes(q) ||
        d.translationEn.toLowerCase().includes(q) ||
        d.transliterationBn.toLowerCase().includes(q) ||
        d.transliterationEn.toLowerCase().includes(q) ||
        d.arabic.includes(q) ||
        d.reference.toLowerCase().includes(q)
      );
    });
  },
}));
