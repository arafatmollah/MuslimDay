import { calculatePrayerTimes } from '@/features/prayer/services/prayerCalculationService';
import { getHijriDate, formatTime12Hour } from '@/shared/utils/dateUtils';
import { RamadanDaySchedule } from '../types/ramadan';

export const FastingService = {
  getTodaySehriAndIftar(latitude: number, longitude: number, date: Date = new Date()) {
    const times = calculatePrayerTimes(latitude, longitude, date);
    const now = new Date();

    const sehriEnd = times.fajr;
    const iftar = times.maghrib;

    // Check what is next: Sehri end or Iftar
    let targetTime: Date;
    let targetName: 'sehri' | 'iftar';
    let targetNameBn: string;

    if (now.getTime() < sehriEnd.getTime()) {
      targetTime = sehriEnd;
      targetName = 'sehri';
      targetNameBn = 'সেহরি শেষ হতে বাকি';
    } else if (now.getTime() < iftar.getTime()) {
      targetTime = iftar;
      targetName = 'iftar';
      targetNameBn = 'ইফতারের বাকি সময়';
    } else {
      // Tomorrow Sehri
      const tomorrow = new Date(date);
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowTimes = calculatePrayerTimes(latitude, longitude, tomorrow);
      targetTime = tomorrowTimes.fajr;
      targetName = 'sehri';
      targetNameBn = 'আগামীকালের সেহরি শেষ';
    }

    const secondsLeft = Math.max(0, Math.floor((targetTime.getTime() - now.getTime()) / 1000));

    return {
      sehriEnd,
      sehriEndFormatted: formatTime12Hour(sehriEnd),
      iftar,
      iftarFormatted: formatTime12Hour(iftar),
      targetName,
      targetNameBn,
      targetTime,
      secondsLeft,
    };
  },

  checkSunnahFasting(date: Date = new Date()) {
    const hijri = getHijriDate(date);
    const dayOfWeek = date.getDay(); // 0 = Sun, 1 = Mon, 4 = Thu

    let isSunnah = false;
    let reasonBn = '';
    let reasonEn = '';

    if (dayOfWeek === 1) {
      isSunnah = true;
      reasonBn = 'সোমবারের সুন্নাত রোজা';
      reasonEn = 'Monday Sunnah Fast';
    } else if (dayOfWeek === 4) {
      isSunnah = true;
      reasonBn = 'বৃহস্পতিবারের সুন্নাত রোজা';
      reasonEn = 'Thursday Sunnah Fast';
    } else if (hijri.day === 13 || hijri.day === 14 || hijri.day === 15) {
      isSunnah = true;
      reasonBn = `আইয়ামে বীজের রোজা (${hijri.day} ${hijri.monthNameBn})`;
      reasonEn = `Ayyam al-Beed Fast (${hijri.day} ${hijri.monthNameEn})`;
    } else if (hijri.month === 12 && hijri.day === 9) {
      isSunnah = true;
      reasonBn = 'ইয়াউমে আরাফাহর রোজা (৯ জিলহজ)';
      reasonEn = 'Day of Arafah Fast';
    } else if (hijri.month === 1 && (hijri.day === 9 || hijri.day === 10)) {
      isSunnah = true;
      reasonBn = 'আশুরার রোজা (১০ মুহাররম)';
      reasonEn = 'Ashura Fast';
    }

    return { isSunnah, reasonBn, reasonEn, hijriDay: hijri.day, hijriMonth: hijri.monthNameBn };
  },

  generateRamadanSchedule(latitude: number, longitude: number, startDate: Date = new Date()): RamadanDaySchedule[] {
    const schedule: RamadanDaySchedule[] = [];
    const now = new Date();

    for (let i = 0; i < 30; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + i);

      const times = calculatePrayerTimes(latitude, longitude, d);
      const isToday = d.toDateString() === now.toDateString();
      const isPassed = d.getTime() < now.getTime() && !isToday;

      schedule.push({
        dayNumber: i + 1,
        date: d.toISOString().split('T')[0],
        sehriEnd: times.fajr,
        sehriEndFormatted: formatTime12Hour(times.fajr),
        iftar: times.maghrib,
        iftarFormatted: formatTime12Hour(times.maghrib),
        isToday,
        isPassed,
      });
    }

    return schedule;
  },
};
