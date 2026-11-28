export type DuaCategory =
  | 'morning'
  | 'evening'
  | 'after_salah'
  | 'sleep'
  | 'waking'
  | 'eating'
  | 'travel'
  | 'protection'
  | 'forgiveness'
  | 'anxiety'
  | 'family'
  | 'ramadan'
  | 'daily';

export interface DuaItem {
  id: string;
  category: DuaCategory;
  categoryNameBn: string;
  categoryNameEn: string;
  titleBn: string;
  titleEn: string;
  arabic: string;
  transliterationBn: string;
  transliterationEn: string;
  translationBn: string;
  translationEn: string;
  reference: string;
  targetCount: number;
  virtueBn?: string;
  audioUrl?: string;
}

export interface DuaCategoryMeta {
  id: DuaCategory;
  titleBn: string;
  titleEn: string;
  iconName: string;
  count: number;
}
