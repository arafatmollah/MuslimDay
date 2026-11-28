import { create } from 'zustand';
import { getAyahAudioUrl } from '../data/reciters';

interface QuranAudioState {
  isPlaying: boolean;
  surahNumber: number | null;
  ayahNumber: number | null;
  totalAyahs: number;
  reciterId: string;
  currentTime: number;
  duration: number;
  playbackSpeed: number;
  repeatAyah: boolean;
  repeatSurah: boolean;

  // Actions
  playAyah: (surahNumber: number, ayahNumber: number, totalAyahs: number, reciterId?: string) => void;
  pause: () => void;
  resume: () => void;
  togglePlayPause: () => void;
  nextAyah: () => void;
  prevAyah: () => void;
  seek: (seconds: number) => void;
  setSpeed: (speed: number) => void;
  setReciter: (reciterId: string) => void;
  toggleRepeatAyah: () => void;
  toggleRepeatSurah: () => void;
  stop: () => void;
}

// Global audio element for web & universal playback
let globalAudio: HTMLAudioElement | null = null;

if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
  globalAudio = new Audio();
}

export const useQuranAudioStore = create<QuranAudioState>((set, get) => ({
  isPlaying: false,
  surahNumber: null,
  ayahNumber: null,
  totalAyahs: 7,
  reciterId: 'ar.alafasy',
  currentTime: 0,
  duration: 0,
  playbackSpeed: 1.0,
  repeatAyah: false,
  repeatSurah: false,

  playAyah: (surahNumber, ayahNumber, totalAyahs, customReciterId) => {
    const reciterId = customReciterId || get().reciterId;
    const url = getAyahAudioUrl(reciterId, surahNumber, ayahNumber);

    set({
      isPlaying: true,
      surahNumber,
      ayahNumber,
      totalAyahs,
      reciterId,
      currentTime: 0,
    });

    if (globalAudio) {
      globalAudio.src = url;
      globalAudio.playbackRate = get().playbackSpeed;
      globalAudio.play().catch((err) => console.warn('Audio play error:', err));

      globalAudio.onended = () => {
        const state = get();
        if (state.repeatAyah) {
          // Replay same ayah
          globalAudio?.play().catch((e) => console.warn(e));
        } else if (ayahNumber < totalAyahs) {
          // Advance to next ayah
          state.playAyah(surahNumber, ayahNumber + 1, totalAyahs);
        } else if (state.repeatSurah) {
          // Loop back to ayah 1
          state.playAyah(surahNumber, 1, totalAyahs);
        } else {
          set({ isPlaying: false, currentTime: 0 });
        }
      };

      globalAudio.ontimeupdate = () => {
        if (globalAudio) {
          set({
            currentTime: globalAudio.currentTime,
            duration: globalAudio.duration || 0,
          });
        }
      };
    }
  },

  pause: () => {
    if (globalAudio) {
      globalAudio.pause();
    }
    set({ isPlaying: false });
  },

  resume: () => {
    if (globalAudio) {
      globalAudio.play().catch((e) => console.warn(e));
    }
    set({ isPlaying: true });
  },

  togglePlayPause: () => {
    const { isPlaying, surahNumber, ayahNumber, totalAyahs } = get();
    if (isPlaying) {
      get().pause();
    } else {
      if (surahNumber && ayahNumber) {
        get().resume();
      } else {
        // Default start from Surah 1, Ayah 1
        get().playAyah(1, 1, totalAyahs);
      }
    }
  },

  nextAyah: () => {
    const { surahNumber, ayahNumber, totalAyahs } = get();
    if (surahNumber && ayahNumber && ayahNumber < totalAyahs) {
      get().playAyah(surahNumber, ayahNumber + 1, totalAyahs);
    }
  },

  prevAyah: () => {
    const { surahNumber, ayahNumber, totalAyahs } = get();
    if (surahNumber && ayahNumber && ayahNumber > 1) {
      get().playAyah(surahNumber, ayahNumber - 1, totalAyahs);
    }
  },

  seek: (seconds: number) => {
    if (globalAudio) {
      globalAudio.currentTime = seconds;
      set({ currentTime: seconds });
    }
  },

  setSpeed: (speed: number) => {
    if (globalAudio) {
      globalAudio.playbackRate = speed;
    }
    set({ playbackSpeed: speed });
  },

  setReciter: (reciterId: string) => {
    set({ reciterId });
    const { surahNumber, ayahNumber, totalAyahs, isPlaying } = get();
    if (isPlaying && surahNumber && ayahNumber) {
      get().playAyah(surahNumber, ayahNumber, totalAyahs, reciterId);
    }
  },

  toggleRepeatAyah: () => {
    set((state) => ({ repeatAyah: !state.repeatAyah }));
  },

  toggleRepeatSurah: () => {
    set((state) => ({ repeatSurah: !state.repeatSurah }));
  },

  stop: () => {
    if (globalAudio) {
      globalAudio.pause();
      globalAudio.currentTime = 0;
    }
    set({
      isPlaying: false,
      currentTime: 0,
      surahNumber: null,
      ayahNumber: null,
    });
  },
}));
