export interface IslamicEvent {
  id: string;
  nameEn: string;
  nameBn: string;
  nameArabic: string;
  hijriMonth: number;
  hijriDay: number;
  descriptionBn: string;
  descriptionEn: string;
  isHoliday?: boolean;
}

export interface DualCalendarDay {
  gregorianDate: Date;
  gregorianDateString: string;
  dayNumber: number;
  hijriDay: number;
  hijriMonth: number;
  hijriMonthNameBn: string;
  hijriMonthNameEn: string;
  hijriYear: number;
  isToday: boolean;
  isCurrentMonth: boolean;
  isSunnahFast: boolean;
  events: IslamicEvent[];
}
