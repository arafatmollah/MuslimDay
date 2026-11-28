import { create } from 'zustand';
import { JournalEntry } from '../types/journal';
import { JournalRepository } from '@/core/database/repositories/journalRepository';

interface JournalStoreState {
  entries: JournalEntry[];
  isLoading: boolean;
  loadEntries: () => Promise<void>;
  addEntry: (
    title: string,
    content: string,
    gratitude?: string,
    mood?: string,
    tags?: string
  ) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
}

export const useJournalStore = create<JournalStoreState>((set, get) => ({
  entries: [],
  isLoading: false,

  loadEntries: async () => {
    try {
      set({ isLoading: true });
      const entries = await JournalRepository.getAll();
      set({ entries });
    } catch (e) {
      console.warn('Failed to load journal entries', e);
    } finally {
      set({ isLoading: false });
    }
  },

  addEntry: async (title, content, gratitude, mood, tags) => {
    try {
      await JournalRepository.create(title, content, gratitude, mood, tags);
      await get().loadEntries();
    } catch (e) {
      console.warn('Failed to save journal entry', e);
    }
  },

  deleteEntry: async (id) => {
    try {
      await JournalRepository.delete(id);
      set((state) => ({
        entries: state.entries.filter((e) => e.id !== id),
      }));
    } catch (e) {
      console.warn('Failed to delete journal entry', e);
    }
  },
}));
