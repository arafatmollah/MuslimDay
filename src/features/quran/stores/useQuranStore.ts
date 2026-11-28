import { create } from 'zustand';
import {
  QuranBookmark,
  QuranLastRead,
  QuranReaderSettings,
  ReadingMode,
} from '../types/quran';
import { QuranRepository } from '@/core/database/repositories/quranRepository';

interface QuranStoreState {
  searchQuery: string;
  activeTab: 'surahs' | 'juz' | 'bookmarks';
  bookmarks: QuranBookmark[];
  lastRead: QuranLastRead | null;
  readerSettings: QuranReaderSettings;
  isLoading: boolean;

  // Actions
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: 'surahs' | 'juz' | 'bookmarks') => void;
  loadBookmarks: () => Promise<void>;
  toggleBookmark: (
    surahNumber: number,
    ayahNumber: number,
    surahName: string,
    ayahText?: string
  ) => Promise<boolean>;
  isAyahBookmarked: (surahNumber: number, ayahNumber: number) => boolean;
  loadLastRead: () => Promise<void>;
  saveLastRead: (surahNumber: number, ayahNumber: number, surahName: string) => Promise<void>;
  updateReaderSettings: (settings: Partial<QuranReaderSettings>) => void;
}

export const useQuranStore = create<QuranStoreState>((set, get) => ({
  searchQuery: '',
  activeTab: 'surahs',
  bookmarks: [],
  lastRead: {
    surahNumber: 1,
    ayahNumber: 1,
    surahName: 'Al-Faatiha',
    updatedAt: new Date().toISOString(),
  },
  readerSettings: {
    arabicFontSize: 28,
    translationFontSize: 15,
    showArabic: true,
    showBengali: true,
    showEnglish: true,
    showTransliteration: false,
    wordByWordMode: false,
    readingMode: 'verseByVerse',
    selectedReciter: 'ar.alafasy',
  },
  isLoading: false,

  setSearchQuery: (query) => set({ searchQuery: query }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  loadBookmarks: async () => {
    try {
      const bookmarks = await QuranRepository.getBookmarks();
      set({ bookmarks });
    } catch (e) {
      console.warn('Failed to load bookmarks', e);
    }
  },

  toggleBookmark: async (surahNumber, ayahNumber, surahName, ayahText) => {
    const isBookmarked = get().isAyahBookmarked(surahNumber, ayahNumber);
    if (isBookmarked) {
      await QuranRepository.removeBookmark(surahNumber, ayahNumber);
    } else {
      await QuranRepository.addBookmark(surahNumber, ayahNumber, surahName, ayahText);
    }
    await get().loadBookmarks();
    return !isBookmarked;
  },

  isAyahBookmarked: (surahNumber, ayahNumber) => {
    return get().bookmarks.some(
      (b) => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber
    );
  },

  loadLastRead: async () => {
    try {
      const last = await QuranRepository.getLastRead();
      if (last) {
        set({ lastRead: last });
      }
    } catch (e) {
      console.warn('Failed to load last read', e);
    }
  },

  saveLastRead: async (surahNumber, ayahNumber, surahName) => {
    try {
      await QuranRepository.setLastRead(surahNumber, ayahNumber, surahName);
      set({
        lastRead: {
          surahNumber,
          ayahNumber,
          surahName,
          updatedAt: new Date().toISOString(),
        },
      });
    } catch (e) {
      console.warn('Failed to save last read', e);
    }
  },

  updateReaderSettings: (settings) => {
    set((state) => ({
      readerSettings: { ...state.readerSettings, ...settings },
    }));
  },
}));
