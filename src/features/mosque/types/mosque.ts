export interface Mosque {
  id: string;
  nameBn: string;
  nameEn: string;
  addressBn: string;
  addressEn: string;
  latitude: number;
  longitude: number;
  hasWuduArea: boolean;
  hasWomenSection: boolean;
  hasJummah: boolean;
  distanceKm?: number;
}

export const SAMPLE_MOSQUES: Mosque[] = [
  {
    id: 'baitul-mukarram',
    nameBn: 'বায়তুল মোকাররম জাতীয় মসজিদ',
    nameEn: 'Baitul Mukarram National Mosque',
    addressBn: 'পল্টন, ঢাকা ১০০০',
    addressEn: 'Paltan, Dhaka 1000',
    latitude: 23.7297,
    longitude: 90.4128,
    hasWuduArea: true,
    hasWomenSection: true,
    hasJummah: true,
  },
  {
    id: 'chawkbazar-shahi',
    nameBn: 'চকবাজার শাহী মসজিদ',
    nameEn: 'Chawkbazar Shahi Mosque',
    addressBn: 'চকবাজার, পুরান ঢাকা',
    addressEn: 'Chawkbazar, Old Dhaka',
    latitude: 23.7161,
    longitude: 90.3956,
    hasWuduArea: true,
    hasWomenSection: false,
    hasJummah: true,
  },
  {
    id: 'lalbagh-fort-mosque',
    nameBn: 'লালবাগ কেল্লা মসজিদ',
    nameEn: 'Lalbagh Fort Mosque',
    addressBn: 'লালবাগ, ঢাকা',
    addressEn: 'Lalbagh, Dhaka',
    latitude: 23.7196,
    longitude: 90.3882,
    hasWuduArea: true,
    hasWomenSection: true,
    hasJummah: true,
  },
  {
    id: 'star-mosque',
    nameBn: 'তারা মসজিদ (সিতারা মসজিদ)',
    nameEn: 'Star Mosque (Tara Masjid)',
    addressBn: 'আরমানিটোলা, ঢাকা',
    addressEn: 'Armanitola, Dhaka',
    latitude: 23.7153,
    longitude: 90.4017,
    hasWuduArea: true,
    hasWomenSection: false,
    hasJummah: true,
  },
  {
    id: 'gulshan-central-mosque',
    nameBn: 'গুলশান সেন্ট্রাল মসজিদ (আজাদ মসজিদ)',
    nameEn: 'Gulshan Central Mosque (Azad Masjid)',
    addressBn: 'গুলশান ২, ঢাকা',
    addressEn: 'Gulshan 2, Dhaka',
    latitude: 23.7925,
    longitude: 90.4162,
    hasWuduArea: true,
    hasWomenSection: true,
    hasJummah: true,
  },
];
