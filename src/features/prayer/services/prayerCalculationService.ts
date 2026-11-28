import {
  Coordinates,
  CalculationMethod,
  CalculationParameters,
  Madhab,
  PrayerTimes,
  Prayer,
} from 'adhan';
import { formatTime12Hour } from '@/shared/utils/dateUtils';

export type CalculationMethodKey =
  | 'Karachi'
  | 'MuslimWorldLeague'
  | 'Egyptian'
  | 'UmmAlQura'
  | 'Dubai'
  | 'NorthAmerica'
  | 'Qatar'
  | 'Kuwait'
  | 'Singapore'
  | 'Tehran';

export type MadhabKey = 'Hanafi' | 'Shafi' | 'Maliki' | 'Hanbali';

export interface PrayerTimeItem {
  id: string;
  name: string;
  nameBn: string;
  arabicName: string;
  time: Date;
  formattedTime: string;
  isCurrent: boolean;
  isNext: boolean;
  isPassed: boolean;
}

export interface DayPrayerSchedule {
  fajr: Date;
  sunrise: Date;
  duha: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
  tahajjud: Date;
  items: PrayerTimeItem[];
  currentPrayer: string | null;
  nextPrayer: string;
  nextPrayerTime: Date;
  secondsToNextPrayer: number;
}

export const getCalculationParameters = (
  methodKey: CalculationMethodKey,
  madhabKey: MadhabKey
): CalculationParameters => {
  let params: CalculationParameters;

  switch (methodKey) {
    case 'MuslimWorldLeague':
      params = CalculationMethod.MuslimWorldLeague();
      break;
    case 'Egyptian':
      params = CalculationMethod.Egyptian();
      break;
    case 'UmmAlQura':
      params = CalculationMethod.UmmAlQura();
      break;
    case 'Dubai':
      params = CalculationMethod.Dubai();
      break;
    case 'NorthAmerica':
      params = CalculationMethod.NorthAmerica();
      break;
    case 'Qatar':
      params = CalculationMethod.Qatar();
      break;
    case 'Kuwait':
      params = CalculationMethod.Kuwait();
      break;
    case 'Singapore':
      params = CalculationMethod.Singapore();
      break;
    case 'Tehran':
      params = CalculationMethod.Tehran();
      break;
    case 'Karachi':
    default:
      params = CalculationMethod.Karachi();
      break;
  }

  // Set Madhab
  if (madhabKey === 'Hanafi') {
    params.madhab = Madhab.Hanafi;
  } else {
    params.madhab = Madhab.Shafi; // Standard for Shafi, Maliki, Hanbali
  }

  return params;
};

export const calculatePrayerTimes = (
  latitude: number,
  longitude: number,
  date: Date = new Date(),
  methodKey: CalculationMethodKey = 'Karachi',
  madhabKey: MadhabKey = 'Hanafi'
): DayPrayerSchedule => {
  const coordinates = new Coordinates(latitude, longitude);
  const params = getCalculationParameters(methodKey, madhabKey);
  const prayerTimes = new PrayerTimes(coordinates, date, params);

  // Duha (approx 20 mins after sunrise)
  const duha = new Date(prayerTimes.sunrise.getTime() + 20 * 60 * 1000);

  // Tomorrow Fajr for Tahajjud calculation
  const tomorrow = new Date(date);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowPrayerTimes = new PrayerTimes(coordinates, tomorrow, params);

  // Tahajjud: last third of night (between Maghrib and tomorrow Fajr)
  const nightDuration = tomorrowPrayerTimes.fajr.getTime() - prayerTimes.maghrib.getTime();
  const tahajjud = new Date(prayerTimes.maghrib.getTime() + (nightDuration * 2) / 3);

  const now = new Date();
  const rawCurrent = prayerTimes.currentPrayer();
  const rawNext = prayerTimes.nextPrayer();

  const getPrayerKey = (p: typeof Prayer[keyof typeof Prayer]): string => {
    switch (p) {
      case Prayer.Fajr:
        return 'fajr';
      case Prayer.Sunrise:
        return 'sunrise';
      case Prayer.Dhuhr:
        return 'dhuhr';
      case Prayer.Asr:
        return 'asr';
      case Prayer.Maghrib:
        return 'maghrib';
      case Prayer.Isha:
        return 'isha';
      default:
        return 'none';
    }
  };

  const currentPrayerKey = rawCurrent !== Prayer.None ? getPrayerKey(rawCurrent) : null;
  let nextPrayerKey = getPrayerKey(rawNext);
  let nextPrayerTime = prayerTimes.timeForPrayer(rawNext);

  // If next is None (after Isha), next is tomorrow Fajr
  if (rawNext === Prayer.None || !nextPrayerTime) {
    nextPrayerKey = 'fajr';
    nextPrayerTime = tomorrowPrayerTimes.fajr;
  }

  const secondsToNext = Math.max(
    0,
    Math.floor((nextPrayerTime.getTime() - now.getTime()) / 1000)
  );

  const prayersList: Array<{
    id: string;
    name: string;
    nameBn: string;
    arabicName: string;
    time: Date;
  }> = [
    {
      id: 'fajr',
      name: 'Fajr',
      nameBn: 'ফজর',
      arabicName: 'الفجر',
      time: prayerTimes.fajr,
    },
    {
      id: 'sunrise',
      name: 'Sunrise',
      nameBn: 'সূর্যোদয়',
      arabicName: 'الشروق',
      time: prayerTimes.sunrise,
    },
    {
      id: 'dhuhr',
      name: 'Dhuhr',
      nameBn: 'যোহর',
      arabicName: 'الظهر',
      time: prayerTimes.dhuhr,
    },
    {
      id: 'asr',
      name: 'Asr',
      nameBn: 'আসর',
      arabicName: 'العصر',
      time: prayerTimes.asr,
    },
    {
      id: 'maghrib',
      name: 'Maghrib',
      nameBn: 'মাগরিব',
      arabicName: 'المغرب',
      time: prayerTimes.maghrib,
    },
    {
      id: 'isha',
      name: 'Isha',
      nameBn: 'ইশা',
      arabicName: 'العشاء',
      time: prayerTimes.isha,
    },
  ];

  const items: PrayerTimeItem[] = prayersList.map((p) => {
    const isCurrent = p.id === currentPrayerKey;
    const isNext = p.id === nextPrayerKey;
    const isPassed = now.getTime() > p.time.getTime() && !isCurrent;

    return {
      id: p.id,
      name: p.name,
      nameBn: p.nameBn,
      arabicName: p.arabicName,
      time: p.time,
      formattedTime: formatTime12Hour(p.time),
      isCurrent,
      isNext,
      isPassed,
    };
  });

  return {
    fajr: prayerTimes.fajr,
    sunrise: prayerTimes.sunrise,
    duha,
    dhuhr: prayerTimes.dhuhr,
    asr: prayerTimes.asr,
    maghrib: prayerTimes.maghrib,
    isha: prayerTimes.isha,
    tahajjud,
    items,
    currentPrayer: currentPrayerKey,
    nextPrayer: nextPrayerKey,
    nextPrayerTime,
    secondsToNextPrayer: secondsToNext,
  };
};
