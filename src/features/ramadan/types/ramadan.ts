export type FastingType =
  | 'ramadan'
  | 'qada'
  | 'monday'
  | 'thursday'
  | 'ayyam_al_beed'
  | 'arafah'
  | 'ashura'
  | 'voluntary';

export interface RamadanDaySchedule {
  dayNumber: number;
  date: string;
  sehriEnd: Date;
  sehriEndFormatted: string;
  iftar: Date;
  iftarFormatted: string;
  isToday: boolean;
  isPassed: boolean;
  isFasted?: boolean;
}

export interface RamadanDua {
  id: string;
  title: string;
  titleBn: string;
  occasion: 'sehri' | 'iftar' | 'laylatul_qadr' | 'general';
  arabic: string;
  transliteration: string;
  bengali: string;
  english: string;
  source: string;
}

export interface FastingStats {
  ramadanFasts: number;
  voluntaryFasts: number;
  missedFasts: number;
  qadaCompleted: number;
}
