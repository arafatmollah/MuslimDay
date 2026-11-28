import { DualCalendarDay, IslamicEvent } from '../types/calendar';
import { ISLAMIC_EVENTS } from '../data/islamicEvents';
import { getHijriDate } from '@/shared/utils/dateUtils';

export const CalendarService = {
  getMonthDays(
    year: number,
    monthIndex: number, // 0 = Jan, 11 = Dec
    hijriAdjustment: number = 0
  ): DualCalendarDay[] {
    const days: DualCalendarDay[] = [];
    const firstDay = new Date(year, monthIndex, 1);
    const lastDay = new Date(year, monthIndex + 1, 0);
    const today = new Date();

    const startDayOfWeek = firstDay.getDay(); // 0 = Sunday
    const daysInMonth = lastDay.getDate();

    // 1. Previous month trailing days
    const prevMonthLastDay = new Date(year, monthIndex, 0).getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      const d = new Date(year, monthIndex - 1, prevMonthLastDay - i);
      const hijri = getHijriDate(d, hijriAdjustment);
      const events = this.getEventsForHijri(hijri.month, hijri.day);
      const dayOfWeek = d.getDay();
      const isSunnah =
        dayOfWeek === 1 || dayOfWeek === 4 || hijri.day === 13 || hijri.day === 14 || hijri.day === 15;

      days.push({
        gregorianDate: d,
        gregorianDateString: d.toISOString().split('T')[0],
        dayNumber: d.getDate(),
        hijriDay: hijri.day,
        hijriMonth: hijri.month,
        hijriMonthNameBn: hijri.monthNameBn,
        hijriMonthNameEn: hijri.monthNameEn,
        hijriYear: hijri.year,
        isToday: false,
        isCurrentMonth: false,
        isSunnahFast: isSunnah,
        events,
      });
    }

    // 2. Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const d = new Date(year, monthIndex, i);
      const hijri = getHijriDate(d, hijriAdjustment);
      const events = this.getEventsForHijri(hijri.month, hijri.day);
      const isToday = d.toDateString() === today.toDateString();
      const dayOfWeek = d.getDay();
      const isSunnah =
        dayOfWeek === 1 || dayOfWeek === 4 || hijri.day === 13 || hijri.day === 14 || hijri.day === 15;

      days.push({
        gregorianDate: d,
        gregorianDateString: d.toISOString().split('T')[0],
        dayNumber: i,
        hijriDay: hijri.day,
        hijriMonth: hijri.month,
        hijriMonthNameBn: hijri.monthNameBn,
        hijriMonthNameEn: hijri.monthNameEn,
        hijriYear: hijri.year,
        isToday,
        isCurrentMonth: true,
        isSunnahFast: isSunnah,
        events,
      });
    }

    // 3. Next month leading days (fill to multiple of 7)
    const remaining = 7 - (days.length % 7);
    if (remaining < 7) {
      for (let i = 1; i <= remaining; i++) {
        const d = new Date(year, monthIndex + 1, i);
        const hijri = getHijriDate(d, hijriAdjustment);
        const events = this.getEventsForHijri(hijri.month, hijri.day);
        const dayOfWeek = d.getDay();
        const isSunnah =
          dayOfWeek === 1 || dayOfWeek === 4 || hijri.day === 13 || hijri.day === 14 || hijri.day === 15;

        days.push({
          gregorianDate: d,
          gregorianDateString: d.toISOString().split('T')[0],
          dayNumber: i,
          hijriDay: hijri.day,
          hijriMonth: hijri.month,
          hijriMonthNameBn: hijri.monthNameBn,
          hijriMonthNameEn: hijri.monthNameEn,
          hijriYear: hijri.year,
          isToday: false,
          isCurrentMonth: false,
          isSunnahFast: isSunnah,
          events,
        });
      }
    }

    return days;
  },

  getEventsForHijri(hijriMonth: number, hijriDay: number): IslamicEvent[] {
    return ISLAMIC_EVENTS.filter(
      (e) => e.hijriMonth === hijriMonth && e.hijriDay === hijriDay
    );
  },

  getAllEvents(): IslamicEvent[] {
    return ISLAMIC_EVENTS;
  },
};
