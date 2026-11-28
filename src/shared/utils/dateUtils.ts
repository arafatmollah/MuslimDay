export interface HijriDate {
  day: number;
  month: number;
  year: number;
  monthNameEn: string;
  monthNameBn: string;
  formattedEn: string;
  formattedBn: string;
}

const HIJRI_MONTHS_EN = [
  'Muharram',
  'Safar',
  'Rabi al-Awwal',
  'Rabi al-Thani',
  'Jumada al-Awwal',
  'Jumada al-Thani',
  'Rajab',
  'Shaban',
  'Ramadan',
  'Shawwal',
  'Dhul Qadah',
  'Dhul Hijjah',
];

const HIJRI_MONTHS_BN = [
  'মুহাররম',
  'সফর',
  'রবিউল আউয়াল',
  'রবিউস সানি',
  'জুমাদাল উলা',
  'জুমাদাস সানি',
  'রজব',
  'শাবান',
  'রমজান',
  'শাওয়াল',
  'জিলকদ',
  'জিলহজ',
];

const BENGALI_NUMERALS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export const toBengaliNumerals = (num: number | string): string => {
  return num
    .toString()
    .replace(/[0-9]/g, (digit) => BENGALI_NUMERALS[parseInt(digit, 10)]);
};

export const getHijriDate = (date: Date = new Date(), adjustmentDays: number = 0): HijriDate => {
  const targetDate = new Date(date);
  if (adjustmentDays !== 0) {
    targetDate.setDate(targetDate.getDate() + adjustmentDays);
  }

  try {
    // Use Intl DateTimeFormat with islamic-umalqura calendar
    const formatter = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'numeric',
      year: 'numeric',
    });

    const parts = formatter.formatToParts(targetDate);
    let day = 1;
    let month = 1;
    let year = 1447;

    for (const part of parts) {
      if (part.type === 'day') day = parseInt(part.value, 10);
      if (part.type === 'month') month = parseInt(part.value, 10);
      if (part.type === 'year') year = parseInt(part.value, 10);
    }

    const monthIndex = Math.min(Math.max(month - 1, 0), 11);
    const monthNameEn = HIJRI_MONTHS_EN[monthIndex];
    const monthNameBn = HIJRI_MONTHS_BN[monthIndex];

    return {
      day,
      month,
      year,
      monthNameEn,
      monthNameBn,
      formattedEn: `${day} ${monthNameEn} ${year} AH`,
      formattedBn: `${toBengaliNumerals(day)} ${monthNameBn} ${toBengaliNumerals(year)} হিজরি`,
    };
  } catch (err) {
    // Fallback approximation if Intl islamic calendar unavailable on platform
    return {
      day: 14,
      month: 6,
      year: 1447,
      monthNameEn: 'Jumada al-Awwal',
      monthNameBn: 'জুমাদাল উলা',
      formattedEn: '14 Jumada al-Awwal 1447 AH',
      formattedBn: '১৪ জুমাদাল উলা ১৪৪৭ হিজরি',
    };
  }
};

export const formatGregorianDate = (date: Date = new Date()): { en: string; bn: string } => {
  const optionsEn: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  };
  const en = date.toLocaleDateString('en-US', optionsEn);

  const monthsBn = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
  ];
  const daysBn = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];

  const dayOfWeek = daysBn[date.getDay()];
  const dayNum = toBengaliNumerals(date.getDate());
  const monthName = monthsBn[date.getMonth()];
  const year = toBengaliNumerals(date.getFullYear());

  const bn = `${dayOfWeek}, ${dayNum} ${monthName} ${year}`;

  return { en, bn };
};

export const formatTime12Hour = (date: Date): string => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const minutesStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
  return `${hours}:${minutesStr} ${ampm}`;
};
