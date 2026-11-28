import { SurahMeta, QuranSurahDetail, QuranAyah } from '../types/quran';
import { ALL_SURAHS_METADATA } from '../data/surahsMetadata';
import { OFFLINE_SURAHS } from '../data/offlineSurahs';

const memorySurahCache: Record<number, QuranSurahDetail> = { ...OFFLINE_SURAHS };

export const QuranService = {
  getAllSurahs(): SurahMeta[] {
    return ALL_SURAHS_METADATA;
  },

  getSurahMeta(surahNumber: number): SurahMeta | undefined {
    return ALL_SURAHS_METADATA.find((s) => s.number === surahNumber);
  },

  searchSurahs(query: string): SurahMeta[] {
    if (!query || query.trim() === '') return ALL_SURAHS_METADATA;
    const clean = query.trim().toLowerCase();

    // Check if query is a number
    const num = parseInt(clean, 10);
    if (!isNaN(num)) {
      return ALL_SURAHS_METADATA.filter((s) => s.number === num);
    }

    return ALL_SURAHS_METADATA.filter(
      (s) =>
        s.nameEnglish.toLowerCase().includes(clean) ||
        s.nameBengali.includes(clean) ||
        s.englishTranslation.toLowerCase().includes(clean) ||
        s.bengaliTranslation.includes(clean) ||
        s.nameArabic.includes(clean)
    );
  },

  async getSurahDetail(surahNumber: number): Promise<QuranSurahDetail> {
    // 1. Check memory / offline bundle
    if (memorySurahCache[surahNumber]) {
      return memorySurahCache[surahNumber];
    }

    const meta = this.getSurahMeta(surahNumber);
    if (!meta) {
      throw new Error(`Surah #${surahNumber} not found.`);
    }

    // 2. Try fetching from authentic AlQuran Cloud API
    try {
      const response = await fetch(
        `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/quran-uthmani,bn.bengali,en.sahih`
      );

      if (response.ok) {
        const json = await response.json();
        const data = json.data;

        if (Array.isArray(data) && data.length >= 3) {
          const arabicEdition = data[0]; // quran-uthmani
          const bengaliEdition = data[1]; // bn.bengali
          const englishEdition = data[2]; // en.sahih

          const ayahs: QuranAyah[] = arabicEdition.ayahs.map((ayahObj: any, index: number) => {
            const bnAyah = bengaliEdition.ayahs[index];
            const enAyah = englishEdition.ayahs[index];

            return {
              numberInSurah: ayahObj.numberInSurah,
              numberInQuran: ayahObj.number,
              textArabic: ayahObj.text,
              textBengali: bnAyah ? bnAyah.text : '',
              textEnglish: enAyah ? enAyah.text : '',
              transliteration: `Ayah ${ayahObj.numberInSurah}`,
              juz: ayahObj.juz,
            };
          });

          const detail: QuranSurahDetail = {
            ...meta,
            bismillahPre: surahNumber !== 1 && surahNumber !== 9,
            ayahs,
          };

          // Save to cache
          memorySurahCache[surahNumber] = detail;
          return detail;
        }
      }
    } catch (err) {
      console.warn(`Online fetch for Surah ${surahNumber} failed, using offline fallback:`, err);
    }

    // 3. Fallback: Provide graceful offline Ayah structure
    const fallbackAyahs: QuranAyah[] = Array.from({ length: meta.numberOfAyahs }, (_, i) => ({
      numberInSurah: i + 1,
      numberInQuran: i + 1,
      textArabic: `${meta.nameArabic} - آية ${i + 1}`,
      textBengali: `${meta.nameBengali} - আয়াত ${i + 1} (অনলাইন থেকে লোড করতে ইন্টারনেট সংযুক্ত করুন)`,
      textEnglish: `${meta.nameEnglish} - Verse ${i + 1} (Connect to internet to download full text)`,
      transliteration: `Ayah ${i + 1}`,
      juz: meta.startJuz,
    }));

    const fallbackDetail: QuranSurahDetail = {
      ...meta,
      bismillahPre: surahNumber !== 1 && surahNumber !== 9,
      ayahs: fallbackAyahs,
    };

    memorySurahCache[surahNumber] = fallbackDetail;
    return fallbackDetail;
  },
};
