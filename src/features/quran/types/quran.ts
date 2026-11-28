export type RevelationType = 'Meccan' | 'Medinan';

export interface SurahMeta {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  englishTranslation: string;
  nameBengali: string;
  bengaliTranslation: string;
  numberOfAyahs: number;
  revelationType: RevelationType;
  startJuz: number;
}

export interface JuzMeta {
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameBengali: string;
  startSurah: number;
  startSurahName: string;
  startAyah: number;
  endSurah: number;
  endSurahName: string;
  endAyah: number;
}

export interface QuranWord {
  id: number;
  position: number;
  arabic: string;
  transliteration: string;
  english: string;
  bengali: string;
}

export interface QuranAyah {
  numberInSurah: number;
  numberInQuran: number;
  textArabic: string;
  textBengali: string;
  textEnglish: string;
  transliteration: string;
  audioUrl?: string;
  juz: number;
  words?: QuranWord[];
}

export interface QuranSurahDetail extends SurahMeta {
  bismillahPre: boolean;
  ayahs: QuranAyah[];
}

export interface QuranBookmark {
  id?: number;
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  ayahText?: string;
  note?: string;
  createdAt: string;
}

export interface QuranLastRead {
  surahNumber: number;
  ayahNumber: number;
  surahName: string;
  updatedAt: string;
}

export interface Reciter {
  id: string;
  name: string;
  nameArabic: string;
  subtext: string;
  audioBaseUrl: string;
}

export type ReadingMode = 'verseByVerse' | 'mushaf' | 'wordByWord';

export interface QuranReaderSettings {
  arabicFontSize: number;
  translationFontSize: number;
  showArabic: boolean;
  showBengali: boolean;
  showEnglish: boolean;
  showTransliteration: boolean;
  wordByWordMode: boolean;
  readingMode: ReadingMode;
  selectedReciter: string;
}
