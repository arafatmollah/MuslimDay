import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_SURAHS_METADATA } from '../src/features/quran/data/surahsMetadata';
import { ALL_JUZ_METADATA } from '../src/features/quran/data/juzMetadata';
import { OFFLINE_SURAHS } from '../src/features/quran/data/offlineSurahs';
import { QuranService } from '../src/features/quran/services/quranService';
import { getAyahAudioUrl, RECITERS } from '../src/features/quran/data/reciters';

test('Quran Engine - All 114 Surahs Metadata Completeness', () => {
  assert.equal(ALL_SURAHS_METADATA.length, 114, 'Must have exactly 114 Surahs');

  // Verify first and last Surahs
  const fatiha = ALL_SURAHS_METADATA[0];
  assert.equal(fatiha.number, 1);
  assert.equal(fatiha.nameEnglish, 'Al-Faatiha');
  assert.equal(fatiha.nameBengali, 'আল-ফাতিহা');
  assert.equal(fatiha.numberOfAyahs, 7);
  assert.equal(fatiha.revelationType, 'Meccan');

  const baqarah = ALL_SURAHS_METADATA[1];
  assert.equal(baqarah.number, 2);
  assert.equal(baqarah.numberOfAyahs, 286);
  assert.equal(baqarah.revelationType, 'Medinan');

  const nas = ALL_SURAHS_METADATA[113];
  assert.equal(nas.number, 114);
  assert.equal(nas.nameEnglish, 'An-Naas');
  assert.equal(nas.nameBengali, 'আন-নাস');
  assert.equal(nas.numberOfAyahs, 6);

  // Verify every Surah has complete properties
  for (let i = 0; i < 114; i++) {
    const s = ALL_SURAHS_METADATA[i];
    assert.equal(s.number, i + 1, `Surah index ${i} should be number ${i + 1}`);
    assert.ok(s.nameArabic.length > 0, `Surah ${s.number} Arabic name missing`);
    assert.ok(s.nameEnglish.length > 0, `Surah ${s.number} English name missing`);
    assert.ok(s.nameBengali.length > 0, `Surah ${s.number} Bengali name missing`);
    assert.ok(s.bengaliTranslation.length > 0, `Surah ${s.number} Bengali meaning missing`);
    assert.ok(s.numberOfAyahs > 0, `Surah ${s.number} ayah count must be > 0`);
    assert.ok(['Meccan', 'Medinan'].includes(s.revelationType), `Surah ${s.number} revelation type invalid`);
  }
});

test('Quran Engine - 30 Juz / Paras Completeness', () => {
  assert.equal(ALL_JUZ_METADATA.length, 30, 'Must have exactly 30 Juz');
  assert.equal(ALL_JUZ_METADATA[0].number, 1);
  assert.equal(ALL_JUZ_METADATA[0].nameBengali, 'আলিফ লাম মীম');
  assert.equal(ALL_JUZ_METADATA[29].number, 30);
  assert.equal(ALL_JUZ_METADATA[29].startSurah, 78);
  assert.equal(ALL_JUZ_METADATA[29].endSurah, 114);
});

test('Quran Engine - Offline Surah Al-Fatiha & Word-by-Word Breakdown', () => {
  const fatiha = OFFLINE_SURAHS[1];
  assert.ok(fatiha, 'Surah 1 must be bundled offline');
  assert.equal(fatiha.ayahs.length, 7, 'Al-Fatiha must have 7 Ayahs');

  // Check Ayah 1
  const ayah1 = fatiha.ayahs[0];
  assert.equal(ayah1.numberInSurah, 1);
  assert.equal(ayah1.textArabic, 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ');
  assert.ok(ayah1.textBengali.includes('পরম করুণাময়'), 'Bengali translation must be accurate');
  assert.ok(ayah1.words, 'Words breakdown must be present');
  assert.equal(ayah1.words.length, 4, 'Bismillah has 4 words');

  // Verify Word 1: Bismi
  assert.equal(ayah1.words[0].arabic, 'بِسْمِ');
  assert.equal(ayah1.words[0].bengali, 'নামে');
  assert.equal(ayah1.words[0].english, 'In (the) name');

  // Verify Word 2: Allah
  assert.equal(ayah1.words[1].arabic, 'اللَّهِ');
  assert.equal(ayah1.words[1].bengali, 'আল্লাহর');

  // Verify Word 3: Ar-Rahman
  assert.equal(ayah1.words[2].arabic, 'الرَّحْمَٰنِ');
  assert.equal(ayah1.words[2].bengali, 'পরম করুণাময়');

  // Verify Word 4: Ar-Raheem
  assert.equal(ayah1.words[3].arabic, 'الرَّحِيمِ');
  assert.equal(ayah1.words[3].bengali, 'অতি দয়ালু');
});

test('Quran Engine - Search Functionality', () => {
  // Search by number
  const search1 = QuranService.searchSurahs('1');
  assert.equal(search1.length, 1);
  assert.equal(search1[0].nameEnglish, 'Al-Faatiha');

  // Search by English name
  const searchMulk = QuranService.searchSurahs('Mulk');
  assert.ok(searchMulk.some((s) => s.number === 67));

  // Search by Bengali name
  const searchIkhlas = QuranService.searchSurahs('ইখলাস');
  assert.ok(searchIkhlas.some((s) => s.number === 112));

  // Search by Revelation Meaning
  const searchCow = QuranService.searchSurahs('Cow');
  assert.ok(searchCow.some((s) => s.number === 2));
});

test('Quran Engine - Audio Reciter URLs', () => {
  assert.ok(RECITERS.length >= 5, 'Must have at least 5 reciters');
  const alafasy = RECITERS[0];
  assert.equal(alafasy.id, 'ar.alafasy');

  // Test Surah 1, Ayah 1 URL
  const urlFatiha1 = getAyahAudioUrl('ar.alafasy', 1, 1);
  assert.equal(urlFatiha1, 'https://everyayah.com/data/Alafasy_128kbps/001001.mp3');

  // Test Surah 114, Ayah 6 URL
  const urlNas6 = getAyahAudioUrl('ar.alafasy', 114, 6);
  assert.equal(urlNas6, 'https://everyayah.com/data/Alafasy_128kbps/114006.mp3');
});
