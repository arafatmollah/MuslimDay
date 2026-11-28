import { Reciter } from '../types/quran';

export const RECITERS: Reciter[] = [
  {
    id: 'ar.alafasy',
    name: 'Mishary Rashid Alafasy',
    nameArabic: 'مشاري بن راشد العفاسي',
    subtext: 'Murattal • Kuwait',
    audioBaseUrl: 'https://everyayah.com/data/Alafasy_128kbps',
  },
  {
    id: 'ar.abdulbasitmurattal',
    name: 'Abdul Basit (Murattal)',
    nameArabic: 'عبد الباسط عبد الصمد',
    subtext: 'Murattal • Egypt',
    audioBaseUrl: 'https://everyayah.com/data/Abdul_Basit_Murattal_192kbps',
  },
  {
    id: 'ar.saadalghamidi',
    name: 'Saad Al-Ghamdi',
    nameArabic: 'سعد الغامدي',
    subtext: 'Murattal • Saudi Arabia',
    audioBaseUrl: 'https://everyayah.com/data/Ghamadi_40kbps',
  },
  {
    id: 'ar.shaatree',
    name: 'Abu Bakr Al-Shatri',
    nameArabic: 'أبو بكر الشاطري',
    subtext: 'Murattal • Saudi Arabia',
    audioBaseUrl: 'https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps',
  },
  {
    id: 'ar.mahermuaiqly',
    name: 'Maher Al-Muaiqly',
    nameArabic: 'ماهر المعيقلي',
    subtext: 'Imam of Masjid al-Haram, Makkah',
    audioBaseUrl: 'https://everyayah.com/data/MaherAlMuaiqly128kbps',
  },
];

export const getAyahAudioUrl = (
  reciterId: string,
  surahNumber: number,
  ayahNumber: number
): string => {
  const reciter = RECITERS.find((r) => r.id === reciterId) || RECITERS[0];
  const sStr = surahNumber.toString().padStart(3, '0');
  const aStr = ayahNumber.toString().padStart(3, '0');
  return `${reciter.audioBaseUrl}/${sStr}${aStr}.mp3`;
};
